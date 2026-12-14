export class UpdateUserDto {
  private constructor(
    public readonly id: string,
    public readonly name?: string,
    public readonly email?: string,
    public readonly cpf?: string,
    public readonly password?: string,
    public readonly zipCode?: string,
    public readonly address?: string,
    public readonly phoneNumber?: string,
    public readonly profilePic?: string,
  ) {}

  get values() {
    const obj = {
      id: this.id,
      name: this.name,
      email: this.email,
      cpf: this.cpf,
      password: this.password,
      zipCode: this.zipCode,
      address: this.address,
      phoneNumber: this.phoneNumber,
      profilePic: this.profilePic,
    };

    return Object.fromEntries(
      Object.entries(obj).filter(([_, v]) => v !== undefined && v !== null),
    );
  }

  // `role` is deliberately not accepted: role changes need a dedicated admin flow.
  static create(props: { [key: string]: any }): UpdateUserDto {
    return new UpdateUserDto(
      props.id,
      props.name,
      props.email,
      props.cpf,
      props.password,
      props.zipCode,
      props.address,
      props.phoneNumber,
      props.profilePic,
    );
  }
}
