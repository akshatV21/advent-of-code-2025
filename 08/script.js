import { readFileSync } from "fs";

function input() {
  const raw = readFileSync("./input.txt", "utf-8").trim();
  const lines = raw.split(/\r?\n/).map((l) => l.split(",").map(Number));

  return lines;
}

function distance(c1, c2) {
  const x = Math.pow(c1[0] - c2[0], 2);
  const y = Math.pow(c1[1] - c2[1], 2);
  const z = Math.pow(c1[2] - c2[2], 2);

  return Math.sqrt(x + y + z);
}

function key(c) {
  return `${c[0]}:${c[1]}:${c[2]}`;
}

function main() {
  const coords = input();

  const distances = [];

  const map = new Map();
  const circuits = new Map();

  // calculate the distances
  for (let i = 0; i < coords.length; i++) {
    for (let j = i + 1; j < coords.length; j++) {
      const dist = distance(coords[i], coords[j]);
      distances.push([key(coords[i]), key(coords[j]), dist]);
    }
  }

  // sort the distances
  distances.sort((a, b) => a[2] - b[2]);

  let circount = 0;
  let lastc1 = "";
  let lastc2 = "";

  for (let idx = 0; idx < distances.length; idx++) {
    const dist = distances[idx];

    const c1 = dist[0];
    const c2 = dist[1];

    const cid1 = map.get(c1);
    const cid2 = map.get(c2);

    if (cid1 === undefined && cid2 === undefined) {
      const circuit = [];

      circuit.push(c1);
      circuit.push(c2);

      circuits.set(circount, circuit);

      map.set(c1, circount);
      map.set(c2, circount);

      circount++;
    }

    if (cid1 !== undefined && cid2 !== undefined && cid1 !== cid2) {
      const circuit1 = circuits.get(cid1);
      const circuit2 = circuits.get(cid2);

      circuit1.push(...circuit2);
      circuit2.forEach((c) => map.set(c, cid1));

      circuits.delete(cid2);

      lastc1 = c1;
      lastc2 = c2;
    }

    if (cid1 !== undefined && cid2 === undefined) {
      circuits.get(cid1).push(c2);
      map.set(c2, cid1);

      lastc1 = c1;
      lastc2 = c2;
    }

    if (cid1 === undefined && cid2 !== undefined) {
      circuits.get(cid2).push(c1);
      map.set(c1, cid2);

      lastc1 = c1;
      lastc2 = c2;
    }
  }

  console.log(circuits.size);
  console.log(lastc1, lastc2);
  console.log(lastc1.split(":")[0] * lastc2.split(":")[0]);
}

main();
