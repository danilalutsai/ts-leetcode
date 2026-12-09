// https://leetcode.com/problems/permutation-difference-between-two-strings/

function findPermutationDifference(s: string, t: string): number {
  let result = 0;

  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    result += Math.abs((s.indexOf(s[i])) - Math.abs(t.indexOf(char)));
  }

  return result;
};

console.log(findPermutationDifference('abc', 'bac'));
console.log(findPermutationDifference('abcde', 'edbac'));
