
//O(n) time and O(1) space
const findSubarraySum = (nums, targetSum) => {
  let currSum = 0;
  let start = 0;

  for (let end = 0; end < nums.length; end++) {
    currSum += nums[end];

    while (currSum > targetSum) {
      currSum -= nums[start];
      start++;
    }

    if (currSum === targetSum) {
      return [start, end];
    }
  }
};

module.exports = {
  findSubarraySum,
};
