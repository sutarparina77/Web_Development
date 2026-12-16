let Name = "Harry Potter";
let Num = 45;

console.log("Original string :", Name);
console.log("Original string Type :", typeof Name);

console.log("String to number");

console.log("Using Number() :", Number(Name));
console.log("Using parseInt() :", parseInt(Name));
console.log("Using parseFloat() :", parseFloat(Name));
console.log("Using Unary + :", +Name);

console.log(" Number to string");

console.log("Using String() :", String(Num));
console.log("Using toString() :", Num.toString());
console.log("Using + \"\" :", Num + "");
console.log("Using template literal :", `${Num}`);


