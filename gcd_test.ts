import { assertAlmostEquals, assertEquals } from "@std/assert";
import { Gcd } from "./gcd.ts";

Deno.test("gcd of 1,1 is 1", () => {
    const gcd = new Gcd()

    const actual = gcd.gcdBruteForce(1,1)

    assertEquals(actual, 1);
})

Deno.test("gcd of 4,6 is 2", () => {
    const gcd = new Gcd()

    const actual = gcd.gcdBruteForce(4,6)

    assertEquals(actual, 2);
})


