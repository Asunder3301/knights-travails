import { getPossibleMoves } from "../src/modules/logic.js";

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
