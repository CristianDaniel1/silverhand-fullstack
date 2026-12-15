export interface CookieConfig {
  isSecure: boolean;
  /** Path that receives the refresh token: only the auth endpoints need it. */
  refreshPath: string;
}
