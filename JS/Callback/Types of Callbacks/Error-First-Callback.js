function getUser(id, callback) {
  if (!id) {
    return callback(new Error("User ID required"), null);
  }

  setTimeout(() => {
    callback(null, { id: id, name: "Arun" });
  }, 1000);
}

getUser(1, (err, user) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log(user);
  }
});
