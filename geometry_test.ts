import { assertAlmostEquals } from "@std/assert";
import { Circle, Point2D } from "./geometry.ts";

Deno.test("circumference of a circle with radius 5 is roughtly 31.416", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.circumference();

  // Then
  assertAlmostEquals(actual, 31.416, 0.01);
});

Deno.test("distance between (0,0) and (3,4) is 5", () => {
  const a = new Point2D(0, 0);
  const b = new Point2D(3, 4);

  assertAlmostEquals(a.distanceTo(b), 5);
});

Deno.test("diameter of radius 5 is 10", () => {
  const circle = new Circle(new Point2D(0, 0), 5);

  assertAlmostEquals(circle.diameter(), 10);
});


