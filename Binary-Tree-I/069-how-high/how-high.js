class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

//O(n) time and O(n) space
const howHigh = (root) => {
  const queue = [ [root, 0] ];
  let count = 0;

  let head = 0;
  while (head < queue.length) {
    const [currNode, currCount] = queue[head++];
    if (currNode.right) {
      queue.push([ currNode.right, currCount + 1 ]);
    }
    if (currNode.left) {
      queue.push([ currNode.left, currCount + 1 ]);
    }
    count = currCount;
  }

  return count;
};


module.exports = {
  howHigh,
};
