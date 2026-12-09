import Solution from "../lib/Solution";
import { INPUT, SAMPLE_TEST_CASES } from "./testInput";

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
  { debug?: boolean; numberOfButtonsPressed: number | "all" }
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
        } else {
          const replaced = currentValueString.replaceAll(
            button.old.toString(),
            button.new.toString(),
          );
          newValue = parseInt(replaced);
        }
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
    opts: { debug?: boolean; numberOfButtonsPressed: number | "all" },
  ): number {
    this.debug("buttons", { input });
    const visitedNumbers = new Set<number>([0]);
    let displayValues = new Set<number>();
    displayValues.add(0);
    visitedNumbers.add(0);
    let rounds = 0;
    while (true) {
      let newDisplayValues = new Set<number>();
      displayValues.forEach((dv) => {
        input.forEach((b) => {
          const result = this.applyOperator(dv, b);
          if (!visitedNumbers.has(result)) {
            newDisplayValues.add(result);
            visitedNumbers.add(result);
          }
        });
      });
      if (newDisplayValues.size === 0) {
        break;
      }
      displayValues = newDisplayValues;
      rounds++;
      if (
        opts.numberOfButtonsPressed !== "all" &&
        rounds >= opts.numberOfButtonsPressed
      ) {
        break;
      }
    }
    this.debug("visitedNumbers", { visitedNumbers });
    return [...visitedNumbers].reduce((acc, next) => acc + next, 0);
  }
  sampleTests: {
    input: string;
    expectedOutput: number;
    opts: { numberOfButtonsPressed: number | "all" };
  }[] = SAMPLE_TEST_CASES;
  realInput: string = INPUT;
  part1Opts: { numberOfButtonsPressed: number | "all" } = {
    numberOfButtonsPressed: 3,
  };
  part2Opts: { numberOfButtonsPressed: number | "all" } = {
    numberOfButtonsPressed: "all",
  };
}

new Day5Solution().run();
