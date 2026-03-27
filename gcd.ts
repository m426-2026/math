export class Gcd {
    public gcdBruteForce(a: number, b: number): number{
        const limit = Math.floor(Math.min(a, b));
        for (let i = limit; i >= 1; i--) {
            if (a % i === 0 && b % i === 0) {
                return i;
            }
        }
        return 1;
    }
}
