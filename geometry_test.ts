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

Deno.test("diagonal of a rectangle with sides 5 and 7 is roughtly 8.6", () => {
  // Arrange
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 7));

  // act
  const actual = rectangle.diagonal();

  // assert
  assertAlmostEquals(actual, 8.6, 0.1);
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

Deno.test("circumference of a rectangle with sides 5 and 7 is 24", () => {
  // Arrange
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 7));

  // act
  const actual = rectangle.circumference();

  // assert
  assertEquals(actual, 24);
});

Deno.test("area of a rectangle with sides 5 and 7 is 35", () => {
  // Arrange
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 7));

  // act
  const actual = rectangle.area();

  // assert
  assertEquals(actual, 35);
  
});