/**
 * Shared helpers for the serverless functions. Files starting with "_" are
 * not exposed as routes by Vercel.
 */
import { timingSafeEqual } from "node:crypto";
import type { VercelRequest } from "@vercel/node";

/** Escape user input before interpolating it into HTML emails. */
export const escapeHtml = (value: unknown) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Escaped, with line breaks preserved. */
export const escapeMultiline = (value: unknown) => escapeHtml(value).replace(/\r?\n/g, "<br/>");

export const isEmail = (value: unknown): value is string =>
  typeof value === "string" && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

/** Trimmed string clipped to `max` characters ("" for non-strings). */
export const str = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Normalise a Kenyan mobile number to 2547XXXXXXXX / 2541XXXXXXXX, or null. */
export function normalizeKenyanPhone(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const digits = input.replace(/[\s()-]/g, "").replace(/^\+/, "");
  const match = digits.match(/^(?:254|0)?([17]\d{8})$/);
  return match ? `254${match[1]}` : null;
}

/** Constant-time string comparison (avoids leaking secrets through timing). */
export function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export const clientIp = (req: VercelRequest) =>
  String(req.headers["x-forwarded-for"] ?? "")
    .split(",")[0]
    .trim() || "unknown";

/**
 * Best-effort in-memory rate limiter. Serverless instances are short-lived and
 * not shared, so this slows down brute force/spam from a single source rather
 * than guaranteeing a hard limit.
 */
const buckets = new Map<string, { count: number; reset: number }>();
export function rateLimited(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return false;
  }
  bucket.count += 1;
  return bucket.count > limit;
}
