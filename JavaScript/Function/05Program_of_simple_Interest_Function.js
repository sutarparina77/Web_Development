let Principal = 0, Rate = 0, Time = 0, SI = 0;

Principal = Number(prompt("Enter Principle Amount :"));
Rate = Number(prompt("Enter Rate :"));
Time = Number(prompt("Enter Time :"));

function Calc_Sim_Intr(Principal, Rate, Time)
{
    SI = (Principal * Rate * Time) / 100;

    return SI;
}

console.log("Simple Interest is = " + Calc_Sim_Intr(Principal, Rate, Time));
