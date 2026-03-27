import { assertAlmostEquals, assertEquals, assertThrows } from "@std/assert";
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
  Fraction.add(left, right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.67);
});

Deno.test("1/2 - 1/4 = 1/4 is roughly 0.25", () => {
  // Arrange
  const left = new Fraction(1, 2);
  const right = new Fraction(1, 4);

  // Act
  Fraction.subtract(left, right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.25);
});

Deno.test("1/2 * 2/3 = 1/3 is roughly 0.33", () => {
  // Arrange
  const left = new Fraction(1, 2);
  const right = new Fraction(2, 3);

  // Act
  Fraction.multiply(left,right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.33);
});

Deno.test("1/2 : 2/3 = 3/4 is roughly 0.75", () => {
  // Arrange
  const left = new Fraction(1, 2);
  const right = new Fraction(2, 3);

  // Act
  Fraction.divide(left, right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.75);
});

Deno.test("fraction of 1/2 print test", () => {
  // Arrange
  const fraction = new Fraction(1, 2);

  // Act
  const strFraction = fraction.toString();

  // Assert
  assertEquals(strFraction, "1/2");
});

Deno.test("fraction parse test correct", () => {
  // Arrange
  const fractionStr = "1/4";

  // Act
  const fraction = Fraction.parse(fractionStr);

  // Assert
  assertEquals(fraction, new Fraction(1, 4));
});

Deno.test("fraction parse test too many slashes", () => {
  // Arrange
  const fractionStr = "1/4/5";
  // Act
  // Assert
  assertThrows(() => Fraction.parse(fractionStr), "Invalid fraction format");
});

Deno.test("fraction parse test one invalid value", () => {
  // Arrange
  const fractionStr = "1/a";
  // Act
  // Assert
  assertThrows(() => Fraction.parse(fractionStr), "Invalid fraction value");
});

Deno.test("fraction create test invalid denominator", () => {
  // Arrange
  // Act
  // Assert
  assertThrows(() => new Fraction(1, 0), "denominator cannot be zero");
});