import { getPossibleMoves, knightMoves } from "../src/modules/logic.js";

describe("Return all posible valid/in-bound spaces after one move", () => {
  test("Return 8 valid/in-bound spaces", () => {
    expect(getPossibleMoves([3, 3])).toEqual([
      [2, 5],
      [1, 4],
      [1, 2],
      [2, 1],
      [4, 1],
      [5, 2],
      [5, 4],
      [4, 5],
    ]);
  });

  test("Return 2 valid/in-bound spaces", () => {
    expect(getPossibleMoves([0, 0])).toEqual([
      [2, 1],
      [1, 2],
    ]);
  });
});

describe("Return the shortest path", () => {
  test("[0,0] to [2,1]", () => {
    expect(knightMoves([0, 0], [2, 1])).toEqual([
      [0, 0],
      [2, 1],
    ]);
  });

  test("[0,0] to [7,7]", () => {
    expect(knightMoves([0, 0], [7, 7])).toEqual([
      [0, 0],
      [2, 1],
      [1, 3],
      [3, 2],
      [5, 3],
      [6, 5],
      [7, 7],
    ]);
  });
});
