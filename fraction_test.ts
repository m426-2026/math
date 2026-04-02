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
  const actual = left.add(right);

  // Assert
  assertAlmostEquals(actual.toFloat(0.01), 0.67);
});

Deno.test("2/3 - 2/6 is roughly 0.33", () => {
  const left = new Fraction(2, 3);
  const right = new Fraction(2, 6);

  const actual = left.subtract(right);

  assertAlmostEquals(actual.toFloat(0.01), 0.33);
});

Deno.test("2/5 * 3/7 is roughly 0.17", () => {
  const left = new Fraction(2, 5);
  const right = new Fraction(3, 7);

  const actual = left.multiply(right);

  assertEquals(actual.toFloat(0.01), 0.17);
})

Deno.test("2/9 / 4/7 is roughly 0.39", () => {
  const left = new Fraction(2, 9)
  const right = new Fraction(4, 7);

  const actual = left.divide(right);

  assertEquals(actual.toFloat(0.01), 0.39);
})

Deno.test("2/3 - 2/6 is 1/3", () => {
  const left = new Fraction(2, 3);
  const right = new Fraction(2, 6);
  const result = left.subtract(right);

  const actual = result.toString();

  assertEquals(actual, "1/3");
})

Deno.test("string 4/13 is fraction 4/13", () => {
  const fractionString = "4/13";
  const expected = new Fraction(4, 13)

  const fraction = Fraction.parse(fractionString);

  assertEquals(fraction, expected);
});

Deno.test("string fourDividedByThirteen is not a valid fraction", () => {
  const fractionString = "fourDividedByThirteen";
  const errorMessage = "illegal syntax: \"[numerator]/[denominator]\" required"
  assertThrows(() => Fraction.parse(fractionString), Error, errorMessage);
});

Deno.test("string four/13 is not a valid fraction", () => {
  const fractionString = "four/13";
  const errorMessage = "non-numeric numerator/denominator"
  assertThrows(() => Fraction.parse(fractionString), Error, errorMessage);
});

Deno.test("2/0 is not a valid fraction", () => {
  const numerator = 2;
  const denominator = 0;
  const errorMessage = "Denominator cannot be 0";
  assertThrows(() => new Fraction(numerator, denominator), Error, errorMessage);
})

Deno.test("string 69/0 is not a valid fraction", () => {
  const fractionString = "69/0";
  const errorMessage = "Denominator cannot be 0";
  assertThrows(() => Fraction.parse(fractionString), Error, errorMessage);
})

Deno.test("fraction 1/1 is cancelled 1", () => {
  const fraction = new Fraction(1, 1);
  const expected = new Fraction(1, 1);

  const actual = fraction.cancel();

  assertEquals(actual, expected);
})

Deno.test("fraction 2/4 is cancelled 1/2", () => {
  const fraction = new Fraction(2, 4);
  const expected = new Fraction(1, 2);

  const actual = fraction.cancel();

  assertEquals(actual, expected);
})

Deno.test("new Fraction(2, 4) is automatically cancelled to 1/2", () => {
  const fraction = new Fraction(2, 4);

  assertEquals(fraction.toString(), "1/2");
})

Deno.test("1/3 + 2/6 is automatically cancelled to 2/3", () => {
  const left = new Fraction(1, 3);
  const right = new Fraction(2, 6);

  const actual = left.add(right);

  assertEquals(actual.toString(), "2/3");
})