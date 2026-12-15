import type { Request, Response } from 'express';
import { PaginationResponseDto } from '../../application/shared/dtos/pagination-response.dto.ts';
import { UserResponseDto } from '../../application/users/dtos/user-response.dto.ts';
import { BaseController } from '../shared/controllers/base.controller.ts';
import { UuidParamsSchema } from '../shared/schemas/uuid.validator.ts';
import type { UserUseCases } from './interfaces/user-use-cases.interface.ts';
import { ChangePasswordSchema } from './schemas/change-password.validator.ts';
import { ChangeUserRoleSchema } from './schemas/change-user-role.validator.ts';
import { CreateUserSchema } from './schemas/create-user.validator.ts';
import { GetUsersQuerySchema } from './schemas/get-users.validator.ts';
import { UpdateUserSchema } from './schemas/update-user.validator.ts';

export class UsersController extends BaseController {
  constructor(private readonly useCases: UserUseCases) {
    super();
  }

  getUsers = async (req: Request, res: Response) => {
    const query = GetUsersQuerySchema.parse(req.query);
    const page = await this.useCases.getUsers.execute(query);

    res.status(200).json(PaginationResponseDto.fromPage(page, query, UserResponseDto.fromEntity));
  };

  getUser = async (req: Request, res: Response) => {
    const { id } = UuidParamsSchema.parse(req.params);
    const user = await this.useCases.getUser.execute(this.getAuthenticatedUser(req), id);

    res.status(200).json(UserResponseDto.fromEntity(user));
  };

  createUser = async (req: Request, res: Response) => {
    const dto = CreateUserSchema.parse(req.body);
    const user = await this.useCases.createUser.execute(dto);

    res.status(201).json(UserResponseDto.fromEntity(user));
  };

  updateUser = async (req: Request, res: Response) => {
    const { id } = UuidParamsSchema.parse(req.params);
    const dto = UpdateUserSchema.parse(req.body);
    const user = await this.useCases.updateUser.execute(this.getAuthenticatedUser(req), id, dto);

    res.status(200).json(UserResponseDto.fromEntity(user));
  };

  changePassword = async (req: Request, res: Response) => {
    const { id } = UuidParamsSchema.parse(req.params);
    const dto = ChangePasswordSchema.parse(req.body);
    await this.useCases.changePassword.execute(this.getAuthenticatedUser(req), id, dto);

    res.status(200).json({ message: 'Senha alterada com sucesso' });
  };

  updateProfilePicture = async (req: Request, res: Response) => {
    const { id } = UuidParamsSchema.parse(req.params);
    const image = this.getUploadedImage(req);
    const user = await this.useCases.updateProfilePicture.execute(
      this.getAuthenticatedUser(req),
      id,
      image,
    );

    res.status(200).json(UserResponseDto.fromEntity(user));
  };

  changeUserRole = async (req: Request, res: Response) => {
    const { id } = UuidParamsSchema.parse(req.params);
    const dto = ChangeUserRoleSchema.parse(req.body);
    const user = await this.useCases.changeUserRole.execute(
      this.getAuthenticatedUser(req),
      id,
      dto,
    );

    res.status(200).json(UserResponseDto.fromEntity(user));
  };

  deleteUser = async (req: Request, res: Response) => {
    const { id } = UuidParamsSchema.parse(req.params);
    await this.useCases.deleteUser.execute(this.getAuthenticatedUser(req), id);

    res.status(204).end();
  };
}
