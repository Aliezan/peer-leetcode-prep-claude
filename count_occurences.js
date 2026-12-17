const countOccurences = (arrNum) => {
    const counts = new Map()

    for (const n of arrNum) {
        let curr = counts.get(n)
        if (curr === undefined) {
            curr = 0
        }
        counts.set(n, curr + 1)
    }

    return counts
}

console.log(countOccurences([3,1,3,3,2]))


