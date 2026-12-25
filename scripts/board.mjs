import { execFileSync } from "node:child_process";
const [owner, number, url] = process.argv.slice(2);
if (
  !/^[a-z0-9-]+$/i.test(owner || "") ||
  !/^\d+$/.test(number || "") ||
  !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/issues\/\d+$/.test(url || "")
)
  throw Error("Usage: npm run board -- OWNER NUMBER https://github.com/OWNER/REPO/issues/12");
execFileSync("gh", ["project", "item-add", number, "--owner", owner, "--url", url], {
  stdio: "inherit",
});
