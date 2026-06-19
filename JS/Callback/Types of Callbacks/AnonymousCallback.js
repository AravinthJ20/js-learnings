
// Callbacks without a name (inline functions)



setTimeout(function () {
  console.log("Anonymous callback");
}, 1000);


setTimeout(() => {
  console.log("Arrow callback");
}, 1000);
