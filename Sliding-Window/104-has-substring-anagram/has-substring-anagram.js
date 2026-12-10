//O(nk) time and O(nk) space n = string and k = anagram
const hasSubstringAnagram = (s, anagram) => {
  const n = anagram.length;

  for (let i = 0; i < s.length; i++) {
    const substring = s.slice(i, i + n);
    if (isAnagram(substring, anagram) === true) return true;
  }

  return false;
};

const isAnagram = (substring, anagram) => {
  const letters = new Set(substring);
  if (substring.length !== anagram.length) return false;
  for (let char of anagram) {
    if (!letters.has(char)) {
      return false;
    }
  }

  return true; 
}

// RESULT: boolean if there is a substring anagram
// RULES: no dups, anagram must be the length of the string or shorter
// INPUT: string and anagram
// CONSTRAINT: no dups, anagram length
// Since there is a fixed length of the anagram, go through the string looking at lengths of this width and checking if it is ananagram of the input anagram in a helper function

module.exports = {
  hasSubstringAnagram,
};
