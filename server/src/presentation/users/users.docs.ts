import { RouteDocsBuilder } from '../shared/docs/route-docs.builder.ts';
import { MessageResponseSchema } from '../shared/schemas/message-response.schema.ts';
import { UuidParamsSchema } from '../shared/schemas/uuid.validator.ts';
import { ChangePasswordSchema } from './schemas/change-password.validator.ts';
import { ChangeUserRoleSchema } from './schemas/change-user-role.validator.ts';
import { CreateUserSchema } from './schemas/create-user.validator.ts';
import { GetUsersQuerySchema } from './schemas/get-users.validator.ts';
import { UpdateUserSchema } from './schemas/update-user.validator.ts';
import { UserPageResponseSchema, UserResponseSchema } from './schemas/user-response.schema.ts';

export const userDocs = new RouteDocsBuilder('/users', 'Usuários')
  .add({
    method: 'get',
    path: '/',
    summary: 'Lista usuários (admin)',
    access: 'admin',
    query: GetUsersQuerySchema,
    responses: { 200: { description: 'Página de usuários', schema: UserPageResponseSchema } },
  })
  .add({
    method: 'post',
    path: '/',
    summary: 'Cria um usuário, podendo definir o papel (admin)',
    access: 'admin',
    body: CreateUserSchema,
    responses: { 201: { description: 'Usuário criado', schema: UserResponseSchema } },
  })
  .add({
    method: 'get',
    path: '/:id',
    summary: 'Retorna um usuário (o próprio ou qualquer um para admins)',
    access: 'user',
    params: UuidParamsSchema,
    responses: {
      200: { description: 'Usuário', schema: UserResponseSchema },
      403: { description: 'Sem permissão' },
    },
  })
  .add({
    method: 'put',
    path: '/:id',
    summary: 'Atualiza os dados do perfil',
    access: 'user',
    params: UuidParamsSchema,
    body: UpdateUserSchema,
    responses: {
      200: { description: 'Perfil atualizado', schema: UserResponseSchema },
      409: { description: 'E-mail ou CPF já usado por outra conta' },
    },
  })
  .add({
    method: 'patch',
    path: '/:id/password',
    summary: 'Altera a senha (exige a senha atual e encerra as sessões)',
    access: 'user',
    params: UuidParamsSchema,
    body: ChangePasswordSchema,
    responses: { 200: { description: 'Senha alterada', schema: MessageResponseSchema } },
  })
  .add({
    method: 'put',
    path: '/:id/profile-picture',
    summary: 'Envia a foto de perfil (PNG, JPEG ou WEBP até 2 MB)',
    access: 'user',
    params: UuidParamsSchema,
    file: { field: 'image', description: 'Imagem' },
    responses: { 200: { description: 'Foto atualizada', schema: UserResponseSchema } },
  })
  .add({
    method: 'patch',
    path: '/:id/role',
    summary: 'Altera o papel de um usuário (admin)',
    access: 'admin',
    params: UuidParamsSchema,
    body: ChangeUserRoleSchema,
    responses: { 200: { description: 'Papel alterado', schema: UserResponseSchema } },
  })
  .add({
    method: 'delete',
    path: '/:id',
    summary: 'Exclui uma conta sem pedidos',
    access: 'user',
    params: UuidParamsSchema,
    responses: {
      204: { description: 'Conta excluída' },
      409: { description: 'A conta tem pedidos' },
    },
  });
