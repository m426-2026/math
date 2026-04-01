
export function gcdBruteForce(a: number, b: number): number {
    let gcd = 1;
    for (let i = 1; i <= Math.min(a, b); i++) {
        if (a % i === 0 && b % i === 0) {
            gcd = i;
        }
    }
    return gcd;
}


export function gcdEuclid(a: number, b: number): number {
    if (b === 0) {
        return a;
    }
    return gcdEuclid(b, a % b);
}