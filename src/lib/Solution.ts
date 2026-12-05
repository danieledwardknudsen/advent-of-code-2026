import { assertEqual } from "./assert";

abstract class Solution<InputShape, OutputShape, Opts> {
  abstract parseInput(input: string): InputShape;
  abstract solution(input: InputShape, opts: Opts): OutputShape;
  abstract baseTestInput: string;
  abstract baseTestExpectedOutput: OutputShape;
  abstract realInput: string;
  abstract part1Opts: Opts;
  abstract part2Opts: Opts;

  run() {
    const parsedBaseTestInput = this.parseInput(this.baseTestInput);
    const parsedRealInput = this.parseInput(this.realInput);
    const baseTestOutput = this.solution(parsedBaseTestInput, this.part1Opts);
    assertEqual("Sample test", this.baseTestExpectedOutput, baseTestOutput);

    const part1Solution = this.solution(parsedRealInput, this.part1Opts);
    console.log("Part 1 result", part1Solution);

    const part2Solution = this.solution(parsedRealInput, this.part2Opts);
    console.log("Part 2 result", part2Solution);
  }
}

export default Solution;
