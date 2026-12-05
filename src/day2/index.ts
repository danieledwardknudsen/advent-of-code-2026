import Solution from "../lib/Solution";
import { INPUT } from "./testInput";

const PATTERN = "roygbv";
const PATTERN_TWICE = `${PATTERN}${PATTERN}`;

const otherWaypointsInOrderOfDecreasingDistanceFromWaypoint = (
  waypoint: string,
): string[] => {
  const firstOccurence = PATTERN_TWICE.indexOf(waypoint);
  const secondOccurence = PATTERN_TWICE.indexOf(waypoint, firstOccurence + 1);
  const remainingWayPoints = PATTERN_TWICE.slice(
    firstOccurence + 1,
    secondOccurence + 1,
  );
  return [...remainingWayPoints].reverse();
};

const OTHER_WAYPOINTS_IN_ORDER_OF_DECREASING_DISTANCE_FROM_WAYPOINT = new Map<
  string,
  string[]
>(
  [...PATTERN].map((v) => [
    v,
    otherWaypointsInOrderOfDecreasingDistanceFromWaypoint(v),
  ]),
);

const sortInputListForDistanceMaxxxing = (
  start: string,
  input: string[],
): string[] => {
  const counts = new Map<string, number>(
    Array.from(new Set<string>([...input])).map((v) => [v, 0]),
  );
  [...input].forEach((v) => counts.set(v, (counts.get(v) || 0) + 1));
  let ret: string[] = [];
  while (counts.size > 0) {
    let nextChar: string | undefined = "";
    const nextWaypoints =
      OTHER_WAYPOINTS_IN_ORDER_OF_DECREASING_DISTANCE_FROM_WAYPOINT.get(
        ret[ret.length - 1] || start,
      );
    nextChar = nextWaypoints?.find((v) => {
      const currentCount = counts.get(v);
      return currentCount && currentCount > 0;
    });
    if (nextChar) {
      ret.push(nextChar);
      const currentCount = counts.get(nextChar);
      const newCount = (currentCount || 0) - 1;
      if (newCount <= 0) {
        counts.delete(nextChar);
      } else {
        counts.set(nextChar, newCount);
      }
    }
  }
  return ret;
};

class Day2Solution extends Solution<
  string[],
  number,
  { distanceMaxxxing: boolean }
> {
  parseInput(input: string): string[] {
    return input.split("");
  }
  solution(
    input: string[],
    opts: { distanceMaxxxing: boolean } = { distanceMaxxxing: false },
  ): number {
    let startingAt = "r";
    let traveled = 0;
    let sortedInput = input;
    if (opts.distanceMaxxxing) {
      sortedInput = sortInputListForDistanceMaxxxing(startingAt, input);
    }
    sortedInput.forEach((nextChar: string) => {
      const currentIdx = PATTERN.indexOf(startingAt);
      const remainingPath = PATTERN_TWICE.slice(currentIdx + 1);
      const nextIdx = remainingPath.indexOf(nextChar);
      traveled += nextIdx + 1;
      startingAt = nextChar;
    });
    return traveled;
  }
  sampleTests: {
    input: string;
    expectedOutput: number;
    opts: { distanceMaxxxing: boolean };
  }[] = [
    {
      input: "roygbv",
      expectedOutput: 11,
      opts: { distanceMaxxxing: false },
    },
    {
      input: "vbgyor",
      expectedOutput: 30,
      opts: { distanceMaxxxing: false },
    },
    {
      input: "vvvvvv",
      expectedOutput: 35,
      opts: { distanceMaxxxing: false },
    },
    {
      input: "vrvbvg",
      expectedOutput: 33,
      opts: { distanceMaxxxing: true },
    },
    {
      input: "groovyyoyo",
      expectedOutput: 55,
      opts: { distanceMaxxxing: true },
    },
    {
      input: "roygbvroygbvroygbv",
      expectedOutput: 103,
      opts: { distanceMaxxxing: true },
    },
  ];
  realInput: string = INPUT;
  part1Opts: { distanceMaxxxing: boolean } = { distanceMaxxxing: false };
  part2Opts: { distanceMaxxxing: boolean } = { distanceMaxxxing: true };
}

new Day2Solution().run();
