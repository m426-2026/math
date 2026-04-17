import { assertAlmostEquals, assertEquals } from "@std/assert";
import { Circle, Rectangle, Point2D } from "./geometry.ts";

Deno.test("circumference of a circle with radius 5 is roughly 31.416", () => {
	// Given
	const circle = new Circle(new Point2D(3, 4), 5);

	// When
	const actual = circle.circumference();

	// Then
	assertAlmostEquals(actual, 31.416, 0.01);
});

Deno.test("area of circle with radius 5 is roughly 78.54", () => {
	// Given
	const circle = new Circle(new Point2D(0, 0), 5);

	// When
	const actual = circle.area();

	// Then
	assertAlmostEquals(actual, 78.54, 0.01);
});

Deno.test("diameter of circle with radius 5 is 10", () => {
	// Given
	const circle = new Circle(new Point2D(0, 0), 5);

	// When
	const actual = circle.diameter();

	// Then
	assertAlmostEquals(actual, 10, 0.01);
});

Deno.test("circumference of rectangle (0,0)-(5,5) is 30", () => {
	// Given
	const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 5));

	// When
	const actual = rectangle.circumference();

	// Then
	assertAlmostEquals(actual, 30, 0.01);
});

Deno.test("area of rectangle (0,0)-(5,5) is 25", () => {
	// Given
	const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 5));

	// When
	const actual = rectangle.area();

	// Then
	assertAlmostEquals(actual, 25, 0.01);
});

Deno.test("diagonal of rectangle (0,0)-(3,4) is 5", () => {
	// Given
	const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(3, 4));

	// When
	const actual = rectangle.diagonal();

	// Then
	assertAlmostEquals(actual, 5, 0.01);
});

Deno.test("distance between (0,0) and (3,4) is 5", () => {
	// Given
	const p1 = new Point2D(0, 0);
	const p2 = new Point2D(3, 4);

	// When
	const actual = p1.distanceTo(p2);

	// Then
	assertAlmostEquals(actual, 5, 0.01);
});

Deno.test("north point of circle (0,0) radius 5 is (0,5)", () => {
	const circle = new Circle(new Point2D(0, 0), 5);

	const north = circle.north();

	assertEquals(north.x, 0);
	assertEquals(north.y, 5);
});

Deno.test("east point of circle (0,0) radius 5 is (5,0)", () => {
	const circle = new Circle(new Point2D(0, 0), 5);

	const east = circle.east();

	assertEquals(east.x, 5);
	assertEquals(east.y, 0);
});

Deno.test("south point of circle (0,0) radius 5 is (0,-5)", () => {
	const circle = new Circle(new Point2D(0, 0), 5);

	const south = circle.south();

	assertEquals(south.x, 0);
	assertEquals(south.y, -5);
});

Deno.test("west point of circle (0,0) radius 5 is (-5,0)", () => {
	const circle = new Circle(new Point2D(0, 0), 5);

	const west = circle.west();

	assertEquals(west.x, -5);
	assertEquals(west.y, 0);
});

Deno.test("center is between west and east on x-axis", () => {
	const center = new Point2D(0, 0);
	const west = new Point2D(-5, 0);
	const east = new Point2D(5, 0);

	const result = center.isBetweenX(west, east);

	assertEquals(result, true);
});

Deno.test("center is between south and north on y-axis", () => {
	const center = new Point2D(0, 0);
	const south = new Point2D(0, -5);
	const north = new Point2D(0, 5);

	const result = center.isBetweenY(south, north);

	assertEquals(result, true);
});

Deno.test("point is NOT between west and east on x-axis", () => {
	const point = new Point2D(10, 0);
	const west = new Point2D(-5, 0);
	const east = new Point2D(5, 0);

	const result = point.isBetweenX(west, east);

	assertEquals(result, false);
});

Deno.test("point is NOT between south and north on y-axis", () => {
	const point = new Point2D(0, 10);
	const south = new Point2D(0, -5);
	const north = new Point2D(0, 5);

	const result = point.isBetweenY(south, north);

	assertEquals(result, false);
});

Deno.test("rectangle encompasses circle completely", () => {
	// Given
	const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(10, 10));

	const circle = new Circle(new Point2D(5, 5), 2);

	// When
	const result = rectangle.encompasses(circle);

	// Then
	assertEquals(result, true);
});

Deno.test(
	"rectangle does NOT encompass circle if circle exceeds border",
	() => {
		// Given
		const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(10, 10));

		const circle = new Circle(new Point2D(9, 5), 2);

		// When
		const result = rectangle.encompasses(circle);

		// Then
		assertEquals(result, false);
	},
);

Deno.test("circle encompasses rectangle completely", () => {
	// Given
	const circle = new Circle(new Point2D(0, 0), 10);

	const rectangle = new Rectangle(new Point2D(-2, -2), new Point2D(2, 2));

	// When
	const result = circle.encompasses(rectangle);

	// Then
	assertEquals(result, true);
});

Deno.test("circle does NOT encompass rectangle if corner outside", () => {
	// Given
	const circle = new Circle(new Point2D(0, 0), 5);

	const rectangle = new Rectangle(new Point2D(-4, -4), new Point2D(4, 4));

	// When
	const result = circle.encompasses(rectangle);

	// Then
	assertEquals(result, false);
});
