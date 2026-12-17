class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

//O(n) time and O(n) space, where n = nodes
const leafList = (root) => {
  const leaves = [];
  fillLeaves(root, leaves);
  return leaves;
};

const fillLeaves = (root, leaves) => {
  if (root === null) return;
  if (root.right === null && root.left === null) {
    leaves.push(root.val)
  };

  fillLeaves(root.left, leaves);
  fillLeaves(root.right, leaves);
}

const a = new Node("a");
const b = new Node("b");
const c = new Node("c");
const d = new Node("d");
const e = new Node("e");
const f = new Node("f");
const g = new Node("g");
const h = new Node("h");

a.left = b;
a.right = c;
b.left = d;
b.right = e;
c.right = f;
e.left = g;
f.right = h;

//      a
//    /   \
//   b     c
//  / \     \
// d   e     f
//    /       \
//   g         h

console.log(leafList(a)); // -> [ 'd', 'g', 'h' ]


// 1. dfs recursion
//  1a. base case2: if node is null return empty array
//  1b. base case: if no children return the node.val as a leaf in an array
// 2. recurse through left child first and then right child collecting all the leafList
//  2a. combine and return those results

module.exports = {
  leafList,
};
