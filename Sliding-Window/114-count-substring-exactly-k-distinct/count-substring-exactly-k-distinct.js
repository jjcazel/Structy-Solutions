//
const countSubstringExactlyKDistinct = (s, k) => {
  return countAtMost(s, k) - countAtMost(s, k - 1);
};

const countAtMost = (s, k) => {
  let start = 0;
  const windowCounts = {};
  let count = 0;

  for (let end = 0; end < s.length; end++) {
    let leadingChar = s[end];
    if (!(leadingChar in windowCounts)) {
      windowCounts[leadingChar] = 0;
    }
    windowCounts[leadingChar]++;

    while (Object.keys(windowCounts).length > k) {
      windowCounts[s[start]]--;
      if (windowCounts[s[start]] === 0) {
        delete windowCounts[s[start]];
      }
      start++;
    }

    count += end - start + 1;
  }

  return count;
}

console.log(countSubstringExactlyKDistinct("abacd", 3));

module.exports = {
  countSubstringExactlyKDistinct,
};
