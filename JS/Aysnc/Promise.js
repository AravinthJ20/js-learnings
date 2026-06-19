function getUserFromDB() {
  return new Promise(resolve => {
    setTimeout(() => resolve({ id: 1, name: "Arun" }), 500);
  });
}

function getOrders(userId) {
  return new Promise(resolve => {
    setTimeout(() => resolve([{ id: 101 }, { id: 102 }]), 500);
  });
}

function getPayments(orderId) {
  return new Promise(resolve => {
    setTimeout(() => resolve({ amount: 2500 }), 500);
  });
}

console.log("A. App started");

async function flow() {
  console.log("D. Flow started");

  const user = await getUserFromDB();
  console.log("E. Got user");

  const orders = await getOrders(user.id);
  console.log("F. Got orders");

  const payment = await getPayments(orders[0].id);
  console.log("G. Got payment:", payment);
}

flow();

console.log("B. Doing some other work...");
console.log("C. Still running other code...");
