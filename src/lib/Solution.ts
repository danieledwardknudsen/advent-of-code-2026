import { assertEqual } from "./assert";

type BaseOpts = { debug?: boolean };
export type TestCase<OutputShape, Opts extends BaseOpts> = {
  input: string;
  expectedOutput: OutputShape;
  opts: Opts;
};

abstract class Solution<InputShape, OutputShape, Opts extends BaseOpts> {
  abstract parseInput(input: string): InputShape;
  abstract solution(input: InputShape, opts: Opts): OutputShape;
  abstract sampleTests: TestCase<OutputShape, Opts>[];
  abstract realInput: string;
  abstract part1Opts: Opts;
  abstract part2Opts: Opts;

  currentOps: Opts | null = null;

  run() {
    this.sampleTests.forEach((testCase, idx) => {
      const { input, expectedOutput, opts } = testCase;
      this.currentOps = opts;
      const parsedBaseTestInput = this.parseInput(input);
      const baseTestOutput = this.solution(parsedBaseTestInput, opts);
      assertEqual(`Sample test #${idx}`, expectedOutput, baseTestOutput);
    });
    const parsedRealInput = this.parseInput(this.realInput);
    this.currentOps = this.part1Opts;
    const part1Solution = this.solution(parsedRealInput, this.part1Opts);
    console.log("Part 1 result", part1Solution);

    this.currentOps = this.part2Opts;
    const part2Solution = this.solution(parsedRealInput, this.part2Opts);
    console.log("Part 2 result", part2Solution);
  }

  debug(msg: string, values?: Record<string, any>) {
    if (this.currentOps?.debug) {
      if (values) {
        console.log(msg, values);
      } else {
        console.log(msg);
      }
    }
  }
}

export default Solution;
