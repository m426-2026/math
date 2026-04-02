import { assertEquals } from "@std/assert";
import { gcdBruteForce, gcdEuclid } from "./gcd.ts";

Deno.test("gcdBruteForce(1, 1) = 1", () => {
  assertEquals(gcdBruteForce(1, 1), 1);
});

Deno.test("gcdBruteForce mit mehreren Werten", () => {
  assertEquals(gcdBruteForce(1, 2), 1);
  assertEquals(gcdBruteForce(2, 2), 2);
  assertEquals(gcdBruteForce(3, 4), 1);
  assertEquals(gcdBruteForce(6, 9), 3);
  assertEquals(gcdBruteForce(81, 36), 9);
});

Deno.test("gcdEuclid(1, 1) = 1", () => {
  assertEquals(gcdEuclid(1, 1), 1);
});

Deno.test("gcdEuclid mit mehreren Werten", () => {
  assertEquals(gcdEuclid(1, 2), 1);
  assertEquals(gcdEuclid(2, 2), 2);
  assertEquals(gcdEuclid(3, 4), 1);
  assertEquals(gcdEuclid(6, 9), 3);
  assertEquals(gcdEuclid(81, 36), 9);
});