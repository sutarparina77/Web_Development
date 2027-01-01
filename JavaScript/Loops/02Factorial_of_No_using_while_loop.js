let No = 0, Fact = 1, Temp = 0;

No = Number(prompt("Enter a number :"));

if(No <= 0)
{
    console.log("Invalid number");
}
else
{
    Temp = No;

    while(Temp > 1)
    {
        Fact = Fact * Temp;
        Temp--;
    }

    console.log("Factorial of given number is :", Fact);

}
