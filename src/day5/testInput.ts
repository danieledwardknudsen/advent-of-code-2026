import { TestCase } from "../lib/Solution";

export const SAMPLE_TEST_CASES: TestCase<
  number,
  { debug?: boolean; numberOfButtonsPressed: number | "all" }
>[] = [
  {
    input: "[9] [*9] [/2] [1->9] [oct] [bksp]",
    expectedOutput: 4268,
    opts: { numberOfButtonsPressed: 3 },
  },
  {
    input: "[9] [*9] [/2] [1->9] [oct] [bksp]",
    expectedOutput: 35332647,
    opts: { numberOfButtonsPressed: "all" },
  },
];
export const INPUT = "[6] [oct] [*5] [0->3] [1->9] [*9] [bksp] [/2] [9]";
