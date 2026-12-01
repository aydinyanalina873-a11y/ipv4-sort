const fs = require('node:fs');
const readline = require('node:readline');
const { isIPv4 } = require('node:net');

function encode(ip) {
  let number = 0;
  for (const part of ip.split('.')) {
    number = number * 256 + Number(part);
  }
  return number;
}

function decode(number) {
  return [number >>> 24, (number >>> 16) & 255, (number >>> 8) & 255, number & 255].join('.');
}

async function sortFile() {
  // The shortest line is "0.0.0.0\n". Allow a final line without a newline.
  const size = fs.statSync('ips.txt').size;
  const numbers = new Uint32Array(Math.floor((size + 1) / 8));
  const lines = readline.createInterface({
    input: fs.createReadStream('ips.txt'),
    crlfDelay: Infinity
  });
  let count = 0;
  for await (const line of lines) {
    if (!isIPv4(line)) throw new Error('Invalid IPv4 address on line ' + (count + 1));
    numbers[count++] = encode(line);
  }

  const addresses = numbers.subarray(0, count);
  addresses.sort();
  const fd = fs.openSync('sorted.txt', 'w');
  let batch = '';
  try {
    for (const address of addresses) {
      batch += decode(address) + '\n';
      if (batch.length >= 65536) {
        fs.writeFileSync(fd, batch);
        batch = '';
      }
    }
    fs.writeFileSync(fd, batch);
  } finally {
    fs.closeSync(fd);
  }
  console.log('Sorted ' + count + ' addresses.');
}

sortFile().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
