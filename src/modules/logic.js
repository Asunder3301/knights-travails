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

  return directions.map(([dx, dy]) => [x + dx, y + dy]);
}

function getValidMoves(arr) {
  return arr.filter(([x, y]) => x >= 0 && x <= 7 && y >= 0 && y <= 7);
}

export { getPossibleMoves, getValidMoves };
