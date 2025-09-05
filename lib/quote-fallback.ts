import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), ".data");
const QUOTES = path.join(DATA_DIR, "quotes.json");
const MSGS = path.join(DATA_DIR, "quote_messages.json");
const UPLOADS = path.join(DATA_DIR, "uploads");

function ensureFiles() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
  if (!fs.existsSync(UPLOADS)) fs.mkdirSync(UPLOADS, { recursive: true });
  if (!fs.existsSync(QUOTES)) fs.writeFileSync(QUOTES, "[]", "utf-8");
  if (!fs.existsSync(MSGS)) fs.writeFileSync(MSGS, "[]", "utf-8");
}

export function fb_listQuotes() {
  ensureFiles();
  return JSON.parse(fs.readFileSync(QUOTES, "utf-8"));
}

export function fb_saveQuotes(arr: any[]) {
  ensureFiles();
  fs.writeFileSync(QUOTES, JSON.stringify(arr, null, 2), "utf-8");
}

export function fb_listMessages() {
  ensureFiles();
  return JSON.parse(fs.readFileSync(MSGS, "utf-8"));
}

export function fb_saveMessages(arr: any[]) {
  ensureFiles();
  fs.writeFileSync(MSGS, JSON.stringify(arr, null, 2), "utf-8");
}

export function fb_uploadPath(name: string) {
  ensureFiles();
  return path.join(UPLOADS, name);
}
