const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
const context = vm.createContext({TextEncoder, TextDecoder, Uint8Array, DataView});
for (const [, script] of html.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g)) {
  if (script.includes("const $ = id =>")) break;
  vm.runInContext(script, context);
}
const {parseProfile,writeProfile,profileTypeB,setProfileTypeB,setProfileAchievement} = vm.runInContext(
  "({parseProfile,writeProfile,profileTypeB,setProfileTypeB,setProfileAchievement})", context
);

function fixture(version) {
  const ae = version === 9, parts = [];
  function ints(...values) {
    const data = Buffer.alloc(values.length * 4);
    values.forEach((value,i) => data.writeInt32LE(value,i*4));
    parts.push(data);
  }
  function string(value) {
    const bytes = Buffer.from(value);
    ints(bytes.length);
    parts.push(bytes);
  }
  ints(version);
  if (ae) ints(1);
  ints(ae?2:1);
  string("ACH_UNITED_FEDERATION");ints(1);
  if (ae) {
    string("PLAYER_SHIP_HARD_VICTORY");ints(2,-1,2,-1);
  }
  for (let i=0; i<12; i++) {
    ints(i===0 || i===11?1:0);
    if (ae) ints(i===11?1:0);
  }
  ints(1);
  string(ae?"Заря":Buffer.from([0xc9,0x6c,0x61,0x6e]));
  string("PLAYER_SHIP_HARD");ints(4400,8,1,ae?2:0);
  if (ae) ints(1);
  ints(0); // Best-by-ship scores.
  ints(10,20,15,30,500,900,4,8,5,1);
  for(let i=0; i<5; i++) {
    ints(i+1);string("Alex");string("human");ints(1);
  }
  parts.push(Buffer.from([0x23,0x34,0x45]));
  return Buffer.concat(parts);
}

for (const version of [4,9]) {
  test("profile format "+version+" preserves raw names, reserved slots and trailing bytes",()=>{
    const bytes=fixture(version), profile=parseProfile(bytes);
    assert.equal(profile.version,version);
    assert.equal(profile.top[0].name.value,version===9?"Заря":"Élan");
    assert.equal(profile.top[0].difficulty,version===9?2:1);
    assert.deepEqual(Buffer.from(writeProfile(profile)),bytes);
    assert.equal(profileTypeB(profile,0),false);

    setProfileTypeB(profile,0,true);
    assert.equal(profileTypeB(profile,0),true);
    if(version===9) {
      profile.unlocks[0][1]=1;
      setProfileAchievement(profile,"PLAYER_SHIP_FED_VICTORY",2);
    }
    profile.top[0].ship={value:"PLAYER_SHIP_STEALTH"};
    profile.stats[9]=7;
    const updated=parseProfile(writeProfile(profile));
    assert.equal(updated.top[0].ship.value,"PLAYER_SHIP_STEALTH");
    assert.equal(updated.stats[9],7);
    assert.equal(profileTypeB(updated,0),true);
    if(version===9) {
      assert.equal(updated.unlocks[0][1],1);
      assert.deepEqual(Array.from(updated.achievements.at(-1).layouts),[2,-1,-1]);
    }
    assert.deepEqual(Array.from(updated.unlocks[11]),version===9?[1,1]:[1]);
    assert.deepEqual(Array.from(updated.tail),[0x23,0x34,0x45]);

    setProfileTypeB(updated,0,false);
    assert.equal(profileTypeB(updated,0),false);
    assert.equal(updated.achievements[0].difficulty,1);
    assert.throws(()=>parseProfile(bytes.subarray(0,-8)));
  });
}
