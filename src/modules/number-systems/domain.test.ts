import { divisionSteps, formatInteger, parseInteger, placeValues } from './domain'
import type { Base } from './domain'
function check(condition: boolean, message: string) { if (!condition) throw new Error(message) }
for (const [base, text] of [[2, '11111111'], [8, '377'], [10, '255'], [16, 'FF']] as [Base, string][]) {
  const parsed = parseInteger(text, base)
  check(parsed.ok && parsed.value === 255n, `parse ${text}`)
  check(formatInteger(255n, base) === text, `format ${text}`)
  check(formatInteger(-255n, base) === `-${text}`, `negative ${text}`)
  const neg = parseInteger(`-${text}`, base)
  check(neg.ok && neg.value === -255n, `parse negative ${text}`)
  check(formatInteger(0n, base) === '0' && parseInteger('-0', base).ok, `zero ${base}`)
}
check(!parseInteger('102', 2).ok && !parseInteger('8', 8).ok && !parseInteger('0x', 16).ok && !parseInteger('-', 10).ok && !parseInteger('1.5', 10).ok, 'invalid input')
check(!parseInteger('1'.repeat(65), 2).ok, 'size limit')
const large = parseInteger('F'.repeat(64), 16)
check(large.ok && formatInteger(large.value, 16) === 'F'.repeat(64), 'large integer round trip')
check(placeValues('101', 2).map(p => p.contribution.toString()).join(',') === '4,0,1', 'place values')
check(divisionSteps(13n, 2).map(s => s.digit).reverse().join('') === '1101' && divisionSteps(0n, 16)[0].digit === '0', 'division steps')
console.log('Number systems checks passed')
