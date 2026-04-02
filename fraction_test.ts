import { assertAlmostEquals, assertEquals } from "@std/assert";
import { Fraction } from "./fraction.ts";

Deno.test("2/4 wird zu 1/2 gekürzt", () => {
  const fraction = new Fraction(2, 4);

  fraction.cancel();

  assertEquals(fraction.toString(), "1/2");
});

Deno.test("fraction of 1/1 is 1.0", () => {
  const fraction = new Fraction(1, 1);
  const float = fraction.toFloat(0.1);
  assertEquals(float, 1.0);
});

Deno.test("fraction of 2/3 is roughly 0.67", () => {
  const fraction = new Fraction(2, 3);
  const float = fraction.toFloat(0.01);
  assertAlmostEquals(float, 0.67);
});

Deno.test("1/3 + 2/6 = 2/3 is roughly 0.67", () => {
  const left = new Fraction(1, 3);
  const right = new Fraction(2, 6);

  left.add(right);

  assertAlmostEquals(left.toFloat(0.01), 0.67);
});

Deno.test("2/4 wird automatisch zu 1/2", () => {
  const fraction = new Fraction(2, 4);

  assertEquals(fraction.toString(), "1/2");
});

Deno.test("1/2 + 1/2 wird zu 1/1 gekürzt", () => {
  const left = new Fraction(1, 2);
  const right = new Fraction(1, 2);

  left.add(right);

  assertEquals(left.toString(), "1/1");
});

Deno.test("2/3 * 3/4 wird zu 1/2 gekürzt", () => {
  const left = new Fraction(2, 3);
  const right = new Fraction(3, 4);

  left.multiply(right);

  assertEquals(left.toString(), "1/2");
});