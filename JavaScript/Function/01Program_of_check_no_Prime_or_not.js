let No = 0, i = 0;

No = Number(prompt("Enter any positive integer :"));

function CheckPrime(No)
{
    if(No < 1)
    {
        console.log("Invalid number :");
    }

    for(i = 2; i < No; i++)
    {
        if(No % i == 0)
        {
            break;
        }
    }
    
    if(No == i)
    {
        console.log("Number " + No + " is prime");
    }
    else
    {
        console.log("Number " + No + " is not prime");
    }

}
CheckPrime(No);