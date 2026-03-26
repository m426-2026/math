import { assertAlmostEquals, assertEquals } from "@std/assert";
import { Circle, Point2D, Rectangle } from "./geometry.ts";

Deno.test("distance between identical points is 0", () => {
  // Arrange
  const a = new Point2D(2, -3);
  const b = new Point2D(2, -3);

  // Act
  const actual = a.distanceTo(b);

  // Assert
  assertEquals(actual, 0);
});

Deno.test("distance between (0,0) and (3,4) is 5", () => {
  // Arrange
  const a = new Point2D(0, 0);
  const b = new Point2D(3, 4);

  // Act
  const actual = a.distanceTo(b);

  // Assert
  assertEquals(actual, 5);
});

Deno.test("circumference of a circle with radius 5 is roughly 31.416", () => {
  // Arrange
  const circle = new Circle(new Point2D(3, 4), 5);

  // Act
  const actual = circle.circumference();

  // Assert
  assertAlmostEquals(actual, 31.416, 0.01);
});

Deno.test("area of a circle with radius 5 is roughly 78.54", () => {
  // Arrange
  const circle = new Circle(new Point2D(0, 0), 5);

  // Act
  const actual = circle.area();

  // Assert
  assertAlmostEquals(actual, 78.54, 0.01);
});

Deno.test("diameter of a circle with radius 5 is 10", () => {
  // Arrange
  const circle = new Circle(new Point2D(0, 0), 5);

  // Act
  const actual = circle.diameter();

  // Assert
  assertEquals(actual, 10);
});

Deno.test("area and circumference of a zero-radius circle are 0", () => {
  // Arrange
  const circle = new Circle(new Point2D(1, 1), 0);

  // Act
  const area = circle.area();
  const circumference = circle.circumference();

  // Assert
  assertEquals(area, 0);
  assertEquals(circumference, 0);
});

Deno.test("rectangle area for (0,0) to (3,4) is 12", () => {
  // Arrange
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(3, 4));

  // Act
  const actual = rectangle.area();

  // Assert
  assertEquals(actual, 12);
});

Deno.test("rectangle diagonal for (0,0) to (3,4) is 5", () => {
  // Arrange
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(3, 4));

  // Act
  const actual = rectangle.diagonal();

  // Assert
  assertEquals(actual, 5);
});

Deno.test("rectangle circumference for width 3 and height 4 is 14", () => {
  // Arrange
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(3, 4));

  // Act
  const actual = rectangle.circumference();

  // Assert
  assertEquals(actual, 14);
});

