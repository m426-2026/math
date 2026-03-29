import { assertEquals } from "@std/assert";
import { GCD } from "./gcd.ts";


Deno.test("shorten 1/1 returns [1, 1]", () => {
  // Arrange
  const gcd = new GCD(1, 1);
  // Act
  const result = gcd.shorten();
  // Assert
  assertEquals(result, [1, 1]);
});
