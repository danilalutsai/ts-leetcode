// https://leetcode.com/problems/smallest-even-multiple/description/

function smallestEvenMultiple(num: number): number {
  if (num % 2 === 0) {
    return num;
  } else {
    return num * 2;
  }
};

console.log(smallestEvenMultiple(50));
