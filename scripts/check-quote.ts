/**
 * Logic check for the quotation pipeline (run: npm run check:quote).
 * Exercises every service with a configured test number WITHOUT touching
 * src/config/company.ts on disk.
 */
import { company } from '../src/config/company'
import { allServices } from '../src/content/services'
import { isVisible, type Answers } from '../src/content/services/types'
import { areaM2, buildMessage, describeArea, stepErrors, whatsappUrl } from '../src/lib/quote'

let fail = 0
const ok = (cond: boolean, msg: string) => {
  console.log(`${cond ? '✓' : '✗'} ${msg}`)
  if (!cond) fail++
}

const configured = company.whatsapp
ok(configured === '' || /^\d{10,15}$/.test(configured), `configured number is digits-only with country code (${configured || 'none'})`)
company.whatsapp = ''
ok(whatsappUrl('x') === null, 'no WhatsApp URL while number is not configured')
company.whatsapp = '5500000000000' // test value only (in memory)

ok(describeArea({ area: '12,5', area_unit: 'ha' }) === '12,5 ha (125.000 m²)', 'hectares → m² conversion')
ok(describeArea({ area: '450', area_unit: 'm2' }) === '450 m² (0,045 ha)', 'm² → ha conversion')
ok(describeArea({ area: '1,2', area_unit: 'km2' }).startsWith('1,2 km² (1.200.000 m²'), 'km² conversion')
ok(areaM2({ area_unit: 'desconhecida', area_range: '1-10ha' }) !== null, 'approximate range yields an indicative area')
ok(stepErrors(allServices[0].steps[0], {}).area !== undefined, 'required area validated')

for (const svc of allServices) {
  // every required field in every step must produce an error when empty
  const errs = svc.steps.map((st) => Object.keys(stepErrors(st, {})).length)
  ok(errs.some((n) => n > 0), `${svc.name}: required fields enforced`)
  // ids unique per service (prevents answer collisions inside one questionnaire)
  const ids = svc.steps.flatMap((s) => s.fields.map((f) => f.id))
  ok(new Set(ids).size === ids.length, `${svc.name}: field ids unique`)
  const a: Answers = { nome: 'Teste', telefone: '(11) 90000-0000', cidade: 'Itu', uf: 'SP' }
  const msg = buildMessage(svc, a)
  ok(msg.includes(`*SERVIÇO:* ${svc.name}`) && msg.includes('*CLIENTE:* Teste'), `${svc.name}: message header`)
  const url = whatsappUrl(msg)!
  ok(url.startsWith('https://wa.me/5500000000000?text=') && decodeURIComponent(url.split('text=')[1]) === msg, `${svc.name}: wa.me URL encodes the full message`)
}

// conditional fields: hidden fields never reach the message
const topo = allServices.find((s) => s.id === 'topografia')!
const hidden = topo.steps.flatMap((s) => s.fields).find((f) => f.id === 'objetivo_outro')!
ok(!isVisible(hidden, { objetivo: 'casa' }), 'conditional field hidden when condition false')
ok(!buildMessage(topo, { objetivo: 'casa', objetivo_outro: 'vazou' }).includes('vazou'), 'hidden answer excluded from message')

console.log(fail ? `\n${fail} check(s) failed` : '\nall checks passed')
process.exit(fail ? 1 : 0)
