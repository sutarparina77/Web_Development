let No1 = 0, No2 = 0;

No1 = Number(prompt("Enter 1st no :"));
No2 = Number(prompt("Enter 2nd no :"));

//Function Declaration
function Sum(No1, No2)
{
    return No1 + No2;
}

//Function Expression
const Mul = function(No1, No2)
{
    return No1 * No2;
}

//Function call
let Res1 = Sum(No1, No2);
let Res2 = Mul(No1, No2);

console.log("Addition = " + Res1);
console.log("Multiplication = " + Res2);

