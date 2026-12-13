
// O(n^2) time and O(n) space
const longestUniqueSubstring = (s) => {
  let start = 0;
  let longest = 0;
  let currChars = [];
  
  for (let end = 0; end < s.length; end++) {
    currChars.push(s[end]);
    const uniqueChars = new Set(currChars);

    while (currChars.length > uniqueChars.size) {
      currChars.shift();
      start++;
    }

    if (currChars.length === uniqueChars.size) {
      longest = Math.max(longest, end - start + 1);
    }
  }

  return longest;
};


module.exports = {
  longestUniqueSubstring,
};
