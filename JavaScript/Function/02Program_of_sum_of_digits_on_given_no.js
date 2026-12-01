let No = 0, D_Sum = 0, Dig = 0, Temp = 0;

No = prompt("Enter a number for sum of their digits :");

Temp = No;

while(Temp != 0)
{
    Dig = Temp % 10;
    D_Sum += Dig;
    Temp /= 10;
}

console.log("Sum of digits of given No " + No + " = " + D_Sum);