import "server-only";
import crypto from "node:crypto";
import { cookies, headers } from "next/headers";
import { db } from "./db";

/* ----------------------------- Passwords ----------------------------- */

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt$${salt.toString("base64")}$${hash.toString("base64")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [alg, saltB64, hashB64] = stored.split("$");
  if (alg !== "scrypt" || !saltB64 || !hashB64) return false;
  const expected = Buffer.from(hashB64, "base64");
  const got = crypto.scryptSync(password, Buffer.from(saltB64, "base64"), expected.length, { N: 16384, r: 8, p: 1 });
  return crypto.timingSafeEqual(expected, got);
}

export const sha256 = (s: string) => crypto.createHash("sha256").update(s).digest("hex");

export function randomToken(bytes = 32): string {
  return crypto.randomBytes(bytes).toString("base64url");
}

/* ------------------------------ Secrets ------------------------------ */

let devSecret: string | undefined;
export function appSecret(): string {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET (32+ caracteres) é obrigatório em produção.");
  }
  devSecret ??= crypto.randomBytes(32).toString("hex");
  return devSecret;
}

/* --------------------------- Staff sessions --------------------------- */

export const ADMIN_COOKIE = "tp_admin";
const SESSION_DAYS = 7;

export type StaffUser = { id: number; email: string; name: string; role: "admin" | "staff" };

/** Creates the first administrator from ADMIN_EMAIL / ADMIN_PASSWORD when no user exists. */
export function ensureBootstrapAdmin() {
  const d = db();
  const count = (d.prepare("SELECT COUNT(*) AS n FROM users").get() as { n: number }).n;
  if (count > 0) return;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 10) return;
  d.prepare("INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, 'admin')").run(
    email,
    process.env.ADMIN_NAME ?? "Administrador",
    hashPassword(password),
  );
}

export async function createStaffSession(userId: number) {
  const token = randomToken();
  const expires = new Date(Date.now() + SESSION_DAYS * 864e5);
  db()
    .prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .run(sha256(token), userId, expires.toISOString());
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  });
}

export async function destroyStaffSession() {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (token) db().prepare("DELETE FROM sessions WHERE token_hash = ?").run(sha256(token));
  jar.delete(ADMIN_COOKIE);
}

export async function currentStaff(): Promise<StaffUser | null> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  const row = db()
    .prepare(
      `SELECT u.id, u.email, u.name, u.role FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > ? AND u.active = 1`,
    )
    .get(sha256(token), new Date().toISOString()) as StaffUser | undefined;
  return row ?? null;
}

/* -------------------------- Client access -------------------------- */
/* The client receives a protocol and a one-time-shown access code. The code is stored hashed.
   A successful check sets a signed, httpOnly cookie scoped to that one protocol. */

export const CLIENT_COOKIE = "tp_cliente";

function sign(payload: string): string {
  return crypto.createHmac("sha256", appSecret()).update(payload).digest("base64url");
}

export function accessCode(): string {
  // 10 chars from an unambiguous alphabet (no 0/O, 1/I/L)
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(10);
  let out = "";
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return `${out.slice(0, 5)}-${out.slice(5)}`;
}

export const normaliseCode = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, "");

export async function grantClientAccess(protocols: string[]) {
  const exp = Date.now() + 2 * 3600e3; // 2 hours
  const list = [...new Set(protocols)].slice(-5).join(",");
  const payload = `${list}|${exp}`;
  const jar = await cookies();
  jar.set(CLIENT_COOKIE, `${Buffer.from(payload).toString("base64url")}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 2 * 3600,
  });
}

export async function clientProtocols(): Promise<string[]> {
  const jar = await cookies();
  const raw = jar.get(CLIENT_COOKIE)?.value;
  if (!raw) return [];
  const [b64, sig] = raw.split(".");
  if (!b64 || !sig) return [];
  const payload = Buffer.from(b64, "base64url").toString();
  const expected = sign(payload);
  if (expected.length !== sig.length || !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig))) return [];
  const [list, exp] = payload.split("|");
  if (Number(exp) < Date.now()) return [];
  return list ? list.split(",") : [];
}

export async function hasClientAccess(protocol: string): Promise<boolean> {
  return (await clientProtocols()).includes(protocol);
}

/* ------------------------------ Request guards ------------------------------ */

/** Rejects cross-site state-changing requests (defence in depth on top of SameSite cookies). */
export async function sameOrigin(): Promise<boolean> {
  const h = await headers();
  const origin = h.get("origin");
  if (!origin) return true; // same-origin navigations and non-browser clients without cookies
  const host = h.get("x-forwarded-host") ?? h.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function clientIp(): Promise<string> {
  const h = await headers();
  return (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "local").trim();
}

const buckets = new Map<string, { n: number; reset: number }>();
/** Small in-memory fixed-window limiter (per process). */
export function rateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { n: 1, reset: now + windowMs });
    return true;
  }
  b.n += 1;
  return b.n <= max;
}

export function audit(actor: { userId?: number | null; label: string }, action: string, entity: string, entityId?: string | number, meta?: unknown, ip?: string) {
  db()
    .prepare("INSERT INTO audit_log (user_id, actor, action, entity, entity_id, meta, ip) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run(actor.userId ?? null, actor.label, action, entity, entityId === undefined ? null : String(entityId), meta === undefined ? null : JSON.stringify(meta), ip ?? null);
}
