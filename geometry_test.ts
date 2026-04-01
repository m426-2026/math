import { assertAlmostEquals } from "@std/assert";
import {Circle, Point2D, Rectangle} from "./geometry.ts";

Deno.test("circumference of a circle with radius 5 is roughtly 31.416", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.circumference();

  // Then
  assertAlmostEquals(actual, 31.416, 0.01);
});

Deno.test("distance from point1 to point2 should be 1", () => {
  // Given
  const point1 = new Point2D(3, 4);
  const point2 = new Point2D(3, 5);

  // When
  const distance = point1.distanceTo(point2);

  // Then
  assertAlmostEquals(distance, 1);
});

Deno.test("area of a circle with radius 5 is roughly 78.54", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const circleArea = circle.area();

  // Then
  assertAlmostEquals(circleArea, 78.54, 0.01);
});

Deno.test("diameter of a circle with radius 5 is 10", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const diameter = circle.diameter();

  // Then
  assertAlmostEquals(diameter, 10);
});

Deno.test("circumference of a 3x4 rectangle is 14", () => {
  // Given
  const rect = new Rectangle(new Point2D(0, 0), new Point2D(3, 4));

  // When
  const actual = rect.circumference();

  // Then
  assertAlmostEquals(actual, 14);
});

Deno.test("area of a 3x4 rectangle is 12", () => {
  //Given
  const rect = new Rectangle(new Point2D(0, 0), new Point2D(3, 4));

  // When
  const actual = rect.area();

  // Then
  assertAlmostEquals(actual, 12);
});

Deno.test("diagonal of a 3x4 rectangle is 5", () => {
  // Given
  const rect = new Rectangle(new Point2D(0, 0), new Point2D(3, 4));

  // When
  const actual = rect.diagonal();

  //Then
  assertAlmostEquals(actual, 5);
});

