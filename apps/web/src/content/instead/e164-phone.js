// Clean up what people type, then check the shape.
export function toE164(input) {
  const number = input.replace(/[\s().-]/g, '').replace(/^00/, '+')
  return /^\+[1-9]\d{6,14}$/.test(number) ? number : null
}
