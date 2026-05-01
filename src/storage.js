import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = path.join(os.homedir(), ".insighta");
const file = path.join(dir, "credentials.json");

export function save(data) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

export function read() {
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file));
}

export function clear() {
  if (fs.existsSync(file)) fs.unlinkSync(file);
}
