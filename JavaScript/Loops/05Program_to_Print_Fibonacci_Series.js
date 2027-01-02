let Num = 0, N1 = 0, N2 = 1, N3 = 0, i = 0;

Num = Number(prompt("Enter number of terms:"));

console.log("Fibonacci Series :");

for(i = 1; i <= Num; i++)
{
    console.log(N1);

    N3 = N1 + N2;
    N1 = N2;
    N2 = N3;
}