export class GCD {
  public static gcdBruteForce(a: number, b: number) {
    let start = 0;
    if (a >= b) {
      start = b;
    } else {
      start = a;
    }

    for (let i = start; i >= 1; i--) {
      if (a % i === 0 && b % i === 0) {
        return i;
      }
    }
    return 1;
  }

  public static gcdEuclid(a: number, b: number) {
    let c = Math.max(a, b) - Math.min(a, b);
    while (a !== b) {
      a = Math.min(a, b);
      b = c;
      c = Math.max(a, b) - Math.min(a, b);
    }
    return a;
  }
}
