import { getPossibleMoves } from "../src/modules/logic.js";

describe("Return all posible spaces after one move", () => {
  test("In bounds moves", () => {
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

  test("In and out of bounds moves", () => {
    expect(getPossibleMoves([0, 0])).toEqual([
      [-1, 2],
      [-2, 1],
      [-2, -1],
      [-1, -2],
      [1, -2],
      [2, -1],
      [2, 1],
      [1, 2],
    ]);
  });
});
