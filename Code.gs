const DEADLINE = new Date("2027-01-07T11:59:00+07:00");
const SHEET = "Pendaftar MS";
const SCENES = ["Financial Collection", "Loan Marketing", "Cargo Logistics", "Retail E-commerce"];
// kode bahasa yang dikirim web -> [kode di nama file, nama folder]
const LANGS = {
  "MS": ["MS", "Standard Malay"], "ID": ["ID", "Indonesian"],
  "EN-GB": ["EN-GB", "English UK"], "EN-US": ["EN-US", "English US"],
  "FR": ["FR", "French"], "ES-ES": ["ES-ES", "Spanish Spain"], "ES-MX": ["ES-MX", "Spanish Latin America"],
  "PT-BR": ["PT-BR", "Portuguese Brazil"], "PT-PT": ["PT-PT", "Portuguese Portugal"],
  "FIL": ["FIL", "Filipino"], "AR": ["AR", "Arabic"]
};
const MIME = { wav: "audio/wav", mp3: "audio/mpeg", m4a: "audio/mp4" };
const FIELDS = ["nama", "email", "whatsapp", "instagram", "gender", "usia", "bahasa",
  "native", "daerah", "aksen", "pengalaman", "rate"];
const HEADER = ["id", "token", "waktu"].concat(FIELDS, ["status"], SCENES);
const col = name => HEADER.indexOf(name) + 1;

/** Jalankan sekali dari editor Apps Script. */
function setup() {
  getSheet();
  Logger.log(getRoot().getUrl());
}

function getRoot() {
  return withLock(() => {
    const props = PropertiesService.getScriptProperties();
    const id = props.getProperty("FOLDER_ID");
    if (id) {
      try { return DriveApp.getFolderById(id); } catch (e) {}
    }
    const folder = DriveApp.createFolder("International CS Outbound");
    props.setProperty("FOLDER_ID", folder.getId());
    return folder;
  });
}

function doPost(e) {
  try {
    const req = JSON.parse(e.postData.contents);
    const actions = { daftar: daftar, upload: upload, list: list };
    if (!Object.prototype.hasOwnProperty.call(actions, req.action)) throw new Error("Unknown action");
    return json(Object.assign({ ok: true }, actions[req.action](req)));
  } catch (err) {
    return json({ ok: false, error: err.message });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  if (!sheet.getLastRow()) sheet.appendRow(HEADER);
  return sheet;
}

function checkOpen() { if (new Date() > DEADLINE) throw new Error("Penyertaan telah ditutup"); }

// Tanda kutip membuat Sheets menyimpan isi sebagai teks, bukan rumus
const asText = v => "'" + String(v);

function withLock(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try { return fn(); } finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}

function daftar(req) {
  checkOpen();
  const d = req.data || {};
  if (d.website) throw new Error("Ditolak");   // jebakan bot
  if (!d.setuju) throw new Error("Persetujuan diperlukan");
  FIELDS.forEach(f => {
    const v = String(d[f] || "").trim();
    if (!v && f !== "instagram") throw new Error("Ruangan belum diisi: " + f);
    if (v.length > 2100) throw new Error("Isian terlalu panjang: " + f);
  });
  if (!LANGS[d.bahasa]) throw new Error("Bahasa tidak sah");
  const id = Utilities.getUuid().slice(0, 8).toUpperCase();
  const token = Utilities.getUuid();
  const now = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm");
  const row = [id, token, now]
    .concat(FIELDS.map(f => String(d[f] || "").trim()), ["Belum lengkap"], SCENES.map(() => ""));
  withLock(() => getSheet().appendRow(row.map(asText)));
  return { id: id, token: token };
}

function findRow(id, token) {
  const values = getSheet().getDataRange().getDisplayValues();
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === id && values[i][1] === token) return { number: i + 1, values: values[i] };
  }
  throw new Error("Penyertaan tidak dijumpai");
}

function upload(req) {
  checkOpen();
  const scene = SCENES[req.scene];
  if (!scene) throw new Error("Senario tidak sah");
  if (!Object.prototype.hasOwnProperty.call(MIME, req.ext)) throw new Error("Hanya WAV, MP3 atau M4A");
  if (!req.data || req.data.length > 42 * 1024 * 1024) throw new Error("Fail kosong atau melebihi 30 MB");
  const row = findRow(req.id, req.token);
  const get = name => row.values[col(name) - 1];
  const lang = LANGS[get("bahasa")];
  const clean = s => s.replace(/[^\p{L}\p{M}\p{N} -]/gu, "").trim();
  // Jika file di-upload langsung, pakai nama asli file; jika rekam di web, pakai format brief
  const name = req.filename
    ? req.filename.replace(/[^\p{L}\p{M}\p{N}._\- ]/gu, "").trim() || (lang[0] + "_" + scene + "." + req.ext)
    : [lang[0], scene, lang[1], clean(get("gender")), clean(get("usia")), clean(get("nama"))].join("_") + "." + req.ext;
  const blob = Utilities.newBlob(Utilities.base64Decode(req.data), MIME[req.ext], name);
  const root = getRoot();
  const folder = withLock(() => {
    const found = root.getFoldersByName(lang[1]);
    return found.hasNext() ? found.next() : root.createFolder(lang[1]);
  });
  const url = folder.createFile(blob).getUrl();   // tetap privat
  withLock(() => {
    const sheet = getSheet();
    const current = findRow(req.id, req.token);
    sheet.getRange(current.number, col(scene)).setValue(url);
    const complete = SCENES.every(s => s === scene || current.values[col(s) - 1]);
    if (complete) sheet.getRange(current.number, col("status")).setValue("Lengkap");
  });
  return {};
}

function list(req) {
  const password = PropertiesService.getScriptProperties().getProperty("ADMIN_PASSWORD");
  if (!password || password.length < 12) throw new Error("ADMIN_PASSWORD belum diatur (min. 12 karakter)");
  const cache = CacheService.getScriptCache();
  const fails = Number(cache.get("fails") || 0);
  if (fails >= 10) throw new Error("Terlalu banyak percobaan, coba lagi 10 menit");
  if (req.password !== password) {
    cache.put("fails", String(fails + 1), 600);
    Utilities.sleep(1500);
    throw new Error("Password salah");
  }
  const rows = getSheet().getDataRange().getDisplayValues().slice(1).map(v => {
    const r = { waktu: v[col("waktu") - 1], status: v[col("status") - 1], files: SCENES.map(s => v[col(s) - 1]) };
    FIELDS.forEach(f => r[f] = v[col(f) - 1]);
    r.bahasa = LANGS[r.bahasa] ? LANGS[r.bahasa][1] : r.bahasa;
    return r;
  });
  return { rows: rows.reverse() };
}
