
// O(n) time and O(1) space
const longestSubarraySum = (nums, targetSum) => {
  let maxLength = -1;

  let currSum = nums[0];
  let start = 0;
  let end = 1;
  
  while (start <= end && end <= nums.length) {
    if (currSum === targetSum) {
      let currLength = end - start;
      maxLength = Math.max(maxLength, currLength);
      if (end < nums.length) {
        currSum += nums[end];
      } else {
        break;
      }
      end++;
    } else if (currSum > targetSum) {
      currSum -= nums[start];
      start++;
    } else {
      currSum += nums[end];
      end++;
    }
  }

  return maxLength;
};


module.exports = {
  longestSubarraySum,
};
