class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

//O(n) time and O(n) space
const howHigh = (root) => {
  if (root === null) return -1;
  return 1 + Math.max(howHigh(root.right), howHigh(root.left));
};


module.exports = {
  howHigh,
};
