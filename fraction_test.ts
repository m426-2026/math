import { assertAlmostEquals, assertEquals } from "@std/assert";
import { Fraction } from "./fraction.ts";

Deno.test("fraction of 1/1 is 1.0", () => {
  // Arrange
  const fraction = new Fraction(1, 1);

  // Act
  const float = fraction.toFloat(0.1);

  // Assert
  assertEquals(float, 1.0);
});

Deno.test("fraction of 2/3 is roughly 0.67", () => {
  // Arrange
  const fraction = new Fraction(2, 3);

  // Act
  const float = fraction.toFloat(0.01);

  // Assert
  assertAlmostEquals(float, 0.67);
});

Deno.test("1/3 + 2/6 = 2/3 is roughly 0.67", () => {
  // Arrange
  const left = new Fraction(1, 3);
  const right = new Fraction(2, 6);

  // Act
  left.add(right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.67);
});

Deno.test("2/3 - 2/6 is roughly 0.33", () => {
  const left = new Fraction(2, 3);
  const right = new Fraction(2, 6);

  left.subtract(right);

  assertAlmostEquals(left.toFloat(0.01), 0.33);
});

Deno.test("2/5 * 3/7 is roughly 0.17", () => {
  const left = new Fraction(2, 5);
  const right = new Fraction(3, 7);

  left.multiply(right);

  assertEquals(left.toFloat(0.01), 0.17);
})

Deno.test("2/9 / 4/7 is roughly 0.39", () => {
  const left = new Fraction(2, 9)
  const right = new Fraction(4, 7);

  left.divide(right);

  assertEquals(left.toFloat(0.01), 0.39);
})

Deno.test("2/3 - 2/6 is 6/18", () => {
  const left = new Fraction(2, 3);
  const right = new Fraction(2, 6);
  left.subtract(right);

  const result = left.toString();

  assertEquals(result, "6/18");
})