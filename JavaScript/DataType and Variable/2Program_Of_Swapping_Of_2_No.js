let No1 = 0, No2 = 0;

No1 = Number(prompt("Enter 1st Number :"));
No2 = Number(prompt("Enter 2nd Number :"));

console.log("Numbers before swapping :", No1, No2);

No1 = No1 + No2;
No2 = No1 - No2;
No1 = No1 - No2;

console.log("Numbers After swapping :", No1, No2);
