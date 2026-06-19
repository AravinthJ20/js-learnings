function login(user) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("User logged in:", user);
      resolve();
    }, 1000);
  });
}

function getProfile() {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("Profile fetched");
      resolve();
    }, 1000);
  });
}

function getOrders() {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("Orders fetched");
      resolve();
    }, 1000);
  });
}

function processPayment() {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("Payment processed");
      resolve();
    }, 1000);
  });
}

login("Arun")
  .then(getProfile)
  .then(getOrders)
  .then(processPayment)
  .then(() => console.log("All steps completed ✅"));
