// Aufgabe 01
export function gcdBruteForce(a: number, b: number): number {
  if (a === b) {
    return a;
  }

  const max = Math.min(a / 2, b / 2);

  for (let i = Math.floor(max); i >= 1; i--) {
    if (a % i === 0 && b % i === 0) {
      return i;
    }
  }

  return 1;
}

// Aufgabe 02
// export class Fraction {
//   numerator: number;
//   denominator: number;

//   constructor(numerator: number, denominator: number) {
//     this.numerator = numerator;
//     this.denominator = denominator;
//   }

//   cancel(): Fraction {
//     const gcd = gcdBruteForce(this.numerator, this.denominator);

//     this.numerator /= gcd;
//     this.denominator /= gcd;

//     return this;
//   }
// }

// Aufgabe 03
export function gcdEuclid(a: number, b: number): number {
  if (a === b) return a;

  if (a > b) {
    return gcdEuclid(a - b, b);
  }

  return gcdEuclid(a, b - a);
}

// Aufgabe 04
export class Fraction {
  numerator: number;
  denominator: number;

  constructor(numerator: number, denominator: number) {
    if (denominator === 0) {
      throw new Error("Denominator cannot be 0");
    }

    const gcd = gcdEuclid(Math.abs(numerator), Math.abs(denominator));

    this.numerator = numerator / gcd;
    this.denominator = denominator / gcd;
  }

  cancel(): Fraction {
    return this;
  }
}