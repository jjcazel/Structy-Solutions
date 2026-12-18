
//O(n) time and O(1) space
const longestSubarraySum = (nums, targetSum) => {
  let longest = -1; // 3
  let start = 0; // 4
  let currSum = 0; // 11

  for (let end = 0; end < nums.length; end++) { // end = 5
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
