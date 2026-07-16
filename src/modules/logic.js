function knightMoves(start, end) {
  const queue = [[start]];

  const visited = new Set();
  visited.add(`${start[0]}, ${start[1]}`);

  while (queue.length > 0) {
    const currentPath = queue.shift();
    const currentPosition = currentPath[currentPath.length - 1];
    const [x, y] = currentPosition;

    if (x === end[0] && y === end[1]) {
      return currentPath;
    }

    const moves = getPossibleMoves(currentPosition);
    for (const [x, y] of moves) {
      const key = `${x}, ${y}`;

      if (!visited.has(key)) {
        visited.add(key);

        queue.push([...currentPath, [x, y]]);
      }
    }
  }

  return null;
}

function getPossibleMoves([x, y]) {
  const directions = [
    [-1, 2],
    [-2, 1],
    [-2, -1],
    [-1, -2],
    [1, -2],
    [2, -1],
    [2, 1],
    [1, 2],
  ];

  return getValidMoves(directions.map(([dx, dy]) => [x + dx, y + dy]));
}

const isInBounds = ([x, y]) => x >= 0 && x <= 7 && y >= 0 && y <= 7;

function getValidMoves(arr) {
  return arr.filter(isInBounds);
}

export { getPossibleMoves, getValidMoves, knightMoves };
