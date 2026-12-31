import test from 'node:test'
import assert from 'node:assert/strict'
import { parse, split, SAMPLE, MESSY, STARTERS, compile, matches, ticket, suggest } from './logic.js'
const lanes = l => l.map(i => i.lane)
test('sample fills each lane twice', () => assert.deepEqual(lanes(parse(SAMPLE)), ['STAMP', 'STAMP', 'UNBLOCK', 'UNBLOCK', 'TEAM', 'TEAM', 'YOU', 'YOU']))
test('messy mix splits', () => { const p = parse(MESSY, STARTERS()); assert.equal(p.length, 7, JSON.stringify(p.map(x => x.full))); assert.deepEqual(lanes(p), ['STAMP', 'UNBLOCK', 'TEAM', 'YOU', 'STAMP', 'UNBLOCK', 'YOU']) })
test('risky never lands in stamp', () => {
  const r = [{ on: true, keyword: 'typo', lane: 'STAMP', text: 'x' }]
  for (const t of ['typo in production config', '[STAMP] Delete the backups', 'typo fix and change admin access']) assert.equal(parse(t, r)[0].lane, 'YOU', t)
})
test('formats', () => {
  assert.equal(split('1. a one\n2) b two\n• c three').length, 3)
  assert.equal(split('- one\n  more about one\n- two').length, 2)
  assert.equal(split('PR 1 first\nPR 2 second').length, 2)
  for (const t of ['', '   ', '|---|', '|', '||||', '```\n```']) assert.equal(split(t).length, 0, t)
  assert.equal(split('| broken row').length, 1)
  assert.ok(split('A long sentence about something here. '.repeat(400)).length === 400)
})
test('rule words are whole words and safe', () => { assert.ok(!matches({ keyword: 'art' }, 'start it')); assert.ok(matches({ keyword: 'c++ (new)' }, 'fix c++ (new) build')); assert.ok(!matches({ keyword: ' ' }, 'x')) })
test('off rules ignored; export', () => { const r = STARTERS().map(x => ({ ...x, on: false })); assert.ok(compile(r, { guard: 1 }, []).includes('None yet')); assert.ok(ticket(parse('Do it')[0]).includes('Done when')) })
test('suggested trigger fits the next question', () => { assert.equal(suggest('Staging deploy rollback owner missing'), 'rollback owner'); assert.equal(suggest('Which folder do new reports go in?'), 'folder'); assert.ok(suggest('???')) })
