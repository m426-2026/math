import { assertAlmostEquals, assertEquals } from "@std/assert";
import { gcdBruteForce } from "./gcd.ts";
import { gcdEuclid } from "./gcd.ts";

// Aufgabe 1: Groesster Gemeinsamer Teiler (Brute Force)
Deno.test("Trivialer Test (1, 1)", () => {
  assertEquals(gcdBruteForce(1, 1), 1);
});

Deno.test("Teilen Test (10, 5)", () => {
  assertEquals(gcdBruteForce(10, 5), 5);
});

// Aufgabe 3: Groesster Gemeinsamer Teiler (Euklid-Algorithmus) Variante: Table-Driven Tests
const gcdTests = [
  { a: 1, b: 1, gcd: 1 },
  { a: 1, b: 2, gcd: 1 },
  { a: 2, b: 2, gcd: 2 },
  { a: 3, b: 4, gcd: 1 },
  { a: 6, b: 9, gcd: 3 },
  { a: 81, b: 36, gcd: 9 },
];

Deno.test("Table-Driven Tests für gcdEuclid", () => {
  for (const { a, b, gcd } of gcdTests) {
    const result = gcdEuclid(a, b);
    assertEquals(result, gcd, `Fehler bei Eingabe: ${a}, ${b}`);
  }
});
