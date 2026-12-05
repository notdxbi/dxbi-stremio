// Run with app/node_modules/.bin/electron tools/stream-filter-test.cjs.
// Uses a real CSS cascade and synthetic addon rows, with no network or account.
const assert = require("node:assert/strict");
const { readFileSync, mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { app, BrowserWindow } = require("electron");

const root = join(__dirname, "..");
const profile = mkdtempSync(join(tmpdir(), "dxbi-stream-filter-"));
app.setPath("userData", profile);
app.once("quit", () => {
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
});
const plugin = readFileSync(join(root, "dxbi.plugin.js"), "utf8");
const theme = JSON.parse(plugin.match(/\/\*@bundled-theme\*\/("(?:[^"\\]|\\.)*")/)[1]);
const css = readFileSync(join(root, "dxbi.theme.css"), "utf8")
  .replace(/\r\n/g, "\n")
  .replace(/^\/\*\*[\s\S]*?\*\/\s*/, "");
assert(theme.replace(/\r\n/g, "\n") === css, "Bundled theme differs from dxbi.theme.css");
const block = (first, next) => {
  const start = plugin.indexOf(first);
  const end = plugin.indexOf(next, start);
  assert(start >= 0 && end > start);
  return plugin.slice(start, end);
};

function checkLayout(legacy, clean) {
  const fixture = Array.from({ length: 22 }, (_, i) => ({
    id: i,
    name: i % 2 ? "Other Addon" : "[TB+] AIOStreams",
    desc: [
      i < 12 ? "1080p" : "2160p",
      i < 12 ? "WEB-DL" : "Remux",
      i % 2 ? "French" : "English",
      i < 12 ? "" : i % 2 ? "HDR10" : "Dolby Vision",
      `${i + 1} GB`,
      `Seeds: ${i + 1}`,
    ].join(" "),
  }));
  const row = ({ id, name, desc }) => legacy
    ? `<a class="stream-container-test" data-id="${id}"><span class="addon-name-test">${name}</span><div class="description-container-test">${desc}</div></a>`
    : `<a class="stream-test button-container-test" data-id="${id}"><div class="heading-test"><span class="name-test">${name}</span></div><div class="info-test"><span class="description-test">${desc}</span></div></a>`;
  document.body.innerHTML = legacy
    ? `<main id="app"><div class="metadetails-content-test"><div class="streams-list-container-test"><div class="streams-container-test">${fixture.map(row).join("")}</div></div></div></main>`
    : `<main id="app"><section class="streams-test panel-test"><div class="body-test"><div class="groups-test">${[0, 1].map((n) => `<div class="group-test">${fixture.filter(({ id }) => id % 2 === n).map(row).join("")}</div>`).join("")}</div></div></section></main>`;
  settings.streamRows = clean;
  streamTools.ensure();
  streamRows.ensure();
  const click = (selector) => document.querySelector(selector).click();
  const pick = (key, value) => {
    click(`[data-menu="${key}"]`);
    click(`[data-for="${key}"] [data-val="${value}"]`);
  };
  const reset = () => click(".dx-streambar [data-act=reset]");
  const check = (label, expected) => {
    const items = dpage.streamItems();
    const count = document.querySelector(".dx-sb-count").textContent;
    const display = items.filter((el) => getComputedStyle(el).display !== "none");
    const actual = display.map((el) => Number(el.dataset.id)).sort((a, b) => a - b);
    const marked = items.filter((el) => el.hasAttribute("data-dx-hide")).length;
    const expectedCount = expected.length === 22 ? "22 streams" : `${expected.length} of 22`;
    if (count !== expectedCount || JSON.stringify(actual) !== JSON.stringify(expected)) {
      throw new Error(`${label}: ${count}, ${marked} marked hidden, ${display.length} displayed (expected ${expectedCount}); row 12 display=${getComputedStyle(items.find((el) => el.dataset.id === "12")).display}`);
    }
  };
  const ids = fixture.map(({ id }) => id);
  pick("quality", "1080");
  check("1080p", ids.slice(0, 12));
  // Replace rows as Stremio does when a list is rebuilt, then run the sync steps again.
  const list = dpage.streamList();
  list.replaceWith(list.cloneNode(true));
  for (const el of dpage.streamItems()) el.removeAttribute("data-dx-hide");
  streamTools.ensure();
  streamRows.ensure();
  check("rebuilt list", ids.slice(0, 12));
  reset();
  check("reset", ids);
  pick("source", "Remux");
  check("source", ids.slice(12));
  reset();
  pick("provider", "AIOStreams");
  check("provider", ids.filter((id) => id % 2 === 0));
  reset();
  pick("lang", "French");
  check("language", ids.filter((id) => id % 2 === 1));
  reset();
  click("[data-toggle=hdr]");
  check("HDR and Dolby Vision", ids.slice(12));
  reset();
  click("[data-toggle=instant]");
  check("cached TorBox", ids.filter((id) => id % 2 === 0));
  reset();
  for (const [sort, first] of [["quality", 20], ["seeds", 21], ["size-desc", 21], ["size-asc", 0]]) {
    pick("sort", sort);
    check(sort, ids);
    const displayed = dpage.streamItems().sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    if (Number(displayed[0].dataset.id) !== first) throw new Error(`${sort}: unexpected first row`);
    reset();
  }
  if (!clean && dpage.streamItems().some((el) => el.style.order)) throw new Error("addon order was not restored");
}

app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false });
  try {
    await win.loadURL("data:text/html,<!doctype html><meta charset=utf-8>");
    await win.webContents.insertCSS(theme.replace(/@import[^;]+;/g, ""));
    const prelude = `const settings = { streamTools: true };
      const sfx = { play() {} };
      const ICONS = { sort: "", chevronDown: "", check: "" };`;
    const source = [
      prelude,
      block("  const esc = ", "\n"),
      block("  const FLAG_LANG = ", "  function onStreamDocClick("),
      block("  const streamRows = ", "  // ---- Torrents on the web."),
    ].join("\n");
    let failures = 0;
    for (const legacy of [false, true]) {
      for (const clean of [true, false]) {
        const label = `${legacy ? "legacy" : "grouped"} layout, clean rows ${clean ? "on" : "off"}`;
        const result = await win.webContents.executeJavaScript(`(() => {
          try { ${source}\n(${checkLayout})(${legacy}, ${clean}); return "PASS"; }
          catch (error) { return error.message; }
        })()`);
        console.log(`${result === "PASS" ? "PASS" : "FAIL"} ${label}${result === "PASS" ? "" : `: ${result}`}`);
        if (result !== "PASS") failures++;
      }
    }
    app.exit(failures ? 1 : 0);
  } catch (error) {
    console.error(error);
    app.exit(1);
  }
});
