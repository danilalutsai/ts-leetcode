// https://leetcode.com/problems/minimum-element-after-replacement-with-digit-sum/

function minElement(nums: number[]): number {
  let result: number[] = [];

  for (const num of nums) {
    const arr = num.toString().split('');

    let sum = 0;

    for (const n of arr) {
      sum += Number(n);
    }
    result.push(sum);
  }

  return Math.min(...result);
};

console.log(minElement([10,12,13,14]));
console.log(minElement([999,19,199]));
