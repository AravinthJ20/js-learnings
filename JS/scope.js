
//Scope is the area of a program where a variable is 
// accessible. JavaScript supports Global Scope, Function Scope, Block Scope, and Lexical Scope.

//Global Scope
//Accessible everywhere
let company = "SCH";

function test() {
  console.log(company);
}

//Function Scope
//Accessible only inside the function.
function test() {
  var age = 25;
}

console.log(age); // Error


//block scope
if (true) {
  var a = 10;
  let b = 20;
}

console.log(a); // 10
console.log(b); // Error


//lexical scope
//A child function can access variables from its parent scope.
let company = "SCH";

function outer() {
  let department = "IT";

  function inner() {
    console.log(company);
    console.log(department);
  }

  inner();
}