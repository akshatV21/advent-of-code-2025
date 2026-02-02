import { readFileSync } from "fs";

function input() {
  const str = readFileSync("./input.txt", "utf-8");
  let arr = str.split("\r\n\r\n");

  arr = arr.map((i) => i.split("\r\n"));

  arr[0] = arr[0].map((i) => i.split("-").map(Number));
  arr[1] = arr[1].map(Number);

  return arr[0];
}

function inside(r1, r2) {
  if (r2[0] >= r1[0] && r2[0] <= r1[1]) return true;
  return false;
}

function main() {
  const ranges = input();
  ranges.sort((a, b) => a[1] - b[1]);

  const layer = [ranges[0]];

  for (let idx = 1; idx < ranges.length; idx++) {
    const current = ranges[idx];
    let layered = false;

    for (let lidx = 0; lidx < layer.length; lidx++) {
      if (inside(layer[lidx], current)) {
        layer[lidx] = [layer[lidx][0], current[1]];
        layer.splice(lidx + 1);
        layered = true;
        break;
      }

      if (layer[lidx + 1] && current[0] < layer[lidx + 1][0]) {
        layer.splice(lidx + 1);
        layer.push(current);
        layered = true;
        break;
      }
    }

    if (!layered) layer.push(current);
  }

  let count = 0;

  for (const [start, end] of layer) {
    count += end - start + 1;
  }

  console.log(count);
}

main();
