import { readFileSync } from "fs";

function input() {
  // const str = readFileSync("./input.txt", "utf-8");
  const str = readFileSync("./final.txt", "utf-8");

  return str.split(",").map((r) => r.split("-").map(Number));
}

// Part 1: Repeated EXACTLY twice (e.g., "1212")
function checkPart1(id) {
  if (id.length % 2 !== 0) return false;
  const half = id.length / 2;
  return id.slice(0, half) === id.slice(half);
}

// Part 2: Repeated AT LEAST twice (e.g., "121212", "555")
function checkPart2(id) {
  const len = id.length;
  // Try all possible repetition counts 'k' from 2 up to the length of the string
  for (let k = 2; k <= len; k++) {
    if (len % k === 0) {
      const chunkLen = len / k;
      const chunk = id.substring(0, chunkLen);
      if (chunk.repeat(k) === id) return true;
    }
  }
  return false;
}

function main() {
  let totalPart1 = 0;
  let totalPart2 = 0;
  const ranges = input();

  for (const [from, to] of ranges) {
    for (let num = from; num <= to; num++) {
      const s = String(num);

      if (checkPart1(s)) totalPart1 += num;
      if (checkPart2(s)) totalPart2 += num;
    }
  }

  console.log("Part 1 Total:", totalPart1);
  console.log("Part 2 Total:", totalPart2);
}

main();
