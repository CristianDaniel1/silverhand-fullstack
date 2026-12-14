interface IssueWithInput {
  input?: unknown;
}

/**
 * Builds a Zod error option with distinct messages for a missing value and a wrong type.
 *
 * @param requiredMessage - Message used when the field is absent.
 * @param invalidMessage - Message used when the field has the wrong type.
 */
export const fieldError = (requiredMessage: string, invalidMessage = requiredMessage) => ({
  error: (issue: IssueWithInput) => (issue.input === undefined ? requiredMessage : invalidMessage),
});
