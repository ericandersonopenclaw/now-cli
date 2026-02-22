#!/usr/bin/env bun
const args = process.argv.slice(2);
const now = Date.now();
console.log(now);
if (args.includes('-ms')) {
  console.log(now);
} else {
  console.log(new Date(now).toISOString());
}
