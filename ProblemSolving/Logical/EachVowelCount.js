function countEachVowel(str) {
    const result = {
        a: 0,
        e: 0,
        i: 0,
        o: 0,
        u: 0
    };

    for (let char of str.toLowerCase()) {
        console.log(char,'char')
        if (result.hasOwnProperty(char)) {
            result[char]++;
        }
    }

    return result;
}

console.log(countEachVowel("education-e"));