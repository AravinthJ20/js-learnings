



console.log('js')
setTimeout(()=>{
    console.log('hello')
},1000)
console.log('js learning')


// What is Non-Blocking I/O?

// Non-Blocking I/O means a program does not wait for an operation (file read, database query, API call, etc.) to complete before continuing to execute the next line of code.

// Real-Life Example

// Imagine you order food in a restaurant.

// Blocking
// Order food.
// Stand at the counter and wait.
// Food arrives.
// Then do other work.

// You are blocked until the food is ready.

// Non-Blocking
// Order food.
// Get a token.
// Continue talking with friends.
// Food is ready → restaurant notifies you.