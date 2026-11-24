// https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/

function countGoodRectangles(rectangles: number[][]): number {
  let largest = 0;
  let count = 0;

  for (const [length, width] of rectangles) {
    const side = Math.min(length, width);

    if (side > largest) {
      largest = side;
      count = 1;
      console.log('largest:', largest);
    } else if (largest === side) {
      count++;
    }
    console.log('count:', count);
  }

  return count;
};

countGoodRectangles([[5,8],[3,9],[5,12],[16,5]]);
