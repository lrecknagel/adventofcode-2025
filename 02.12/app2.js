// 11+22+99+1010+1188511885+222222+446446+38593859
// 1227775554

// const _data = `565653-565659,824824821-824824827,2121212118-2121212124`;
// const _data = `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124`;

const _data = `269351-363914,180-254,79-106,771-1061,4780775-4976839,7568-10237,33329-46781,127083410-127183480,19624-26384,9393862801-9393974421,2144-3002,922397-1093053,39-55,2173488366-2173540399,879765-909760,85099621-85259580,2-16,796214-878478,163241-234234,93853262-94049189,416472-519164,77197-98043,17-27,88534636-88694588,57-76,193139610-193243344,53458904-53583295,4674629752-4674660925,4423378-4482184,570401-735018,280-392,4545446473-4545461510,462-664,5092-7032,26156828-26366132,10296-12941,61640-74898,7171671518-7171766360,3433355031-3433496616`

const parseData = data => {
  const lines = data.split(',');
  return lines.map(line => {
    const [lower, upper] = line.split('-');
    return { lower: parseInt(lower, 10), upper: parseInt(upper, 10) };
  });
}

const chunkFn = (array, cSize) =>
  array.reduce(
    (acc, _, idx) =>
      idx % cSize === 0 ? [...acc, array.slice(idx, idx + cSize)] : acc,
    [],
  );

const getArrayByBounds = (lower, upper) => Array(upper - lower + 1).
  fill(0).
  map((_,idx) => idx + lower);

function chunkSolver(acc, chunkLength, chars, value) {
  if (chunkLength === 0) {
    return acc;
  }

  const charChunks = chunkFn(chars, chunkLength);

  const allChunksEqual = charChunks.every(chunk => chunk.join('') === charChunks[0].join(''));
  const chunksHaveValues = charChunks.every(chunk => chunk.length > 0);
  if (allChunksEqual && chunksHaveValues) {
    // console.log(charChunks);
    console.log(value);
    return acc + value;
  } else {
    return chunkSolver(acc, chunkLength - 1, chars, value);
  }
}

function solve(ranges) {
  return ranges.reduce((acc, { lower, upper }) => {

    console.log(lower, upper);

    return acc + getArrayByBounds(lower, upper).reduce((rangeAcc, value) => {
      const chars = String(value).split('');

      const initialChunkLength = Number.isInteger(chars.length / 2)
        ? chars.length / 2
        : Math.floor(chars.length / 2);

      return chunkSolver(rangeAcc, initialChunkLength, chars, value);
    }, 0);
  }, 0);
}

async function run() {
  // const data = await readFile(`${ process.cwd() }/data.csv`, 'utf-8'); // 1120, 6554
  const data = _data;
  const ranges = parseData(data);
  const result = solve(ranges);
  
  console.log('\n');
  console.log('4174379265');
  console.log(result);
}
run();