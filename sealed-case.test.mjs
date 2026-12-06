import assert from 'node:assert/strict';
import test from 'node:test';
import {caseUnlocked, unlockCase} from './case-access.js';
import {freshCase, phases, restoreCase, reviewCase} from './sealed-case-data.js';

test('the sealed file unlocks separately and old discovery saves retain access', () => {
  const content = new Map();
  const storage = {getItem: key => content.get(key), setItem: (key, value) => content.set(key, value)};
  assert(!caseUnlocked(storage));
  content.set('janryu-save-1', 'damaged');
  content.set('janryu-save-2', JSON.stringify({flags: {shadowWallExamined: true}}));
  assert(caseUnlocked(storage));
  content.delete('janryu-save-2');
  assert(unlockCase(storage));
  assert(caseUnlocked(storage));
  assert(!unlockCase({setItem() { throw Error('blocked'); }}));
});

test('the case requires read evidence, chronology, and the correct proof for all three deductions', () => {
  const state = freshCase();
  const order = ['alarm', 'confirm', 'close', 'rescue'];
  assert(!reviewCase(state, 'manual', 'log', order).ok);
  for (const phase of phases) {
    state.read.push(...phase.evidence);
    if (state.phase === 0) assert(!reviewCase(state, 'manual', 'log', [...order].reverse()).ok);
    assert(!reviewCase(state, phase.answer[0], 'door', order).ok);
    assert(reviewCase(state, ...phase.answer, order).ok);
    state.phase++;
    assert.deepEqual(restoreCase(JSON.stringify(state)), state);
  }
  state.filed = true;
  assert.deepEqual(restoreCase(JSON.stringify(state)), state);
  assert.deepEqual(restoreCase('{"phase":3,"read":[],"filed":true}'), freshCase());
});
