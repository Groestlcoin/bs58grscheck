import tape from 'tape'
import { Buffer } from 'safe-buffer'
import createBlakeHash from 'blake-hash'
import bs58grscheckBase from '../src/esm/base.js'
import { hexToBytes } from 'hashes-grs/utils'

function blake256x2 (buffer) {
  buffer = createBlakeHash('blake256').update(Buffer.from(buffer)).digest()
  return Uint8Array.from(createBlakeHash('blake256').update(buffer).digest())
}

const bs58grscheck = bs58grscheckBase(blake256x2)

tape('custom checksum function (blake256x2)', function (t) {
  const address = 'DsRLWShUQexhKE1yRdpe2kVH7fmULcEUFDk'
  const payload = hexToBytes('073f0415e993935a68154fda7018b887c4e3fe8b4e10')

  t.equal(bs58grscheck.encode(payload, blake256x2), address)
  t.same(bs58grscheck.decodeUnsafe(address, blake256x2), payload)
  t.same(bs58grscheck.decode(address, blake256x2), payload)

  t.end()
})
