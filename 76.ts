// https://leetcode.com/problems/split-a-string-in-balanced-strings/description/

function balancedStringSplit(s: string): number {
  let r = 0;
  let l = 0;
  let scores = 0;

  for (let i = 0; i < s.length; i++) {
    if (s[i] === 'R') {
      r++;
      s.slice(i, i + 1);
    } else if (s[i] === 'L') {
      l++;
      s.slice(i, i + 1);
    }

    if (r === l) { 
      scores++
      r = 0;
      l = 0;
    }
  }

  return scores;
};

console.log(balancedStringSplit("RLRRLLRLRL"));
console.log(balancedStringSplit("RLRRRLLRLL"));
console.log(balancedStringSplit("LLLLRRRR"));
