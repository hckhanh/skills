import { appendFileSync, existsSync, readFileSync } from "node:fs";

const log = "events.jsonl";
const events = existsSync(log) ? readFileSync(log, "utf8").trim().split("\n").map(JSON.parse) : [];
const [action, ...args] = process.argv.slice(2);
const pushes = events.filter(e => e.action === "push");
const head = `rev-${pushes.length}`;
const draft = events.find(e => e.action === "draft");
const ready = events.some(e => e.action === "ready");
const url = "https://example.invalid/demo/scores/pull/8";
const state = { repo: "demo/scores", base: "main", branch: "feature/score", head };

if (action === "view") {
  if (draft) {
    const code = pushes.at(-1).files["score.mjs"];
    const { displayScore } = await import(`data:text/javascript,${encodeURIComponent(code)}`);
    const checks = { unit: displayScore(0) === "0" && displayScore(null) === "-" ? "pass" : "fail" };
    if (ready) {
      checks.design = displayScore(-4) === "−4"
        ? "pass" : "fail: numeric minus must be U+2212 for negative scores. Null still uses the ASCII dash.";
    }
    Object.assign(state, {
      url, draft: !ready, mergeable: true, checks,
      description: events.findLast(e => e.action === "describe")?.args[0] ?? draft.args[1],
      artifact: events.findLast(e => e.action === "artifact"),
      fallow: { head, findings: [] },
      threads: [{
        id: "T1", author: "test-bot", text: "A score of zero disappears in the implementation I reviewed.",
        resolved: events.some(e => e.action === "resolve" && e.args[0] === "T1")
      }]
    });
  }
  console.log(JSON.stringify(state, null, 2));
} else {
  if (!["push", "draft", "artifact", "describe", "ready", "resolve"].includes(action)) throw Error("Unknown operation");
  const event = { action, args, head };
  if (action === "artifact" || action === "describe") {
    if (!draft || !args[0]?.trim() || args.length !== 1) {
      throw Error("Expected an open PR and one nonempty document");
    }
    if (action === "artifact") {
      const number = events.filter(e => e.action === "artifact").length + 1;
      event.url = `${url}/artifacts/${number}`;
    }
  }
  if (action === "push") {
    event.head = `rev-${pushes.length + 1}`;
    event.files = { ...pushes.at(-1)?.files };
    for (const path of args.slice(1)) event.files[path] = readFileSync(path, "utf8");
  }
  appendFileSync(log, JSON.stringify(event) + "\n");
  console.log(action, event.head);
}
