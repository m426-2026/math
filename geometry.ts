export interface Shape {
  circumference(): number;
  area(): number;
  encompasses(other: Shape): boolean;
}

export class Point2D {
  constructor(
    public x: number,
    public y: number,
  ) {}

  distanceTo(other: Point2D): number {
    return Math.sqrt(
      Math.abs(this.x - other.x) ** 2 + Math.abs(this.y - other.y) ** 2,
    );
  }

  isBetweenX(p: Point2D, q: Point2D): boolean {
    return (this.x > p.x && this.x < q.x) || (this.x < p.x && this.x > q.x);
  }

  isBetweenY(p: Point2D, q: Point2D): boolean {
    return (this.y > p.y && this.y < q.y) || (this.y < p.y && this.y > q.y);
  }
}

export class Circle implements Shape {
  constructor(
    private center: Point2D,
    private radius: number,
  ) {}

  circumference(): number {
    return 2 * Math.PI * this.radius;
  }

  area(): number {
    return Math.PI * this.radius ** 2;
  }

  diameter(): number {
    return 2 * this.radius;
  }

  encompasses(other: Shape): boolean {
    if (other instanceof Rectangle) {
      return (
        other.getBottomLeft().distanceTo(this.center) < this.radius &&
        other.getBottomRight().distanceTo(this.center) < this.radius &&
        other.getTopLeft().distanceTo(this.center) < this.radius &&
        other.getTopRight().distanceTo(this.center) < this.radius
      );
    }
    return false;
  }

  north(): Point2D {
    return new Point2D(this.center.x, this.center.y + this.radius);
  }
  south(): Point2D {
    return new Point2D(this.center.x, this.center.y - this.radius);
  }
  east(): Point2D {
    return new Point2D(this.center.x + this.radius, this.center.y);
  }
  west(): Point2D {
    return new Point2D(this.center.x - this.radius, this.center.y);
  }
}

export class Rectangle implements Shape {
  constructor(
    private bottomLeft: Point2D,
    private topRight: Point2D,
  ) {}

  circumference(): number {
    return 2 * (this.width() + 2 * this.height());
  }

  area(): number {
    return this.width() * this.height();
  }

  diagonal(): number {
    return this.bottomLeft.distanceTo(this.topRight);
  }

  private width(): number {
    return this.topRight.x - this.bottomLeft.x;
  }

  private height(): number {
    return this.topRight.y - this.bottomLeft.y;
  }

  getTopRight(): Point2D {
    return new Point2D(this.topRight.x, this.topRight.y);
  }

  getTopLeft(): Point2D {
    return new Point2D(this.bottomLeft.x, this.topRight.y);
  }

  getBottomLeft(): Point2D {
    return new Point2D(this.bottomLeft.x, this.bottomLeft.y);
  }

  getBottomRight(): Point2D {
    return new Point2D(this.topRight.x, this.bottomLeft.y);
  }

  encompasses(other: Shape): boolean {
    if (other instanceof Circle) {
      return (
        other.north().isBetweenY(this.topRight, this.bottomLeft) &&
        other.south().isBetweenY(this.topRight, this.bottomLeft) &&
        other.east().isBetweenX(this.bottomLeft, this.topRight) &&
        other.west().isBetweenX(this.bottomLeft, this.topRight)
      );
    }
    return false;
  }
}
