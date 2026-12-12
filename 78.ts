// https://leetcode.com/problems/running-sum-of-1d-array/

function runningSum(nums: number[]): number[] {
  let result: number[] = [];

  console.log('slice 0, 0:', nums.slice(0, 0));

  for (let i = 1; i <= nums.length; i++) {
    result.push(nums.slice(0, i).reduce((acc, num) => acc + num, 0));
  }

  return result;
};

console.log(runningSum([1,2,3,4])); // [1,3,6,10]
