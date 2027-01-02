let Num = 0, Rev = 0, Dig = 0;

Num = prompt("Enter a number :");

while(Num > 0)
{
    Dig = Num % 10;
    Rev = Rev * 10 + Dig;
    Num = Math.floor(Num / 10);
}
console.log("Reverse number = " + Rev);