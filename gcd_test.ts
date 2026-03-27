import { assertAlmostEquals, assertEquals } from "@std/assert";
import { gcdBruteForce, gcdEuclid } from "./gcd.ts";
import { Fraction } from "./gcd.ts";

// Aufgabe 01
Deno.test("gcdBruteForce basic tests", () => {
  assertEquals(gcdBruteForce(1, 1), 1);
  assertEquals(gcdBruteForce(6, 9), 3);
  assertEquals(gcdBruteForce(8, 12), 4);
});

// Aufgabe 02
Deno.test("Fraction cancel", () => {
  const f1 = new Fraction(1, 1).cancel();
  assertEquals(f1.numerator, 1);
  assertEquals(f1.denominator, 1);

  const f2 = new Fraction(6, 8).cancel();
  assertEquals(f2.numerator, 3);
  assertEquals(f2.denominator, 4);

  const f3 = new Fraction(10, 5).cancel();
  assertEquals(f3.numerator, 2);
  assertEquals(f3.denominator, 1);
});

// Aufgabe 03 (Table-Driven)
Deno.test("gcd tests (table-driven)", () => {
  const gcdTests = [
    { a: 1, b: 1, gcd: 1 },
    { a: 1, b: 2, gcd: 1 },
    { a: 2, b: 2, gcd: 2 },
    { a: 3, b: 4, gcd: 1 },
    { a: 6, b: 9, gcd: 3 },
    { a: 81, b: 36, gcd: 9 },
  ];

  for (const { a, b, gcd } of gcdTests) {
    assertEquals(gcdBruteForce(a, b), gcd);
    assertEquals(gcdEuclid(a, b), gcd);
  }
});

// Aufgabe 04
Deno.test("Fraction kürzt automatisch im Konstruktor", () => {
  const f = new Fraction(6, 8);

  assertEquals(f.numerator, 3);
  assertEquals(f.denominator, 4);
});

Deno.test("Fraction kürzt automatisch bei 10/5", () => {
  const f = new Fraction(10, 5);

  assertEquals(f.numerator, 2);
  assertEquals(f.denominator, 1);
});

Deno.test("Fraction 1/1 bleibt 1/1", () => {
  const f = new Fraction(1, 1);

  assertEquals(f.numerator, 1);
  assertEquals(f.denominator, 1);
});