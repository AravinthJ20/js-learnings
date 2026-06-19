function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
      console.log(`Balance: ${balance}`);
    },

    withdraw(amount) {
      balance -= amount;
      console.log(`Balance: ${balance}`);
    }
  };
}

const account = createBankAccount(1000);

account.deposit(500);   // Balance: 1500
account.withdraw(200);  // Balance: 1300

//--------------------------------------------------
function createUser(username) {
  return function () {
    console.log(`Welcome ${username}`);
  };
}

const login = createUser("Aravinth");

login(); // Welcome Aravinth

// balance is private.
// No one can access it directly.
// console.log(account.balance); // undefined

// But deposit() and withdraw() can still use it because they remember the scope where they were created.