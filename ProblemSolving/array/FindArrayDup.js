function findDuplicates(arr) {
  const seen = new Set();
  const dup = new Set();
  for (let n of arr) {
    if (seen.has(n)) dup.add(n);
    else seen.add(n);
  }
  return [...dup];
}
console.log(findDuplicates([1, 2, 3, 2, 4, 5, 1])); // Output: [1, 2]