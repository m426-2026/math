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


Deno.test("5/5 * 5/5 is 25/25 (1/1)", () => {
  // Arrange
  const fraction = new Fraction(5, 5);

  // Act
 fraction.multiply(fraction);

  // Assert
  assertEquals(fraction.toString(), "25/25");
});

Deno.test("2/4 - 1/4 = 1/4", () => {
  // Arrange
  const left = new Fraction(2, 4);
  const right = new Fraction(1, 4);

  // Act
  left.subtract(right);

  // Assert
  assertEquals(left.toFloat(0.01), 0.25);
});

Deno.test("5/8 / 3/4 = 5/6", () => {
  // Arrange
  const left = new Fraction(5, 8);
  const right = new Fraction(3, 4);

  // Act
  left.divide(right);

  // Assert
  assertEquals(left.toFloat(0.01), 0.83);
});

Deno.test("1/1 remains 1/1", () => {
  // Arrange
  const fraction = new Fraction(1, 1);

  // Act
  fraction.cancel();

  // Assert
  assertEquals(fraction.toString(), "1/1");
});

Deno.test("2/4 becomes 1/2", () => {
  // Arrange
  const fraction = new Fraction(2, 4);

  // Act
  fraction.cancel();

  // Assert
  assertEquals(fraction.toString(), "1/2");
});