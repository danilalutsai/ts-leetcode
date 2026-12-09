// https://leetcode.com/problems/count-the-number-of-consistent-strings/description/

function countConsistentStrings(allowed: string, words: string[]): number {
  let result = 0;

  for (let i = 0; i < words.length; i++) {
    let isConsistent = true;

    for (let j = 0; j < words[i].length; j++) {
      if (!allowed.includes(words[i][j])) {
        isConsistent = false;
      }
    }
    if (isConsistent) {
      result += 1;
    }
  }
  return result;
};

console.log(countConsistentStrings('ab', ["ad","bd","aaab","baa","badab"]));
