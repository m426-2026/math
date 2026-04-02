import { assertEquals } from "@std/assert";
import { Gcd } from "./gcd.ts";

const gcdTests = [
  { a: 1, b: 1, gcd: 1 },
  { a: 1, b: 2, gcd: 1 },
  { a: 2, b: 2, gcd: 2 },
  { a: 3, b: 4, gcd: 1 },
  { a: 6, b: 9, gcd: 3 },
  { a: 81, b: 36, gcd: 9 },
];

Deno.test("gcdBruteForce", () => {
    const gcd = new Gcd();
    for (const { a, b, gcd: expected } of gcdTests) {
        const actual = gcd.gcdBruteForce(a, b);
        assertEquals(actual, expected);
    }
});

Deno.test("gcdEuclid", () => {
    const gcd = new Gcd();
    for (const { a, b, gcd: expected } of gcdTests) {
        const actual = gcd.gcdEuclid(a, b);
        assertEquals(actual, expected);
    }
});
