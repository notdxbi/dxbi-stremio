import { readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
const source = readFileSync(new URL("../tv/app/src/mobile/assets/dxbi-engine.js", import.meta.url), "utf8");
const userProfiles = [
  { _id: "a", isMaster: true, name: "A", avatar: 0, selected: true },
  { _id: "b", name: "B", avatar: 11 },
  { _id: "c", locked: true },
  { _id: "d", hasPin: true },
];
const ctx = { profile: { auth: { user: {}, key: "secret" } }, userProfiles };
const actions = [],
  messages = [];
const window = {
  DxbiTV: { engine: (_, json) => messages.push(JSON.parse(json)) },
  core: { getState: async () => ctx, dispatch: async (a) => actions.push(JSON.parse(JSON.stringify(a))) },
};
vm.runInNewContext(source, { window, console, setTimeout });
const engine = window.__dxbiEngine;
const account = engine.views.ctx(ctx);
assert.equal(account.profiles.length, 4);
assert.equal(account.profiles[0].selected, true);
assert.match(account.profiles[0].avatar, /avatar-0.png$/);
assert.equal(JSON.stringify(account).includes("secret"), false);
assert.equal(engine.views.ctx({ userProfiles }).profiles.length, 0);
async function select(id, pin) {
  await engine.handle({ id: 1, op: "switchProfile", args: { id, pin } });
  assert.equal(messages.at(-1).ok, true);
  return messages.at(-1).data;
}
for (const id of ["a", "c", "missing", "d"]) assert.equal(await select(id), false);
assert.equal(await select("d", "123"), false);
assert.equal(actions.length, 0);
assert.equal(await select("b"), true);
assert.deepEqual(actions.pop(), { action: "Ctx", args: { action: "SwitchProfile", args: { profile_id: "b" } } });
userProfiles[0].selected = false;
userProfiles[1].selected = true;
assert.equal(await select("a"), true);
assert.deepEqual(actions.pop().args.args, {});
assert.equal(await select("d", "0123"), true);
assert.deepEqual(actions.pop().args.args, { profile_id: "d", pin: "0123" });
assert.equal(JSON.stringify(messages).includes("0123"), false);
console.log("Account profiles bridge tests passed");
