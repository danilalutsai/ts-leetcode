// https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/

function minMovesToSeat(seats: number[], students: number[]): number {
  let result: number = 0;
  
  seats.sort((a, b) => a - b);
  students.sort((a, b) => a - b);

  for (let i = 0; i < seats.length; i++) {
    result += Math.abs(students[i] - seats[i]);
  }

  return result;
};

console.log(minMovesToSeat([3,1,5], [2,7,4]));
console.log(minMovesToSeat([4,1,5,9], [1,3,2,6]));
console.log(minMovesToSeat([2,2,6,6], [1,3,2,6]));
