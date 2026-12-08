import Solution from "../lib/Solution";
import { INPUT, SAMPLE_TEST_CASES } from "./testInput";

const isThereASquareAtDistanceN = (
  remainingCells: boolean[][],
  n: number,
): boolean => {
  const topLeftCorner = remainingCells[0]![0]!;
  const topRightCorner = remainingCells[0]![n]!;
  const bottomLeftCorner = remainingCells[n]![0]!;
  const bottomRightCorner = remainingCells[n]![n]!;
  return [
    topLeftCorner,
    topRightCorner,
    bottomLeftCorner,
    bottomRightCorner,
  ].every((v) => v);
};

const debugWithHighlight = (
  distance: number,
  offset: number,
  input: boolean[][],
  highlightCoords: [number, number][],
) => {
  console.log(
    `distance: ${distance}, offset: ${offset}\n` +
      input
        .map((r, rIdx) =>
          r
            .map((c, cIdx) => {
              if (
                highlightCoords.find(
                  (currentCoords) =>
                    currentCoords[0] === rIdx && currentCoords[1] === cIdx,
                )
              ) {
                return `[${c ? "#" : "."}]`;
              } else {
                return c ? "#" : ".";
              }
            })
            .join("\t"),
        )
        .join("\n"),
  );
  console.log("--------------");
};

const isThereASquareAtDistanceNWithRotation = (
  currentCellCoordinates: [number, number],
  allCells: boolean[][],
  n: number,
  debug?: boolean,
): boolean => {
  if (!allCells[currentCellCoordinates[0]]![currentCellCoordinates[1]]) {
    return false;
  }
  let acc = 0;
  // offset zero, distance 1:
  // [0,0][0,1][1,0][1,1]
  // offset one, distance 2:
  // [0,0][0,2][2,0][2,2]
  // offset one, distance: 2:
  // [0,0][1,-1][1, 1][2, 0]
  // max possible offset is distance - 1?
  // offset 1, distance 3
  // [0,0][2, -1]
  // offset 2, distance 3

  Array.from({ length: n }).forEach((_, offset) => {
    const topCornerCoords = currentCellCoordinates;
    const leftCorner: [number, number] = [
      currentCellCoordinates[0]! + n - offset,
      currentCellCoordinates[1]! - offset,
    ];
    const rightCorner: [number, number] = [
      currentCellCoordinates[0] + offset,
      currentCellCoordinates[1]! + n - offset,
    ];
    const bottomCorner: [number, number] = [
      currentCellCoordinates[0]! + n + offset,
      currentCellCoordinates[1]! + n + offset,
    ];
    if (debug) {
      debugWithHighlight(n, offset, allCells, [
        topCornerCoords,
        leftCorner,
        rightCorner,
        bottomCorner,
      ]);
    }
  });
  return acc === 4;
};

class Day3Solution extends Solution<
  boolean[][],
  number,
  { rotation?: boolean; debug?: boolean }
> {
  parseInput(input: string): boolean[][] {
    return input.split("\n").map((s) => [...s].map((c) => c === "#"));
  }
  solution(
    input: boolean[][],
    opts: { rotation?: boolean; debug?: boolean } = {
      rotation: false,
      debug: false,
    },
  ): number {
    let acc = 0;
    Array.from({ length: input.length }).forEach((_, rowIdx) => {
      Array.from({ length: input[rowIdx]!.length }).forEach((_, colIdx) => {
        const remainingCells = input
          .slice(rowIdx)
          .map((cols) => cols.slice(colIdx));
        const remainingDistance = Math.min(
          remainingCells.length,
          remainingCells[0]?.length || 0,
        );
        Array.from({ length: remainingDistance }).forEach((_, distance) => {
          if (distance === 0) {
            return;
          }
          const square = opts.rotation
            ? isThereASquareAtDistanceNWithRotation(
                [rowIdx, colIdx],
                input,
                distance,
                opts.debug,
              )
            : isThereASquareAtDistanceN(remainingCells, distance);
          if (square) {
            acc++;
          }
        });
      });
    });
    return acc;
  }
  sampleTests: {
    input: string;
    expectedOutput: number;
    opts: {};
  }[] = SAMPLE_TEST_CASES;
  realInput: string = INPUT;
  part1Opts: {} = {};
  part2Opts: { rotation: boolean } = { rotation: true };
}

new Day3Solution().run();
