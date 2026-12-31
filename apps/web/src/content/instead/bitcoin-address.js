import { createHash } from 'node:crypto'

const base58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
const bech32 = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l'
const sha256 = (data) => createHash('sha256').update(data).digest()

// Addresses starting with 1 or 3: the last 4 bytes are a double SHA-256.
function checkBase58(address) {
  let value = 0n
  for (const char of address) {
    const digit = base58.indexOf(char)
    if (digit < 0) return false
    value = value * 58n + BigInt(digit)
  }
  const hex = value.toString(16).padStart(50, '0')
  if (hex.length !== 50) return false
  const bytes = Buffer.from(hex, 'hex')
  if (bytes[0] !== 0 && bytes[0] !== 5) return false // mainnet only
  return sha256(sha256(bytes.subarray(0, 21))).subarray(0, 4).equals(bytes.subarray(21))
}

// Addresses starting with bc1: a BCH code over 5-bit characters.
function checkBech32(address) {
  if (address !== address.toLowerCase() && address !== address.toUpperCase()) return false
  const data = [...address.toLowerCase().slice(3)].map((char) => bech32.indexOf(char))
  if (data.length < 14 || data.length > 87 || data.includes(-1)) return false
  let sum = 1
  for (const value of [3, 3, 0, 2, 3, ...data]) { // "bc", expanded
    const top = sum >>> 25
    sum = ((sum & 0x1ffffff) << 5) ^ value
    ;[0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3].forEach((poly, bit) => {
      if ((top >>> bit) & 1) sum ^= poly
    })
  }
  return sum === (data[0] === 0 ? 1 : 0x2bc830a3)
}

export function hasValidChecksum(address) {
  return /^bc1/i.test(address) ? checkBech32(address) : checkBase58(address)
}
