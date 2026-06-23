const num = 5;

for (let i = 1; i <= num; i++) {
    let x = i - 1;
    let row = "";

    // Leading spaces
    for (let j = i; j <= num - 1; j++) {
        row += "   ";
    }

    // Ascending numbers
    for (let j = 0; j <= x; j++) {
        row += (i + j) + "  ";
    }

    // Descending numbers
    for (let j = 1; j <= x; j++) {
        row += (i + x - j) + "  ";
    }

    console.log(row);
}