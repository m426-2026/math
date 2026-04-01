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

Deno.test("2/3 - 1/3 = 1/3 is roughly 0.33", () => {
  // Arrange
  const left = new Fraction(2, 3);
  const right = new Fraction(1, 3);

  // Act
  left.subtract(right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.33);
});

Deno.test("3/7 * 1/3 = 3/21 = 1/7 is roughly 0.14", () => {
  // Arrange
  const left = new Fraction(3, 7);
  const right = new Fraction(1, 3);

  // Act
  left.multiply(right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.14);
});

Deno.test("3/8 : 1/2 = 6/8 = 3/4 is 0.75", () => {
  // Arrange
  const left = new Fraction(3, 8);
  const right = new Fraction(1, 2);

  // Act
  left.divide(right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.75);
});

Deno.test("3/8 : 1/2 = 6/8 = 3/4 is 0.75", () => {
  // Arrange
  const left = new Fraction(3, 8);
  const right = new Fraction(1, 2);

  // Act
  left.divide(right);

  // Assert
  assertAlmostEquals(left.toFloat(0.01), 0.75);
});

Deno.test("return 3/4 as a string", () => {
  // Arrange
  const fraction = new Fraction(3, 4);

  // Act
  const fractionAsAString: string = fraction.toString();

  // Assert
  assertEquals(fractionAsAString, "3/4");
});

Deno.test("successfully parse 3/4 to a fraction object", () => {
  // Arrange
  const goalFraction = new Fraction(3, 4);
  const fractionString = "3/4"

  // Act
  const fraction: Fraction = Fraction.parse(fractionString);

  // Assert
  assertEquals(fraction, goalFraction);
});

Deno.test("successfully parse 3/4 to a fraction object", () => {
  // Arrange
  const goalFraction = new Fraction(3, 4);
  const fractionString = "3/4"

  // Act
  const fraction: Fraction = Fraction.parse(fractionString);

  // Assert
  assertEquals(fraction, goalFraction);
});

Deno.test("throw error for a longer string then 2", () => {
  // Arrange
  const fractionString = "3/4 + 3/2"

  // Assert
  assertThrows(() => {Fraction.parse(fractionString);}, "illegal syntax: \"[numerator]/[denominator]\" required");
});

Deno.test("throw error for not a number", () => {
  // Arrange
  const fractionString = "b/4";

  // Assert
  assertThrows(
      () => { Fraction.parse(fractionString); },
      "non-numeric numerator/denominator"
  );
});

Deno.test("throw error for zero denominator in constructor", () => {
  // Assert
  assertThrows(
      () => { new Fraction(3, 0); },
      Error,
      "denominator must not be zero",
  );
});

Deno.test("throw error when dividing by zero fraction", () => {
  // Arrange
  const left = new Fraction(1, 2);
  const right = new Fraction(0, 1);

  // Assert
  assertThrows(
      () => { left.divide(right); },
      Error,
      "cannot divide by zero",
  );
});

Deno.test("4/8 should cancel to 1/2", () => {
  // Arrange
  const fraction = new Fraction(4, 8);

  // Assert
  assertEquals(fraction.numerator, 1);
  assertEquals(fraction.denominator, 2);
});

Deno.test("3/7 should cancel to 3/7", () => {
  // Arrange
  const fraction = new Fraction(3, 7);

  // Assert
  assertEquals(fraction.numerator, 3);
  assertEquals(fraction.denominator, 7);
});

Deno.test("6/9 should cancel to 2/3", () => {
  // Arrange
  const fraction = new Fraction(6, 9);

  // Assert
  assertEquals(fraction.numerator, 2);
  assertEquals(fraction.denominator, 3);
});

Deno.test("1/4 + 1/4 = 2/4 should cancel to 1/2", () => {
  // Arrange
  const left = new Fraction(1, 4);
  const right = new Fraction(1, 4);

  //Act
  left.add(right);

  //Assert
  assertEquals(left.numerator, 1);
  assertEquals(left.denominator, 2);
});

Deno.test("5/6 - 1/6 = 4/6 should cancel to 2/3", () => {
  //Arrange
  const left = new Fraction(5, 6);
  const right = new Fraction(1, 6);

  //Act
  left.subtract(right);

  //Assert
  assertEquals(left.numerator, 2);
  assertEquals(left.denominator, 3);
});

Deno.test("2/3 * 3/4 = 6/12 should cancel to 1/2", () => {
  // Arrange
  const left = new Fraction(2, 3);
  const right = new Fraction(3, 4);

  //Act
  left.multiply(right);

  //Assert
  assertEquals(left.numerator, 1);
  assertEquals(left.denominator, 2);
});

Deno.test("2/3 / 4/3 = 6/12 should cancel to 1/2", () => {
  //Arrange
  const left = new Fraction(2, 3);
  const right = new Fraction(4, 3);
  //Act
  left.divide(right);

  //Assert
  assertEquals(left.numerator, 1);
  assertEquals(left.denominator, 2);
});

Deno.test("fraction parse 6/7 is automatically cancelled to 2/3", () => {
  //Arrange
  const fraction = Fraction.parse("6/9");

  //Assert
  assertEquals(fraction.numerator, 2);
  assertEquals(fraction.denominator, 3);
});