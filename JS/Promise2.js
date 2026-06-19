Promise States

A Promise has 3 states:

1. Pending

Operation is still running.

const promise = new Promise(() => {});

State: Pending

2. Fulfilled (Resolved)

Operation completed successfully.

Promise.resolve("Success");

State: Fulfilled

3. Rejected

Operation failed.

Promise.reject("Error");

State: Rejected

Creating a Promise
const promise = new Promise((resolve, reject) => {

    let success = true;

    if (success) {
        resolve("Data received");
    } else {
        reject("Something went wrong");
    }

});
Consuming a Promise
promise
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    });

Output:

Data received
Real-Time Example (API Call)
function fetchUser() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve({
                id: 1,
                name: "Aravinth"
            });
        }, 2000);

    });
}

fetchUser()
    .then(user => console.log(user))
    .catch(err => console.log(err));



    Promise Chaining

Instead of nested callbacks:

getUser()
.then(user => getOrders(user.id))
.then(order => getPayment(order.id))
.then(payment => console.log(payment))
.catch(err => console.log(err));


// . Returning Values
// Promise.resolve(10)
//     .then(num => num * 2)
//     .then(num => num * 3)
//     .then(console.log);


// Promise.all()

// Waits for ALL promises.

Promise.all([
    Promise.resolve(1),
    Promise.resolve(2),
    Promise.resolve(3)
])
.then(console.log);

//real time example
const userPromise = getUser();
const orderPromise = getOrders();
const paymentPromise = getPayment();

Promise.all([
    userPromise,
    orderPromise,
    paymentPromise
])
.then(data => {
    console.log(data);
});



// Promise.allSettled()

// Waits for all promises.

// Never fails.

// Promise.allSettled([
//     Promise.resolve("Success"),
//     Promise.reject("Failed")
// ])
// .then(console.log);


// Promise.race()

// First settled promise wins.

// Promise.race([
//     new Promise(res => setTimeout(() => res("A"), 3000)),
//     new Promise(res => setTimeout(() => res("B"), 1000))
// ])
// .then(console.log);


// Promise.any()

// First successful promise wins.

// Promise.any([
//     Promise.reject("Error1"),
//     Promise.resolve("Success"),
//     Promise.resolve("Done")
// ])
// .then(console.log);



function fetchUsers() {

    return fetch(
        "https://jsonplaceholder.typicode.com/users"
    )
    .then(res => res.json());

}

fetchUsers()
    .then(users => console.log(users))
    .catch(err => console.log(err));


//     Callback	Promise
// Callback Hell	Chaining
// Hard Error Handling	Easy Error Handling
// Less Readable	More Readable
// Nested Structure	Flat Structure