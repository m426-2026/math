import { assertEquals } from "@std/assert";
import { gcdBruteForce, gcdEuclid } from "./gcd.ts";

Deno.test("gcd of 48 and 18 is 6", () => {
    // Given
    const a = 48;
    const b = 18;
    // When
    const actual = gcdBruteForce(a, b);
    // Then
    assertEquals(actual, 6);
});

Deno.test("gcd of 48 and 18 is 6 (Euclid)", () => {
    // Given
    const a = 48;
    const b = 18;
    // When
    const actual = gcdEuclid(a, b);
    // Then
    assertEquals(actual, 6);
});
