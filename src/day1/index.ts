#!/usr/bin/env node
import { assertEqual } from "../lib/assert";
import Solution from "../lib/Solution";
import {
  BASE_TEST_EXPECTED_OUTPUT,
  BASE_TEST_INPUT,
  ONE_STAR_INPUT,
} from "./testInputs";

const nMostOrLeastCommonElements = <T>(
  input: T[],
  n: number,
  mode: "most" | "least",
): T[] => {
  const mapped = input.reduce<Map<T, number>>(
    (accumulator: Map<T, number>, current, _index) => {
      return accumulator.set(current, (accumulator.get(current) || 0) + 1);
    },
    new Map<T, number>(),
  );
  const sorted = Array.from(mapped).sort((a, b) =>
    mode === "most" ? b[1] - a[1] : a[1] - b[1],
  );
  return sorted.slice(0, n).map((entry) => entry[0]);
};

class Day1Solution extends Solution<
  number[],
  number,
  { n: number; mode: "most" | "least" }
> {
  parseInput(input: string): number[] {
    return input.split("\n").map((line) => parseInt(line.trim()));
  }
  solution(
    input: number[],
    opts: { n: number; mode: "most" | "least" },
  ): number {
    const mostCommonElements = nMostOrLeastCommonElements(
      input,
      opts.n,
      opts.mode,
    );
    const product = mostCommonElements.reduce((acc: number, current) => {
      return acc * current;
    }, 1);
    return product;
  }
  sampleTests: {
    input: string;
    expectedOutput: number;
    opts: { n: number; mode: "most" | "least" };
  }[] = [
    {
      input: BASE_TEST_INPUT,
      expectedOutput: BASE_TEST_EXPECTED_OUTPUT,
      opts: { n: 3, mode: "most" },
    },
  ];
  realInput: string = ONE_STAR_INPUT;
  part1Opts: { n: number; mode: "most" | "least" } = { n: 3, mode: "most" };
  part2Opts: { n: number; mode: "most" | "least" } = { n: 3, mode: "least" };
}

new Day1Solution().run();
