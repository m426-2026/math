import { assertEquals } from "@std/assert";
import { gcdBruteForce, gcdEuclid } from "./gcd.ts";

// Table-Driven Tests für gcdBruteForce
const gcdTests = [
  { a: 1, b: 1, gcd: 1 },
  { a: 1, b: 2, gcd: 1 },
  { a: 2, b: 2, gcd: 2 },
  { a: 3, b: 4, gcd: 1 },
  { a: 6, b: 9, gcd: 3 },
  { a: 81, b: 36, gcd: 9 },
  { a: 12, b: 18, gcd: 6 },
  { a: 18, b: 27, gcd: 9 },
  { a: 100, b: 25, gcd: 25 },
  { a: 17, b: 13, gcd: 1 }, // Primzahlen
];

Deno.test("gcdBruteForce with table-driven tests", () => {
  for (const { a, b, gcd } of gcdTests) {
    const actual = gcdBruteForce(a, b);
    assertEquals(
      actual,
      gcd,
      `gcdBruteForce(${a}, ${b}) = ${actual}, expected ${gcd}`,
    );
  }
});

Deno.test("gcdEuclid with table-driven tests", () => {
  for (const { a, b, gcd } of gcdTests) {
    const actual = gcdEuclid(a, b);
    assertEquals(
      actual,
      gcd,
      `gcdEuclid(${a}, ${b}) = ${actual}, expected ${gcd}`,
    );
  }
});

Deno.test("gcdBruteForce and gcdEuclid give same result", () => {
  for (const { a, b } of gcdTests) {
    const brute = gcdBruteForce(a, b);
    const euclid = gcdEuclid(a, b);
    assertEquals(
      brute,
      euclid,
      `gcdBruteForce(${a}, ${b}) = ${brute} != gcdEuclid(${a}, ${b}) = ${euclid}`,
    );
  }
});
