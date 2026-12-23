// Penampil materi: menampilkan PDF, gambar, Word, Excel, dan PowerPoint langsung di halaman.
// Dimuat oleh materi.js hanya saat sebuah file materi dibuka. Semua proses berjalan di browser
// pembaca; file tidak dikirim ke layanan lain.
const BASE = "/penampil/";
const MAX_ROWS = 1000, MAX_COLS = 50;

// Isi dokumen ditaruh di shadow root supaya gaya website dan gaya dokumen tidak saling mengganggu.
const CSS = `
:host{display:block}
.hal{background:#fff;border:1px solid #cfc7a4;margin:0 auto 14px;max-width:920px;overflow:hidden}
.hal canvas{display:block;width:100%;height:auto}
.foto{display:block;max-width:100%;height:auto;margin:0 auto}
.docx-wrapper{background:none!important;padding:0!important;display:block!important}
.docx-wrapper>section.docx{margin:0 auto 14px!important;box-shadow:none!important;border:1px solid #cfc7a4;box-sizing:border-box}
@media(max-width:880px){.docx-wrapper>section.docx{width:auto!important;min-height:0!important;padding:22px 18px!important;overflow-x:auto}.docx img{max-width:100%;height:auto}}
.tab{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.tab button{font:600 14px Barlow,sans-serif;padding:7px 14px;border:1.5px solid #2b381f;background:#fffdf4;color:#2b381f;cursor:pointer}
.tab button.on{background:#2b381f;color:#f4efd9}
.lembar{overflow:auto;max-height:80vh;border:1px solid #cfc7a4;background:#fff}
table{border-collapse:collapse;font:14px Barlow,Arial,sans-serif;color:#000}
td{border:1px solid #ddd6b8;padding:5px 9px;white-space:pre-wrap;vertical-align:top;min-width:40px;max-width:420px}
td.n{text-align:right;white-space:nowrap}
.info{font:14px Barlow,sans-serif;color:#667058;margin:8px 0}`;

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};

/* ---------- PDF: tiap halaman digambar saat mendekati layar, dilepas saat jauh ---------- */
async function pdf(buf, out) {
  const lib = await import(BASE + "pdf.js");
  lib.GlobalWorkerOptions.workerSrc = BASE + "pdf.worker.js";
  const abs = new URL(BASE, location.href).href;
  const task = lib.getDocument({ data: buf, wasmUrl: abs, standardFontDataUrl: abs + "fonts/" });
  const doc = await task.promise;
  const first = (await doc.getPage(1)).getViewport({ scale: 1 });

  const draw = async (box) => {
    box.want = true;
    if (box.busy || box.firstChild) return;
    box.busy = true;
    try {
      const page = await doc.getPage(box.no);
      if (!box.want) return;
      const v1 = page.getViewport({ scale: 1 });
      box.style.aspectRatio = v1.width + "/" + v1.height;
      const px = Math.min(1840, Math.max(1100, box.clientWidth * Math.min(2, devicePixelRatio || 1)));
      const viewport = page.getViewport({ scale: px / v1.width });
      const canvas = el("canvas");
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", `Halaman ${box.no} dari ${doc.numPages}`);
      await page.render({ canvas, viewport }).promise;
      if (box.want) box.replaceChildren(canvas);
    } catch (e) {
      console.warn("Halaman PDF gagal digambar", box.no, e);
    } finally {
      box.busy = false;
    }
  };
  const io = new IntersectionObserver(
    (list) => list.forEach((x) => (x.isIntersecting ? draw(x.target) : ((x.target.want = false), x.target.replaceChildren()))),
    { rootMargin: "1200px 0px" }
  );
  for (let i = 1; i <= doc.numPages; i++) {
    const box = el("div", "hal");
    box.no = i;
    box.style.aspectRatio = first.width + "/" + first.height;
    out.append(box);
    io.observe(box);
  }
  return () => { io.disconnect(); task.destroy(); };
}

/* ---------- Word ---------- */
async function docx(buf, out) {
  const { renderAsync } = await import(BASE + "docx.js");
  const styles = el("div"), body = el("div");
  out.append(styles, body);
  await renderAsync(buf, body, styles, {
    ignoreLastRenderedPageBreak: false, ignoreFonts: true, renderAltChunks: false, renderComments: false, useBase64URL: true,
  });
  // Tanda poin dari Word memakai huruf Symbol/Wingdings yang tidak ada di banyak perangkat (terutama HP).
  const BULLET = { f0b7: "•", f0a7: "▪", f0d8: "➢", f0fc: "✓", f076: "❖", f0a8: "▫", f0e0: "→", f06f: "o" };
  for (const st of styles.querySelectorAll("style"))
    st.textContent = st.textContent.replace(/content:\s*"[^"]*"[^}]*/g, (rule) => {
      const fixed = rule.replace(/\\?([\uf000-\uf0ff])|\\(f0[0-9a-f]{2})\s?/gi, (_, ch, hex) => BULLET[(hex || ch.charCodeAt(0).toString(16)).toLowerCase()] || "•");
      return fixed === rule ? rule : fixed.replace(/font-family:[^;}]*/gi, "font-family:sans-serif");
    });
}

/* ---------- Excel ---------- */
async function excel(buf, out) {
  const { read, utils } = await import(BASE + "xlsx.js");
  const wb = read(buf, { type: "array" });
  const names = wb.SheetNames.filter((_, i) => !(wb.Workbook?.Sheets?.[i]?.Hidden));
  const tabs = el("div", "tab"), area = el("div");
  const show = (name) => {
    [...tabs.children].forEach((b) => b.classList.toggle("on", b.textContent === name));
    const ws = wb.Sheets[name];
    if (!ws["!ref"]) return area.replaceChildren(el("p", "info", "Lembar ini kosong."));
    const r = utils.decode_range(ws["!ref"]);
    const endR = Math.min(r.e.r, r.s.r + MAX_ROWS - 1), endC = Math.min(r.e.c, r.s.c + MAX_COLS - 1);
    const span = {}, hidden = new Set();
    for (const m of ws["!merges"] || []) {
      span[m.s.r + "," + m.s.c] = m;
      for (let y = m.s.r; y <= Math.min(m.e.r, endR); y++)
        for (let x = m.s.c; x <= Math.min(m.e.c, endC); x++) if (y !== m.s.r || x !== m.s.c) hidden.add(y + "," + x);
    }
    const table = el("table");
    for (let y = r.s.r; y <= endR; y++) {
      const tr = table.insertRow();
      for (let x = r.s.c; x <= endC; x++) {
        const k = y + "," + x;
        if (hidden.has(k)) continue;
        const c = ws[utils.encode_cell({ r: y, c: x })], td = tr.insertCell();
        if (c) { td.textContent = c.w ?? c.v ?? ""; if (c.t === "n") td.className = "n"; }
        if (span[k]) { td.colSpan = span[k].e.c - span[k].s.c + 1; td.rowSpan = span[k].e.r - span[k].s.r + 1; }
      }
    }
    const wrap = el("div", "lembar");
    wrap.append(table);
    area.replaceChildren(wrap);
    if (endR < r.e.r || endC < r.e.c) area.append(el("p", "info", `Hanya ${MAX_ROWS} baris dan ${MAX_COLS} kolom pertama yang ditampilkan.`));
  };
  names.forEach((n) => { const b = el("button", "", n); b.type = "button"; b.onclick = () => show(n); tabs.append(b); });
  if (names.length > 1) out.append(tabs);
  out.append(area);
  show(names[0]);
}

/* ---------- PowerPoint ---------- */
async function pptx(buf, out) {
  const { PptxViewer, RECOMMENDED_ZIP_LIMITS } = await import(BASE + "pptx.js");
  const viewer = await PptxViewer.open(buf, out, {
    zipLimits: RECOMMENDED_ZIP_LIMITS, externalMedia: "block", fitMode: "contain", lazySlides: true, lazyMedia: true,
    pdfjs: { moduleUrl: BASE + "pdf.js", workerUrl: BASE + "pdf.worker.js" },
    listOptions: { windowed: true, initialSlides: 3, batchSize: 3 },
  });
  return () => viewer.destroy();
}

// Tautan di dalam dokumen: alamat web dibuka di tab baru, tautan internal digulir, sisanya diabaikan.
function guardLinks(root) {
  root.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    const href = a.getAttribute("href") || a.getAttribute("xlink:href") || "";
    if (/^https?:\/\//i.test(href)) window.open(href, "_blank", "noopener");
    else if (href.length > 1 && href[0] === "#") root.getElementById(decodeURIComponent(href.slice(1)))?.scrollIntoView({ behavior: "smooth" });
  });
}

const VIEWERS = { pdf, docx, xlsx: excel, xls: excel, pptx };
export const bisaDilihat = (ext) => ext in VIEWERS || /^(jpe?g|png)$/.test(ext);

// Menampilkan file ke dalam `host`. Mengembalikan fungsi pembersih.
export async function tampilkan(host, url, ext, title) {
  const root = host.shadowRoot || host.attachShadow({ mode: "open" });
  const style = el("style", "", CSS), out = el("div");
  root.replaceChildren(style, out);
  if (/^(jpe?g|png)$/.test(ext)) {
    const img = el("img", "foto");
    img.alt = title;
    img.src = url;
    await img.decode();
    out.append(img);
    return () => {};
  }
  const r = await fetch(url, { credentials: "same-origin" });
  if (!r.ok) throw Object.assign(new Error("File tidak bisa dimuat (" + r.status + ")"), { status: r.status });
  guardLinks(root);
  return (await VIEWERS[ext](await r.arrayBuffer(), out)) || (() => {});
}
