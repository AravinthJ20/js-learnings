// These run immediately during function execution.

function greet(name, callback) {
  console.log("Hello " + name);
  callback(); // runs immediately
}

greet("Arun", () => {
  console.log("Welcome!");
});
