// These run later, after async work finishes.
// Used in:
// API calls
// DB queries
// File read/write
// Timers
// Events

setTimeout(() => {
  console.log("Runs after 2 seconds");
}, 2000);


