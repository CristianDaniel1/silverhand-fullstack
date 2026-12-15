export interface ResetPasswordDto {
  /** Token received in the e-mailed link. */
  token: string;
  newPassword: string;
}
