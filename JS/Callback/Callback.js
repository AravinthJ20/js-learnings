
//A callback is just a function that you pass into another function, to be called later.

function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

function sayBye() {
  console.log("Bye!");
}

greet("Arun", sayBye);


