import { assertEquals } from "@std/assert";
import { gcdBruteForce, gcdEuklid} from "./gcd.ts";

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

const gcdTests = [
  { a: 1, b: 1, gcd: 1 },
  { a: 1, b: 2, gcd: 1 },
  { a: 2, b: 2, gcd: 2 },
  { a: 3, b: 4, gcd: 1 },
  { a: 6, b: 9, gcd: 3 },
  { a: 81, b: 36, gcd: 9 },
];

Deno.test("gcdEuklid", () => {
  for (const { a, b, gcd } of gcdTests) {
  const actual = gcdEuklid(a, b);
  assertEquals(actual, gcd);
}
});