'use strict'

import { groestl256 } from 'hashes-grs/groestl256'
import { groestl512 } from 'hashes-grs/groestl512'
import bs58grscheckBase from './base.js'

// Groestlcoin uses double Groestl-512, truncated to 32 bytes.
// In hashes-grs, groestl256() returns the first 256 bits of Groestl-512.
function groestl (buffer: Uint8Array): Uint8Array {
  return groestl256(groestl512(buffer))
}

export default bs58grscheckBase(groestl)
