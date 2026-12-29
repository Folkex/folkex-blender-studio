// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {flightHistory} from "../skills/folkex-blender-studio/scripts/vortices.mjs";
import {driver} from "../examples/make-it-real/track.mjs";
test("flight history interpolates steered input, resets and seeks independently",()=>{
  const d=driver(),h=flightHistory(d);
  h.reset();h.step(.05,new Set(["ArrowRight"]));
  assert.ok(h.previous(d.player(),.025).x>0);
  assert.ok(h.previous(d.player(),.025).x<d.player().x);
  assert.deepEqual(h.previous(d.pose(8),.5),d.pose(7.5));
  h.reset();assert.equal(h.previous(d.player(),.5).x,0);
});
