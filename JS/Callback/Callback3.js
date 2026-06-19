
// 2.Control Execution Order
// Callbacks let you decide what should happen next.

function processOrder(orderId, done) {
  console.log("Processing order:", orderId);
  done();
}

processOrder(101, () => {
  console.log("Order processed successfully");
});
