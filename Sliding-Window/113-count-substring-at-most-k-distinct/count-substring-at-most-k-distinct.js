
//O(n) time and O(k) space, where n = length of the string and k = most num of keys in hash at once
const countSubstringAtMostKDistinct = (s, k) => {
  const windowCount = {};
  let start = 0;
  let substringCount = 0;

  for (let end = 0; end < s.length; end++) {
    const leadingChar = s[end];
    if (!(leadingChar in windowCount)) {
      windowCount[leadingChar] = 0;
    }
    windowCount[leadingChar]++;

    while (Object.keys(windowCount).length > k) {
      windowCount[s[start]]--;
      if (windowCount[s[start]] === 0) {
        delete windowCount[s[start]];
      }
      start++;
    }

    substringCount += end - start + 1;
  }

  return substringCount;
};

// 1. keep the window chars and counts in a hash map
//  1a. as I increase the window add the char to the hash map
//  1b. If I get more than 3 keys in the map reduce the window size and remove keys from the window map
// 2. keep count of each iteration that keeps a valid unique string up to size k
// 3. Return the count

module.exports = {
  countSubstringAtMostKDistinct,
};
