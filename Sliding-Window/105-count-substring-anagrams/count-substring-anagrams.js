
//O(nk) time and O(n) space
const countSubstringAnagrams = (s, anagram) => {
  const k = anagram.length;
  let count = 0;
  const windowChars = buildCounts(s, k);
  const anagramChars = buildCounts(anagram, k);

  if (isEqual(windowChars, anagramChars)) count++;

  for (let i = 0; i < s.length - k; i++) {
    windowChars[s[i]]--;
    if (windowChars[s[i]] === 0) {
      delete windowChars[s[i]];
    }
    if (!(s[i + k] in windowChars)) {
      windowChars[s[i + k]] = 0;
    }
    windowChars[s[i + k]]++;
    if (isEqual(windowChars, anagramChars)) count++;
  }

  return count;
};

const buildCounts = (str, length) => {
  const counts = {}
  for (let i = 0; i < length; i++) {
    if (!(str[i] in counts)) {
      counts[str[i]] = 0;
    }
    counts[str[i]]++;
  }

  return counts;
}

const isEqual = (hashA, hashB) => {
  for (let key in hashA) {
    if (hashB[key] !== hashA[key]) {
      return false;
    }
  }

  return true;
}


module.exports = {
  countSubstringAnagrams,
};
