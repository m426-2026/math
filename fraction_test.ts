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

Deno.test("10/2 / 2/3 = 30/4 is 7.5", () => {
  // Arrange
  const left = new Fraction(10, 2);
  const right = new Fraction(2, 3);
  //Act
  left.divide(right);

  assertEquals(left.toFloat(0.1), 7.5);
})

Deno.test("10/9 * 1/5 = 10/45 is roughly 0.22", () => {
  // Arrange
  const left = new Fraction(10, 9);
  const right = new Fraction(1, 5);
  //Act
  left.multiply(right);

  assertAlmostEquals(left.toFloat(0.01), 0.22);
})

Deno.test("1/2 - 1/3 = 1/6 is roughly 0.167", () => {
  // Arrange
  const left = new Fraction(1, 2);
  const right = new Fraction(1, 3);
  //Act
  left.subtract(right);

  assertAlmostEquals(left.toFloat(0.001), 0.167);
})

Deno.test("10/100 is written correctly", () => {
  // Arrange
  const teststring = "10/100"
  //Act
  const newfraction = Fraction.parse(teststring);

  assertEquals(newfraction,new Fraction(1, 10) );
})

Deno.test("1/2 is converted correctly", () => {
  // Arrange
  const fraction = new Fraction(1, 2);
  //Act
  const test = fraction.toString();

  assertEquals(test , "1/2" );
})

Deno.test("1/0 is caught correctly", () => {
  assertThrows(() => { const fraction = new Fraction(1, 0);}, "Denominator cannot be zero.")
})

Deno.test("10/20 is canceled 1/2", () => {
  // Arrange
  const fraction = new Fraction(10, 20);
  // Act
  fraction.cancel()
  // Assert
  assertEquals(fraction, new Fraction(1,2))
})

Deno.test("5/2 * 3/5 = 3/2", () => {
  // Arrange
  const left = new Fraction(5, 2);
  const right = new Fraction(3, 5);
  //Act
  left.multiply(right);

  assertEquals(left, new Fraction(3, 2));
})

Deno.test("10/2 / 2/3 = 15/2 ", () => {
  // Arrange
  const left = new Fraction(10, 2);
  const right = new Fraction(2, 3);
  //Act
  left.divide(right);

  assertEquals(left, new Fraction(15, 2));
})