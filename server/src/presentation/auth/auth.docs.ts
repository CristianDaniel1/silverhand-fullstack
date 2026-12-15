import { RouteDocsBuilder } from '../shared/docs/route-docs.builder.ts';
import { MessageResponseSchema } from '../shared/schemas/message-response.schema.ts';
import { UserResponseSchema } from '../users/schemas/user-response.schema.ts';
import { LoginUserSchema } from './schemas/login-user.validator.ts';
import { RegisterUserSchema } from './schemas/register-user.validator.ts';
import { RequestPasswordResetSchema } from './schemas/request-password-reset.validator.ts';
import { ResetPasswordSchema } from './schemas/reset-password.validator.ts';

const SESSION_STARTED = {
  description: 'Sessão iniciada: cookies access_token e refresh_token definidos',
  schema: UserResponseSchema,
};

export const authDocs = new RouteDocsBuilder('/auth', 'Autenticação')
  .add({
    method: 'post',
    path: '/register',
    summary: 'Cria uma conta de cliente e inicia a sessão',
    access: 'public',
    body: RegisterUserSchema,
    responses: { 201: SESSION_STARTED, 409: { description: 'E-mail ou CPF já cadastrado' } },
  })
  .add({
    method: 'post',
    path: '/login',
    summary: 'Inicia a sessão com e-mail e senha',
    access: 'public',
    body: LoginUserSchema,
    responses: { 200: SESSION_STARTED, 401: { description: 'E-mail ou senha incorretos' } },
  })
  .add({
    method: 'post',
    path: '/refresh',
    summary: 'Renova a sessão (rotação do refresh token)',
    description:
      'Usa o cookie refresh_token. Reutilizar um refresh token já trocado encerra todas as sessões do usuário.',
    access: 'public',
    responses: {
      204: { description: 'Cookies renovados' },
      401: { description: 'Sessão inválida ou expirada' },
    },
  })
  .add({
    method: 'post',
    path: '/logout',
    summary: 'Encerra a sessão atual',
    access: 'public',
    responses: { 200: { description: 'Sessão encerrada', schema: MessageResponseSchema } },
  })
  .add({
    method: 'get',
    path: '/check',
    summary: 'Retorna o usuário da sessão atual',
    access: 'user',
    responses: { 200: { description: 'Usuário autenticado', schema: UserResponseSchema } },
  })
  .add({
    method: 'post',
    path: '/request-password-reset',
    summary: 'Envia um link de redefinição de senha por e-mail',
    description: 'Responde igual para e-mails cadastrados ou não, para não revelar contas.',
    access: 'public',
    body: RequestPasswordResetSchema,
    responses: { 200: { description: 'Pedido recebido', schema: MessageResponseSchema } },
  })
  .add({
    method: 'post',
    path: '/reset-password',
    summary: 'Define uma nova senha a partir do link enviado por e-mail',
    access: 'public',
    body: ResetPasswordSchema,
    responses: {
      200: {
        description: 'Senha redefinida; todas as sessões foram encerradas',
        schema: MessageResponseSchema,
      },
      400: { description: 'Link inválido ou expirado' },
    },
  });
