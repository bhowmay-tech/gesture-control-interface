import test from 'node:test';import assert from 'node:assert/strict';import { classifyGesture } from '../src/engine.mjs';
test('detects swipe right', () => { assert.equal(classifyGesture([{x:0,y:0},{x:50,y:2},{x:120,y:4}]).gesture, 'Swipe Right'); });
test('detects swipe up', () => { assert.equal(classifyGesture([{x:50,y:150},{x:50,y:90},{x:52,y:20}]).gesture, 'Swipe Up'); });