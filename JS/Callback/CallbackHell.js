function login(user, callback) {
  setTimeout(() => {
    console.log("User logged in:", user);
    callback();
  }, 1000);
}

function getProfile(callback) {
  setTimeout(() => {
    console.log("Profile fetched");
    callback();
  }, 1000);
}

function getOrders(callback) {
  setTimeout(() => {
    console.log("Orders fetched");
    callback();
  }, 1000);
}

function processPayment(callback) {
  setTimeout(() => {
    console.log("Payment processed");
    callback();
  }, 1000);
}

// Calling them (Callback Hell)
login("Arun", () => {
  getProfile(() => {
    getOrders(() => {
      processPayment(() => {
        console.log("All steps completed ✅");
      });
    });
  });
});
