import { assertAlmostEquals, assertEquals, assertThrows } from "@std/assert";
import { Fraction } from "./fraction.ts";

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

Deno.test("1/3 + 1/3 = 2/3", () => {
  const left = new Fraction(1, 3);
  const right = new Fraction(1, 3);

  left.add(right);

  assertEquals(left.toString(), "2/3");
});

Deno.test("3/4 - 1/4 = 1/2", () => {
  const left = new Fraction(3, 4);
  const right = new Fraction(1, 4);

  left.subtract(right);

  assertEquals(left.toString(), "1/2");
});

Deno.test("2/3 * 3/4 = 1/2", () => {
  const left = new Fraction(2, 3);
  const right = new Fraction(3, 4);

  left.multiply(right);

  assertEquals(left.toString(), "1/2");
});

Deno.test("1/2 / 1/3 = 3/2", () => {
  const left = new Fraction(1, 2);
  const right = new Fraction(1, 3);

  left.divide(right);

  assertEquals(left.toString(), "3/2");
});

Deno.test("toString gives correct format", () => {
  const fraction = new Fraction(3, 4);

  assertEquals(fraction.toString(), "3/4");
});

Deno.test("parse valid fraction", () => {
  const fraction = Fraction.parse("5 / 6");

  assertAlmostEquals(fraction.toFloat(0.01), 0.83);
});

Deno.test("4/8 wird automatisch zu 1/2 gekuerzt", () => {
  const fraction = new Fraction(4, 8);

  assertEquals(fraction.toString(), "1/2");
});

Deno.test("6/9 wird automatisch zu 2/3 gekuerzt", () => {
  const fraction = new Fraction(6, 9);

  assertEquals(fraction.toString(), "2/3");
});

Deno.test("parse 10/4 wird zu 5/2 gekuerzt", () => {
  const fraction = Fraction.parse("10 / 4");

  assertEquals(fraction.toString(), "5/2");
});

Deno.test("cancel kuerzt 12/8 zu 3/2", () => {
  const fraction = new Fraction(12, 8);

  assertEquals(fraction.toString(), "3/2");
});

Deno.test("1/3 + 2/6 = 2/3 gekuerzt", () => {
  const left = new Fraction(1, 3);
  const right = new Fraction(2, 6);

  left.add(right);

  assertEquals(left.toString(), "2/3");
});

Deno.test("throws error when creating fraction with denominator 0", () => {
  assertThrows(() => {
    new Fraction(3, 0);
  });
});

Deno.test("throws error when parsing 3/0", () => {
  assertThrows(() => {
    Fraction.parse("3 / 0");
  });
});

Deno.test("throws error on invalid syntax", () => {
  assertThrows(() => {
    Fraction.parse("3-4");
  });
});

Deno.test("throws error on non-numeric values", () => {
  assertThrows(() => {
    Fraction.parse("abc / def");
  });
});
