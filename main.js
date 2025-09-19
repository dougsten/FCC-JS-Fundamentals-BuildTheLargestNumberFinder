function largestOfAll(arry) {
    for (let i = 0; i < arry.length; i++) {
        arry[i] = Math.max(...arry[i]);
    }
    return arry;
  };



const largest = largestOfAll([[4, 5, 1, 3], [13, 27, 18, 26], [32, 35, 37, 39], [1000, 1001, 857, 1]]);

console.log(largest);