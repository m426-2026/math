import { assertEquals } from "@std/assert";
import { gcdBruteForce, gcdEuclid } from "./gcd.ts";

Deno.test("gcdBruteForce of 12 and 8 is 4", () => {
  // Arrange
  const a = 12;
  const b = 8;
  // Act
  const result = gcdBruteForce(a, b);
  // Assert
  assertEquals(result, 4);
});

Deno.test("gcdBruteForce of 6 and 9 is 3", () => {
  // Arrange
  const a = 6;
  const b = 9;
  // Act
  const result = gcdBruteForce(a, b);
  // Assert
  assertEquals(result, 3);
});