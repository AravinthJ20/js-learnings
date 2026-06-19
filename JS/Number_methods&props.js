// number-methods.js
// toFixed()
// parseInt()
// parseFloat()
// Number()
// Number.isInteger()
// Number.isNaN()
// Math.round()
// Math.floor()
// Math.ceil()
// Math.random()
// Math.max()
// Math.min()



const num = 123.456;

// 1. toFixed()
console.log("toFixed:", num.toFixed(2)); // 123.46

// 2. toPrecision()
console.log("toPrecision:", num.toPrecision(5)); // 123.46

// 3. toString()
console.log("toString:", num.toString());

// 4. toExponential()
console.log("toExponential:", num.toExponential(2));

// 5. valueOf()
console.log("valueOf:", num.valueOf());

// 6. Number.isInteger()
console.log("isInteger:", Number.isInteger(123));

// 7. Number.isFinite()
console.log("isFinite:", Number.isFinite(123));

// 8. Number.isNaN()
console.log("isNaN:", Number.isNaN(NaN));

// 9. Number.parseInt()
console.log("parseInt:", Number.parseInt("123.45"));

// 10. Number.parseFloat()
console.log("parseFloat:", Number.parseFloat("123.45"));

// 11. Number()
console.log("Number:", Number("100"));

// 12. Number.isSafeInteger()
console.log(
  "isSafeInteger:",
  Number.isSafeInteger(9007199254740991)
);

// Number Properties
console.log("MAX_VALUE:", Number.MAX_VALUE);
console.log("MIN_VALUE:", Number.MIN_VALUE);
console.log("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
console.log("MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER);
console.log("POSITIVE_INFINITY:", Number.POSITIVE_INFINITY);
console.log("NEGATIVE_INFINITY:", Number.NEGATIVE_INFINITY);
console.log("NaN:", Number.NaN);
console.log("EPSILON:", Number.EPSILON);