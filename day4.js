function ispalindrome(str){
    let str1 = str.split('').reverse().join('')
    if (str1==str){
        return true;
    }
    else{
        return false;
    }
}
let str = "madam";
let pal = ispalindrome(str);
if (pal==true){
    console.log(`${str} is palindrome`)
}
else{
    console.log(`${str} is not a palindrome`)
}