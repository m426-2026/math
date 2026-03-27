export class gcd {
  public static gcdBruteForce(a: number, b: number): number {
    let gcd = 1;
    const min = Math.min(a, b);
    for (let i = 1; i <= min; i++) {
      if (a % i === 0 && b % i === 0) {
        gcd = i;
      }
    }
    return gcd;
  }
  public static gcdEuclid(a: number, b: number): number {
    const c = Math.max(a, b) - Math.min(a, b);
    if (a === b) {
      return a;
    }
    return gcd.gcdEuclid(Math.min(a, b), c);
  }
}
