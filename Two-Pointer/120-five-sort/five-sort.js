
//O(n) time and O(1) space where n is the left pointer and m is the right pointer
const fiveSort = (nums) => {
  let right = nums.length - 1;
  let left = 0;

  while (left <= right) {
    if (nums[left] === 5 && nums[right] !== 5) {
      const tempRight = nums[right];
      const tempLeft = nums[left];
      nums[right] = tempLeft;
      nums[left] = tempRight;
      right--;
      left++;
    } else if (nums[left] === 5 && nums[right] === 5) {
      right--;
    } else {
      left++;
    }
  }

  return nums;
};

console.log(fiveSort([1, 2, 5]));

module.exports = {
  fiveSort,
};
