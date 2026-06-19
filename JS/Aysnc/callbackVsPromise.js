function getUserFromDB(cb) {
  setTimeout(() => {
    cb({ id: 1, name: "Arun" });
  }, 1000);
}

getUserFromDB(user => {
  console.log(user); // ✅ after 1 second
});


function getUserFromDB() {
  return new Promise(resolve => {
    setTimeout(() => resolve({ id: 1, name: "Arun" }), 1000);
  });
}

getUserFromDB().then(user => console.log(user));
const user = await getUserFromDB();
console.log(user);

// -------------------------------------------------------------------------------