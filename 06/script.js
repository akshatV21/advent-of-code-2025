import { readFileSync } from "fs";

function main() {
  const input = readFileSync("./input.txt", "utf-8").trim().split(/\r?\n/);

  const problems = [];

  const symbols = input.pop().trim().split(" ");
  //   const symbols = input.pop().trim().split(/\s+/);

  for (const symbol of symbols) {
    if (!symbol) continue;

    let action = null;

    if (symbol === "+") action = "add";
    if (symbol === "*") action = "multiply";

    problems.push({ action, value: action === "add" ? 0 : 1 });
  }

  let nums = [];
  let mainNums = [];

  for (let idx = 0; idx < input[0].length; idx++) {
    let curr = "";

    for (const line of input) {
      if (!line[idx].trim()) continue;
      curr += line[idx];
    }

    if (curr) {
      nums.push(curr);
      if (idx === input[0].length - 1) mainNums.push(nums);

      continue;
    }

    if (nums.length) {
      mainNums.push(nums);
      nums = [];
      continue;
    }
  }

  for (let idx = 0; idx < mainNums.length; idx++) {
    const problem = problems[idx];
    const nums = mainNums[idx];

    if (problem.action === "add") {
      nums.forEach((n) => {
        problem.value += +n;
      });
    } else {
      nums.forEach((n) => {
        problem.value *= +n;
      });
    }
  }

  console.log(problems.reduce((acc, cur) => acc + cur.value, 0));
}

main();
