//O(n) time and O(1) space
const maxOnesWithSingleFlip = (s) => {
  let zeroCount = 0;
  let start = 0;
  let longest = 0;

  for (let end = 0; end < s.length; end++) {
    if (s[end] === '0') zeroCount++;

    while (zeroCount > 1) {
      if (s[start] === '0') zeroCount--;
      start++;
    }

    if (zeroCount <= 1) {
      longest = Math.max(longest, end - start + 1);
    }
  }

  return longest;
};

// 1. keep a count of how many zeros are in the current window
//   1a. Keep widening it until it goes above 1.
//   1b. shrink it until it goes back to 1 or less.
// 2. Track the longest window we were able to make with only 1 zero in it




module.exports = {
  maxOnesWithSingleFlip,
};
