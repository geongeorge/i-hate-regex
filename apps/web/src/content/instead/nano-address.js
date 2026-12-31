import { blake2b } from '@noble/hashes/blake2.js'

const alphabet = '13456789abcdefghijkmnopqrstuwxyz'
const toNumber = (text) => [...text].reduce((total, char) => total * 32n + BigInt(alphabet.indexOf(char)), 0n)

export function isNanoAddress(input) {
  const match = /^(?:nano|xrb)_([13][13-9a-km-uw-z]{51})([13-9a-km-uw-z]{8})$/.exec(input)
  if (!match) return false
  const publicKey = Buffer.from(toNumber(match[1]).toString(16).padStart(64, '0'), 'hex')
  // The checksum is a 5-byte BLAKE2b hash of the key, in reverse byte order.
  const checksum = Buffer.from(blake2b(publicKey, { dkLen: 5 })).reverse().toString('hex')
  return checksum === toNumber(match[2]).toString(16).padStart(10, '0')
}
