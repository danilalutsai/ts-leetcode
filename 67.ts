// https://leetcode.com/problems/weighted-word-mapping/description/

function mapWordWeights(words: string[], weights: number[]): string {
  let result = "";

  for (let word of words) {
    let sum = 0;

    for (let ch of word) {
      const index = ch.charCodeAt(0) - 97;
      sum += weights[index];
    }
    const mod = sum % 26;
    const letter = String.fromCharCode('z'.charCodeAt(0) - mod);
    result += letter;
  }

  return result;
};

console.log(mapWordWeights(["abcd","def","xyz"], [5,3,12,14,1,2,3,2,10,6,6,9,7,8,7,10,8,9,6,9,9,8,3,7,7,2])); // rij
