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

Deno.test("diameter of a circle with radius 5 is 10", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.diameter();

  // Then
  assertEquals(actual, 10);
});

Deno.test("area of a circle with radius 5 is roughtly 78.54", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const actual = circle.area();

  // Then
  assertAlmostEquals(actual, 78.54, 0.01);
});

Deno.test("distance between points 1,2 and 1,5 is 3", () => {
  // Given
  const point1 = new Point2D(1, 2);
  const point2 = new Point2D(1, 5);

  // When
  const actual = point1.distanceTo(point2);

  // Then
  assertEquals(actual, 3);
});

Deno.test("area of a rectangle with width 5 and height 10 is 50", () => {
  // Given
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 10));

  // When
  const actual = rectangle.area();

  // Then
  assertEquals(actual, 50);
});

Deno.test(
  "diagonal of a rectangle with width 5 and height 10 is roughly 11.18",
  () => {
    // Given
    const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 10));

    // When
    const actual = rectangle.diagonal();

    // Then
    assertAlmostEquals(actual, 11.18, 0.01);
  },
);

Deno.test(
  "circumference of a rectangle with width 5 and height 10 is 50",
  () => {
    // Given
    const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 10));

    // When
    const actual = rectangle.circumference();

    // Then
    assertEquals(actual, 50);
  },
);

Deno.test("Circle north/south/east/west points test", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);

  // When
  const north = circle.north();
  const south = circle.south();
  const east = circle.east();
  const west = circle.west();

  // Then
  assertEquals(north, new Point2D(3, 9));
  assertEquals(south, new Point2D(3, -1));
  assertEquals(east, new Point2D(8, 4));
  assertEquals(west, new Point2D(-2, 4));
});

Deno.test("point is between other points test", () => {
  // Given
  const point = new Point2D(3, 4);
  const point1 = new Point2D(1, 2);
  const point2 = new Point2D(5, 6);

  // When
  const betweenX = point.isBetweenX(point1, point2);
  const betweenY = point.isBetweenY(point1, point2);

  // Then
  assertEquals(betweenX, true);
  assertEquals(betweenY, true);
});

Deno.test("point is not between other points test", () => {
  // Given
  const point = new Point2D(-3, -4);
  const point1 = new Point2D(1, 2);
  const point2 = new Point2D(5, 6);

  // When
  const betweenX = point.isBetweenX(point1, point2);
  const betweenY = point.isBetweenY(point1, point2);

  // Then
  assertEquals(betweenX, false);
  assertEquals(betweenY, false);
});

Deno.test("Circle is in the rectangle", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 1);
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 10));

  // When
  const encompasses = rectangle.encompasses(circle);

  // Then
  assertEquals(encompasses, true);
});

Deno.test("Circle is not in the rectangle", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 10));

  // When
  const encompasses = rectangle.encompasses(circle);

  // Then
  assertEquals(encompasses, false);
});

Deno.test("Rectangle is in the circle", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);
  const rectangle = new Rectangle(new Point2D(2, 3), new Point2D(4, 5));

  // When
  const encompasses = circle.encompasses(rectangle);

  // Then
  assertEquals(encompasses, true);
});

Deno.test("Rectangle is not in the circle", () => {
  // Given
  const circle = new Circle(new Point2D(3, 4), 5);
  const rectangle = new Rectangle(new Point2D(0, 0), new Point2D(5, 10));

  // When
  const encompasses = circle.encompasses(rectangle);

  // Then
  assertEquals(encompasses, false);
});

Deno.test("Shape not encompassing same shape (as of now)", () => {
  // Given
  const circle1 = new Circle(new Point2D(2, 3), 5);
  const circle2 = new Circle(new Point2D(3, 4), 5);
  const rectangle1 = new Rectangle(new Point2D(0, 0), new Point2D(5, 10));
  const rectangle2 = new Rectangle(new Point2D(2, 2), new Point2D(6, 11));

  // When
  const encompasses1 = circle1.encompasses(circle2);
  const encompasses2 = rectangle1.encompasses(rectangle2);

  // Then
  assertEquals(encompasses1, false);
  assertEquals(encompasses2, false);
});