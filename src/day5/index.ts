import Solution from "../lib/Solution";
import { INPUT, SAMPLE_TEST_CASES } from "./testInput";

const chooseNPermuations = <T>(arr: T[], n: number): T[][] => {
  if (n === 0) {
    return [[]];
  }
  if (n > arr.length) {
    return [[]];
  }
  return arr.flatMap((item) => {
    return chooseNPermuations(arr, n - 1).map((permutation) => [
      item,
      ...permutation,
    ]);
  });
};

type Button =
  | {
      type: "add";
      value: number;
    }
  | {
      type: "multiply";
      value: number;
    }
  | {
      type: "divide";
      value: number;
    }
  | {
      type: "replace";
      old: number;
      new: number;
    }
  | {
      type: "oct";
    }
  | {
      type: "delete";
    };

class Day5Solution extends Solution<
  Button[],
  number,
  { debug?: boolean; numberOfButtonsPressed: number }
> {
  parseInput(input: string): Button[] {
    const strings = input
      .split(" ")
      .map((s) => s.trim().replaceAll("[", "").replaceAll("]", ""));
    return strings.map((s) => {
      if (s === "bksp") {
        return { type: "delete" };
      } else if (s === "oct") {
        return { type: "oct" };
      } else if (s.includes("->")) {
        const parts = s.split("->");
        return {
          type: "replace",
          old: parseInt(parts[0]!),
          new: parseInt(parts[1]!),
        };
      } else if (s.startsWith("/")) {
        return {
          type: "divide",
          value: parseInt(s.substring(1)),
        };
      } else if (s.startsWith("*")) {
        return {
          type: "multiply",
          value: parseInt(s.substring(1)),
        };
      } else if (parseInt(s)) {
        return {
          type: "add",
          value: parseInt(s),
        };
      } else {
        throw new Error("could not parse a button: " + s);
      }
    });
  }

  applyOperator(currentValue: number, button: Button): number {
    const currentValueString = currentValue.toString();
    let newValue = currentValue;
    switch (button.type) {
      case "add":
        newValue = parseInt(currentValue.toString() + button.value.toString());
        break;
      case "multiply":
        newValue = currentValue * button.value;
        break;
      case "divide":
        newValue = Math.floor(currentValue / button.value);
        break;
      case "delete":
        const truncated = currentValueString.slice(
          0,
          currentValueString.length - 1,
        );
        if (truncated === "") {
          newValue = 0;
        } else {
          newValue = parseInt(truncated);
        }
        break;
      case "replace":
        if (currentValue === 0) {
          newValue = button.new;
        }
        const replaced = currentValueString.replaceAll(
          button.old.toString(),
          button.new.toString(),
        );
        newValue = parseInt(replaced);
        break;
      case "oct":
        newValue = parseInt(currentValue.toString(8));
        break;
    }
    if (newValue.toString().length > 4) {
      return currentValue;
    } else {
      return newValue;
    }
  }

  solution(
    input: Button[],
    opts: { debug?: boolean; numberOfButtonsPressed: number },
  ): number {
    this.debug("buttons", { input });
    const permutations = chooseNPermuations(input, opts.numberOfButtonsPressed);
    this.debug("permutations", { permutations });
    const visitedNumbers = new Set<number>([0]);
    permutations.forEach((buttons) => {
      return buttons.reduce((acc, nextButton) => {
        const newNumber = this.applyOperator(acc, nextButton);
        this.debug("apply", {
          previousValue: acc,
          newNumber,
          button: nextButton,
        });
        visitedNumbers.add(newNumber);
        return newNumber;
      }, 0);
    });
    this.debug("visitedNumbers", { visitedNumbers });
    return [...visitedNumbers].reduce((acc, next) => acc + next, 0);
  }
  sampleTests: {
    input: string;
    expectedOutput: number;
    opts: { numberOfButtonsPressed: number };
  }[] = SAMPLE_TEST_CASES;
  realInput: string = INPUT;
  part1Opts: { numberOfButtonsPressed: number } = { numberOfButtonsPressed: 3 };
  part2Opts: { numberOfButtonsPressed: number } = {
    numberOfButtonsPressed: 3,
  };
}

new Day5Solution().run();
