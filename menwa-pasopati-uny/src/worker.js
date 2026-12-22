// Menwa Pasopati UNY - Cloudflare Worker + Durable Object (SQLite).
//
// - File statis (public/) dilayani langsung oleh Workers Assets.
// - Hanya permintaan /api/* yang masuk ke Worker ini.
// - Semua data disimpan di SATU Durable Object ber-SQLite, jadi tidak ada
//   database/ID yang perlu dibuat atau ditempel manual. Tabel dibuat otomatis.

import { SEED, TRAINING_SEED, SEED_USERS } from "./seed.js";
import { initTraining, handleTraining } from "./training.js";

const COOKIE = "menwa_s";
const SESSION_SECONDS = 7 * 24 * 3600;
const PBKDF2_ITER = 100000; // batas maksimum yang didukung Workers
const MAX_JSON_BYTES = 1_000_000;
const MAX_IMAGE_BYTES = 1_500_000;
const CONTENT_KEYS = ["site", "news", "ann", "events"];
const ROLES = ["participant", "developer", "admin", "komandan", "kaur"];
// Siapa boleh mengelola role apa (dijalankan di server).
const CAN = {
  admin: ["participant", "developer", "admin"],
  komandan: ["participant", "developer", "admin", "kaur", "komandan"],
  kaur: ["participant", "developer"],
};
const enc = new TextEncoder();

/* ---------------------------- util ---------------------------- */

function toB64(buf) {
  const u = new Uint8Array(buf);
  let s = "";
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000));
  return btoa(s);
}
function fromB64(s) {
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}
const toB64u = (buf) => toB64(buf).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64u = (s) => fromB64(s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4));
const toHex = (u8) => [...u8].map((b) => b.toString(16).padStart(2, "0")).join("");

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a[i] ^ b[i];
  return r === 0;
}

async function hashCode(code, salt = crypto.getRandomValues(new Uint8Array(16))) {
  const key = await crypto.subtle.importKey("raw", enc.encode(code), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: PBKDF2_ITER },
    key,
    256
  );
  return `p1$${toB64(salt)}$${toB64(bits)}`;
}

async function verifyCode(code, stored) {
  const [tag, saltB64, hashB64] = String(stored).split("$");
  if (tag !== "p1" || !saltB64 || !hashB64) return false;
  const again = await hashCode(code, fromB64(saltB64));
  return safeEqual(fromB64(again.split("$")[2]), fromB64(hashB64));
}

const hmacKey = (secretB64, usage) =>
  crypto.subtle.importKey("raw", fromB64(secretB64), { name: "HMAC", hash: "SHA-256" }, false, usage);

async function signToken(secretB64, payload) {
  const body = toB64u(enc.encode(JSON.stringify(payload)));
  const sig = await crypto.subtle.sign("HMAC", await hmacKey(secretB64, ["sign"]), enc.encode(body));
  return `${body}.${toB64u(sig)}`;
}

async function readToken(secretB64, token) {
  const [body, sig] = String(token || "").split(".");
  if (!body || !sig) return null;
  let ok = false;
  try {
    ok = await crypto.subtle.verify("HMAC", await hmacKey(secretB64, ["verify"]), fromB64u(sig), enc.encode(body));
  } catch {
    return null;
  }
  if (!ok) return null;
  try {
    const p = JSON.parse(new TextDecoder().decode(fromB64u(body)));
    return p && p.e > Date.now() / 1000 ? p : null;
  } catch {
    return null;
  }
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}
const fail = (status, error) => json({ error }, status);

function getCookie(request, name) {
  const raw = request.headers.get("Cookie") || "";
  for (const part of raw.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return "";
}

function sessionCookie(request, value, maxAge) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

async function readJson(request) {
  const len = Number(request.headers.get("Content-Length") || 0);
  if (len > MAX_JSON_BYTES) return null;
  try {
    const text = await request.text();
    if (text.length > MAX_JSON_BYTES) return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function sniffImage(u8) {
  if (u8.length > 12 && u8[0] === 0xff && u8[1] === 0xd8 && u8[2] === 0xff) return "image/jpeg";
  if (u8.length > 12 && u8[0] === 0x89 && u8[1] === 0x50 && u8[2] === 0x4e && u8[3] === 0x47) return "image/png";
  if (
    u8.length > 12 &&
    u8[0] === 0x52 && u8[1] === 0x49 && u8[2] === 0x46 && u8[3] === 0x46 &&
    u8[8] === 0x57 && u8[9] === 0x45 && u8[10] === 0x42 && u8[11] === 0x50
  )
    return "image/webp";
  return "";
}

/* ---------------------------- entry ---------------------------- */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      const stub = env.MENWA.get(env.MENWA.idFromName("main"));
      return stub.fetch(request);
    }
    return env.ASSETS.fetch(request);
  },
};

/* ------------------------ Durable Object ------------------------ */

export class MenwaDB {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.sql = ctx.storage.sql;
    ctx.blockConcurrencyWhile(() => this.init());
  }

  q(query, ...params) {
    return this.sql.exec(query, ...params).toArray();
  }
  run(query, ...params) {
    this.sql.exec(query, ...params);
  }
  getKv(key) {
    const r = this.q("SELECT value FROM kv WHERE key = ?", key);
    return r.length ? r[0].value : null;
  }
  setKv(key, value) {
    this.run("INSERT INTO kv (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value", key, value);
  }

  async init() {
    this.run("CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
    this.run(
      "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE COLLATE NOCASE, hash TEXT NOT NULL, program TEXT NOT NULL DEFAULT '', role TEXT NOT NULL DEFAULT 'participant')"
    );
    this.run("CREATE TABLE IF NOT EXISTS images (id TEXT PRIMARY KEY, mime TEXT NOT NULL, data TEXT NOT NULL)");
    initTraining(this, TRAINING_SEED);
    this.run("CREATE TABLE IF NOT EXISTS attempts (k TEXT PRIMARY KEY, n INTEGER NOT NULL, t INTEGER NOT NULL)");

    // konten awal (hanya jika belum ada)
    for (const key of CONTENT_KEYS) {
      if (this.getKv(key) === null) this.setKv(key, JSON.stringify(SEED[key]));
    }
    // perbaikan tautan Facebook pada data yang sudah terlanjur tersimpan (hanya bila masih tautan lama yang keliru)
    try {
      const site = JSON.parse(this.getKv("site") || "null");
      if (site && site.social && /facebook\.com\/(search\/|share\/1K7VVSmXgL)/.test(String(site.social.facebook || ""))) {
        site.social.facebook = "https://web.facebook.com/menwa.pasopati";
        this.setKv("site", JSON.stringify(site));
      }
    } catch (e) {
      console.error("migrasi facebook", e && e.message);
    }
    // kunci rahasia sesi (dibuat sekali, tidak pernah keluar dari database)
    if (this.getKv("_secret") === null) {
      this.setKv("_secret", toB64(crypto.getRandomValues(new Uint8Array(32))));
    }
    this.secret = this.getKv("_secret");
    this.dummyHash = await hashCode("dummy-" + Math.random());

    // akun admin pertama (hanya jika belum ada user sama sekali)
    const n = this.q("SELECT COUNT(*) AS n FROM users")[0].n;
    if (n === 0) {
      const u = String(this.env.ADMIN_USERNAME || "humas").trim();
      const c = String(this.env.ADMIN_CODE || "171078");
      this.run("INSERT INTO users (username, hash, program, role) VALUES (?, ?, '', 'admin')", u, await hashCode(c));
      for (const s of SEED_USERS)
        this.run("INSERT INTO users (username, hash, program, role) VALUES (?, ?, ?, ?)", s.username, await hashCode(s.code), s.program, s.role);
    }
  }

  async currentUser(request) {
    const p = await readToken(this.secret, getCookie(request, COOKIE));
    if (!p) return null;
    const r = this.q("SELECT id, username, program, role FROM users WHERE id = ?", p.i);
    return r.length ? r[0] : null;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    try {
      // Perlindungan CSRF untuk perubahan data
      if (method !== "GET" && method !== "HEAD") {
        const origin = request.headers.get("Origin");
        if (origin && new URL(origin).host !== url.host) return fail(403, "Asal permintaan tidak diizinkan.");
        const ct = (request.headers.get("Content-Type") || "").toLowerCase();
        const isUpload = path === "/api/training/material-file" && ct.startsWith("application/octet-stream");
        if (method !== "DELETE" && path !== "/api/logout" && !isUpload && !ct.startsWith("application/json") && !ct.startsWith("image/"))
          return fail(415, "Jenis konten tidak didukung.");
      }

      // ---------- publik ----------
      if (method === "GET" && path === "/api/data") {
        const out = {};
        for (const k of CONTENT_KEYS) out[k] = JSON.parse(this.getKv(k) || "null");
        return json(out);
      }
      if (method === "GET" && path.startsWith("/api/img/")) return this.serveImage(path.slice(9));
      if (method === "GET" && path === "/api/me") {
        const u = await this.currentUser(request);
        return json({ user: u ? { username: u.username, role: u.role, program: u.program } : null });
      }
      if (method === "POST" && path === "/api/login") return this.login(request);
      if (method === "POST" && path === "/api/logout")
        return json({ ok: true }, 200, { "Set-Cookie": sessionCookie(request, "", 0) });

      // ---------- konten beranda & unggah gambar: admin atau komandan ----------
      if (path.startsWith("/api/admin/")) {
        const me = await this.currentUser(request);
        if (!me) return fail(401, "Silakan login terlebih dahulu.");
        if (me.role !== "admin" && me.role !== "komandan") return fail(403, "Tidak berhak.");
        return this.admin(request, url, me);
      }
      // ---------- kelola user (sesuai tingkatan role) ----------
      if (path.startsWith("/api/manage/")) {
        const me = await this.currentUser(request);
        if (!me) return fail(401, "Silakan login terlebih dahulu.");
        if (!CAN[me.role]) return fail(403, "Tidak berhak.");
        return this.manage(request, url, me);
      }
      // ---------- pelatihan ----------
      if (path.startsWith("/api/training")) {
        const me = await this.currentUser(request);
        if (!me) return fail(401, "Silakan login terlebih dahulu.");
        return handleTraining(this, this.env, request, url, me, readJson);
      }

      return fail(404, "Tidak ditemukan.");
    } catch (e) {
      console.error("API error", e && e.stack ? e.stack : e);
      return fail(500, "Terjadi kesalahan pada server.");
    }
  }

  serveImage(id) {
    if (!/^[a-f0-9]{32}$/.test(id)) return fail(404, "Tidak ditemukan.");
    const r = this.q("SELECT mime, data FROM images WHERE id = ?", id);
    if (!r.length) return fail(404, "Tidak ditemukan.");
    return new Response(fromB64(r[0].data), {
      headers: {
        "Content-Type": r[0].mime,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  async login(request) {
    const body = await readJson(request);
    if (!body) return fail(400, "Permintaan tidak valid.");
    const username = String(body.username || "").trim().slice(0, 60);
    const code = String(body.code || "").slice(0, 100);
    const tab = body.tab === "admin" ? "admin" : "member";
    if (!username || !code) return fail(400, "Username dan Access Code wajib diisi.");

    const ip = request.headers.get("CF-Connecting-IP") || "local";
    const key = `${ip}|${username.toLowerCase()}`;
    const now = Math.floor(Date.now() / 1000);
    const a = this.q("SELECT n, t FROM attempts WHERE k = ?", key)[0];
    if (a && now - a.t < 900 && a.n >= 8) return fail(429, "Terlalu banyak percobaan. Coba lagi sekitar 15 menit lagi.");

    const row = this.q("SELECT id, username, hash, program, role FROM users WHERE username = ?", username)[0];
    const ok = await verifyCode(code, row ? row.hash : this.dummyHash);
    if (!row || !ok) {
      const n = a && now - a.t < 900 ? a.n + 1 : 1;
      this.run("INSERT INTO attempts (k, n, t) VALUES (?, ?, ?) ON CONFLICT(k) DO UPDATE SET n = excluded.n, t = excluded.t", key, n, now);
      return fail(401, "Username atau Access Code salah.");
    }
    this.run("DELETE FROM attempts WHERE k = ?", key);
    if (tab === "admin" && row.role !== "admin") return fail(403, 'Akun ini bukan admin. Gunakan tab "Anggota Menwa".');
    if (tab === "member" && row.role === "admin") return fail(403, 'Akun admin masuk lewat tab "Admin".');

    const token = await signToken(this.secret, { i: row.id, e: now + SESSION_SECONDS });
    return json(
      { user: { username: row.username, role: row.role, program: row.program } },
      200,
      { "Set-Cookie": sessionCookie(request, token, SESSION_SECONDS) }
    );
  }

  async admin(request, url, me) {
    const path = url.pathname;
    const method = request.method;

    // ----- konten beranda -----
    let m = path.match(/^\/api\/admin\/content\/(\w+)$/);
    if (m && method === "PUT") {
      const key = m[1];
      if (!CONTENT_KEYS.includes(key)) return fail(404, "Tidak ditemukan.");
      const body = await readJson(request);
      if (body === null) return fail(400, "Data tidak valid atau terlalu besar.");
      if (key === "site") {
        if (typeof body !== "object" || Array.isArray(body)) return fail(400, "Format data salah.");
      } else {
        if (!Array.isArray(body) || body.length > 500) return fail(400, "Format data salah.");
      }
      const text = JSON.stringify(body);
      if (/data:image\//i.test(text)) return fail(400, "Gambar harus diunggah lewat menu unggah, bukan ditempel langsung.");
      this.setKv(key, text);
      return json({ ok: true });
    }

    // ----- unggah gambar -----
    if (path === "/api/admin/image" && method === "POST") {
      const buf = new Uint8Array(await request.arrayBuffer());
      if (!buf.length || buf.length > MAX_IMAGE_BYTES) return fail(413, "Ukuran gambar maksimal 1,5 MB.");
      const mime = sniffImage(buf);
      if (!mime) return fail(415, "Hanya gambar JPG, PNG, atau WebP.");
      const id = toHex(crypto.getRandomValues(new Uint8Array(16)));
      this.run("INSERT INTO images (id, mime, data) VALUES (?, ?, ?)", id, mime, toB64(buf));
      return json({ url: `/api/img/${id}` });
    }

    return fail(404, "Tidak ditemukan.");
  }

  async manage(request, url, me) {
    const path = url.pathname;
    const method = request.method;
    const can = CAN[me.role];
    let m;
    // ----- user -----
    if (path === "/api/manage/users" && method === "GET") {
      return json({
        users: this.q("SELECT id, username, program, role FROM users ORDER BY username COLLATE NOCASE").filter((u) => can.includes(u.role)),
      });
    }
    if (path === "/api/manage/users" && method === "POST") {
      const b = await readJson(request);
      const err = this.validateUser(b, true);
      if (err) return fail(400, err);
      if (!can.includes(b.role)) return fail(403, "Anda tidak berhak menambah role ini.");
      try {
        this.run(
          "INSERT INTO users (username, hash, program, role) VALUES (?, ?, ?, ?)",
          b.username.trim(), await hashCode(String(b.code)), String(b.program || "").trim().slice(0, 200), b.role
        );
      } catch (e) {
        if (String(e).includes("UNIQUE")) return fail(409, "Username tidak tersedia, gunakan yang lain.");
        throw e;
      }
      return json({ ok: true });
    }
    m = path.match(/^\/api\/manage\/users\/(\d+)$/);
    if (m) {
      const id = Number(m[1]);
      const target = this.q("SELECT id, username, role FROM users WHERE id = ?", id)[0];
      if (!target || !can.includes(target.role)) return fail(404, "User tidak ditemukan.");
      const admins = this.q("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'")[0].n;

      if (method === "DELETE") {
        if (target.id === me.id) return fail(400, "Tidak bisa menghapus akun yang sedang dipakai.");
        if (target.role === "admin" && admins <= 1) return fail(400, "Harus tersisa minimal satu admin.");
        this.run("DELETE FROM scores WHERE username = ?", target.username);
        this.run("DELETE FROM starts WHERE k LIKE ?", `${id}|%`);
        this.run("DELETE FROM users WHERE id = ?", id);
        return json({ ok: true });
      }
      if (method === "PUT") {
        const b = await readJson(request);
        const err = this.validateUser(b, false);
        if (err) return fail(400, err);
        if (!can.includes(b.role)) return fail(403, "Anda tidak berhak memberi role ini.");
        if (target.role === "admin" && b.role !== "admin" && admins <= 1) return fail(400, "Harus tersisa minimal satu admin.");
        if (target.id === me.id && b.role !== target.role) return fail(400, "Tidak bisa mengubah role akun sendiri.");
        try {
          this.run(
            "UPDATE users SET username = ?, program = ?, role = ? WHERE id = ?",
            b.username.trim(), String(b.program || "").trim().slice(0, 200), b.role, id
          );
          if (b.username.trim().toLowerCase() !== target.username.toLowerCase())
            this.run("UPDATE scores SET username = ? WHERE username = ?", b.username.trim(), target.username);
          if (b.code) this.run("UPDATE users SET hash = ? WHERE id = ?", await hashCode(String(b.code)), id);
        } catch (e) {
          if (String(e).includes("UNIQUE")) return fail(409, "Username tidak tersedia, gunakan yang lain.");
          throw e;
        }
        return json({ ok: true });
      }
    }
    return fail(404, "Tidak ditemukan.");
  }

  validateUser(b, needCode) {
    if (!b || typeof b !== "object") return "Data tidak valid.";
    const u = String(b.username || "").trim();
    if (u.length < 3 || u.length > 40 || !/^[\w .\-]+$/.test(u)) return "Username 3-40 karakter (huruf, angka, spasi, titik, strip).";
    if (!ROLES.includes(b.role)) return "Role tidak valid.";
    const c = b.code === undefined || b.code === null ? "" : String(b.code);
    if (needCode && c.length < 6) return "Access Code minimal 6 karakter.";
    if (c && (c.length < 6 || c.length > 64)) return "Access Code 6-64 karakter.";
    return "";
  }
}
