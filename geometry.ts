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
		return this.x >= Math.min(p.x, q.x) && this.x <= Math.max(p.x, q.x);
	}

	isBetweenY(p: Point2D, q: Point2D): boolean {
		return this.y >= Math.min(p.y, q.y) && this.y <= Math.max(p.y, q.y);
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

	getCenter(): Point2D {
		return this.center;
	}

	encompasses(other: Shape): boolean {
		if (other instanceof Rectangle) {
			const bottomLeft = other.getBottomLeft();
			const topRight = other.getTopRight();

			const topLeft = new Point2D(bottomLeft.x, topRight.y);

			const bottomRight = new Point2D(topRight.x, bottomLeft.y);

			const center = this.center;

			const points = [bottomLeft, topRight, topLeft, bottomRight];

			for (const p of points) {
				const distance = center.distanceTo(p);

				if (distance > this.radius) {
					return false;
				}
			}

			return true;
		}

		return false;
	}

	north(): Point2D {
		return new Point2D(this.center.x, this.center.y + this.radius);
	}

	east(): Point2D {
		return new Point2D(this.center.x + this.radius, this.center.y);
	}

	south(): Point2D {
		return new Point2D(this.center.x, this.center.y - this.radius);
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

	getBottomLeft(): Point2D {
		return this.bottomLeft;
	}

	getTopRight(): Point2D {
		return this.topRight;
	}

	private width(): number {
		return this.topRight.x - this.bottomLeft.x;
	}

	private height(): number {
		return this.topRight.y - this.bottomLeft.y;
	}

	encompasses(other: Shape): boolean {
		if (other instanceof Circle) {
			// 👉 HIER verwenden
			const center = other.getCenter();

			const north = other.north();
			const east = other.east();
			const south = other.south();
			const west = other.west();

			const points = [center, north, east, south, west];

			for (const p of points) {
				const insideX = p.isBetweenX(this.bottomLeft, this.topRight);

				const insideY = p.isBetweenY(this.bottomLeft, this.topRight);

				if (!insideX || !insideY) {
					return false;
				}
			}

			return true;
		}

		return false;
	}
}
