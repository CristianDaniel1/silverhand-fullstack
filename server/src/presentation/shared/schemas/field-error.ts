/**
 * Builds the error option of a Zod schema with different messages for missing and wrong values.
 *
 * @param requiredMessage - Message when the field is missing.
 * @param invalidMessage - Message when the field has the wrong type.
 */
export const fieldError = (requiredMessage: string, invalidMessage = requiredMessage) => ({
  error: (issue: { input?: unknown }) =>
    issue.input === undefined ? requiredMessage : invalidMessage,
});
