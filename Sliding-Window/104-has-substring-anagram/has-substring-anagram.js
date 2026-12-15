
//O(nk) time and O(k) space
const hasSubstringAnagram = (s, anagram) => {
  const k = anagram.length;
  const windowSet = new Set();
  const anagramSet = new Set(anagram);

  for (let i = 0; i < k; i++) {
    windowSet.add(s[i]);
  }

  if (isEqual(windowSet, anagramSet)) return true;

  for (let i = 0; i < s.length - k; i++) {
    windowSet.delete(s[i]);
    windowSet.add(s[i + k]);

    if (isEqual(windowSet, anagramSet)) return true;
  }

  return false;
};

const isEqual = (setA, setB) => {
  if (setA.size !== setB.size) return false;

  for (let item of setA) {
    if (!setB.has(item)) return false;
  }

  return true;
}

console.log(hasSubstringAnagram("southernly", "nerlysouth"));

// 1. keep a window set and an anagram set
//   1a. compare them for equality
// 2. loop through the rest of the string adding one new charand removing one from each side of the window to move the window along
//   2a. Compare both sets at each step to see if the sets match, if they do return true because there is a matching substring that matches the anagram
// 3. If you get through the whole loop w/o finding a matching substring, return false

module.exports = {
  hasSubstringAnagram,
};
