// https://leetcode.com/problems/defuse-the-bomb/description/

function decrypt(code: number[], k: number): number[] {
  let result: number[] = [];

  for (let i = 0; i < code.length; i++) {
    if (k === 0) {
      result.push(code[i] * 0);
    }

    if (k > 0) {
      let sum = 0;

      for (let step = 1; step <= k; step++) {
        const index = (i + step) % code.length;
        sum += code[index];
      }
      result.push(sum);
    }

    if (k < 0) {
      let sum = 0;

      for (let step = 1; step <= -k; step++) {
        const index = ((i - step) % code.length + code.length) % code.length;
        sum += code[index];
      }
      result.push(sum);
    }
  }

  console.log('result:', result);
  return result;
};

decrypt([2,4,9,3], -2);
