export const assertEqual = <T>(name: string, expected: T, actual: T): void => {
  if (expected === actual) {
    console.log(`Test ${name}: PASSED`);
  } else {
    console.log(`Test ${name}: FAILED`, { expected, actual });
  }
};
