const countGreaterThan = (arr, x) => {
    let num = 0;
    for (const v of arr) {
        if (arr.length === 0 && v > x) {
            ++num
        }
    }
    return num

}

console.log(countGreaterThan([1,5,8,3], 4)) // 2
console.log(countGreaterThan([], 4)) // 0