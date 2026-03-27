import { roundTo } from "./utils.ts";
import { Fraction } from "./fraction.ts";

export function gcdBruteForce(a: number, b: number): number {
  const startValue = Math.min(a, b);

  for (let i = startValue; i >= 1; i--) {
    if (a % i === 0 && b % i === 0) {
      return i;
    }
  }

  return 1;
}

export function gcdEuclid(a: number, b: number): number {
  if (a === b) {
    return a;
  }

  const bigger = Math.max(a, b);
  const smaller = Math.min(a, b);
  const c = bigger - smaller;

  return gcdEuclid(smaller, c); 
}