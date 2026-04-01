
export function gcdBruteForce(a: number, b: number): number {
    const minNumber = Math.min(a, b);
    for (let i = minNumber; i >= 1; i--) {
    if(a % i == 0 && b % i == 0){
        return i;
    }
    }
    return 0;
}

export function gcdEuclid(a: number, b: number): number {
    if (a === 0) return b;
    if (b === 0) return a;
    if (a === b) return a;
    if (a > b) return gcdEuclid(a - b, b);
    return gcdEuclid(a, b - a);
}