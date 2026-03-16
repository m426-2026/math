import { assertAlmostEquals, assertEquals, assertThrows } from "@std/assert";
import { Circle, Point2D, Rectangle } from "./geometry.ts";

Deno.test("circumference of a circle with radius 5 is roughtly 31.416", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.circumference();

  // Then
  assertAlmostEquals(actual, 31.416, 0.01);
});

Deno.test("diameter of a circle with radius 5 is 10", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.diameter();

  // Then
  assertEquals(actual, 10);
});

Deno.test("area of a circle with radius 5 is roughtly 78.54", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.area();

  // Then
  assertAlmostEquals(actual, 78.54, 0.01);
});

Deno.test("distance between points 1,2 and 1,5 is 3", () => {
  // Given
  const point1 = new Point2D(1, 2);
  const point2 = new Point2D(1, 5);

  // When
  const actual = point1.distanceTo(point2);

  // Then
  assertEquals(actual, 3);
});

Deno.test("area of a rectangle with width 5 and height 10 is 50", () => {
  // Given
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 10));

  // When
  const actual = rectangle.area();

  // Then
  assertEquals(actual, 50);
});

Deno.test("diagonal of a rectangle with width 5 and height 10 is roughly 11.18", () => {
  // Given
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 10));

  // When
  const actual = rectangle.diagonal();

  // Then
  assertAlmostEquals(actual, 11.18, 0.01);
});

Deno.test("circumference of a rectangle with width 5 and height 10 is 50", () => {
  // Given
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 10));

  // When
  const actual = rectangle.circumference();

  // Then
  assertEquals(actual, 50);
});
