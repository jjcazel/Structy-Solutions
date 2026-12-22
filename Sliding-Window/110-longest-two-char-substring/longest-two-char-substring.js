
//O(n) time and O(n) space where n is the length of the string
const longestTwoCharSubstring = (s) => {
  const windowCount = {}; // {x: 1, y: 1, z: 1}
  let start = 0; // 0
  let longest = 0; // 2

  for (let end = 0; end < s.length; end++) { // end = 2
    const leadingChar = s[end];
    if (!(leadingChar in windowCount)) {
      windowCount[leadingChar] = 0;
    }
    windowCount[leadingChar]++;

    while (Object.keys(windowCount).length > 2) {
      const trailingChar = s[start];
      windowCount[trailingChar]--;
      if (windowCount[trailingChar] === 0) {
        delete windowCount[trailingChar];
      }
      start++;
    }

    if (Object.keys(windowCount).length === 2) {
      longest = Math.max(longest, end - start + 1);
    }
  }

  return longest;
};

module.exports = {
  longestTwoCharSubstring,
};
