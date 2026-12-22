
//O(n) time and O(1) space where n is the length of nums
const countSubarrayProduct = (nums, targetProduct) => {
  let product = 1;
  let start = 0;
  let count = 0;

  for (let end = 0; end < nums.length; end++) {
    product *= nums[end];

    while (product >= targetProduct && start <= end) {
      product /= nums[start];
      start++;
    }

    count += end - start + 1;
  }

  return count;
};


module.exports = {
  countSubarrayProduct,
};
