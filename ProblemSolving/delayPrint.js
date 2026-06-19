async function printNumbers() {
  for (let i = 1; i <= 5; i++) {
    await new Promise(r => setTimeout(r, 1000));
    console.log(i);
  }
}
printNumbers();