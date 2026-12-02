// The reduced-motion rule must stop every looping animation. Run: deno test --no-check --unstable-sloppy-imports

import assert from 'node:assert/strict'

import { MOTION } from '../hooks/office/art'

const reduced = MOTION.slice(MOTION.indexOf('@media (prefers-reduced-motion: reduce)'))
const loops = [...MOTION.matchAll(/(\.[\w-]+(?: \.[\w-]+)?)\{animation:[^}]*infinite\}/g)].map(match => match[1] ?? '')

Deno.test('reduced motion: there are loops to stop, and a media rule that does it', () => {
  assert.ok(loops.length >= 15)
  assert.ok(reduced.startsWith('@media (prefers-reduced-motion: reduce){'))
  assert.ok(reduced.includes('{animation:none}'))
})

Deno.test('reduced motion: every looping class is stopped, the busy LED too', () => {
  const stopped = reduced.slice(reduced.indexOf('{') + 1, reduced.indexOf('{animation:none}')).split(',')

  for (const selector of loops) {
    assert.ok(stopped.includes(selector), `${selector} still loops`)
  }
  assert.ok(stopped.includes('.busy .led'))
})

Deno.test('reduced motion: the second walking frame and the effects are hidden, walks are not touched', () => {
  assert.ok(reduced.includes('.fb,.stm,.fly{display:none}'))
  assert.equal(/prefers-reduced-motion[^]*@keyframes/.test(reduced), false)
})
