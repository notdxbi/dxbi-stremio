import { readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
const source = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8").replace(/\r/g, "");
const plugin = source("dxbi.plugin.js"),
  engine = source("tv/app/src/mobile/assets/dxbi-engine.js");
function part(a, b) {
  const start = plugin.indexOf(a),
    end = plugin.indexOf(b, start);
  assert(start >= 0 && end > start);
  return plugin.slice(start, end);
}
const ctx = {
  console,
  setTimeout: (f) => queueMicrotask(f),
  location: { hash: "#/dxbi" },
  window: { DxbiTV: { engine() {} }, __dxbiTv: {} },
};
const media = { type: "series", metaId: "tt1", videoId: "tt1:2:5", hints: { filename: "match.mkv" } };
let selected,
  sources,
  calls = 0;
ctx.window.core = {
  async dispatch(action, field) {
    calls++;
    assert.equal(field, "meta_details");
    assert.equal(action.args.model, "MetaDetails");
    selected = action.args.args;
  },
  async getState(field) {
    assert.equal(field, "meta_details");
    return { selected, streams: [{ content: { type: "Ready", content: sources } }] };
  },
};
ctx.core = () => ctx.window.core;
ctx.local = { videoId: () => (ctx.location.hash.startsWith("#/player/") ? selected.streamPath.id : null) };
ctx.navigate = () => assert.fail("Unexpected desktop navigation");
vm.createContext(ctx);
vm.runInContext(engine, ctx);
const code =
  part("    function streamHints(stream)", "    const local = {") +
  part("    async function findStream(media,", "    // -----") +
  "({" +
  part("      rejoin() {\n        if (this.state && this.state.media)", "      // --- chat") +
  "})";
const party = vm.runInContext(code, ctx);
party.state = { media };
party.active = true;
const stream = (filename, link) => ({
  name: "AIOStreams [TB+] 1080p",
  behaviorHints: { filename },
  deepLinks: { player: link },
});
sources = [stream("other", "/player/2"), stream("match.mkv", "#/player/1")];
ctx.window.__dxbiTv.partyVideo = {};
await Promise.all([party.follow(media), party.follow(media)]);
assert.equal(calls, 1);
assert.equal(selected.metaPath.id, "tt1");
assert.equal(selected.streamPath.id, "tt1:2:5");
assert.equal(ctx.location.hash, "#/player/1");
assert.equal(party.joinStatus, null);
sources = [sources[0]];
await party.follow(media);
assert.equal(ctx.location.hash, "#/player/2");
ctx.location.hash = "#/dxbi";
sources = [
  stream("match.mkv", "https://example.org"),
  { ...stream("match.mkv", "#/player/3"), externalUrl: "https://example.org" },
];
await party.follow(media);
assert.equal(party.joinStatus, "empty");
assert.equal(ctx.location.hash, "#/dxbi");
await party.followPhone(media, true);
assert.equal(party.joinStatus, "choose");
await party.followPhone(media, false, "#/player/manual");
assert.equal(ctx.location.hash, "#/player/manual");
ctx.location.hash = "#/dxbi";
sources = [stream("match.mkv", "#/player/4")];
const pending = party.follow(media);
party.active = false;
await pending;
assert.equal(ctx.location.hash, "#/dxbi");
party.active = true;
ctx.window.__dxbiTv.partyVideo = null;
await party.follow(media);
assert.equal(party.joinStatus, "failed");
const movie = { type: "movie", metaId: "tt2", videoId: "tt2", hints: {} };
party.state = { media: movie };
await party.follow(movie);
assert.equal(selected.streamPath.id, "tt2");
assert.equal(selected.metaPath.type, "movie");
assert.equal(ctx.location.hash, "#/player/4");
ctx.window.__dxbiTv.partyVideo = {};
await party.follow(movie);
assert.equal(party.joinStatus, null);
console.log(
  "PASS phone Join: episodes, movies, duplicate taps, remote source match, fallback, no results, manual selection, leave, timeout and retry",
);
