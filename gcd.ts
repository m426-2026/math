export class Gcd {
    public gcdBruteForce(a: number, b: number): number{
        const limit = Math.floor(Math.min(a/2, b/2));
        let gcd = 1;
        for (let i = 1; i <= limit; i++) {
            if (a % i === 0 && b % i === 0) {
                gcd = i;
            }
        }
        return gcd;
    }
}
