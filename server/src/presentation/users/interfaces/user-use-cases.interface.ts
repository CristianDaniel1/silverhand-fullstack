import type {
  ChangePasswordUseCase,
  ChangeUserRoleUseCase,
  CreateUserUseCase,
  DeleteUserUseCase,
  GetUserUseCase,
  GetUsersUseCase,
  UpdateProfilePictureUseCase,
  UpdateUserUseCase,
} from '../../../application/users/use-cases/index.ts';

export interface UserUseCases {
  getUsers: GetUsersUseCase;
  getUser: GetUserUseCase;
  createUser: CreateUserUseCase;
  updateUser: UpdateUserUseCase;
  changePassword: ChangePasswordUseCase;
  updateProfilePicture: UpdateProfilePictureUseCase;
  changeUserRole: ChangeUserRoleUseCase;
  deleteUser: DeleteUserUseCase;
}
