import { assertEquals } from "@std/assert";
import { gcd } from "./gcd.ts";
import { Fraction } from "./fraction.ts";

Deno.test("gcd of 10 and 50 is 10 (brute force)", () => {
  // Given
  const numberA = 10;
  const numberB = 50;

  // When
  const gcdVal = gcd.gcdBruteForce(numberA, numberB);

  // Then
  assertEquals(gcdVal, 10);
});

Deno.test("3/12 = 1/4", () => {
  // Given
  const fraction = new Fraction(3, 12);

  // When
  const canceled = Fraction.cancel(fraction);

  // Then
  assertEquals(canceled.toString(), new Fraction(1, 4).toString());
});

Deno.test("gcd of 10 and 50 is 10 (euclid)", () => {
  // Given
  const numberA = 10;
  const numberB = 50;

  // When
  const gcdVal = gcd.gcdEuclid(numberA, numberB);

  // Then
  assertEquals(gcdVal, 10);
});

Deno.test("gcd table test (euclid)", () => {
  // Given
  const gcdTests = [
    { a: 1, b: 1, gcd: 1 },
    { a: 1, b: 2, gcd: 1 },
    { a: 2, b: 2, gcd: 2 },
    { a: 3, b: 4, gcd: 1 },
    { a: 6, b: 9, gcd: 3 },
    { a: 81, b: 36, gcd: 9 },
  ];

  // When & Then
  for (const { a, b, gcd: expected } of gcdTests) {
    const actual = gcd.gcdEuclid(a, b);
    assertEquals(actual, expected);
  }
});

Deno.test("gcd table test (brute force)", () => {
  // Given
  const gcdTests = [
    { a: 1, b: 1, gcd: 1 },
    { a: 1, b: 2, gcd: 1 },
    { a: 2, b: 2, gcd: 2 },
    { a: 3, b: 4, gcd: 1 },
    { a: 6, b: 9, gcd: 3 },
    { a: 81, b: 36, gcd: 9 },
  ];

  // When & Then
  for (const { a, b, gcd: expected } of gcdTests) {
    const actual = gcd.gcdBruteForce(a, b);
    assertEquals(actual, expected);
  }
});

Deno.test("Fraction of 3/12 cancel by parse test", () => {
  // Given
  const numberA = 3;
  const numberB = 12;

  // When
  const fraction = Fraction.parse(`${numberA}/${numberB}`);

  // Then
  assertEquals(fraction.toString(), new Fraction(1, 4).toString());
});

Deno.test("Fraction of 3/12 cancel by create test", () => {
  // Given
  const numberA = 3;
  const numberB = 12;

  // When
  const fraction = new Fraction(numberA, numberB);

  // Then
  assertEquals(fraction.toString(), new Fraction(1, 4).toString());
});