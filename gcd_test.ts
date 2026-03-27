import { assertEquals } from "@std/assert";
import { GCD } from "./gcd.ts";

const gcdTests = [
  { a: 1, b: 1, gcd: 1 },
  { a: 1, b: 2, gcd: 1 },
  { a: 2, b: 2, gcd: 2 },
  { a: 3, b: 4, gcd: 1 },
  { a: 6, b: 9, gcd: 3 },
  { a: 81, b: 36, gcd: 9 },
];

Deno.test("greatest common divisor of 8 and 12 is 4", () => {
  // Arrange & Act
  const gcd = GCD.gcdBruteForce(8, 12);
  // Assert
  assertEquals(gcd, 4);
});

Deno.test("greatest common divisor of 100 and 20 is 20", () => {
  // Arrange & Act
  const gcd = GCD.gcdBruteForce(100, 20);
  // Assert
  assertEquals(gcd, 20);
});

Deno.test("greatest common divisor (euclid) of 100 and 20 is 20", () => {
  // Arrange & Act
  const gcd = GCD.gcdEuclid(100, 20);
  // Assert
  assertEquals(gcd, 20);
});

Deno.test("gcdBruteForce Tests", () => {
  for (const { a, b, gcd } of gcdTests) {
    const actual = GCD.gcdBruteForce(a, b);
    assertEquals(actual, gcd);
  }
});

Deno.test("gcdEuclid Tests", () => {
  for (const { a, b, gcd } of gcdTests) {
    const actual = GCD.gcdEuclid(a, b);
    assertEquals(actual, gcd);
  }
});
