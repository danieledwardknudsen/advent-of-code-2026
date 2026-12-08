import Solution from "../lib/Solution";
import { INPUT, SAMPLE_TEST_CASES } from "./testInput";

class Day4Solution extends Solution<
  string[],
  number,
  { debug?: boolean, singleBarcode?: boolean }
> {

  private shortestRepeatingSubstring = (barcode: string) => {
    // base case when there are no '?' characters: find the shortest repeating substring
    let instructions = "";
    [...barcode].some((_, idx) => {
      let substr = barcode.substring(0, idx + 1);
      [...substr].forEach((c, idx) => {
        if (c === '?') {
          let nextIdx = idx + substr.length;
          let replacement = undefined;
          while (nextIdx < barcode.length) {
            const nextInstance = barcode[nextIdx];
            if (nextInstance !== '?' && nextInstance) {
              replacement = nextInstance;
              break;
            } else {
              nextIdx += substr.length;
            }
          }
          if (!replacement) {
            replacement = 'v';
          }
          substr = substr.slice(0, idx) + replacement + substr.slice(idx + 1);
        }
      })
      const repetitions = Math.ceil(barcode.length / substr.length);
      const reprint = Array.from({ length: repetitions }).map(_ => substr).join('').slice(0, barcode.length);
      const matches = [...reprint].every((c, idx) => c === barcode[idx] || barcode[idx] === '?');
      if (matches) {
        instructions = substr;
        return true;
      } else {
        return false;
      }
    })
    if (!instructions) { throw new Error("Could not find any repeating patterns") };

    return instructions;
  };

  parseInput(input: string): string[] {
    return input.split("\n").map(s => s.trim());
  }
  solution(
    input: string[],
    opts: { singleBarcode?: boolean, debug?: boolean } = {},
  ): number {
    let patterns: string[];
    if (opts.singleBarcode) {
      patterns = [this.shortestRepeatingSubstring(input.join(''))];
    } else {
      patterns = input.map(barcode => this.shortestRepeatingSubstring(barcode));
    }
    this.debug("patterns", patterns)
    return patterns.reduce((prev, current) => prev + current.length, 0);
  }
  sampleTests: {
    input: string;
    expectedOutput: number;
    opts: {};
  }[] = SAMPLE_TEST_CASES;
  realInput: string = INPUT;
  part1Opts: {} = {};
  part2Opts: { singleBarcode: boolean } = { singleBarcode: true };
}

new Day4Solution().run();
