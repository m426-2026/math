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

Deno.test("area of a circle with radius 2 is roughly 12.566", () => {
  // Arrange
  const circle = new Circle(new Point2D(3, 4), 2);

  // Assert
  const area = circle.area();

  // Act
  assertAlmostEquals(area, 12.566, 0.001);
});

Deno.test("diagonal of a rectangle is almost 7.071", () => {
 // Arrange
  const bottomLeft = new Point2D(0, 0);
  const topRight = new Point2D(5, 5);
  const rectangle = new Rectangle(bottomLeft, topRight);

  // Act
  const diagonal= rectangle.diagonal();

  // Assert
  assertEquals(diagonal, Math.sqrt(50));
});