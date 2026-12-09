// https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/

function kidsWithCandies(candies: number[], extraCandies: number): boolean[] {
  let maxCandies = 0;
  let result = [];

  for (let i = 0; i < candies.length; i++) {
    if (maxCandies < candies[i]) {
      maxCandies = candies[i];
    }
  }

  for (let i = 0; i < candies.length; i++) {
    if ((candies[i] + extraCandies) >= maxCandies) {
      result.push(true);

    } else {
      result.push(false);
    }
  }

  return result;
};


function kidsWithCandiesEasier(candies: number[], extraCandies: number): boolean[] {
  const max = Math.max(...candies);

  return candies.map((candy) => candy + extraCandies >= max);
}


console.log(kidsWithCandies([2,3,5,1,3], 3));
console.log(kidsWithCandiesEasier([2,3,5,1,3], 3));

console.log(kidsWithCandies([4,2,1,1,2], 1));
console.log(kidsWithCandiesEasier([4,2,1,1,2], 1));
