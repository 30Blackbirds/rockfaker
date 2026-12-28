/** A whole number of at least `least`, or an error that names the argument. */
export function wholeNumber(value: number, name: string, least = 0): number {
  if (!Number.isInteger(value) || value < least) throw new Error(`Off beat: ${name} must be a whole number from ${least}`);
  return value;
}
