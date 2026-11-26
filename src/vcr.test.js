// Run with: node src/vcr.test.js
import assert from 'node:assert/strict'
import { channelOf, tapeCounter } from './vcr.js'

assert.equal(tapeCounter(0), '0:00:00')
assert.equal(tapeCounter(0.5), '0:45:00')
assert.equal(tapeCounter(1), '1:30:00')
assert.equal(tapeCounter(-1), '0:00:00')
assert.equal(tapeCounter(2), '1:30:00')
assert.equal(channelOf('top'), 1)
assert.equal(channelOf('about'), 2)
assert.equal(channelOf('contact'), 7)
assert.equal(channelOf('nope'), 0)
console.log('vcr ok')
