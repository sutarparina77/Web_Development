let No = 0, Sqr = 0;

No = Number(prompt("Enter a number :"));

function Square(No)
{
    Sqr = No * No;

    return Sqr;
}

console.log("Square of number " + No + " is : " + Square(No));
