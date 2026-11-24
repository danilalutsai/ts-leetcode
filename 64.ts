// https://leetcode.com/problems/count-prefix-and-suffix-pairs-i/

function countPrefixSuffixPairs(words: string[]): number {
  let count = 0;

  for (let i = 0; i < words.length; i++) {
    for (let j = i + 1; j < words.length; j++) {
      const str1 = words[i];
      const str2 = words[j];
      if (str2.startsWith(str1) && (str2.endsWith(str1))) {
        count++;
      }
    }
  }
  return count;
};

console.log(countPrefixSuffixPairs(["a","aba","ababa","aa"]));
