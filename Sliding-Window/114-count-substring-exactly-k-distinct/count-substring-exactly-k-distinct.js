
//O(n) time and O(k) space, were n = length of s and k = the number of unique chars
const countSubstringExactlyKDistinct = (s, k) => {
  return atMost(s, k) - atMost(s, k - 1);
};

const atMost = (s, k) => {
  let windowCount = {};
  let start = 0; 
  let uniqueNums = 0; 
  let uniqueSubstringCount = 0; 

  for (let end = 0; end < s.length; end++) { 
    const leadingChar = s[end];
    if (!(leadingChar in windowCount)) {
      windowCount[leadingChar] = 0;
      uniqueNums++;
    }
    windowCount[leadingChar]++;

    while (uniqueNums > k) {
      const trailingChar = s[start];
      windowCount[trailingChar]--;
      if (windowCount[trailingChar] === 0) {
        delete windowCount[trailingChar];
        uniqueNums--;
      }
      start++;
    }

    uniqueSubstringCount += end - start + 1;

  }

  return uniqueSubstringCount;
}



module.exports = {
  countSubstringExactlyKDistinct,
};
