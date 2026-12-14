import { describe, test, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import request from 'supertest';
import { testServer } from '../../test-server.ts';
import { prisma } from '../../../src/data/postgres/index.ts';
import { JwtAdapter } from '../../../src/config/jwt.adapter.ts';
import { BcryptAdapter } from '../../../src/config/bcrypt.adapter.ts';

const API = '/silverhand/api/instruments';

const violao = {
  name: 'Violão Nylon Clássico',
  price: 899,
  stringNum: 6,
  quant: 12,
  image: 'https://example.com/images/violao.jpg',
  category: 'violao',
};

const jazzBass = {
  name: 'Jazz Bass Pro',
  price: 3199.5,
  stringNum: 4,
  quant: 5,
  image: 'https://example.com/images/jazzbass.jpg',
  category: 'contrabaixo',
};

const toDatabase = (instrument: typeof violao) => ({
  ...instrument,
  category: instrument.category.toUpperCase() as 'VIOLAO' | 'CONTRABAIXO' | 'GUITARRA',
});

const createUserWithToken = async (role: 'ADMIN_ROLE' | 'USER_ROLE') => {
  const user = await prisma.user.create({
    data: {
      name: `Test ${role}`,
      email: `${role.toLowerCase()}@instruments.test`,
      cpf: role === 'ADMIN_ROLE' ? '90000000001' : '90000000002',
      password: await BcryptAdapter.hashAsync('123456'),
      zipCode: '01001000',
      address: 'Rua dos Testes, 1',
      role,
    },
  });
  const token = await JwtAdapter.generateToken({ id: user.id });

  return `access_token=${token}`;
};

describe('Instrument routes', () => {
  let adminCookie: string;
  let userCookie: string;

  beforeAll(async () => {
    await prisma.user.deleteMany({ where: { email: { endsWith: '@instruments.test' } } });
    adminCookie = await createUserWithToken('ADMIN_ROLE');
    userCookie = await createUserWithToken('USER_ROLE');
  });

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: { endsWith: '@instruments.test' } } });
    await prisma.$disconnect();
  });

  beforeEach(async () => {
    await prisma.cartItem.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.instrument.deleteMany();
  });

  test('GET / returns a paginated list', async () => {
    await prisma.instrument.createMany({ data: [toDatabase(violao), toDatabase(jazzBass)] });

    const { body } = await request(testServer.app).get(API).expect(200);

    expect(body).toMatchObject({ page: 1, total: 2, hasNextPage: false });
    expect(body.instruments).toHaveLength(2);
  });

  test('GET / filters by category', async () => {
    await prisma.instrument.createMany({ data: [toDatabase(violao), toDatabase(jazzBass)] });

    const { body } = await request(testServer.app).get(`${API}?category=contrabaixo`).expect(200);

    expect(body.instruments).toHaveLength(1);
    expect(body.instruments[0].name).toBe(jazzBass.name);
  });

  test('GET /:id returns the instrument', async () => {
    const instrument = await prisma.instrument.create({ data: toDatabase(violao) });

    const { body } = await request(testServer.app).get(`${API}/${instrument.id}`).expect(200);

    expect(body).toEqual({
      id: instrument.id,
      name: violao.name,
      price: violao.price,
      stringNum: violao.stringNum,
      quant: violao.quant,
      image: violao.image,
      category: 'VIOLAO',
    });
  });

  test('GET /:id returns 404 for an unknown instrument', async () => {
    const { body } = await request(testServer.app).get(`${API}/777`).expect(404);

    expect(body).toEqual({ error: 'Instrumento com id 777 não foi encontrado' });
  });

  test('POST / requires authentication', async () => {
    await request(testServer.app).post(API).send(violao).expect(401);
  });

  test('POST / is forbidden for regular users', async () => {
    await request(testServer.app).post(API).set('Cookie', userCookie).send(violao).expect(403);
  });

  test('POST / creates an instrument as admin', async () => {
    const { body } = await request(testServer.app)
      .post(API)
      .set('Cookie', adminCookie)
      .send(violao)
      .expect(201);

    expect(body).toMatchObject({ id: expect.any(Number), name: violao.name, category: 'VIOLAO' });
  });

  test('POST / returns 422 with the missing fields', async () => {
    const { body } = await request(testServer.app)
      .post(API)
      .set('Cookie', adminCookie)
      .send({ name: 'Teste' })
      .expect(422);

    expect(body).toEqual({
      message: 'Erro ao validar os dados',
      errors: [
        'Price is required',
        'stringNum is required',
        'Quantity is required',
        'Category is required',
      ],
    });
  });
});
