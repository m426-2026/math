/**
 * Grösster Gemeinsamer Teiler (Brute Force)
 * Prüft systematisch alle Zahlen von min(a,b) bis 1
 */
export function gcdBruteForce(a: number, b: number): number {
  const min = Math.min(a, b);
  for (let i = min; i >= 1; i--) {
    if (a % i === 0 && b % i === 0) {
      return i;
    }
  }
  return 1;
}

/**
 * Grösster Gemeinsamer Teiler (Euklid-Algorithmus)
 * Rekursive Implementation: c = max(a,b) - min(a,b)
 */
export function gcdEuclid(a: number, b: number): number {
  if (a === b) {
    return a;
  }
  const min = Math.min(a, b);
  const max = Math.max(a, b);
  return gcdEuclid(min, max - min);
}
