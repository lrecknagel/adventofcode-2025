const _data = `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`;

const { readFile } = require('fs/promises');

const parseData = data => {
  const lines = data.split('\n');
  return lines.map(line => {
    const direction = line.slice(0, 1);
    const amount = parseInt(line.slice(1, line.length + 1), 10);
    return direction === 'L' ? -amount : amount;
  });
}

function posMod(a, n) {
  return ((a % n) + n) % n;
}

function processChange(dial, amount, mod) {
  let zeros = 0;

  const rotations = Array(Math.abs(amount)).fill(0).map(_ => amount === 0 ? 0 : amount < 0 ? -1 : 1);
  const result = rotations.reduce((_dial, rotationChange) => {
    const res = posMod(_dial + rotationChange, mod);
    if (res === 0) zeros++;
    return res;
  }, dial);

  return { res: result, zeros };
}

function solve(dialStart, rotations, mod = 100) {
  let zeros = 0;
  let crossedZeros = 0;
  const dialResult = rotations.reduce((dial, rotationChange) => {
    const { res, zeros: _crossedZeros } = processChange(dial, rotationChange, mod);
    crossedZeros += _crossedZeros
    if (res === 0) zeros++;
    return res;
  }, dialStart);

  return { dialResult, zeros, crossedZeros }
}

async function run() {
  const data = await readFile(`${ process.cwd() }/data.csv`, 'utf-8'); // 1120, 6554
  // const data = _data; // 3, 6
  const START = 50;
  const rotations = parseData(data);
  const results = solve(START, rotations);
  console.log(results);
}
run();