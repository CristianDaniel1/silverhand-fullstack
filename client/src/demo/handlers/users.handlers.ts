import { http, HttpResponse } from 'msw';
import type { Role } from '@/shared/interfaces/user.interface';
import { onlyDigits } from '@/shared/utils/mask.utils';
import { getDb, saveDb } from '../db/demo-db';
import type { DemoUser } from '../interfaces/demo-db.interface';
import { apiPath } from '../utils/api-url.utils';
import { apiError, badRequest, businessRule, forbidden, notFound } from '../utils/demo-error.utils';
import { readUploadedImage, toStoredImage } from '../utils/image.utils';
import { toUserResponse } from '../utils/mappers.utils';
import { nowIso, readJson, readPagination, toPage } from '../utils/request.utils';
import { requireAdmin, requireUser } from '../utils/session.utils';

const userNotFound = () => notFound('USER_NOT_FOUND', 'Usuário não encontrado');

/** A user the signed-in person may act on: themselves, or anyone for admins. */
const findAccessibleUser = (id: string) => {
  const actor = requireUser();
  const user = getDb().users.find((storedUser) => storedUser.id === id);
  if (!user) throw userNotFound();
  if (actor.id !== user.id && actor.role !== 'ADMIN_ROLE') throw forbidden();
  return user;
};

const isRole = (value: unknown): value is Role => value === 'USER_ROLE' || value === 'ADMIN_ROLE';

const respond = (user: DemoUser) => {
  saveDb();
  return HttpResponse.json(toUserResponse(user));
};

/** Profile fields a user may change (never the role or the password). */
const PROFILE_FIELDS = ['name', 'email', 'cpf', 'phoneNumber', 'zipCode', 'address'] as const;

const DIGIT_FIELDS = new Set<string>(['cpf', 'phoneNumber', 'zipCode']);

export const userHandlers = [
  http.get(apiPath('/users'), ({ request }) => {
    requireAdmin();
    const url = new URL(request.url);
    const search = url.searchParams.get('search')?.trim().toLowerCase();
    const users = getDb()
      .users.filter(
        (user) =>
          !search ||
          user.name.toLowerCase().includes(search) ||
          user.email.toLowerCase().includes(search),
      )
      .sort((first, second) => second.createdAt.localeCompare(first.createdAt));
    return HttpResponse.json(toPage(users.map(toUserResponse), readPagination(url)));
  }),

  http.get(apiPath('/users/:id'), ({ params }) =>
    HttpResponse.json(toUserResponse(findAccessibleUser(String(params.id)))),
  ),

  http.put(apiPath('/users/:id'), async ({ request, params }) => {
    const user = findAccessibleUser(String(params.id));
    const body = await readJson(request);

    if (typeof body.email === 'string') {
      const email = body.email.toLowerCase();
      const isTaken = getDb().users.some(
        (other) => other.id !== user.id && other.email.toLowerCase() === email,
      );
      if (isTaken) throw apiError(409, 'ACCOUNT_EXISTS', 'Já existe uma conta com este e-mail');
    }

    for (const field of PROFILE_FIELDS) {
      const value = body[field];
      if (typeof value !== 'string') continue;
      const cleanValue = DIGIT_FIELDS.has(field) ? onlyDigits(value) : value;
      if (field === 'phoneNumber') user.phoneNumber = cleanValue || null;
      else user[field] = field === 'email' ? cleanValue.toLowerCase() : cleanValue;
    }
    user.updatedAt = nowIso();
    return respond(user);
  }),

  http.patch(apiPath('/users/:id/password'), async ({ request, params }) => {
    const actor = requireUser();
    if (actor.id !== params.id) throw forbidden('Só é possível alterar a própria senha');
    const body = await readJson(request);
    if (body.currentPassword !== actor.password) {
      throw badRequest('INVALID_PASSWORD', 'Senha atual incorreta');
    }
    if (typeof body.newPassword !== 'string') {
      throw apiError(422, 'VALIDATION_ERROR', 'Erro ao validar os dados');
    }

    actor.password = body.newPassword;
    actor.updatedAt = nowIso();
    saveDb();
    return HttpResponse.json({ message: 'Senha alterada com sucesso' });
  }),

  http.put(apiPath('/users/:id/profile-picture'), async ({ request, params }) => {
    const user = findAccessibleUser(String(params.id));
    const image = await readUploadedImage(request);
    if (!image) throw badRequest('IMAGE_REQUIRED', 'Envie uma imagem no campo "image"');

    user.profilePic = await toStoredImage(image);
    user.updatedAt = nowIso();
    return respond(user);
  }),

  http.patch(apiPath('/users/:id/role'), async ({ request, params }) => {
    const admin = requireAdmin();
    if (admin.id === params.id) {
      throw businessRule('OWN_ROLE', 'Não é possível alterar o próprio papel');
    }
    const user = getDb().users.find((storedUser) => storedUser.id === params.id);
    if (!user) throw userNotFound();
    const { role } = await readJson(request);
    if (!isRole(role)) throw apiError(422, 'VALIDATION_ERROR', 'Erro ao validar os dados');

    user.role = role;
    user.updatedAt = nowIso();
    return respond(user);
  }),
];
