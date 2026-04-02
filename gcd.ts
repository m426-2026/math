export class Gcd
{
    public static gcdBruteForce(a: number, b: number): number
    {
        if(a == b) return a;
        for(let i = Math.min(a , b ); i >= 1; i--)
        {
            if(a % i == 0 && b % i == 0)
                return i
        }
        return 1
    }

    public static gcdEuclid(a: number, b: number): number
    {
        let c = 0;
        do
        {
            c = Math.max(a, b) - Math.min(a, b);
            a = Math.min(a, b);
            b = c;
        }while(a != b);
            return a;
    }
}