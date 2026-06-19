// A closure is a function that remembers and can 
// access variables its outer lexical scope even 
// after the outer function has completed execution. 
//diff : Lexical Scope = The rule that determines where variables can be accessed.
//Closure = A function remembering variables from its lexical scope even after the outer function has finished.

function outer() {

    let count = 0;



    function inner() {

        count++;

        console.log(count);

    }



    return inner;

}



const counter = outer();



counter(); // 1 

counter(); // 2 

counter(); // 3 



// First: What happens when outer() runs?
// const counter = outer();

// JavaScript creates an execution context for outer.

// Memory looks like:

// outer Scope
// ----------------
// count = 0
// inner = function

// Then it reaches:

// return inner;

// Normally, after outer() finishes, its local variables should be removed:

// count = destroyed
// inner = destroyed

// But JavaScript notices:

// "Wait! The returned function inner is still using count."

// So it cannot destroy count.

// Instead it creates a special hidden object called a Closure Environment.

// Closure Environment
// -------------------
// count = 0

// and attaches it to inner.

// counter
//    |
//    v
// inner function
//    |
//    v
// Closure Environment
// count = 0
// Now first call
// counter();

// JavaScript executes:

// function inner() {
//   count++;
//   console.log(count);
// }

// It looks for count.

// Is count inside inner? ❌ No
// Check closure environment? ✅ Yes
// count = 0

// Then:

// count++;

// becomes

// count = 1

// Output:

// 1

// Memory now:

// Closure Environment
// -------------------
// count = 1
// Second call
// counter();

// Again JavaScript looks for count.

// Closure Environment
// count = 1

// Then:

// count++;

// becomes

// count = 2

// Output:

// 2

// Memory now:

// Closure Environment
// -------------------
// count = 2