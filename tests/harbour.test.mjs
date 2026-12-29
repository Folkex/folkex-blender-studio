// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import {parcels,harbour} from "../skills/folkex-blender-studio/scripts/harbour.mjs";
test("seed, frontage, road clearance and local limits",()=>{
  const lots=parcels();assert.equal(lots.length,180);
  assert.deepEqual(lots,parcels(73));assert.notDeepEqual(lots,parcels(74));
  assert.ok(lots.every(l=>Math.abs(l.x)-l.w/2>69&&l.l<45&&l.h>15));
  assert.throws(()=>parcels(1,13));assert.throws(()=>parcels(NaN));
});
test("quays, facades and roads share one layout through reversal",()=>{
  const city=harbour(T),s=new T.Scene();s.add(city.root);
  city.update({city:true,windows:true,bridges:true});
  assert.equal(city.root.children[0].visible,true);
  city.update({});assert.equal(city.root.children[0].visible,false);
  city.dispose();assert.equal(s.children.length,0);
});
