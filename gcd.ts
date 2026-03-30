export function gcdBruteForce(a: number, b: number): number {
  const lowerNumber = Math.min(a, b);
  for(let i = lowerNumber; i >= 1; i--) {
    if(a % i === 0 && b % i === 0) {
      return i;
    }
  }
  return 1;
}

export function gcdEuklid(a: number, b: number): number { 
  if (a === b) {
    return a;
  }
  
  if (a > b) {
    return gcdEuklid(a - b, b);
  }
  
  return gcdEuklid(a, b - a);
}