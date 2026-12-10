// class Node {
//   constructor(val) {
//     this.val = val;
//     this.left = null;
//     this.right = null;
//   }
// }

//O(n) time and O(n) space
const allTreePaths = (root) => {
  const paths = getPaths(root);
  for (let path of paths) {
    path.reverse();
  }

  return paths;
};

const getPaths = (root) => {
  if (root === null) return [];
  if (root.left === null && root.right === null) {
    return [[root.val]];
  }

  const leftPaths = getPaths(root.left);
  const rightPaths = getPaths(root.right);

  for (const path of leftPaths) {
    path.push(root.val);
  }
  for (const path of rightPaths) {
    path.push(root.val);
  }

  return [...leftPaths, ...rightPaths];
}


module.exports = {
  allTreePaths,
};
