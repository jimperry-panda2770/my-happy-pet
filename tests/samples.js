'use strict';
// Made-up pets for the tests. Never use a real child's. The day is Wednesday, January 6, 2027.
const NOON = '2027-01-06T08:00:00', { version } = require('../scripts/project.js').readApp(require('node:path').join(__dirname, '..'));
// Exactly what version 1.3.0 keeps. "over" is there only after the first care.
const pet = (more = {}) => ({ name: '', fur: 0, got: 0, wear: -1, p: 0, mess: 0, tum: 0, ...more });
const cat = (more = {}) => pet({ name: 'Zoë', fur: 1, got: 2, wear: 0, p: 2, ...more }), dog = (more = {}) => pet({ name: 'Rex', fur: 2, got: 1, wear: -1, p: 4, ...more });
// t is the pet's own clock, in hours: 34 is 10 in the morning of the second day.
const data = (more = {}) => ({ cur: 'cat', home: true, sound: false, menu: 'food', vg: 70, vv: 70, size: 2, toured: true, t: 34, napped: -1, often: 'none', cat: cat(), dog: dog(), ...more });
const LOOK = { look: 'garden', text: 'normal', contrast: false };
const ideas = () => ({ ok: true, ideas: { limit: 2, week: '2027-01-03', now: [{ id: 'a', idea: 'A louder chime', group: 'Sounds' }, { id: 'b', idea: 'A bigger clock', more: 'For reading across the room.', group: 'Screens' }, { id: 'c', idea: 'More pictures', group: 'Screens' }], planned: [{ id: 'd', idea: 'A weekly look back', version: '9.0.0' }], live: [{ id: 'e', idea: 'A plain comment choice', version: '1.2.0' }] } });

module.exports = { NOON, version, pet, cat, dog, data, LOOK, ideas };
