#!/usr/bin/env node
// Snapshot bookmarks from a local Markly database into this site.
//
//   npm run export:bookmarks -- [--db <markly.db>] [--data-dir <dir>] [--email <owner>]
//
// Writes src/data/bookmarks.json and copies page screenshots to public/bookmarks/thumbs/.
// The site is static, so rerun this and commit the result whenever the bookmarks change.

import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { DatabaseSync } from 'node:sqlite';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const { values: args } = parseArgs({
  options: {
    db: { type: 'string', default: process.env.MARKLY_DB ?? resolve(root, '../../project/markly/server/data/markly.db') },
    'data-dir': { type: 'string' },
    email: { type: 'string', default: process.env.MARKLY_EMAIL },
  },
});

const dbPath = resolve(args.db);
const dataDir = resolve(args['data-dir'] ?? dirname(dbPath));
const outJson = join(root, 'src/data/bookmarks.json');
const thumbDir = join(root, 'public/bookmarks/thumbs');

const db = new DatabaseSync(dbPath, { readOnly: true });

const users = db.prepare('SELECT id, email FROM users ORDER BY id').all();
let user;
if (args.email) {
  user = users.find((u) => u.email === args.email);
  if (!user) fail(`No Markly user with email ${args.email}.`);
} else if (users.length === 1) {
  user = users[0];
} else {
  fail(`The database has ${users.length} users; pass --email to pick one.`);
}

const rows = db
  .prepare(
    `SELECT b.url, b.title, b.description, b.thumbnail_url, b.thumbnail_status, b.created_at,
       (SELECT group_concat(t.name, char(31)) FROM bookmark_tags bt JOIN tags t ON t.id = bt.tag_id
        WHERE bt.bookmark_id = b.id) AS tag_list
     FROM bookmarks b WHERE b.user_id = ? ORDER BY b.created_at DESC, b.id DESC`,
  )
  .all(user.id);

rmSync(thumbDir, { recursive: true, force: true });
mkdirSync(thumbDir, { recursive: true });

let copied = 0;
const bookmarks = rows.map((row) => {
  let thumbnail = null;
  // Screenshots are stored as <DATA_DIR>/thumbnails/<name>.jpg and referenced as /thumbnails/<name>.jpg.
  if (row.thumbnail_status === 'ready' && row.thumbnail_url?.startsWith('/thumbnails/')) {
    const name = basename(row.thumbnail_url);
    const source = join(dataDir, 'thumbnails', name);
    try {
      const size = jpegSize(readFileSync(source));
      copyFileSync(source, join(thumbDir, name));
      thumbnail = { src: `/bookmarks/thumbs/${name}`, ...size };
      copied++;
    } catch (err) {
      console.warn(`Skipping the screenshot for ${row.url}: ${err.message}`);
    }
  }
  return {
    url: row.url,
    title: row.title,
    description: row.description || null,
    tags: row.tag_list ? row.tag_list.split('\u001f').sort() : [],
    createdAt: row.created_at,
    thumbnail,
  };
});

mkdirSync(dirname(outJson), { recursive: true });
writeFileSync(outJson, JSON.stringify({ exportedAt: new Date().toISOString(), bookmarks }, null, 2) + '\n');
console.log(`Exported ${bookmarks.length} bookmarks (${copied} screenshots) for ${user.email}.`);

/** Width and height from a JPEG's start-of-frame marker. */
function jpegSize(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error('not a JPEG');
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) throw new Error('bad JPEG marker');
    const marker = buf[i + 1];
    const length = buf.readUInt16BE(i + 2);
    // SOF0..SOF15, except DHT (C4), JPG (C8) and DAC (CC)
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + length;
  }
  throw new Error('no JPEG frame header');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
