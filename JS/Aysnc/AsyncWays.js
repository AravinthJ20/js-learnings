//callback way
function getUserFromDB(callback) {
  setTimeout(() => {
    callback(null, { id: 1, name: "Arun" });
  }, 1000);
}

console.log("Start");

getUserFromDB((err, user) => {
  if (err) return console.error(err);
  console.log("Callback result:", user);
});

console.log("End");

//promise way
function getUserFromDB() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Arun" });
    }, 1000);
  });
}

console.log("Start");

getUserFromDB()
  .then(user => {
    console.log("Promise result:", user);
  })
  .catch(err => console.error(err));

console.log("End");

//async/await way
function getUserFromDB() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ id: 1, name: "Arun" });
    }, 1000);
  });
}

console.log("Start");

async function run() {
  const user = await getUserFromDB();
  console.log("Async/Await result:", user);
}

run();

console.log("End");
