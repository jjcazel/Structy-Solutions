
// O(e) time and O(n) space e = edges, n = nodes
const hasCycle = (graph) => {
  const visited = new Set();
  const visiting = new Set();

  for (let node in graph) {
    if (explore(node, graph, visiting, visited) === true) return true;
  }

  return false;
};

const explore = (node, graph, visiting, visited) => {
  if (visiting.has(node)) {
    return true;
  }
  if (visited.has(node)) return false;

  visiting.add(node);
  
  for (let neighbor of graph[node]) {
    if (explore(neighbor, graph, visiting, visited) === true) return true;
  }

  visiting.delete(node);
  visited.add(node);
  
  return false;
}

// hasCycle({
//   a: ["b", "c"],
//   b: ["c"],
//   c: ["d"],
//   d: [],
// }); // -> false

// visited = {'d', 'c', 'b', 'a'}
// visiting = {}

// RETURN: boolean if has hasCycle
// RULES: 
// INPUT: adjcency list
// CONSTRAINTS: 
// APPROACH: use twos sets. Set 1: for nodes we'e visited overall. Set 2: nodes seen in current traversal
// three states: visited, visiting, haven't visited





module.exports = {
  hasCycle,
};
