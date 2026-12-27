
//O(n + m) time and O(1) space
const isSubsequence = (string1, string2) => {
  if (string2.length < string1.length) return false;
  let i = 0;
  let j = 0;

  while (j < string2.length) {
    if (string1[i] === string2[j]) {
      i++;
      j++;
    } else {
      j++;
    }

    if (i === string1.length) {
      return true;
    }
  }

  return false;
};

/**
        012    
str1 = "bde"
          i
        
        012345
str2 = "abcdef"
            j  

edge cases:
- no empty strings
- check length of strings
- only contains letters

Input: two strings
Output: boolean whether str1 is a isSubsequence of str2

Two-pointer approach:
  keep and i and j pointer to traverse through each string1
  if letters of each string match:
    advance both pointers
  else: 
    only advance j

  if i equals length str1: 
    return true

  outside of our loop if we never reach the end of str1 return false

  O(n + m) linear time and O(1) space, where n = len of str1 and m = len of str2
  

**/


module.exports = {
  isSubsequence,
};
