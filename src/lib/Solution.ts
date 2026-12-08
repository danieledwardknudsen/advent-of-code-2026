import { assertEqual } from "./assert";

export type TestCase<OutputShape, Opts> = {
  input: string;
  expectedOutput: OutputShape;
  opts: Opts;
};

abstract class Solution<InputShape, OutputShape, Opts> {
  abstract parseInput(input: string): InputShape;
  abstract solution(input: InputShape, opts: Opts): OutputShape;
  abstract sampleTests: TestCase<OutputShape, Opts>[];
  abstract realInput: string;
  abstract part1Opts: Opts;
  abstract part2Opts: Opts;

  run() {
    this.sampleTests.forEach((testCase, idx) => {
      const { input, expectedOutput, opts } = testCase;
      const parsedBaseTestInput = this.parseInput(input);
      const baseTestOutput = this.solution(parsedBaseTestInput, opts);
      assertEqual(`Sample test #${idx}`, expectedOutput, baseTestOutput);
    });
    const parsedRealInput = this.parseInput(this.realInput);

    const part1Solution = this.solution(parsedRealInput, this.part1Opts);
    console.log("Part 1 result", part1Solution);

    const part2Solution = this.solution(parsedRealInput, this.part2Opts);
    console.log("Part 2 result", part2Solution);
  }
}

export default Solution;
