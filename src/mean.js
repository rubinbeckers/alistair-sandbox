// mean.js: the arithmetic mean of a list of numbers.
// Tiny implementation exercised by the fixture's two tagged scenarios.

export function computeMean(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    // An empty list has no mean.
    throw new Error("computeMean requires a non-empty array");
  }
  const sum = numbers.reduce((a, b) => a + b, 0);
  return sum / numbers.length;
}
