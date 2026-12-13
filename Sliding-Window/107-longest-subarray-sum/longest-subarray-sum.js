
// O(n) time and O(1) space
const longestSubarraySum = (nums, targetSum) => {
  let longest = -1;

  let currSum = 0;
  let start = 0;

  for (let end = 0; end < nums.length; end++) {
    currSum += nums[end];
    while (currSum > targetSum) {
      currSum -= nums[start];
      start++;
    }

    if (currSum === targetSum) {
      longest = Math.max(longest, end - start + 1);
    }
  }

  return longest;
};


module.exports = {
  longestSubarraySum,
};
