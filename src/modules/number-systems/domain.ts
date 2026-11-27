export type Base = 2 | 8 | 10 | 16
export const bases: Base[] = [2, 8, 10, 16]
export const baseNames: Record<Base, string> = { 2: 'Binary', 8: 'Octal', 10: 'Decimal', 16: 'Hexadecimal' }
export const MAX_DIGITS = 64
const digits = '0123456789ABCDEF'
export type ParseResult = { ok: true; value: bigint; digits: string; negative: boolean } | { ok: false; error: string }

export function parseInteger(input: string, base: Base): ParseResult {
  const text = input.trim().toUpperCase()
  if (!text) return { ok: false, error: 'Enter an integer to get started.' }
  const negative = text.startsWith('-')
  const body = negative ? text.slice(1) : text
  if (!body) return { ok: false, error: 'Add digits after the minus sign.' }
  if (body.length > MAX_DIGITS) return { ok: false, error: `Use at most ${MAX_DIGITS} digits, excluding the minus sign.` }
  let value = 0n
  for (const digit of body) {
    const n = digits.indexOf(digit)
    if (n < 0 || n >= base) return { ok: false, error: `“${digit}” is not a valid base ${base} digit. Use ${digits.slice(0, base).split('').join(', ')}.` }
    value = value * BigInt(base) + BigInt(n)
  }
  return { ok: true, value: negative ? -value : value, digits: body, negative: negative && value !== 0n }
}
export function formatInteger(value: bigint, base: Base): string { return value.toString(base).toUpperCase() }
export type Place = { digit: string; power: number; placeValue: bigint; contribution: bigint }
export function placeValues(body: string, base: Base): Place[] {
  return [...body].map((digit, index) => {
    const power = body.length - index - 1
    const placeValue = BigInt(base) ** BigInt(power)
    return { digit, power, placeValue, contribution: BigInt(digits.indexOf(digit)) * placeValue }
  })
}
export function divisionSteps(value: bigint, base: Base): { dividend: bigint; quotient: bigint; remainder: number; digit: string }[] {
  let remaining = value < 0n ? -value : value
  const result = []
  do {
    const quotient = remaining / BigInt(base), remainder = Number(remaining % BigInt(base))
    result.push({ dividend: remaining, quotient, remainder, digit: digits[remainder] })
    remaining = quotient
  } while (remaining > 0n)
  return result
}
