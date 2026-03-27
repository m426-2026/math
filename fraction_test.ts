import { assertAlmostEquals, assertEquals } from "@std/assert";
import { Fraction } from "./fraction.ts";
import { assertThrows } from "@std/assert/throws";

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

Deno.test("2/3 - 2/6 = 1/3 is roughly 0.33", () => {
  // Arrange
  const left = new Fraction(2, 3);
  const right = new Fraction(2, 6);

  // Act
  left.subtract(right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.33);
});

Deno.test("1/3 * 1/6 = 1/18 is roughly 0.05", () => {
  // Arrange
  const left = new Fraction(1, 3);
  const right = new Fraction(1, 6);

  // Act
  left.multiply(right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.06);
});

Deno.test("2/3 / 1/6 = 13/3 is 4", () => {
  // Arrange
  const left = new Fraction(2, 3);
  const right = new Fraction(1, 6);

  // Act
  left.divide(right);

  // Assert
  assertEquals(left.toFloat(0.01), 4);
});

Deno.test("toString gives correct response with 1/3", () => {
  // Arrange
  const fraction = new Fraction(1, 3);

  // Act
  const fractionString = fraction.toString();

  // Assert
  assertEquals(fractionString, "1/3");
});

Deno.test("Parse works with correct syntax", () => {
  // Arrange
  const stringToParse = "1/3";

  // Act
  const fraction: Fraction = Fraction.parse(stringToParse);

  // Assert
  assertEquals(fraction, new Fraction(1, 3));
});

Deno.test("Fails when no /", () => {
  // Arrange
  const stringToParse = "13";

  // Act & Assert
  assertThrows(() => {
    Fraction.parse(stringToParse);
  });
});

Deno.test("Fails when no number but has /", () => {
  // Arrange
  const stringToParse = "abascowadijawodij/awoidjaowidjoawi";

  // Act & Assert
  assertThrows(() => {
    Fraction.parse(stringToParse);
  });
});

Deno.test("Cancel works and shortens the fraction with 8 and 12", () => {
  // Arrange
  const fraction = new Fraction(8, 12);

  // Act
  fraction.cancel();

  // Assert
  assertEquals(fraction, new Fraction(2, 3));
});
