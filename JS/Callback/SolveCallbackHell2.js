async function doFlow() {
  await login("Arun");
  await getProfile();
  await getOrders();
  await processPayment();
  console.log("All steps completed ✅");
}

doFlow();
