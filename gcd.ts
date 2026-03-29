export class GCD {
  constructor(
    private a: number,
    private b: number,
  ) {}

  public shorten(): [number, number] {
    const gcd = this.gcd(this.a, this.b);
    return [this.a / gcd, this.b / gcd];
  }

  private gcd(a: number, b: number): number {
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  }
}