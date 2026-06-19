// IIFE (Immediately Invoked Function Expression) is a function that is
//  defined and executed immediately after its creation.
//  It is commonly used to create a private scope, avoid global variable pollution, and capture values in closures.
// * should run only once.

(function printAge(age) {
  console.log(age);
})(3)