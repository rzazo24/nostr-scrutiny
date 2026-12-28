import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { aboutDeveloper } from '../src/sources/play.mjs'

test('reads the "About the developer" block of a Google Play listing', () => {
  const html = '<div class="Bne0R ">About the developer</div><div class="HhKIQc"><div> ACME LLC </div><div> info@acme.example </div><div class="mHsyY"> 1 Main St\\nSpringfield, IL 62701\\nUnited States </div><div> +1 555-010-0000 </div></div></div>'
  assert.deepEqual(aboutDeveloper(html), { legalName: 'ACME LLC', email: 'info@acme.example', country: 'United States' })
  assert.deepEqual(aboutDeveloper('<html></html>'), { legalName: null, email: null, country: null })
  assert.equal(aboutDeveloper(html.replace('United States', 'Singapore 000000')).country, 'Singapore')
})

test('no collected data keeps a street address or a phone number from the store', () => {
  const dir = new URL('../data/', import.meta.url)
  for (const f of readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.json'))) {
    const { play } = JSON.parse(readFileSync(new URL(f, dir), 'utf8'))
    assert.ok(!play?.address && !play?.phone && !/\d/.test(play?.country ?? ''), f)
  }
})
