#!/usr/bin/env node
// Checks every URL in the Music API Index and prints a Markdown report.
// Exits 1 if any link is definitely broken (404/410, 5xx, DNS/TLS failure).
// 401/403/429 count as "reachable": many API portals block bots.
// Needs Node 22.18+ (imports the TypeScript data file directly).
import { musicApis } from "../src/data/music-apis.ts";

const TIMEOUT = 15_000;
const UA =
  "Mozilla/5.0 (compatible; EveryoneLinkCheck/1.0; +https://github.com/everyonesradio/community)";

async function check(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await fetch(url, {
        method,
        redirect: "follow",
        headers: { "User-Agent": UA },
        signal: AbortSignal.timeout(TIMEOUT),
      });
      // Some servers reject HEAD; retry those with GET.
      if (method === "HEAD" && [405, 501].includes(res.status)) continue;
      return {
        status: res.status,
        ok: res.status < 400 || [401, 403, 429].includes(res.status),
      };
    } catch (err) {
      if (method === "HEAD") continue;
      return { status: err.cause?.code ?? err.name, ok: false };
    }
  }
  return { status: "unknown", ok: false };
}

const results = await Promise.all(
  musicApis.map(async (api) => ({ api, ...(await check(api.url)) }))
);
const broken = results.filter((r) => !r.ok);

console.log(`## Music API Index link check\n`);
console.log(
  `Checked ${results.length} links on ${new Date().toISOString().slice(0, 10)}.\n`
);
if (broken.length === 0) {
  console.log("All links reachable.");
} else {
  console.log(`**${broken.length} broken:**\n`);
  console.log("| API | URL | Result |\n| --- | --- | --- |");
  for (const r of broken)
    console.log(`| ${r.api.name} | ${r.api.url} | ${r.status} |`);
  console.log(`\nFix them in \`src/data/music-apis.ts\`.`);
}
process.exit(broken.length ? 1 : 0);
