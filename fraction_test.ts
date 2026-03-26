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
  left.add(right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.67);
});


Deno.test("1/2 - 1/4 = 1/4 is roughly 0.25", () => {
  // Arrange
  const left = new Fraction(1, 2);
  const right = new Fraction(1, 4);

  // Act
  left.subtract(right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.25);
});

Deno.test("1/2 * 1/4 = 1/8 is roughly 0.125", () => {
  // Arrange
  const left = new Fraction(1, 2);
  const right = new Fraction(1, 4);

  // Act
  left.multiply(right);

  // Assert
  assertAlmostEquals(left.toFloat(0.001), 0.125);
});

Deno.test("1/2 / 1/4 = 2/1 is roughly 2.0", () => {
  // Arrange
  const left = new Fraction(1, 2);
  const right = new Fraction(1, 4);

  // Act
  left.divide(right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 2.0);
});

Deno.test("tofloat of 1/3 with precision 0.001 is 0.333", () => {
  // Arrange
  const fraction = new Fraction(1, 3);

  // Act
  const float = fraction.toFloat(0.001);

  // Assert
  assertAlmostEquals(float, 0.333);
});

Deno.test("toString of 1/3 is '1/3'", () => {
  // Arrange
  const fraction = new Fraction(1, 3);

  // Act
  const str = fraction.toString();

  // Assert
  assertEquals(str, "1/3");
});

Deno.test("parse '1/3' is a fraction of 1/3", () => {
  // Arrange

  // Act
  const fraction = Fraction.parse("1/3");

  // Assert
  assertAlmostEquals(fraction.toFloat(0.001), 0.333);
});

Deno.test("parse throws error for invalid syntax without slash", () => {
  // Arrange

  // Act & Assert
  assertThrows(
    () => Fraction.parse("123"),
    Error,
    'illegal syntax: "[numerator]/[denominator]" required',
  );
});

Deno.test("parse throws error for too many slashes", () => {
  // Arrange

  // Act & Assert
  assertThrows(
    () => Fraction.parse("1/2/3"),
    Error,
    'illegal syntax: "[numerator]/[denominator]" required',
  );
});

Deno.test("parse throws error for non-numeric numerator", () => {
  // Arrange

  // Act & Assert
  assertThrows(
    () => Fraction.parse("a/3"),
    Error,
    "non-numeric numerator/denominator",
  );
});

Deno.test("parse throws error for non-numeric denominator", () => {
  // Arrange

  // Act & Assert
  assertThrows(
    () => Fraction.parse("1/b"),
    Error,
    "non-numeric numerator/denominator",
  );
});

Deno.test("constructor throws error for zero denominator", () => {
  // Arrange

  // Act & Assert
  assertThrows(
    () => new Fraction(3, 0),
    Error,
    "denominator must not be zero",
  );
});

Deno.test("parse throws error for zero denominator", () => {
  // Arrange

  // Act & Assert
  assertThrows(
    () => Fraction.parse("3/0"),
    Error,
    "denominator must not be zero",
  );
});