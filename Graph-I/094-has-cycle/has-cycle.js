
//O(n) time and O(n) space where n is the number of nodes
const hasCycle = (graph) => {
  const visited = new Set();
  for (let node in graph) {
    if (cycleDetect(node, graph, visited, new Set()) === true) return true;
  }

  return false;
};

const cycleDetect = (node, graph, visited, visiting) => {
  if (visited.has(node)) return;
  if (visiting.has(node)) return true;
  visiting.add(node);

  for (let neighbor of graph[node]) {
    if (cycleDetect(neighbor, graph, visited, visiting) === true) return true;
  }

  visiting.delete(node);
  visited.add(node);

  return false;
}

/**

{
  a: ["b", "c"],
  b: ["c"],
  c: ["d"],
  d: [],
}

node = a
visiting = {c,   } = return false
visited = {a, b, c, d}

if visited has node return 
if visiting has node return true
add to visiting 
loop through each neighbor calling the recursive call with the neighbor
outside the loop we move it from visiting to visited 
return false only outside the helper recursive function
All recursion happens in the helper function

O(n) time and O(2n) space
**/

module.exports = {
  hasCycle,
};
