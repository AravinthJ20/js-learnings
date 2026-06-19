function getUserFromDB(cb) {
  setTimeout(() => cb(null, { id: 1, name: "Arun" }), 500);
}

function getOrders(userId, cb) {
  setTimeout(() => cb(null, [{ id: 101 }, { id: 102 }]), 500);
}

function getPayments(orderId, cb) {
  setTimeout(() => cb(null, { amount: 2500 }), 500);
}

console.log("A. App started");

getUserFromDB((err, user) => {
  console.log("D. Got user");

  getOrders(user.id, (err, orders) => {
    console.log("E. Got orders");

    getPayments(orders[0].id, (err, payment) => {
      console.log("F. Got payment:", payment);
    });
  });
});

console.log("B. Doing some other work...");
console.log("C. Still running other code...");
