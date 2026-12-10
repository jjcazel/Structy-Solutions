//O(rc) time and O(rc) space
const bestBridge = (grid) => {
  let mainIsland;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      if (grid[row][col] === 'L') {
        mainIsland = exploreIsland(row, col, grid, new Set());
        break;
      }
    }
  }

  const queue = [];
  const visited = new Set(mainIsland);
  for (let pos of mainIsland) {
    const [row, col] = pos.split('-').map(Number);
    queue.push([row, col, 0]);
  }

  let head = 0;
  while (head < queue.length) {
    const [row, col, distance] = queue[head++];
    const pos = row + '-' + col;

    if (grid[row][col] === 'L' && !mainIsland.has(pos)) {
      return distance - 1;
    }
    const deltas = [[0, 1], [1, 0], [-1, 0], [0, -1]];
    for (let [rowDelta, colDelta] of deltas) {
      const neighborRow = row + rowDelta;
      const neighborCol = col + colDelta;
      const neighborPos = neighborRow + '-' + neighborCol;
      if (!visited.has(neighborPos) && isInbounds(neighborRow, neighborCol, grid)) {
        visited.add(neighborPos);
        queue.push([neighborRow, neighborCol, distance + 1]);
      }
    }
  }
};

const isInbounds = (row, col, grid) => {
  const rowInbounds = 0 <= row && row < grid.length;
  const colInbounds = 0 <= col && col < grid[0].length;

  return rowInbounds && colInbounds;
}

const exploreIsland = (row, col, grid, visited) => {
  if (!isInbounds(row, col, grid)) return false;

  if (grid[row][col] === 'W') return false;

  const pos = row + '-' + col;

  if (visited.has(pos)) return false;
  visited.add(pos);

  exploreIsland(row + 1, col, grid, visited);
  exploreIsland(row - 1, col, grid, visited);
  exploreIsland(row, col + 1, grid, visited);
  exploreIsland(row, col - 1, grid, visited);

  return visited;
}


module.exports = {
  bestBridge,
};
