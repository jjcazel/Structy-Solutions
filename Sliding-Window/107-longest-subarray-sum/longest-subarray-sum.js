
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
      currSum += nums[end];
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

console.log(longestSubarraySum([1, 5, 2, 4, 9, 2], 11));


module.exports = {
  longestSubarraySum,
};
