const maxValue = (arr) => {
    if (arr.length === 0) return null;
   let best = arr;
   
   for (let i = 0; i < arr.length; i++) {
    if (arr[i] > best) {
        best = arr[i]
    }
   }

   return best
}

console.log(maxValue([3,9,2])) // 9
console.log(maxValue([-5, -1, -8])) // -1
console.log(maxValue([])) // null