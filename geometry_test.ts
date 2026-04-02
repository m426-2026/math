import { assertAlmostEquals, assertEquals } from "@std/assert";
import { Circle, Point2D, Rectangle } from "./geometry.ts";

Deno.test("distance between (0,0) and (3,4) is 5", () => {
  const a = new Point2D(0, 0);
  const b = new Point2D(3, 4);

  assertAlmostEquals(a.distanceTo(b), 5);
});

Deno.test("distance between same point is 0", () => {
  const a = new Point2D(2, 3);

  assertEquals(a.distanceTo(a), 0);
});

Deno.test("circumference of a circle with radius 5 is roughly 31.416", () => {
  const circle = new Circle(new Point2D(3, 4), 5);

  const actual = circle.circumference();

  assertAlmostEquals(actual, 31.416, 0.01);
});

Deno.test("area of a circle with radius 5 is roughly 78.54", () => {
  const circle = new Circle(new Point2D(0, 0), 5);

  const actual = circle.area();

  assertAlmostEquals(actual, 78.54, 0.01);
});

Deno.test("diameter of circle with radius 5 is 10", () => {
  const circle = new Circle(new Point2D(0, 0), 5);

  assertAlmostEquals(circle.diameter(), 10);
});

Deno.test("area of rectangle (0,0) to (2,3) is 6", () => {
  const rect = new Rectangle(new Point2D(0, 0), new Point2D(2, 3));

  const actual = rect.area();

  assertEquals(actual, 6);
});

Deno.test("circumference of rectangle (0,0) to (2,3)", () => {
  const rect = new Rectangle(new Point2D(0, 0), new Point2D(2, 3));

  const actual = rect.circumference();

  assertEquals(actual, 16);
});

Deno.test("diagonal of rectangle (0,0) to (3,4) is 5", () => {
  const rect = new Rectangle(new Point2D(0, 0), new Point2D(3, 4));

  const actual = rect.diagonal();

  assertAlmostEquals(actual, 5);
});
