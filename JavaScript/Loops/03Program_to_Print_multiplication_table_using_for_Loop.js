let No = 0, i = 0;

No = Number(prompt("Enter a number:"));

console.log("Multiplication Table of " + No);

for (i = 1; i <= 10; i++) 
{
    console.log(No + " x " + i + " = " + (No * i));
}