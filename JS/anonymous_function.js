// n Anonymous Function is a function without a name.

// Syntax
// function () {
//     console.log("Hello");
// }

// This function has no name, so it cannot be called directly by itself.

// Anonymous Function Assigned to a Variable
// const greet = function () {
//     console.log("Hello");
// };

// greet();

// Output:

// Hello

// Here:

// function() {} → Anonymous function
// Stored in variable greet
// Anonymous Function as a Callback
// setTimeout(function () {
//     console.log("Executed after 2 seconds");
// }, 2000);

// The function passed to setTimeout is anonymous.

// Anonymous Function with Array Methods
// const numbers = [1, 2, 3];

// numbers.forEach(function (num) {
//     console.log(num);
// });

// Output:

// 1
// 2
// 3
// Anonymous Arrow Function
// const greet = () => {
//     console.log("Hello");
// };

// greet();

// Arrow functions are often anonymous too.

// Named Function vs Anonymous Function
// Named Function
// function add(a, b) {
//     return a + b;
// }

// add(10, 20);
// Anonymous Function
// const add = function (a, b) {
//     return a + b;
// };

// add(10, 20);
// Real-Time Example

// Imagine a button click:

// button.addEventListener("click", function () {
//     console.log("Button clicked");
// });

// The click handler is used only once, so giving it a separate name is unnecessary.

// Interview Definition

// Anonymous Function:
// A function that does not have a name. It is commonly used as a callback function, event handler, or assigned to a variable for later execution.

// const sayHello = function () {
//     console.log("Hello");
// };

// The function itself is anonymous; sayHello is just the variable that references it.