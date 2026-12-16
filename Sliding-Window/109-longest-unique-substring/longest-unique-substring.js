
//O(n) time and O(n) space
const longestUniqueSubstring = (s) => {
  const chars = new Set();
  let longest = 0;
  let start = 0;

  for (let end = 0; end < s.length; end++) {
    const leadingChar = s[end];

    while (chars.has(leadingChar)) {
      const trailingChar = s[start];
      chars.delete(trailingChar);
      start++;
    }

    chars.add(leadingChar);
    longest = Math.max(longest, end - start + 1);
  }

  return longest;
};



// 1. Use a variable-size sliding window.
//   1a. keep a hash map for the current window
// 2. Track the longest window seen
// 3. Keep moving the end of the window 
// 4. Shrink the window by incrementing the start index if we encounter a dupliate character that is aready in the hash map (count > 1)...
// 5. Return the longest substring seen

module.exports = {
  longestUniqueSubstring,
};
