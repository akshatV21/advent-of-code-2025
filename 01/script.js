import { readFileSync } from "fs";

function input() {
  const str = readFileSync("./input.txt", "utf-8");
  const lines = str.split("\r\n");

  // lines.pop();
  return lines.map((r) => [r[0], +r.slice(1)]);
}

const MAX = 100;
const MIN = 0;

function mod(n, m) {
  return ((n % m) + m) % m;
}

function right(current, val) {
  let cycles = Math.floor(val / MAX);
  const next = mod(current + val, MAX);

  if (next < current && next > MIN) {
    cycles++;
  }

  console.log(`R: ${cycles}`);
  return [next, cycles];
}

function left(current, val) {
  let cycles = Math.floor(val / MAX);
  const next = mod(current - val, MAX);

  if (current !== 0 && next > current && next <= MAX) {
    cycles++;
  }

  console.log(`L: ${cycles}`);
  return [next, cycles];
}

function main() {
  const rotations = input();

  let count = 0;
  let current = 50;

  for (const [dir, val] of rotations) {
    let next = null;

    console.log(`D: ${dir} | V: ${val}`);

    if (dir === "R") next = right(current, val);
    else next = left(current, val);

    current = next[0];
    count += next[1];
    if (current === 0) count++;

    console.log(current);
    console.log("----------");
  }

  console.log(count);
}

main();
