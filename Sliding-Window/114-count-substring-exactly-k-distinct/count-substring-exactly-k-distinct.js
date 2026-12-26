
//O(n) time and O(k) space, where n = length of s and k = number of unique chars in current window
const countSubstringExactlyKDistinct = (s, k) => {
  if (k === 0 || s.length === 0) return 0;
  return atMost(s, k) - atMost(s, k - 1);  
};

const atMost = (s, k) => {
  let start = 0;
  const windowCounts = {}; // {g: 1, a: 1, t: 2, c: 1}
  let count = 0;
  let uniqueChars = 0;

  for (let end = 0; end < s.length; end++) {
    let leadingChar = s[end];
    if (!(leadingChar in windowCounts)) {
      windowCounts[leadingChar] = 0;
      uniqueChars++;
    }
    windowCounts[leadingChar]++;

    while (uniqueChars > k) {
      windowCounts[s[start]]--
      if (windowCounts[s[start]] === 0) {
        delete windowCounts[s[start]];
        uniqueChars--;
      }
      start++;
    }

    count += end - start + 1;
  }

  return count;
}


module.exports = {
  countSubstringExactlyKDistinct,
};
