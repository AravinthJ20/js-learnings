// array-methods.js

// map()
// filter()
// reduce()
// find()
// findIndex()
// some()
// every()
// forEach()
// slice()
// splice()
// sort()
// flatMap()
// includes()
// push()
// pop()

const arr = [1, 2, 3, 4, 5];

console.log("Original Array:", arr);

// 1. push()
arr.push(6);
console.log("push:", arr);

// 2. pop()
arr.pop();
console.log("pop:", arr);

// 3. unshift()
arr.unshift(0);
console.log("unshift:", arr);

// 4. shift()
arr.shift();
console.log("shift:", arr);

// 5. concat()
const arr2 = [6, 7, 8];
console.log("concat:", arr.concat(arr2));

// 6. join()
console.log("join:", arr.join("-"));

// 7. slice()
console.log("slice:", arr.slice(1, 4));

// 8. splice()
const spliceArr = [...arr];
spliceArr.splice(2, 1, 99);
console.log("splice:", spliceArr);

// 9. indexOf()
console.log("indexOf:", arr.indexOf(3));

// 10. lastIndexOf()
console.log("lastIndexOf:", [1, 2, 3, 2].lastIndexOf(2));

// 11. includes()
console.log("includes:", arr.includes(4));

// 12. find()
console.log("find:", arr.find(num => num > 3));

// 13. findIndex()
console.log("findIndex:", arr.findIndex(num => num > 3));

// 14. filter()
console.log("filter:", arr.filter(num => num % 2 === 0));

// 15. map()
console.log("map:", arr.map(num => num * 2));

// 16. forEach()
console.log("forEach:");
arr.forEach(num => console.log(num));

// 17. reduce()
console.log(
  "reduce:",
  arr.reduce((sum, num) => sum + num, 0)
);

// 18. reduceRight()
console.log(
  "reduceRight:",
  ["a", "b", "c"].reduceRight((acc, val) => acc + val)
);

// 19. some()
console.log("some:", arr.some(num => num > 4));

// 20. every()
console.log("every:", arr.every(num => num > 0));

// 21. sort()
console.log("sort:", [4, 2, 8, 1].sort((a, b) => a - b));

// 22. reverse()
console.log("reverse:", [...arr].reverse());

// 23. flat()
console.log("flat:", [1, [2, [3]]].flat(2));

// 24. flatMap()
console.log(
  "flatMap:",
  [1, 2, 3].flatMap(num => [num, num * 2])
);

// 25. fill()
console.log("fill:", new Array(5).fill("A"));

// 26. copyWithin()
console.log(
  "copyWithin:",
  [1, 2, 3, 4, 5].copyWithin(0, 3)
);

// 27. Array.from()
console.log("Array.from:", Array.from("HELLO"));

// 28. Array.isArray()
console.log("Array.isArray:", Array.isArray(arr));

// 29. Array.of()
console.log("Array.of:", Array.of(1, 2, 3));

// 30. entries()
for (const [index, value] of arr.entries()) {
  console.log("entries:", index, value);
}

// 31. keys()
for (const key of arr.keys()) {
  console.log("key:", key);
}

// 32. values()
for (const value of arr.values()) {
  console.log("value:", value);
}

// 33. at()
console.log("at:", arr.at(-1));

// 34. findLast()
console.log(
  "findLast:",
  [1, 2, 3, 4, 5].findLast(num => num % 2 === 0)
);

// 35. findLastIndex()
console.log(
  "findLastIndex:",
  [1, 2, 3, 4, 5].findLastIndex(num => num % 2 === 0)
);

// 36. toReversed()
console.log(
  "toReversed:",
  [1, 2, 3].toReversed()
);

// 37. toSorted()
console.log(
  "toSorted:",
  [3, 1, 2].toSorted()
);

// 38. toSpliced()
console.log(
  "toSpliced:",
  [1, 2, 3, 4].toSpliced(1, 2, 99)
);

// 39. with()
console.log(
  "with:",
  [1, 2, 3].with(1, 100)
);