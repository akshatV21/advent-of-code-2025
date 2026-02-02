import { readFileSync } from "fs";

function input() {
  const str = readFileSync("./input.txt", "utf-8");
  // Fix: Handles both Windows (\r\n) and Unix (\n) line endings
  return str
    .trim()
    .split(/\r?\n/)
    .map((b) => b.split("").map(Number));
}

function joltage(bank) {
  // 1. Find the highest value in the bank
  const maxVal = Math.max(...bank);

  let maxJoltage = 0;

  // 2. Iterate through ALL occurrences of the max value
  // (In case the "best" split isn't the first one)
  for (let i = 0; i < bank.length; i++) {
    if (bank[i] !== maxVal) continue;

    // Get slices before and after current max
    const leftSlice = bank.slice(0, i);
    const rightSlice = bank.slice(i + 1);

    // Find max in left/right (default to -1 if empty to ensure it loses comparison)
    const leftMax = leftSlice.length > 0 ? Math.max(...leftSlice) : -1;
    const rightMax = rightSlice.length > 0 ? Math.max(...rightSlice) : -1;

    // Calculate combinations
    // Rule: Concatenate (LeftMax + Max) or (Max + RightMax)
    if (leftMax !== -1) {
      const val = parseInt(`${leftMax}${maxVal}`);
      if (val > maxJoltage) maxJoltage = val;
    }

    if (rightMax !== -1) {
      const val = parseInt(`${maxVal}${rightMax}`);
      if (val > maxJoltage) maxJoltage = val;
    }
  }

  return maxJoltage;
}

function main() {
  let total = 0;
  const banks = input();

  for (const bank of banks) {
    total += joltage(bank);
  }

  console.log(total);
}

const start = new Date();

main();

const end = new Date();

console.log(end.getMilliseconds() - start.getMilliseconds());
