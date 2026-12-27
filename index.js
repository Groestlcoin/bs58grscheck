'use strict'

var bs58grscheckBase = require('./base')
var groestlhash = require('groestl-hash-js')
var Buffer = require('safe-buffer').Buffer

// GROESTL512(GROESTL512(buffer))
function groestl (buffer) {
  return Buffer.from(groestlhash.groestl_2(buffer, 1, 1))
}

module.exports = bs58grscheckBase(groestl)
