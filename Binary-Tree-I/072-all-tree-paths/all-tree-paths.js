class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

//O(en) time and O(en) space, where e = edges nd n = nodes 
const allTreePaths = (root) => {
  const results = allPaths(root);
  
  for (const result of results) {
    result.reverse();
  };
  
  return results;
};

const allPaths = (root) => {
  if (root === null) return [];
  if (root.right === null && root.left === null) return [[root.val]];
  
  const leftPaths = allPaths(root.left);
  const rightPaths = allPaths(root.right);
  
  for (const path of leftPaths) {
    path.push(root.val);
  };
  
  for (const path of rightPaths) {
    path.push(root.val);
  };

  return [...leftPaths, ...rightPaths];
}

// RESULT: array with all tree all tree paths 
// RULES: each path must start at root to final leaf. Order of paths in the result doesn't mtter
// INPUT: root of a binary tree
// CONSTRAINTS: tree is non-empty
// APPROACH: Recursion is probably best here. I know how to get the order of each path and reverse it to return from root to leaf. I need to repeat that for all paths. 

const a = new Node('a');
const b = new Node('b');
const c = new Node('c');
const d = new Node('d');
const e = new Node('e');
const f = new Node('f');

a.left = b;
a.right = c;
b.left = d;
b.right = e;
c.right = f;

//      a
//    /   \
//   b     c
//  / \     \
// d   e     f

console.log(allTreePaths(a)); // ->
// [ 
//   [ 'a', 'b', 'd' ], 
//   [ 'a', 'b', 'e' ], 
//   [ 'a', 'c', 'f' ] 
// ] 

module.exports = {
  allTreePaths,
};
