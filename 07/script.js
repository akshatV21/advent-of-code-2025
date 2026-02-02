import { readFileSync } from "fs";

function input() {
  const raw = readFileSync("./input.txt", "utf-8").trim();
  const lines = raw.split(/\r?\n/).map((l) => l.split(""));

  return { manifold: lines, start: lines[0].findIndex((i) => i === "S") };
}

function leftpos(pos) {
  return { x: pos.x - 1, y: pos.y };
}

function rightpos(pos) {
  return { x: pos.x + 1, y: pos.y };
}

function downpos(pos) {
  return { x: pos.x, y: pos.y + 1 };
}

function godown(manifold, current, map, count) {
  if (current.y >= manifold.length) {
    count++;
    return count;
  }

  if (current.x < 0 || current.x >= manifold[0].length) return count;

  if (map.has(`${current.x}:${current.y}`)) {
    return map.get(`${current.x}:${current.y}`);
  }
  //   console.log(`currently on: x-${current.x}:y-${current.y} | count: ${count}`);

  const char = manifold[current.y][current.x];
  if (char !== "^") return godown(manifold, downpos(current), map, count);

  let currCount = 0;

  currCount += godown(manifold, leftpos(current), map, count);
  currCount += godown(manifold, rightpos(current), map, count);

  count += currCount;
  map.set(`${current.x}:${current.y}`, count);

  return count;
}

function traverse(manifold, start) {
  let count = 0;
  const map = new Map();

  count = godown(manifold, { x: start, y: 0 }, map, count);
  console.log(count);
}

function main() {
  const { manifold, start } = input();
  console.log(`start: ${start}`);
  traverse(manifold, start);
}

main();
