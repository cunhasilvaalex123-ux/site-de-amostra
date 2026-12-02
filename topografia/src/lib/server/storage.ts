import "server-only";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_DIR } from "./db";

export const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 MB each
export const MAX_FILES = 10;

/**
 * Allowed formats, checked by extension AND by content signature on the server.
 * DWG/DXF/KML have no strict magic number for every version, so they get a structural check.
 */
const RULES: Record<string, { mime: string; check: (b: Buffer) => boolean }> = {
  pdf: { mime: "application/pdf", check: (b) => b.subarray(0, 5).toString() === "%PDF-" },
  jpg: { mime: "image/jpeg", check: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  jpeg: { mime: "image/jpeg", check: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  png: { mime: "image/png", check: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  webp: { mime: "image/webp", check: (b) => b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP" },
  dwg: { mime: "application/acad", check: (b) => /^AC10\d\d/.test(b.subarray(0, 6).toString("latin1")) },
  dxf: {
    mime: "application/dxf",
    check: (b) => {
      const head = b.subarray(0, 2048).toString("latin1");
      return /\bSECTION\b/.test(head) || head.startsWith("AutoCAD Binary DXF");
    },
  },
  kml: {
    mime: "application/vnd.google-earth.kml+xml",
    check: (b) => /<kml[\s>]/i.test(b.subarray(0, 4096).toString("utf8")),
  },
  kmz: { mime: "application/vnd.google-earth.kmz", check: (b) => b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04 },
};

export const ACCEPTED_EXTENSIONS = Object.keys(RULES);
export const ACCEPT_ATTR = ACCEPTED_EXTENSIONS.map((e) => `.${e}`).join(",");

export type StoredFile = { originalName: string; storedName: string; mime: string; size: number };

export class UploadError extends Error {}

function safeName(name: string): string {
  const base = path.basename(name).normalize("NFC").replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(-120);
  return base || "arquivo";
}

export async function validateAndStore(file: File, requestId: number): Promise<StoredFile> {
  const original = safeName(file.name);
  const ext = original.split(".").pop()?.toLowerCase() ?? "";
  const rule = RULES[ext];
  if (!rule) throw new UploadError(`“${original}”: formato não aceito. Envie PDF, JPG, PNG, WEBP, DWG, DXF, KML ou KMZ.`);
  if (file.size === 0) throw new UploadError(`“${original}” está vazio.`);
  if (file.size > MAX_FILE_BYTES) throw new UploadError(`“${original}” passa de 15 MB.`);
  const buf = Buffer.from(await file.arrayBuffer());
  if (!rule.check(buf)) throw new UploadError(`“${original}” não corresponde ao formato .${ext}.`);
  const storedName = `${crypto.randomUUID()}.${ext}`;
  const dir = path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, String(requestId));
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(/*turbopackIgnore: true*/ dir, storedName), buf, { mode: 0o600 });
  return { originalName: original, storedName, mime: rule.mime, size: buf.length };
}

export function storedPath(requestId: number, storedName: string): string {
  // storedName is always a UUID we generated; basename guards against traversal anyway
  return path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, String(requestId), path.basename(storedName));
}

export async function removeRequestFiles(requestId: number) {
  await fs.rm(path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, String(requestId)), { recursive: true, force: true });
}
