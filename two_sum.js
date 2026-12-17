const twoSum = (arr, target) => {
    const seen = new Map();

    for (let i = 0; i < arr.length; i++) {
        const partner = target - arr[i]

        if (seen.has(partner)) {
            return {"array":[seen.get(partner), i],"map": seen }
        }

        seen.set(arr[i], i)
    }

    return null
    

}

console.log(twoSum([3,2,4], 6))