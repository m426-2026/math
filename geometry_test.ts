import { assertAlmostEquals, assertEquals } from "@std/assert";
import { Circle, Point2D, Rectangle } from "./geometry.ts";

Deno.test("circumference of a circle with radius 5 is roughtly 31.416", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.circumference();

  // Then
  assertAlmostEquals(actual, 31.416, 0.01);
});
Deno.test("area of a circle with radius 5 is roughtly 78.54", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.area();

  // Then
  assertAlmostEquals(actual, 78.54, 0.01);
});
Deno.test("diameter of a circle with radius 5 is 10", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.diameter();

  // Then
  assertEquals(actual, 10);
});
Deno.test("distance between (0, 0) and (3, 4) is 5", () => {
  // Given
  const p1 = new Point2D(0, 0);
  const p2 = new Point2D(3, 4);

  // When
  const actual = p1.distanceTo(p2);

  // Then
  assertEquals(actual, 5);
});
Deno.test("circumference of a rectangle with width 4 and height 3 is 20", () => {
  // Given
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(4, 3));

  // When
  const actual = rectangle.circumference();

  // Then
  assertEquals(actual, 20);
});
Deno.test("area of a rectangle with width 4 and height 3 is 12", () => {
  // Given
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(4, 3));

  // When
  const actual = rectangle.area();

  // Then
  assertEquals(actual, 12);
});
Deno.test("diagonal of a rectangle with width 3 and height 4 is 5", () => {
  // Given
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(3, 4));

  // When
  const actual = rectangle.diagonal();

  // Then
  assertEquals(actual, 5);
});

