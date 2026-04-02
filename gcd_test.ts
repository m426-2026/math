import { assertEquals} from "@std/assert";
import { Gcd } from "./gcd.ts";

Deno.test("gcd of 8 and 2 is 2", () => {

const test =  Gcd.gcdBruteForce(8, 2);
assertEquals(test, 2)

});

Deno.test("gcd of 12 and 9 is 3", () => {

const test =  Gcd.gcdEuclid(12, 9);
assertEquals(test, 3)

});

const gcdTests = [
  { a: 1, b: 1, gcd: 1 },
  { a: 1, b: 2, gcd: 1 },
  { a: 2, b: 2, gcd: 2 },
  { a: 3, b: 4, gcd: 1 },
  { a: 6, b: 9, gcd: 3 },
  { a: 81, b: 36, gcd: 9 },
];

Deno.test("Table driven Tests", () => {
for (const { a, b, gcd } of gcdTests) {
  const actual = Gcd.gcdEuclid(a, b);
  assertEquals(actual, gcd)
}});