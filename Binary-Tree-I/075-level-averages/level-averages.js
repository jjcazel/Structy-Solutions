class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

//O(n^2) time and O(n) space
const levelAverages = (root) => {
  if (root === null) return [];
  const queue = [ [root, 0] ];
  const levels = [];

  let head = 0;
  while (head < queue.length) {
    const [ currNode, level ] = queue[head++];
    if (!Array.isArray(levels[level])) {
      levels.push([]);
    }
    levels[level].push(currNode.val);
    if (currNode.left) {
      queue.push([currNode.left, level + 1]);
    }
    if (currNode.right) {
      queue.push([currNode.right, level + 1]);
    }
  }

  const allAverages = getAverages(levels);
  return allAverages;
};

const getAverages = (levels) => {
  const result = [];
  for (const level of levels) {
    const sum = level.reduce((num, acc) => num + acc);
    result.push(sum / level.length);
  }

  return result;
}

// RESULT: an array that contains the averages of each level of the tree
// RULES: tree must contain numbers. Can return decimals
// INPUT: root of binary tree
// CONSTRAINT: must be numbers. can be positive or negative
// APPROACH: use BFS to tag the level of each node in the tree. While on the same level push those values into a new subarray at the index that aligns with the level number, i.e. on level 0 (root), the output will be in the first index of the ouput array. Once done, add up each level's node values and divide by the number of nodes to return the average on each level.


module.exports = {
  levelAverages,
};
