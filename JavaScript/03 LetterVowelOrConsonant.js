let Ch;

function Check_Vowel_Cons(Ch){
    if(Ch >= 'a' && Ch <= 'z')
    {
        if(Ch == 'A' || Ch == 'E' || Ch == 'I' || Ch == 'O' || Ch == 'U' || Ch == 'a' || Ch == 'e' || Ch == 'i' || Ch == 'o' || Ch == 'u')
        {
            console.log("The Character " + Ch + " is Vowel");
        }
        else{
            console.log("The Character " + Ch + " is consonant");
        }
    }
    else{
        console.log("Please enter a valid input");
    }
}

let Ch = prompt("Enter a Letter");
Check_Vowel_Cons(Ch);
