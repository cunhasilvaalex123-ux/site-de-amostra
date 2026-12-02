import "server-only";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { SERVICES } from "../forms/services";

/**
 * Persistence: SQLite through Node's built-in driver (no native addon to compile).
 * The file lives in DATA_DIR (default ./storage), outside /public, together with uploads.
 */
export const DATA_DIR = path.resolve(/*turbopackIgnore: true*/ process.env.DATA_DIR ?? path.join(process.cwd(), "storage"));
export const UPLOAD_DIR = path.join(/*turbopackIgnore: true*/ DATA_DIR, "uploads");

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'staff' CHECK (role IN ('admin','staff')),
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS clients (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  document TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS clients_email ON clients(email);

CREATE TABLE IF NOT EXISTS service_categories (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  short TEXT NOT NULL,
  description TEXT NOT NULL,
  enabled INTEGER NOT NULL DEFAULT 1,
  sort INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS requests (
  id INTEGER PRIMARY KEY,
  protocol TEXT NOT NULL UNIQUE,
  client_id INTEGER NOT NULL REFERENCES clients(id),
  category_slug TEXT NOT NULL REFERENCES service_categories(slug),
  status TEXT NOT NULL DEFAULT 'nova',
  answers_json TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  municipality TEXT NOT NULL,
  state TEXT NOT NULL,
  zone TEXT,
  area_value TEXT,
  area_unit TEXT,
  area_m2 REAL,
  desired_deadline TEXT,
  contact_pref TEXT,
  notes TEXT,
  source TEXT NOT NULL DEFAULT 'formulario',
  assignee_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  access_code_hash TEXT NOT NULL,
  idempotency_key TEXT UNIQUE,
  consent_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS requests_status ON requests(status);
CREATE INDEX IF NOT EXISTS requests_created ON requests(created_at);

CREATE TABLE IF NOT EXISTS documents (
  id INTEGER PRIMARY KEY,
  request_id INTEGER NOT NULL REFERENCES requests(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  original_name TEXT NOT NULL,
  stored_name TEXT NOT NULL UNIQUE,
  mime TEXT NOT NULL,
  size INTEGER NOT NULL,
  uploaded_by TEXT NOT NULL CHECK (uploaded_by IN ('cliente','equipe')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS status_history (
  id INTEGER PRIMARY KEY,
  request_id INTEGER NOT NULL REFERENCES requests(id) ON DELETE CASCADE,
  from_status TEXT,
  to_status TEXT NOT NULL,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actor TEXT NOT NULL,
  note TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS internal_notes (
  id INTEGER PRIMARY KEY,
  request_id INTEGER NOT NULL REFERENCES requests(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS pending_items (
  id INTEGER PRIMARY KEY,
  request_id INTEGER NOT NULL REFERENCES requests(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  resolved_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS quotes (
  id INTEGER PRIMARY KEY,
  request_id INTEGER NOT NULL REFERENCES requests(id) ON DELETE CASCADE,
  value_cents INTEGER NOT NULL,
  included TEXT NOT NULL,
  excluded TEXT NOT NULL DEFAULT '',
  valid_until TEXT NOT NULL,
  estimated_deadline TEXT,
  payment_terms TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'rascunho' CHECK (status IN ('rascunho','enviado','aprovado','recusado')),
  sent_at TEXT,
  decided_at TEXT,
  decided_by TEXT,
  decision_note TEXT,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY,
  request_id INTEGER REFERENCES requests(id) ON DELETE CASCADE,
  audience TEXT NOT NULL CHECK (audience IN ('equipe','cliente')),
  event TEXT NOT NULL,
  channel TEXT NOT NULL,
  recipient TEXT,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('enviada','falhou','nao_configurado')),
  error TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS audit_log (
  id INTEGER PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  entity TEXT NOT NULL,
  entity_id TEXT,
  meta TEXT,
  ip TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`;

type GlobalDb = { __topoDb?: DatabaseSync };
const g = globalThis as unknown as GlobalDb;

function open(): DatabaseSync {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  const db = new DatabaseSync(path.join(/*turbopackIgnore: true*/ DATA_DIR, "topografia.db"));
  plainRows(db);
  db.exec(SCHEMA);
  seed(db);
  return db;
}

/**
 * node:sqlite returns rows with a null prototype; React refuses those across the server/client
 * boundary. Every statement is wrapped once so get/all always return plain objects.
 */
function plainRows(db: DatabaseSync) {
  const prepare = db.prepare.bind(db);
  db.prepare = ((sql: string) => {
    const st = prepare(sql);
    const get = st.get.bind(st);
    const all = st.all.bind(st);
    st.get = ((...args: Parameters<typeof get>) => {
      const r = get(...args);
      return r ? { ...r } : r;
    }) as typeof st.get;
    st.all = ((...args: Parameters<typeof all>) => all(...args).map((r) => ({ ...r }))) as typeof st.all;
    return st;
  }) as typeof db.prepare;
}

function seed(db: DatabaseSync) {
  const upsert = db.prepare(
    `INSERT INTO service_categories (slug, name, short, description, sort) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(slug) DO NOTHING`,
  );
  SERVICES.forEach((s, i) => upsert.run(s.slug, s.name, s.short, s.description, i));
}

/** One connection per server process (reused across hot reloads in dev). */
export function db(): DatabaseSync {
  if (!g.__topoDb) g.__topoDb = open();
  return g.__topoDb;
}

/** Runs fn inside a transaction. */
export function tx<T>(fn: () => T): T {
  const d = db();
  d.exec("BEGIN IMMEDIATE");
  try {
    const out = fn();
    d.exec("COMMIT");
    return out;
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
}

export type Row = Record<string, unknown>;
