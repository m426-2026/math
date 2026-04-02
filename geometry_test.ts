import { assertAlmostEquals, assertEquals } from "@std/assert";
import { Circle, Point2D, Rectangle } from "./geometry.ts";

Deno.test("distance from (0,0) to (3,4) is 5", () => {
  const pointA = new Point2D(0, 0);
  const pointB = new Point2D(3, 4);

  const actual = pointA.distanceTo(pointB);

  assertEquals(actual, 5);
});

Deno.test("circumference of a circle with radius 5 is roughtly 31.416", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.circumference();

  // Then
  assertAlmostEquals(actual, 31.416, 0.01);
});

Deno.test("area of a cirlce with radius 5 is roughly 78.54", () => {
  const circle = new Circle(new Point2D(3, 4), 5);

  const actual = circle.area();

  assertAlmostEquals(actual, 78.54, 0.01);
})

Deno.test("diameter of a circle with radius 6 is 12", () => {
  const circle = new Circle(new Point2D(3, 4), 6);

  const actual = circle.diameter();

  assertEquals(actual, 12);
})

Deno.test("circumference of a rectangle with point (0,0) and point (5,3) is 16", () => {
  const rectangle = new Rectangle(new Point2D(0,0), new Point2D(5, 3));

  const actual = rectangle.circumference();

  assertEquals(actual, 16);
});

Deno.test("area of a rectangle with point (-2, -3) and point (6, 2) is 40", () => {
  const rectangle = new Rectangle(new Point2D(-2,-3), new Point2D(6, 2));

  const actual = rectangle.area();

  assertEquals(actual, 40);
})

Deno.test("diagonal of rectangle with point (-3, -5) and point(4,4) is roughly 11.40", () => {
  const rectangle = new Rectangle(new Point2D(-3, -5), new Point2D(4, 4));

  const actual = rectangle.diagonal();

  assertAlmostEquals(actual, 11.40, 0.01);
})
