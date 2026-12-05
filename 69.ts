// https://leetcode.com/problems/richest-customer-wealth/description/

function maximumWealth(accounts: number[][]): number {
  let result = 0;

  for (let i = 0; i < accounts.length; i++) {
    let sum = 0;

    for (let j = 0; j < accounts[i].length; j++) {
      sum += accounts[i][j];

      if (sum > result) {
        result = sum;
      }
    }
  }
  return result;
};

console.log(maximumWealth([[1,2,3],[3,2,1]]));
console.log(maximumWealth([[1,5],[7,3],[3,5]]));
