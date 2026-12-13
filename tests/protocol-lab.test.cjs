const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "../public/protocol-lab.html"), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ids = [...html.matchAll(/id="([^"]+)"/g)].map(match => match[1]);

function harness() {
  const elements = Object.fromEntries(ids.map(id => [id, {
    value: id === "protocol" ? "TCP" : id === "scenario" ? "normal" : "",
    dataset: {}, handlers: {}, children: [],
    addEventListener(type, handler) { this.handlers[type] = handler; },
    replaceChildren() { this.children = []; },
    appendChild(element) { this.children.push(element); }
  }]));
  const document = {
    getElementById: id => elements[id],
    createElement: () => ({ dataset: {}, setAttribute() {} })
  };
  let printed = false;
  const window = { print() { printed = true; } };
  // Only execute the locally maintained, trusted lab script.
  const model = new Function("document", "window", script + "\nreturn {model, totals};")(document, window);
  return { elements, model, wasPrinted: () => printed };
}

test("unique element IDs", () => assert.equal(new Set(ids).size, ids.length));
const cases = [
  ["TCP", "normal", 1, 1, 0], ["TCP", "loss", 2, 1, 1],
  ["TCP", "failure", 2, 0, 1], ["UDP", "normal", 1, 1, 0],
  ["UDP", "loss", 1, 0, 0], ["UDP", "failure", 1, 0, 0]
];
for (const [protocol, scenario, attempts, delivered, retries] of cases) {
  test(protocol + " / " + scenario, () => {
    const { elements, model } = harness();
    const events = model.model(protocol, scenario);
    assert.deepEqual(model.totals(events), { attempts, delivered, retries });
    elements.protocol.value = protocol;
    elements.scenario.value = scenario;
    elements.scenario.handlers.change();
    for (const event of events) elements.next.handlers.click();
    assert.equal(elements.next.disabled, true);
    assert.equal(elements.attempts.textContent, String(attempts));
    assert.equal(elements.delivered.textContent, String(delivered));
    assert.equal(elements.retries.textContent, String(retries));
    assert.equal(elements.log.children.length, events.length);
    elements.next.handlers.click();
    assert.equal(elements.log.children.length, events.length);
    elements.reset.handlers.click();
    assert.equal(elements.attempts.textContent, "0");
    assert.equal(elements.delivered.textContent, "0");
    assert.equal(elements.next.disabled, false);
  });
}
test("print button calls browser print", () => {
  const h = harness();
  h.elements.print.handlers.click();
  assert.equal(h.wasPrinted(), true);
});
