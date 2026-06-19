// 1.Handle Asynchronous Operations
// JavaScript is non-blocking. So things like:
// API calls
// DB queries
// File reading
// Timers
// don’t wait. Callbacks tell JS what to do after the task completes.

setTimeout(() => {
  console.log("This runs after 2 seconds");
}, 2000);
