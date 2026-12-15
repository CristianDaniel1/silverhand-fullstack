/**
 * First name with the first letter capitalized: "cristian daniel" → "Cristian".
 *
 * @param fullName - Name as registered.
 */
export const firstName = (fullName: string): string => {
  const [first = ''] = fullName.trim().split(' ');
  return first.charAt(0).toUpperCase() + first.slice(1);
};
