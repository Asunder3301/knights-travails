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

export { getPossibleMoves, getValidMoves };
