let No1 = 0, No2 = 0, No3 = 0;

No1 = prompt("Enter 1st Number:");
No2 = prompt("Enter 2nd Number:");
No3 = prompt("Enter 3rd Number:");

if(No1 > No2 && No1 > No3)
{
    console.log("The largest no. is :", No1);
}
else if(No2 > No1 && No2 > No3)
{
    console.log("The largest no. is :", No2);
}
else
{
    console.log("The largest no. is :", No3);
}