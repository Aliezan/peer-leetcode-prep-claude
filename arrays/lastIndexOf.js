const lastIndexOf = (arr, x) => {
    let found = -1
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === x) {
            found = i
        }
    }

    return found
}

console.log(lastIndexOf([4, 2, 4, 1], 4))
console.log(lastIndexOf([1, 2], 9))
console.log(lastIndexOf([7], 7))
console.log(lastIndexOf([], 7))