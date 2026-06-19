// A higher-order function (HOF) in JavaScript is a function that either:

// Takes another function as an argument, or
// Returns a function as its result, or

// Imagine:

// A normal worker → does a specific task
// A manager → assigns tasks to other workers

// 👉 The manager is “higher level” because they deal 
// with workers (functions), not just tasks (values)
//example1

function greet(name) {
  return "Hello " + name;
}

function processUserInput(callback) {
  const name = "Aravinth";
  return callback(name);
}

console.log(processUserInput(greet));


// processUserInput is a higher-order function
// It takes greet (another function) as an argument


function multiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = multiplier(2);
console.log(double(5)); // Output: 10
// multiplier returns a new function
// So it is a higher-order function



// Built-in Higher-Order Functions
// JavaScript has many built-in HOFs:
// 1. map()
// JavaScriptconst numbers = [1, 2, 3];const squares = numbers.map(n => n * n);console.log(squares); // [1, 4, 9]``Show more lines
// 2. filter()
// JavaScriptconst nums = [1, 2, 3, 4];const even = nums.filter(n => n % 2 === 0);console.log(even); // [2, 4]Show more lines
// 3. reduce()
// JavaScriptconst nums = [1, 2, 3, 4];const sum = nums.reduce((acc, n) => acc + n, 0);console.log(sum); // 10Show more lines

// 🎯 Why Use Higher-Order Functions?

// Code becomes more reusable
// Helps follow functional programming patterns
// Makes code cleaner and shorter
//  Enables abstraction
