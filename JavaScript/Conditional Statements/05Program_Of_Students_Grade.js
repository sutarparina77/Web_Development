let Marks = 0;

Marks = Number(prompt("Enter a marks :"));

if(Marks >= 85 && Marks <= 100)
{
    console.log("Grade A");
}
else if(Marks >= 70 && Marks <= 84)
{
    console.log("Grade B");
}
else if(Marks >= 55 && Marks <= 69)
{
    console.log("Grade C");
}
else if(Marks >= 40 && Marks <= 54)
{
    console.log("Grade D");
}
else if(Marks < 40)
{
    console.log("Grade F");
}
else
{
    console.log("Invalid Marks");
}