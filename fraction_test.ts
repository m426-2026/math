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

Deno.test("1/3 - 2/6 = 0", () => {
	// Arrange
	const left = new Fraction(1, 3);
	const right = new Fraction(2, 6);

	// Act
	left.subtract(right);

	// Assert
	assertEquals(left.toFloat(0.1), 0.0);
});

Deno.test("1/3 * 2/6 = 1/9", () => {
	// Arrange
	const left = new Fraction(1, 3);
	const right = new Fraction(2, 6);

	// Act
	left.multiply(right);

	// Assert
	assertAlmostEquals(left.toFloat(0.01), 0.11);
});

Deno.test("1/3 ÷ 2/6 = 1", () => {
	// Arrange
	const left = new Fraction(1, 3);
	const right = new Fraction(2, 6);

	// Act
	left.divide(right);

	// Assert
	assertAlmostEquals(left.toFloat(0.01), 1.0);
});

Deno.test("fraction toString returns numerator/denominator", () => {
	// Arrange
	const fraction = new Fraction(3, 4);

	// Act
	const text = fraction.toString();

	// Assert
	assertEquals(text, "3/4");
});

Deno.test("parse '5/2' creates correct fraction", () => {
	// Act
	const fraction = Fraction.parse("5/2");

	// Assert
	assertEquals(fraction.toString(), "5/2");
});

Deno.test("parse error cases", () => {
	assertThrows(() => {
		Fraction.parse("123");
	});

	assertThrows(() => {
		Fraction.parse("1/2/3");
	});

	assertThrows(() => {
		Fraction.parse("a/2");
	});

	assertThrows(() => {
		Fraction.parse("1/b");
	});
});
