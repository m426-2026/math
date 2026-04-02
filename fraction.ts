import { roundTo } from "./utils.ts";
import { Gcd } from "./gcd.ts";

export class Fraction {
  constructor(
    private numerator: number,
    private denominator: number,
  ) 
  {
if (denominator === 0) {
      throw new Error("Denominator cannot be zero.");
  }
}

  public cancel()
  {
    const gcd = Gcd.gcdEuclid(this.numerator, this.denominator)
    this.numerator = this.numerator / gcd;
    this.denominator = this.denominator / gcd;
  }

  public add(other: Fraction) {
    const newNumerator =
      this.numerator * other.denominator + other.numerator * this.denominator;
    const newDenominator = this.denominator * other.denominator;
    const gcd = Gcd.gcdEuclid(newNumerator, newDenominator);
    this.numerator = newNumerator / gcd;
    this.denominator = newDenominator / gcd;
  }

  public subtract(other: Fraction) {
    const newNumerator =
      this.numerator * other.denominator - other.numerator * this.denominator;
    const newDenominator = this.denominator * other.denominator;
    const gcd = Gcd.gcdEuclid(newNumerator, newDenominator);
    this.numerator = newNumerator / gcd;
    this.denominator = newDenominator / gcd;
  }

  public multiply(other: Fraction) {
    const newNumerator = this.numerator * other.numerator;
    const newDenominator = this.denominator * other.denominator;
    const gcd = Gcd.gcdEuclid(newNumerator, newDenominator);
    this.numerator = newNumerator / gcd;
    this.denominator = newDenominator / gcd;
  }

  public divide(other: Fraction) {
    if (other.numerator === 0) {
      throw new Error("New Denominator cannot be zero.");
    }
    const newNumerator = this.numerator * other.denominator;
    const newDenominator = this.denominator * other.numerator;
    const gcd = Gcd.gcdEuclid(newNumerator, newDenominator);
    this.numerator = newNumerator / gcd;
    this.denominator = newDenominator / gcd;
  }

  public toFloat(precision: number): number {
    return roundTo(this.numerator / this.denominator, precision);
  }

  public toString(): string {
    return `${this.numerator}/${this.denominator}`;
  }

  public static parse(expression: string): Fraction {
    const parts = expression.split("/");
    if (parts.length != 2) {
      throw new Error(`illegal syntax: "[numerator]/[denominator]" required`);
    }
    const numerator = Number.parseInt(parts[0].trim());
    const denominator = Number.parseFloat(parts[1].trim());
    if (Number.isNaN(numerator) || Number.isNaN(denominator)) {
      throw new Error(`non-numeric numerator/denominator`);
    }
    const gcd = Gcd.gcdEuclid(numerator, denominator);
    return new Fraction(numerator / gcd, denominator / gcd);
  }
}
