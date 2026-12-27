class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}


//O(n^2) time and O(n) space, where n = each node
const leafList = (root) => {
  if (root === null) return [];
  if (root.right === null && root.left === null) return [ root.val ];

  const leftLeafs = leafList(root.left);
  const rightLeafs = leafList(root.right);

  return [...leftLeafs, ...rightLeafs];
};

/**

Use a recursive DFS function: 
base case: 
  if node is null return empty array
  if no right or left child return an array with the node value in it

recrusive case:
  spread the results of the recursive calls to the output array

          a
        /   \
       b     c
      / \     \
     d   e  n  f

null  n

 leftLeafs = [d, e]
 rightLeafs = [f]

 leafList(a) -> 

 leafList(b) , leafList(c)

 [d], [e], [], [f]


**/

const a = new Node(5);
const b = new Node(11);
const c = new Node(54);
const d = new Node(20);
const e = new Node(15);
const f = new Node(1);
const g = new Node(3);

a.left = b;
a.right = c;
b.left = d;
b.right = e;
e.left = f;
e.right = g;

console.log(leafList(a));

module.exports = {
  leafList,
};
