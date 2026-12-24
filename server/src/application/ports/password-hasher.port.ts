export abstract class PasswordHasher {
  abstract hash(password: string): Promise<string>;
  /**
   * Without a hash (unknown account) the answer is false, after the same work as a real
   * comparison: the response time does not reveal which accounts exist.
   */
  abstract compare(password: string, passwordHash?: string): Promise<boolean>;
}
