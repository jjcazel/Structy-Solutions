class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}


//O(n) time and O(n) space, where n = nodes
const levelAverages = (root) => {
  const levels = [];
  fillLevels(root, levels, 0);
  return levels.map(findAvg);
};

const findAvg = (array) => {
  let sum = 0;
  for (let num of array) {
    sum += num;
  }
  return sum / array.length;
}

const fillLevels = (root, levels, levelNum) => {
  if (root === null) return;

  if (levels.length === levelNum) {
    levels.push([root.val]);
  } else {
    levels[levelNum].push(root.val);
  }
  
  if (root.right) fillLevels(root.right, levels, levelNum + 1);
  if (root.left) fillLevels(root.left, levels, levelNum + 1);
}



module.exports = {
  levelAverages,
};
