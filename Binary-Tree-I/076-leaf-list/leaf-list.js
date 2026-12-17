class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

//O(n) time and O(n) space, where n = nodes
const leafList = (root) => {
  if (root === null) return [];
  if (root.right === null && root.left === null) return [ root.val ];

  const leftLeafs = leafList(root.left);
  const rightLeafs = leafList(root.right);

  return [...leftLeafs, ...rightLeafs];
};


// 1. dfs recursion
//  1a. base case2: if node is null return empty array
//  1b. base case: if no children return the node.val as a leaf in an array
// 2. recurse through left child first and then right child collecting all the leafList
//  2a. combine and return those results

module.exports = {
  leafList,
};
