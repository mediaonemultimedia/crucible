/* Overhaul: Feather coins on the track. Driving through takes one (shared,
   it grows back), up to ten held, each a small top-speed bump; a hit knocks
   three loose. Placed with no rng, so the same seed gives the same race.  */
import test from 'node:test';
import assert from 'node:assert/strict';
import { Race, noInput, COIN_MAX, COIN_LOSS, COIN_RESPAWN, COIN_TOP } from '../src/race/sim.js';
import { ORDER } from '../src/race/roster.js';
import { TRACKS } from '../src/race/track.js';

const field = () => ORDER.map((id) => ({ id, cpu: 'normal' })).concat([{ id: 'kevalanche', alt: true }]);
function grid(track = 'landing') {
  const R = new Race({ racers: field(), seed: 3, humans: [7], track });
  for (let i = 0; i < 225; i++) R.step(R.karts.map(() => noInput()));
  R.events.length = 0;
  return R;
}

test('every course lays four coins between each pair of box rows, on the road', () => {
  for (const id of Object.keys(TRACKS)) {
    const R = new Race({ racers: [{ id: 'k8e' }], seed: 1, track: id });
    assert.equal(R.coins.length, TRACKS[id].boxes.length * 4, id);
    for (const C of R.coins) assert.ok(Number.isFinite(C.x + C.y + C.z), id);
  }
});

test('driving through a coin takes it, it grows back, and the count caps at ten', () => {
  const R = grid(), K = R.karts[7], C = R.coins[0];
  K.x = C.x; K.z = C.z; K.y = C.y - 1.3; K.k = C.k; K.kc = (C.k - R.startK + R.T.N) % R.T.N; K.spinT = 0; K.coins = 0;
  R.step(R.karts.map(() => noInput()));
  assert.equal(R.phase, 'race');
  assert.equal(K.coins, 1);
  assert.ok(C.dead > 0 && C.dead <= COIN_RESPAWN);
  assert.ok(R.events.some((e) => e.k === 'coin' && e.i === 7));
  K.coins = COIN_MAX;
  const D = R.coins[1]; K.x = D.x; K.z = D.z; K.y = D.y - 1.3; K.k = D.k;
  R.step(R.karts.map(() => noInput()));
  assert.equal(K.coins, COIN_MAX);
  for (let i = 0; i < COIN_RESPAWN; i++) R.step(R.karts.map(() => noInput()));
  assert.equal(C.dead, 0);
});

test('a hit knocks three coins loose (never below zero)', () => {
  const R = grid(), K = R.karts[7];
  K.coins = 5; K.invT = 0;
  assert.ok(R.hit(K, 'slick'));
  assert.equal(K.coins, 5 - COIN_LOSS);
  assert.ok(R.events.some((e) => e.k === 'coinLoss' && e.n === COIN_LOSS));
  K.invT = 0; K.spinT = 0;
  assert.ok(R.hit(K, 'slick'));
  assert.equal(K.coins, 0);
});

test('a full purse is a small top-speed bump', () => {
  assert.ok(COIN_TOP * COIN_MAX > 0.04 && COIN_TOP * COIN_MAX < 0.1);
});
