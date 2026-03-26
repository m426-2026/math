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

Deno.test("1/3 - 2/6 = 0/18 is 0", () => {
    // Arrange
    const left = new Fraction(1, 3);
    const right = new Fraction(2, 6);

    // Act
    left.subtract(right);

    // Assert
    assertEquals(left.toFloat(0.01), 0);
})

Deno.test("1/3 * 2/6 = 2/18 is roughly 0.11", () => {
    // Arrange
    const left = new Fraction(1, 3);
    const right = new Fraction(2, 6);

    // Act
    left.multiply(right);

    // Assert
    assertAlmostEquals(left.toFloat(0.01), 0.11);
})

Deno.test("1/3 / 2/6 = 6/6 is 1", () => {
    // Arrange
    const left = new Fraction(1, 3);
    const right = new Fraction(2, 6);

    // Act
    left.divide(right);

    // Assert
    assertEquals(left.toFloat(0.01), 1);
})

Deno.test("1/3 toString is 1/3", () => {
    // Arrange
    const fraction = new Fraction(1, 3);

    // Act
    const fractionString = fraction.toString();

    // Assert
    assertEquals(fractionString, "1/3");
})

Deno.test("Parse 1/3 to fraction", () => {
    // Arrange
    const fractionString = "1/3";

    // Act
    const parsedFraction = Fraction.parse(fractionString);

    // Assert
    assertEquals(parsedFraction.toString(), "1/3");
})

Deno.test("Parse 1 to fraction", () => {
    // Arrange
    const fractionString = "1";

    // Assert
    assertThrows(
      () => Fraction.parse(fractionString),
      Error
    );
})

Deno.test("Parse 1/a to fraction", () => {
    // Arrange
    const fractionString = "1/a";

    // Assert
    assertThrows(
        () => Fraction.parse(fractionString),
        Error
    )
})