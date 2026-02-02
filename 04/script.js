import { readFileSync } from "fs";

function input() {
  const str = readFileSync("./input.txt", "utf-8");
  return str.split("\r\n").map((l) => l.split(""));
}

const positions = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1],
];

function canAccess(map, row, col) {
  let count = 0;

  for (const pos of positions) {
    const x = row + pos[0];
    const y = col + pos[1];

    if (x < 0 || x >= map[0].length) continue;
    if (y < 0 || y >= map.length) continue;

    if (map[x][y] === "@") count++;
  }

  return count < 4;
}

function remove(map, count) {
  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < map[row].length; col++) {
      if (map[row][col] !== "@") continue;
      if (!canAccess(map, row, col)) continue;
      count++;
      map[row][col] = ".";
    }
  }

  return count;
}

function main() {
  const map = input();

  let count = 0;
  let prevCount = 0;

  do {
    const currCount = remove(map, count);

    prevCount = count;
    count = currCount;
  } while (prevCount !== count);

  console.log(count);
}

const start = new Date();

main();

const end = new Date();

console.log(`${end - start}ms`);
