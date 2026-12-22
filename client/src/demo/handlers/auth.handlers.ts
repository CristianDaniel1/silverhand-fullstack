import { http, HttpResponse } from 'msw';
import { emailFromDemoResetToken } from '@/shared/constants/demo.constants';
import { getDb, saveDb } from '../db/demo-db';
import type { DemoUser } from '../interfaces/demo-db.interface';
import { apiPath } from '../utils/api-url.utils';
import { apiError, assertRequired, badRequest } from '../utils/demo-error.utils';
import { toUserResponse } from '../utils/mappers.utils';
import { nowIso, readJson } from '../utils/request.utils';
import { findSessionUser, requireUser } from '../utils/session.utils';

const findByEmail = (email: unknown) =>
  getDb().users.find(
    (user) => typeof email === 'string' && user.email.toLowerCase() === email.toLowerCase(),
  );

const signIn = (user: DemoUser) => {
  getDb().sessionUserId = user.id;
  saveDb();
};

const onlyDigits = (value: unknown) => (typeof value === 'string' ? value.replace(/\D/g, '') : '');

export const authHandlers = [
  http.post(apiPath('/auth/login'), async ({ request }) => {
    const body = await readJson(request);
    const user = findByEmail(body.email);
    if (!user || user.password !== body.password) {
      throw apiError(401, 'INVALID_CREDENTIALS', 'E-mail ou senha incorretos');
    }

    signIn(user);
    return HttpResponse.json(toUserResponse(user));
  }),

  http.post(apiPath('/auth/register'), async ({ request }) => {
    const body = await readJson(request);
    assertRequired(body, ['name', 'email', 'password', 'cpf', 'zipCode', 'address']);
    if (findByEmail(body.email)) {
      throw apiError(409, 'ACCOUNT_EXISTS', 'Já existe uma conta com este e-mail');
    }
    const cpf = onlyDigits(body.cpf);
    if (getDb().users.some((user) => user.cpf === cpf)) {
      throw apiError(409, 'ACCOUNT_EXISTS', 'Já existe uma conta com este CPF');
    }

    const now = nowIso();
    const user: DemoUser = {
      id: crypto.randomUUID(),
      name: String(body.name),
      email: String(body.email).toLowerCase(),
      password: String(body.password),
      cpf,
      phoneNumber: onlyDigits(body.phoneNumber) || null,
      zipCode: onlyDigits(body.zipCode),
      address: String(body.address),
      profilePic: null,
      role: 'USER_ROLE',
      createdAt: now,
      updatedAt: now,
    };
    getDb().users.push(user);
    signIn(user);
    return HttpResponse.json(toUserResponse(user), { status: 201 });
  }),

  http.get(apiPath('/auth/check'), () => HttpResponse.json(toUserResponse(requireUser()))),

  // Sessions never expire in the demo; a refresh only fails when nobody is signed in.
  http.post(apiPath('/auth/refresh'), () => {
    if (!findSessionUser()) {
      throw apiError(401, 'INVALID_TOKEN', 'Sessão expirada, faça login novamente');
    }
    return new HttpResponse(null, { status: 204 });
  }),

  http.post(apiPath('/auth/logout'), () => {
    getDb().sessionUserId = null;
    saveDb();
    return HttpResponse.json({ message: 'Deslogado com sucesso.' });
  }),

  // No e-mail is sent: the page shows the link (see demoResetToken).
  http.post(apiPath('/auth/request-password-reset'), () =>
    HttpResponse.json({
      message: 'Se o e-mail estiver cadastrado, enviaremos um link de recuperação',
    }),
  ),

  http.post(apiPath('/auth/reset-password'), async ({ request }) => {
    const body = await readJson(request);
    const email = typeof body.token === 'string' ? emailFromDemoResetToken(body.token) : undefined;
    const user = findByEmail(email);
    if (!user || typeof body.newPassword !== 'string') {
      throw badRequest('INVALID_RESET_TOKEN', 'Link de redefinição inválido ou expirado');
    }

    user.password = body.newPassword;
    user.updatedAt = nowIso();
    saveDb();
    return HttpResponse.json({ message: 'Senha atualizada com sucesso' });
  }),
];
