class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

//O(n) time and O(n) space
const pathFinder = (root, target) => {
  const path = _pathFinder(root, target);
  if (path !== null) {
    return path.reverse();
  }

  return null;
};

const _pathFinder = (root, target) => {
  if (root === null) return null;
  if (root.val === target) return [root.val];

  const leftPath = _pathFinder(root.left, target);
  const rightPath = _pathFinder(root.right, target);

  if (leftPath) {
    leftPath.push(root.val);
    return leftPath;
  }
  
  if (rightPath) {
    rightPath.push(root.val);
    return rightPath;
  }

  return null;
}

const a = new Node("a");
const b = new Node("b");
const c = new Node("c");
const d = new Node("d");
const e = new Node("e");
const f = new Node("f");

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

console.log(pathFinder(a, 'p')); // -> null

module.exports = {
  pathFinder,
};
