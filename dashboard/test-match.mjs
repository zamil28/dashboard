import assert from 'node:assert/strict';import {skills,match} from './match.mjs';
assert.deepEqual(skills('Python, Linux and Security+'),['Python','Linux','Security+']);
assert.equal(match({description:'Python and Linux. '.repeat(10)},['Python']).score,50);
assert.equal(match({description:'Python'},['Python']).score,null);
assert.equal(skills('pythonista').length,0);console.log('4 matching assertions passed');
