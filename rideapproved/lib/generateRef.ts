/**
 * Generates a random 11-digit numeric reference string.
 */
export function generateRef(): string {
  return Math.floor(10000000000 + Math.random() * 90000000000).toString();
}
