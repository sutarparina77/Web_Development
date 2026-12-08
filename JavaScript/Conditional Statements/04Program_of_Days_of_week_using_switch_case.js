let Day = 0;

Day = Number(prompt("Enter a number (1-7):"));

switch(Day)
{
    case 1: 
    console.log("Day is Monday");
    break;

    case 2: 
    console.log("Day is Tuesday");
    break;

    case 3: 
    console.log("Day is Wednesday");
    break;

    case 4: 
    console.log("Day is Thursday");
    break;

    case 5: 
    console.log("Day is Friday");
    break;

    case 6:
    console.log("Day is Saturday");
    break;

    case 7: 
    console.log("Day is Sunday");
    break;

    default :
    console.log("Invalid Day");
    break;
}