import { gcd } from "./gcd.ts";
import { roundTo } from "./utils.ts";

export class Fraction {
  private denominator: number;
  constructor(
    private numerator: number,
    denominator: number,
  ) {
    if (denominator === 0) {
      throw new Error("denominator cannot be zero");
    }
    this.denominator = denominator;
    const gcdValue = gcd.gcdEuclid(numerator, denominator);
    this.numerator = numerator / gcdValue;
    this.denominator = denominator / gcdValue;
  }

  public static add(main: Fraction, other: Fraction) {
    const newNumerator =
      main.numerator * other.denominator + other.numerator * main.denominator;
    const newDenominator = main.denominator * other.denominator;
    main.numerator = newNumerator;
    main.denominator = newDenominator;
  }

  public static subtract(main: Fraction, other: Fraction) {
    const newNumerator =
      main.numerator * other.denominator - other.numerator * main.denominator;
    const newDenominator = main.denominator * other.denominator;
    main.numerator = newNumerator;
    main.denominator = newDenominator;
  }

  public static multiply(main: Fraction, other: Fraction) {
    const newNumerator = main.numerator * other.numerator;
    const newDenominator = main.denominator * other.denominator;
    main.numerator = newNumerator;
    main.denominator = newDenominator;
  }

  public static divide(main: Fraction, other: Fraction) {
    const newNumerator = main.numerator * other.denominator;
    const newDenominator = main.denominator * other.numerator;
    main.numerator = newNumerator;
    main.denominator = newDenominator;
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
    return new Fraction(numerator, denominator);
  }

  public static cancel(fraction: Fraction): Fraction {
    const gcdValue = gcd.gcdEuclid(fraction.numerator, fraction.denominator);
    return new Fraction(
      fraction.numerator / gcdValue,
      fraction.denominator / gcdValue,
    );
  }
}
