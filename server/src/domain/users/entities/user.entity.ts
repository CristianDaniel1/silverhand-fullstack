import { CustomError } from '../../shared/errors/custom.error.ts';
import type { Role } from '../constants/role.constants.ts';
import type { UserProps } from '../interfaces/user-props.interface.ts';

export class UserEntity {
  public readonly id: string;
  public readonly name: string;
  public readonly email: string;
  public readonly cpf: string;
  public readonly phoneNumber: string | null;
  /** Password hash; never the plain password. */
  public readonly password: string;
  public readonly zipCode: string;
  public readonly address: string;
  public readonly profilePic: string | null;
  public readonly role: Role;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;

  constructor(props: UserProps) {
    this.id = props.id;
    this.name = props.name;
    this.email = props.email;
    this.cpf = props.cpf;
    this.phoneNumber = props.phoneNumber;
    this.password = props.password;
    this.zipCode = props.zipCode;
    this.address = props.address;
    this.profilePic = props.profilePic;
    this.role = props.role;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  get isAdmin(): boolean {
    return this.role === 'ADMIN_ROLE';
  }

  /**
   * Allows an action on a user's resource only to that user or an admin.
   *
   * @param ownerId - Id of the user who owns the resource.
   */
  assertCanManage(ownerId: string) {
    if (this.id !== ownerId && !this.isAdmin) throw CustomError.forbidden();
  }
}
