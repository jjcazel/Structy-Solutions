// class Node {
//   constructor(val) {
//     this.val = val;
//     this.left = null;
//     this.right = null;
//   }
// }


//O(n) time and O(n) space, where n = nodes
const levelAverages = (root) => {
  if (root === null) return [];
  const queue = [[root, 0]];
  const averages = [];
  let currSum = 0;
  let currLevelCount = 0;

  let head = 0;
  while (head < queue.length) {
    const [currNode, level] = queue[head++];
    if (level !== averages.length) {
      averages.push(currSum / currLevelCount);
      currSum = 0;
      currLevelCount = 0
    } 
    currSum += currNode.val;
    currLevelCount++;

    if (currNode.left) queue.push([currNode.left, level + 1]);
    if (currNode.right) queue.push([currNode.right, level + 1]);
  }

  averages.push(currSum / currLevelCount);

  return averages;
};

//      3
//    /    \
//   11     4
//  / \      \
// 4   -2     1

// [ ]
// currSum = 3
// currLevelCount = 3
// output = [3,  7.5,  ]
// 


// 1. BFS w/ a queue and track the level number
//   1a. check level number to track whats on the same level
//   1b. sum up and average the node values on the same level
// 2. push right and left children to queue with level + 1

// levelAverages(a); // -> [ 3, 7.5, 1 ] 

module.exports = {
  levelAverages,
};
