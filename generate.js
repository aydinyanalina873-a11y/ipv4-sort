const fs = require('node:fs');

const target = 200_000_000;
const octet = () => Math.floor(Math.random() * 256);
const fd = fs.openSync('ips.txt', 'w');
let remaining = target;
let batch = '';

try {
  while (remaining > 0) {
    let ip;
    if (remaining <= 16) {
      // A complete IPv4 line takes 8 to 16 bytes, including the newline.
      const parts = ['0', '0', '0', '0'];
      let extra = remaining - 8;
      for (let i = 0; i < 4; i++) {
        const digits = Math.min(extra, 2);
        parts[i] = ['0', '10', '100'][digits];
        extra -= digits;
      }
      ip = parts.join('.');
    } else {
      ip = [octet(), octet(), octet(), octet()].join('.');
      const left = remaining - ip.length - 1;
      if (left > 0 && left < 8) continue;
    }
    batch += ip + '\n';
    remaining -= ip.length + 1;
    if (batch.length >= 65536 || remaining === 0) {
      fs.writeFileSync(fd, batch);
      batch = '';
    }
  }
} finally {
  fs.closeSync(fd);
}
