//O(e) time and O(n) space
const undirectedPath = (edges, nodeA, nodeB) => {
  const graph = buildGraph(edges);

  const visited = new Set();
  const stack = [ nodeA ];
  
  while (stack.length > 0) {
    const currNode = stack.pop();
    if (currNode === nodeB) return true;
    for (let neighbor of graph[currNode]) {
      if (!visited.has(neighbor)) {
        stack.push(neighbor);
        visited.add(neighbor);
      }
    }
  }

  return false;
};

const buildGraph = (edges) => {
  const graph = {};

  for (let [a, b] of edges) {
    if (!(a in graph)) {
      graph[a] = [];
    }
    if (!(b in graph)) {
      graph[b] = [];
    }
    graph[a].push(b);
    graph[b].push(a);
  }

  return graph;
}


module.exports = {
  undirectedPath,
};
