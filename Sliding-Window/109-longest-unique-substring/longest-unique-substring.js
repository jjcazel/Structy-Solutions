
//n = the length of the s... O(n)
const longestUniqueSubstring = (s) => {
  const windowCount = {};
  let start = 0;
  let longest = 0;

  for (let end = 0; end < s.length; end++) { 
    const leadingChar = s[end];
    if (!(leadingChar in windowCount)) {
      windowCount[leadingChar] = 0;
    }
    windowCount[leadingChar]++;

    while (windowCount[s[end]] > 1) {
      windowCount[s[start]]--;
      start++
    }

    longest = Math.max(longest, end - start + 1);
  }

  return longest;
};

console.log(longestUniqueSubstring("forgeonwards"));

module.exports = {
  longestUniqueSubstring,
};
