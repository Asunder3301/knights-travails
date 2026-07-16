function knightMoves(start, end) {
  //Initialize queue with starting path
  const queue = [[start]];

  //Tracks visited positions
  const visited = new Set();
  visited.add(`${start[0]}, ${start[1]}`);

  //Loop through queue until it is empty
  while (queue.length > 0) {
    const currentPath = queue.shift();
    const currentPosition = currentPath[currentPath.length - 1];
    const [x, y] = currentPosition;

    if (x === end[0] && y === end[1]) {
      console.log(`You made it in ${currentPath.length - 1} move(s)! Here's your path:`);
      currentPath.forEach(move => console.log(`[${move}]`))

      //Return shortest path
      return currentPath;
    }

    //Get next possible moves and add them to queue
    const moves = getPossibleMoves(currentPosition);
    for (const [x, y] of moves) {
      const key = `${x}, ${y}`;

      if (!visited.has(key)) {
        visited.add(key);

        //Create a new path array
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
