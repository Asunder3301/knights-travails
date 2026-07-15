function getPossibleMoves(start) {
  const [x, y] = start;
  const possibleMoves = [];

  possibleMoves.push([x - 1, y + 2]);
  possibleMoves.push([x - 2, y + 1]);
  possibleMoves.push([x - 2, y - 1]);
  possibleMoves.push([x - 1, y - 2]);
  possibleMoves.push([x + 1, y - 2]);
  possibleMoves.push([x + 2, y - 1]);
  possibleMoves.push([x + 2, y + 1]);
  possibleMoves.push([x + 1, y + 2]);

  return possibleMoves;
}

export { getPossibleMoves };
