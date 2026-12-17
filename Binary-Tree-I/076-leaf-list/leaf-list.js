// class Node {
//   constructor(val) {
//     this.val = val;
//     this.left = null;
//     this.right = null;
//   }
// }

//O(n) time and O(n) space, where n = nodes
const leafList = (root) => {
  if (root === null) return [];
  const stack = [ root ];
  const leaves = [];

  while (stack.length) {
    const currNode = stack.pop();

    if (currNode.left === null && currNode.right === null) {
      leaves.push(currNode.val);
    }
    if (currNode.right) stack.push(currNode.right);
    if (currNode.left) stack.push(currNode.left);
  }

  return leaves;
}


// 1. dfs recursion
//  1a. base case2: if node is null return empty array
//  1b. base case: if no children return the node.val as a leaf in an array
// 2. recurse through left child first and then right child collecting all the leafList
//  2a. combine and return those results

module.exports = {
  leafList,
};
