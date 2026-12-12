function capitalize(word){
    return(word[0].toUpperCase() + word.slice(1).toLowerCase());
}

let word = "aMaY";

let x = capitalize(word);

console.log(x)