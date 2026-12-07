class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

// O(n) time and O(n) space
const treeValueCount = (root, target) => {
  if (root === null) return 0;
  const match = root.val === target ? 1 : 0;
  return match + treeValueCount(root.right, target) + treeValueCount(root.left, target);
};

module.exports = {
  treeValueCount,
};
