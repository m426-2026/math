import { assertAlmostEquals, assertEquals } from "@std/assert";
import { Fraction } from "./fraction.ts";

Deno.test("fraction of 1/1 is 1.0", () => {
  const fraction = new Fraction(1, 1);
  const float = fraction.toFloat(0.1);
  assertEquals(float, 1.0);
});

Deno.test("fraction of 2/3 is roughly 0.67", () => {
  const fraction = new Fraction(2, 3);
  const float = fraction.toFloat(0.01);
  assertAlmostEquals(float, 0.67);
});

Deno.test("1/3 + 2/6 = 2/3 is roughly 0.67", () => {
  const left = new Fraction(1, 3);
  const right = new Fraction(2, 6);
  left.add(right);
  assertAlmostEquals(left.toFloat(0.01), 0.67);
});

Deno.test("1/2 * 100 = 50", () => {
  const left = new Fraction(1, 2);
  const right = new Fraction(100, 1);
  left.multiply(right);
  assertEquals(left.toFloat(0.01), 50);
});

Deno.test("3/4 - 1/4 = 2/4", () => {
  const left = new Fraction(3, 4);
  const right = new Fraction(1, 4);
  left.subtract(right);
  assertEquals(left.toString(), "8/16");
});

Deno.test("1/2 : 2/3 = 3/4", () => {
  const left = new Fraction(1, 2);
  const right = new Fraction(2, 3);
  left.divide(right);
  assertEquals(left.toString(), "3/4");
});

Deno.test("toString works", () => {
  const f = new Fraction(5, 2);
  assertEquals(f.toString(), "5/2");
});

Deno.test("parse 4/2", () => {
  const f = Fraction.parse("4/2");
  assertEquals(f.toString(), "4/2");
<<<<<<< HEAD
});

// Aufgabe 2: Bruch kürzen
Deno.test("Trivialer Test (1/1)", () => {
  const f = new Fraction(1, 1);
  f.cancel();
  assertEquals(f.numerator, 1);
  assertEquals(f.denominator, 1);
});

Deno.test("Bruch kürzen: 10/5 -> 2/1", () => {
  const f = new Fraction(10, 5);
  f.cancel();
  assertEquals(f.numerator, 2);
  assertEquals(f.denominator, 1);
});


// Aufgabe 4: Automatische Kuerzung
Deno.test("Automatische Kürzung im Konstruktor: 10/5 -> 2/1", () => {
  const f = new Fraction(10, 5);

  assertEquals(f.numerator, 2, "Zaehler wurde nicht automatisch gekuerzt");
  assertEquals(f.denominator, 1, "Nenner wurde nicht automatisch gekuerzt");
});

Deno.test("Automatische Kuerzung im Konstruktor: 12/18 -> 2/3", () => {
  const f = new Fraction(12, 18);
  assertEquals(f.numerator, 2);
  assertEquals(f.denominator, 3);
});