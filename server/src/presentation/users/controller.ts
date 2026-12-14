import type { Request, Response } from 'express';
import { ControllerHandleError } from '../../shared/errors/handle-custom.error.ts';
import type { UserRepository } from '../../domain/repositories/user.repository.ts';
import { CreateUserDto } from '../../application/users/dtos/create-user.dto.ts';
import { UpdateUserDto } from '../../application/users/dtos/update-user.dto.ts';
import {
  CreateUser,
  GetUser,
  GetUsers,
  UpdateUser,
  DeleteUser,
} from '../../application/users/use-cases/index.ts';

export class UserController extends ControllerHandleError {
  constructor(private readonly userRepository: UserRepository) {
    super();
  }

  public getUsers = async (req: Request, res: Response) => {
    try {
      const users = await new GetUsers(this.userRepository).execute();
      res.json(users);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  };

  public getUserById = async (req: Request, res: Response) => {
    const id = String(req.params.id);
    const loggedUser = req.user;

    try {
      const user = await new GetUser(this.userRepository).execute(id, loggedUser);
      res.json(user);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  };

  public createUser = async (req: Request, res: Response) => {
    const userDto = CreateUserDto.create(req.body);

    try {
      const user = await new CreateUser(this.userRepository).execute(userDto);
      res.status(201).json(user);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  };

  public updateUser = async (req: Request, res: Response) => {
    const id = String(req.params.id);
    const loggedUser = req.user;

    const updatedUserDto = UpdateUserDto.create({
      ...req.body,
      id,
    });

    try {
      const user = await new UpdateUser(this.userRepository).execute(updatedUserDto, loggedUser);
      res.json(user);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  };

  public deleteUser = async (req: Request, res: Response) => {
    const id = String(req.params.id);
    const loggedUser = req.user;

    try {
      const user = await new DeleteUser(this.userRepository).execute(id, loggedUser);
      res.json(user);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  };
}
