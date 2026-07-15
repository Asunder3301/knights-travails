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

export { getPossibleMoves };
