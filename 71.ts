// https://leetcode.com/problems/shuffle-the-array/description/

function shuffle(nums: number[], n: number): number[] {
  let result = [];

  for (let i = 0; i < n; i++) {
    result.push(nums[i]);
    result.push(nums[i + n]);
  }

  return result;
};

console.log(shuffle([2,5,1,3,4,7], 3));
