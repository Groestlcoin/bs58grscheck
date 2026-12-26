# bs58grscheck

A straightforward implementation of Base58Check encoding for Groestlcoin, extending upon `bs58`.

Groestlcoin uses a double Groestl-512 checksum truncated to 32 bytes. In `hashes-grs`, `groestl256()` returns the first 256 bits (32 bytes) of Groestl-512, so `groestl256(groestl512(payload))` is Groestl-512 applied twice and truncated to 32 bytes. The first 4 bytes of that result are used as the Base58 checksum.

## Example

```javascript
import bs58grscheck from 'bs58grscheck'

const decoded = bs58grscheck.decode('5KNSiE1em23byTDTToLyd6aBbqKdSZsvG4iQkMwYuxvc7MeHSke')

console.log(decoded)
// => Uint8Array(34) [ 0x80, 0xcc, 0xb6, ... ]

console.log(bs58grscheck.encode(decoded))
// => 5KNSiE1em23byTDTToLyd6aBbqKdSZsvG4iQkMwYuxvc7MeHSke
```

`decode()` returns a `Uint8Array`; `encode()` accepts a `Uint8Array`, `Buffer`, or array of bytes.

## LICENSE [MIT](LICENSE)
