
//O(n) time and O(1) space
const countSubarrayProduct = (nums, targetProduct) => {
  let subarrayCount = 0; // 11
  let currProd = 1; // 16
  let start = 0; // 2

  for (let end = 0; end < nums.length; end++) { // end = 4
    currProd *= nums[end];

    while (currProd >= targetProduct && start <= end) {
      currProd /= nums[start];
      start++;
    }

    subarrayCount += end - start + 1;
  }

  return subarrayCount;
};

console.log(countSubarrayProduct([1, 2, 3, 4, 5, 6], 20));



module.exports = {
  countSubarrayProduct,
};
