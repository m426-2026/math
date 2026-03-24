import { assertAlmostEquals } from "@std/assert";
import { Circle, Point2D, Rectangle } from "./geometry.ts";
import { assertEquals } from "@std/assert/equals";

Deno.test("circumference of a circle with radius 5 is roughtly 31.416", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.circumference();

  // Then
  assertAlmostEquals(actual, 31.416, 0.01);
});

Deno.test("Distanceto works correctly with x=1,y=3 and x=5, y=2", () => {
  // Arrange
  const point1 = new Point2D(1, 3);
  const point2 = new Point2D(5, 2);

  // Act
  const distance = point1.distanceTo(point2);

  // Assert
  assertAlmostEquals(4.1, distance, 0.1);
});

Deno.test("Area works correctly with radius = 4", () => {
  // Arrange
  const center = new Point2D(0, 0);
  const circle = new Circle(center, 4);

  // Act
  const area = circle.area();

  // Assert
  assertAlmostEquals(50.26, area, 0.1);
});

Deno.test("Diameter works correctly with radius = 2", () => {
  // Arrange
  const center = new Point2D(0, 0);
  const circle = new Circle(center, 2);

  // Act
  const diameter = circle.diameter();

  // Assert
  assertEquals(4, diameter);
});

Deno.test("circumference works correctly with height = 2, width = 4", () => {
  // Arrange
  const topRight = new Point2D(2, 4);
  const bottomLeft = new Point2D(0, 0);
  const rectangle = new Rectangle(bottomLeft, topRight);

  // Act
  const circumference = rectangle.circumference();

  // Assert
  assertEquals(12, circumference);
});

Deno.test("area works correctly with height = 2, width = 4", () => {
  // Arrange
  const topRight = new Point2D(2, 4);
  const bottomLeft = new Point2D(0, 0);
  const rectangle = new Rectangle(bottomLeft, topRight);

  // Act
  const area = rectangle.area();

  // Assert
  assertEquals(8, area);
});

Deno.test("Diagonal works correctly with height = 2, width = 4", () => {
  // Arrange
  const topRight = new Point2D(2, 4);
  const bottomLeft = new Point2D(0, 0);
  const rectangle = new Rectangle(bottomLeft, topRight);

  // Act
  const diagonal = rectangle.diagonal();

  // Assert
  assertAlmostEquals(4.47, diagonal, 0.01);
});
