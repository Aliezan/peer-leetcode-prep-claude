// for (let i = 0; i < nums.length; i++) {
//   for (let j = i + 1; j < nums.length; j++) {
//     if (nums[i] === nums[j]) return true;
//   }
// }
// return false;
// compares 1st index to 2nd until the index ends

// [1,3,2,2]
// max len = 4
// 1st
// i = 0 -> [1]
// j = 0 + 1 = 1 -> [3]
// false 

// 2nd
// i = 1 -> [3]
// j = 1 + 1 = 2 -> [2]
// false

// 3rd
// i = 2 -> [2]
// j = 2 + 1 = 3 -> [2]
// true


const containsDuplicate = (arr) => {
    const nums = new Set()
    for (const v of arr) {
      if (nums.has(v)) {
        return true
      }
      nums.add(v)
    }
    return false

}

console.log(containsDuplicate([1,3,3,2]))


