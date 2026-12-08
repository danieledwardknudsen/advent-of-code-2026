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

type Point = [number, number];
type Square = [Point, Point, Point, Point];

class Day3Solution extends Solution<
  boolean[][],
  number,
  { rotation?: boolean; debug?: boolean }
> {

  isEqual = (point1: Point, point2: Point) =>
    (point1[0] === point2[0]) && (point1[1] === point2[1]);


  countSquaresWithRotation = (cells: boolean[][]) => {
    const points: Point[] = [];
    cells.forEach((row, ridx) => {
      row.forEach((col, colIdx) => {
        if (col) {
          points.push([ridx, colIdx]);
        }
      });
    });
    this.debug("points", points);
    const pairs = new Set<[Point, Point]>();
    points.forEach(point1 => {
      points.forEach(point2 => {
        if (point1 !== point2 && !pairs.has([point2, point1])) {
          pairs.add([point1, point2]);
        }
      })
    });
    this.debug("pairs", pairs);
    const squares: Square[] = [];
    pairs.forEach(([p, q]) => {
      const [py, px] = p;
      const [qy, qx] = q;
      const r: Point = [py + (qx - px), px - (qy - py)];
      const s: Point = [qy + (qx - px), qx - (qy - py)];
      const square: Square = [p, q, r, s];
      const squareSorted: Square = square.sort(([ax, ay], [bx, by]) => ax - bx || ay - by);
      const rExists = points.find(p => p[0] === r[0] && p[1] === r[1]);
      const sExists = points.find(p => p[0] === s[0] && p[1] === s[1]);
      const squareAlreadyCounted = squares.find(existingSquare => existingSquare.every((point, idx) => {
        return this.isEqual(square[idx]!, point);
      }));
      if (rExists && sExists) {
        if (!squareAlreadyCounted) {
          squares.push(squareSorted);
        }
      }
    })
    return squares.length;
  }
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
    if (opts.rotation) {
      return this.countSquaresWithRotation(input);
    }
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
          const square = isThereASquareAtDistanceN(remainingCells, distance);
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
