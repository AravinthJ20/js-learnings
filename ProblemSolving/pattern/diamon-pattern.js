const number = 7;

// Upper half of diamond
for (let m = 1; m <= number; m++) {
    let row = "";

    // Spaces
    for (let n = 1; n <= number - m; n++) {
        row += " ";
    }

    // Stars
    for (let n = 1; n <= m * 2 - 1; n++) {
        row += "*";
    }

    console.log(row);
}

// Lower half of diamond
for (let m = number - 1; m > 0; m--) {
    let row = "";

    // Spaces
    for (let n = 1; n <= number - m; n++) {
        row += " ";
    }

    // Stars
    for (let n = 1; n <= m * 2 - 1; n++) {
        row += "*";
    }

    console.log(row);
}