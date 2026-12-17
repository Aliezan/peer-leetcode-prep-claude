const isSorted = (arr) => {
    
    for(let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i-1]) {
            return false
        }
    }

    return true
}

console.log(isSorted([1,2,2,5]))
console.log(isSorted([1,3,2]))
console.log(isSorted([]))
console.log(isSorted([7]))