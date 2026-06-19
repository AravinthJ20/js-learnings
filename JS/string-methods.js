// string-methods.js

// split()
// join()
// slice()
// substring()
// replace()
// replaceAll()
// includes()
// startsWith()
// endsWith()
// trim()
// toUpperCase()
// toLowerCase()
// indexOf()
// charAt()
// match()

const str = " Hello JavaScript World ";

// 1. length
console.log("length:", str.length);

// 2. trim()
console.log("trim:", str.trim());

// 3. trimStart()
console.log("trimStart:", str.trimStart());

// 4. trimEnd()
console.log("trimEnd:", str.trimEnd());

// 5. toUpperCase()
console.log("toUpperCase:", str.toUpperCase());

// 6. toLowerCase()
console.log("toLowerCase:", str.toLowerCase());

// 7. charAt()
console.log("charAt:", str.charAt(1));

// 8. at()
console.log("at:", str.at(-1));

// 9. indexOf()
console.log("indexOf:", str.indexOf("JavaScript"));

// 10. lastIndexOf()
console.log("lastIndexOf:", "hello hello".lastIndexOf("hello"));

// 11. includes()
console.log("includes:", str.includes("JavaScript"));

// 12. startsWith()
console.log("startsWith:", str.trim().startsWith("Hello"));

// 13. endsWith()
console.log("endsWith:", str.trim().endsWith("World"));

// 14. slice()
console.log("slice:", str.slice(1, 6));

// 15. substring()
console.log("substring:", str.substring(1, 6));

// 16. substr() (Deprecated)
console.log("substr:", str.substr(1, 5));

// 17. replace()
console.log(
  "replace:",
  str.replace("JavaScript", "Node.js")
);

// 18. replaceAll()
console.log(
  "replaceAll:",
  "hi hi hi".replaceAll("hi", "hello")
);

// 19. split()
console.log(
  "split:",
  str.trim().split(" ")
);

// 20. concat()
console.log(
  "concat:",
  "Hello".concat(" ", "World")
);

// 21. repeat()
console.log(
  "repeat:",
  "Hi ".repeat(3)
);

// 22. padStart()
console.log(
  "padStart:",
  "5".padStart(3, "0")
);

// 23. padEnd()
console.log(
  "padEnd:",
  "5".padEnd(3, "0")
);

// 24. match()
console.log(
  "match:",
  "hello123".match(/\d+/)
);

// 25. search()
console.log(
  "search:",
  "hello123".search(/\d/)
);

// 26. localeCompare()
console.log(
  "localeCompare:",
  "apple".localeCompare("banana")
);

// 27. valueOf()
console.log(
  "valueOf:",
  str.valueOf()
);

// 28. toString()
console.log(
  "toString:",
  str.toString()
);

// 29. String.raw()
console.log(
  String.raw`Hello\nWorld`
);

// 30. String.fromCharCode()
console.log(
  String.fromCharCode(65, 66, 67)
);

// 31. String.fromCodePoint()
console.log(
  String.fromCodePoint(128512)
);