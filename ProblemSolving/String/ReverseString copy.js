function reverseStr(str) {
  let res = "";
  console.log(str.length,str[5]);

  for (let i = str.length - 1; i >= 0; i--) {
    res += str[i];
  }
  return res;
}


console.log(reverseStr("hello")); // Output: "olleh"
