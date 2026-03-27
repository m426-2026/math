import { assertAlmostEquals } from "@std/assert";
import { Circle, Point2D, Rectangle } from "./geometry.ts";

Deno.test("circumference of a circle with radius 5 is roughtly 31.416", () => {
  const circle = new Circle(new Point2D(3, 4), 5);
  const actual = circle.circumference();
  assertAlmostEquals(actual, 31.416, 0.01);
});

Deno.test("area of circle radius 5", () => {
  const circle = new Circle(new Point2D(0, 0), 5);
  assertAlmostEquals(circle.area(), 78.54, 0.01);
});

Deno.test("diameter of circle radius 5", () => {
  const circle = new Circle(new Point2D(0, 0), 5);
  assertAlmostEquals(circle.diameter(), 10, 0.01);
});

Deno.test("distance between two points", () => {
  const a = new Point2D(0, 0);
  const b = new Point2D(3, 4);
  assertAlmostEquals(a.distanceTo(b), 5, 0.01);
});

Deno.test("rectangle area", () => {
  const rect = new Rectangle(new Point2D(0, 0), new Point2D(4, 3));
  assertAlmostEquals(rect.area(), 12, 0.01);
});

Deno.test("rectangle circumference", () => {
  const rect = new Rectangle(new Point2D(0, 0), new Point2D(4, 3));
  assertAlmostEquals(rect.circumference(), 20, 0.01);
});

Deno.test("rectangle diagonal", () => {
  const rect = new Rectangle(new Point2D(0, 0), new Point2D(3, 4));
  assertAlmostEquals(rect.diagonal(), 5, 0.01);
});