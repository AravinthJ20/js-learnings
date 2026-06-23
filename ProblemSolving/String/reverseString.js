function reverseString(str) 
{
    console.log(str.split(""))
       console.log(str.split("").reverse())
  return str.split("").reverse().join("");
}

console.log(reverseString("GeeksForGeeks"));