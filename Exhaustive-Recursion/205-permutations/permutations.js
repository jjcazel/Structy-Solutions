//~O(n!) time and ~O(n!) space
const permutations = (items) => {
  if (items.length === 0) return [[]];

  const first = items[0];
  const perms = permutations(items.slice(1));

  const allPerms = [];
  for (let perm of perms) {
    for (let i = 0; i <= perm.length; i++) {
      allPerms.push([...perm.slice(0, i), first, ...perm.slice(i)]);
    }
  }

  return allPerms;
};


// 1. The idea is to recursively call permutations with a slice of the array from each index to get all of the permutaions with that slice of the array and insert the "first" item in all possible places in each of those permutations giving us all possibilities. 
// Base case: if the input arrayis empty return and empty 2D array representing one permutation
//  1a. store the first item of the array
//  1b. recursively get all possible permutations of the rest of the array
// 2. Iterate through those permutations
//  2a. In each permutation iterate through it and place the "first" item in possible index and then push that resulting array into the output array.



module.exports = {
  permutations,
};
