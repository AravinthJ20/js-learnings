// Callback defined separately (better for reuse & debugging)
function onDone() {
  console.log("Task completed");
}

setTimeout(onDone, 1000);
