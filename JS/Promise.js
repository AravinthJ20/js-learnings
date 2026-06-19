// A Promise is an object that represents the eventual success or failure of an asynchronous
//  operation. It was introduced to solve callback hell, improve code readability, support 
//  chaining of asynchronous operations, 
// and provide better error handling through .then(), .catch(), and .finally()
//Before Promises, JavaScript used callbacks for asynchronous operations.
// After Promises were introduced, JavaScript later added async/await, which
//  is built on top of Promises and makes
//  asynchronous code look almost like synchronous code.
// "I promise I'll give you the result later."

const promise = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Hello Promise");
    }, 1000);
});

promise.then(data => console.log(data));


//callback hell example
getUser(function(user) {

    getOrders(user.id, function(orders) {

        getPayment(orders[0].id, function(payment) {

            sendEmail(payment, function(result) {

                console.log("Done");

            });

        });

    });

});

// Callback Hell (Pyramid of Doom)

// Problems:

// Hard to read
// Hard to maintain
// Hard to handle errors
// Difficult to scale

//promise
getUser()
    .then(user => getOrders(user.id))
    .then(orders => getPayment(orders[0].id))
    .then(payment => sendEmail(payment))
    .then(() => console.log("Done"))
    .catch(err => console.log(err));
//     Cleaner code
// Better error handling
// Easy chaining
// Avoids callback hell