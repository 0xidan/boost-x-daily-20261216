// Boost X entry guard — make.fun bounty boost-x-daily-20261216-2000
//
// What this does, and nothing more:
//   1. Reads POSTS.json from MAKEFUN_BOT_DIR (or "." when unset).
//   2. Validates the post list locally: shape, count, URL form,
//      duplicate ids, single handle, handle is not the official
//      account, and every id clears a sanity floor.
//   3. On any fault: prints every fault found, exits 1, copies nothing.
//   4. When clean: copies POSTS.json byte-for-byte into
//      MAKEFUN_OUTPUT_DIR (or /output when unset) and exits 0.
//
// Node 22+ standard library only. No network calls, no dependencies.
// Run with: node main.ts   (Node 22 strips types natively)

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Sanity floor for post ids. This is NOT an official bounty threshold —
// it is a local guard bound chosen well below this round's posts
// (the smallest entry id here is 2133614089037664591), so it only
// catches obviously stale or mistyped ids from older rounds.
const ID_SANITY_FLOOR = 2130000000000000000n;

const ENTRY_NAME = "boost-x-daily-20261216";
const BOUNTY_ID = "boost-x-daily-20261216-2000";
const OFFICIAL_HANDLE = "makefunai";
const MIN_POSTS = 1;
const MAX_POSTS = 4;

// x.com or twitter.com, then /<handle>/status/<digits>, optional
// trailing slash or query string. Handles are 1-15 word characters.
const POST_URL_RE =
  /^https:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?(?:\?.*)?$/;

type ParsedPost = { url: string; handle: string; id: bigint };

function main(): number {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const sourcePath = join(botDir, "POSTS.json");

  const faults: string[] = [];

  let raw: Buffer;
  try {
    raw = readFileSync(sourcePath);
  } catch {
    console.error(`fault: cannot read ${sourcePath}`);
    return 1;
  }

  let data: unknown;
  try {
    data = JSON.parse(raw.toString("utf8"));
  } catch {
    console.error(`fault: ${sourcePath} is not valid JSON`);
    return 1;
  }

  const posts: unknown =
    data !== null && typeof data === "object"
      ? (data as Record<string, unknown>).posts
      : undefined;

  if (!Array.isArray(posts)) {
    console.error('fault: POSTS.json must be an object with a "posts" array');
    return 1;
  }

  if (posts.length < MIN_POSTS || posts.length > MAX_POSTS) {
    faults.push(
      `post count is ${posts.length}, must be between ${MIN_POSTS} and ${MAX_POSTS}`,
    );
  }

  const parsed: ParsedPost[] = [];
  for (const [index, entry] of posts.entries()) {
    if (typeof entry !== "string") {
      faults.push(`posts[${index}] is not a string`);
      continue;
    }
    const match = POST_URL_RE.exec(entry.trim());
    if (!match) {
      faults.push(
        `posts[${index}] is not an x.com/twitter.com /<handle>/status/<id> URL: ${entry}`,
      );
      continue;
    }
    parsed.push({ url: entry, handle: match[1], id: BigInt(match[2]) });
  }

  const seenIds = new Set<bigint>();
  for (const post of parsed) {
    if (seenIds.has(post.id)) {
      faults.push(`duplicate post id ${post.id}: ${post.url}`);
    }
    seenIds.add(post.id);
    if (post.id <= ID_SANITY_FLOOR) {
      faults.push(
        `post id ${post.id} is at or below the sanity floor ${ID_SANITY_FLOOR}: ${post.url}`,
      );
    }
  }

  const handles = new Set(parsed.map((p) => p.handle.toLowerCase()));
  if (handles.size > 1) {
    faults.push(
      `posts come from ${handles.size} different handles (${[...handles].join(", ")}), must be a single handle`,
    );
  }
  if (handles.has(OFFICIAL_HANDLE)) {
    faults.push(`handle @${OFFICIAL_HANDLE} is the official account, not an entrant`);
  }

  if (faults.length > 0) {
    for (const fault of faults) console.error(`fault: ${fault}`);
    console.error(`guard failed with ${faults.length} fault(s); nothing copied`);
    return 1;
  }

  mkdirSync(outputDir, { recursive: true });
  const destPath = join(outputDir, "POSTS.json");
  // Byte-for-byte: write the exact buffer that was read and validated.
  writeFileSync(destPath, raw);

  const handle = parsed[0].handle;
  console.log(
    `ok: [${ENTRY_NAME}] ${parsed.length} post(s) from @${handle} validated for bounty ${BOUNTY_ID}, POSTS.json copied to ${destPath}`,
  );
  return 0;
}

process.exit(main());
