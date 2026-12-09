import { TestCase } from "../lib/Solution";

export const SAMPLE_TEST_CASES: TestCase<
  number,
  { debug?: boolean; numberOfButtonsPressed: number }
>[] = [
  {
    input: "[9] [*9] [/2] [1->9] [oct] [bksp]",
    expectedOutput: 4268,
    opts: { numberOfButtonsPressed: 3, debug: true },
  },
];
export const INPUT = "[6] [oct] [*5] [0->3] [1->9] [*9] [bksp] [/2] [9]";
