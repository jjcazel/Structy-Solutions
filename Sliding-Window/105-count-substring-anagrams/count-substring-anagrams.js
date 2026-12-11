//O(nk) time and O(k) space, where n = length of s and k = length of anagram
const countSubstringAnagrams = (s, anagram) => {
  const k = anagram.length;
  const windowMap = {};
  const anagramMap = {};

  for (let i = 0; i < k; i++){
    if (!(s[i] in windowMap)) {
      windowMap[s[i]] = 0;
    }
    if (!(anagram[i] in anagramMap)) {
      anagramMap[anagram[i]] = 0;
    }
    anagramMap[anagram[i]]++;
    windowMap[s[i]]++;
  }

  let count = 0;
  if (isEqual(windowMap, anagramMap)) count++;

  for (let i = 0; i < s.length - k; i++) {
    windowMap[s[i]]--;
    if (!(s[i +k] in windowMap)) {
      windowMap[s[i + k]] = 0;
    }
    windowMap[s[i + k]]++;
    if (isEqual(windowMap, anagramMap)) count++;
  }

  return count;
};

const isEqual = (mapA, mapB) => {
  
  for (let char in mapB) {
    if (mapB[char] !== mapA[char]) return false;
  }

  return true;
}


module.exports = {
  countSubstringAnagrams,
};
