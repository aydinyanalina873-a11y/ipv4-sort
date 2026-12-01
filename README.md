# Sorting IPv4 addresses

This project has two Node.js scripts. One generates a 200 MB text file with a random IPv4 address on each line. The other sorts the addresses from smallest to largest.

## Running it

With Node.js 18 or later installed, open a terminal in the project folder and run:

```bash
node generate.js
node sort.js
```

The first command creates `ips.txt`. Running it again replaces that file with a new set of addresses. The second command saves the sorted list to `sorted.txt` in the same folder.

## How the sort works

Take `10.0.0.2` and `10.0.0.10`. The first three parts match, so the last part decides the order. Since 2 is smaller than 10, `10.0.0.2` comes first.

The script reads one line at a time, converts each address to a 32-bit number and stores it in a `Uint32Array`. It then sorts the numbers and writes them back as IP addresses. If an address appears twice in the input, it appears twice in the output too.
