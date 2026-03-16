import { assertAlmostEquals } from "@std/assert";
import { Circle, Point2D, Rectangle } from "./geometry.ts";

Deno.test("circumference of a circle with radius 5 is roughtly 31.416", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.circumference();

  // Then
  assertAlmostEquals(actual, 31.416, 0.01);
});

Deno.test(""), () => {
 // Arrange
  const rectangle = new Rectangle(5, 5);

  // Act
  const diagonal= Rectangle.diagonal(rectangle);

  // Assert
  assertAlmostEquals(diagonal, )
};
