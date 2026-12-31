const LANGS = [["id","Bahasa Indonesia"],["ms","Bahasa Melayu"],["en-GB","English (UK)"],["en-US","English (US)"],["fil","Filipino"],["pt-PT","Português (Portugal)"],["pt-BR","Português (Brasil)"],["es-ES","Español (España)"],["es-MX","Español (Latinoamérica)"],["ar","العربية"],["fr","Français"]];
const READY = ["en-GB","en-US","ms","id","fr","es-ES","es-MX","pt-BR","pt-PT","fil","ar"];
const asked = new URLSearchParams(location.search).get("lang");
const LANG = READY.includes(asked) ? asked : null;
const EN = !!LANG && LANG.startsWith("en");
const SCRIPT = X[LANG] ? X[LANG].script : LANG === "id" ? SKRIP_ID : EN ? SKRIP_EN : SKRIP;
const S = EN ? {
  names:["Financial Collection","Loan Marketing","Goods Logistics","Retail E-commerce"], you:"YOU READ", cust:"CUSTOMER (pause briefly)",
  stop:"■ Stop", more:"➕ Continue recording", start:"● Start recording", resume:"▶ Resume", pause:"⏸ Pause",
  none:"No recording yet.", short:n=>`Too short (minimum ${n} seconds). Tap Continue recording.`, long:"Over 5 minutes. Please cut part of it.", ready:t=>`✓ Recording ready ${t}`,
  send:n=>`⬆ Send category ${n} only`, all:n=>`✔ Send all (${n}/4 ready)`, rec:"● Recording", paused:"Paused. Tap Resume.",
  mic:"Opening microphone...", nomic:"Microphone unavailable. Allow access, or open this link in Chrome/Safari.", proc:"Processing...", fail:"Recording failed. Try again.",
  changed:"Recording changed. Send it again so we receive the new version.", fill:"Please complete your details and tick the consent boxes first.",
  up:(s,n,t)=>`Uploading category ${s} (${n} of ${t}). Keep this page open.`, sent:"✓ Sent.", err:m=>`Failed: ${m}. Please tap send again.`,
  del:"Delete this category's recording?", partial:n=>`Only ${n} of 4 categories are complete. Send now?`, closed:"Submissions are closed.", left:(d,h)=>`${d} days ${h} hours left`
} : {
  names:["Kutipan Kewangan","Pemasaran Pinjaman","Logistik Kargo","E-dagang Runcit"], you:"ANDA BACA", cust:"PELANGGAN (berhenti seketika)",
  stop:"■ Berhenti", more:"➕ Sambung rakaman", start:"● Mula rakam", resume:"▶ Teruskan", pause:"⏸ Jeda",
  none:"Belum ada rakaman.", short:n=>`Terlalu pendek (minimum ${n} saat). Tekan Sambung rakaman.`, long:"Melebihi 5 minit. Sila potong sebahagian.", ready:t=>`✓ Rakaman siap ${t}`,
  send:n=>`⬆ Hantar kategori ${n} sahaja`, all:n=>`✔ Hantar semua (${n}/4 kategori siap)`, rec:"● Merakam", paused:"Dijeda. Tekan Teruskan.",
  mic:"Membuka mikrofon...", nomic:"Mikrofon tidak boleh digunakan. Benarkan akses, atau buka pautan di Chrome/Safari.", proc:"Memproses...", fail:"Rakaman gagal diproses. Cuba lagi.",
  changed:"Rakaman diubah. Hantar semula supaya kami terima versi baharu.", fill:"Lengkapkan maklumat anda dan tandakan persetujuan dahulu.",
  up:(s,n,t)=>`Memuat naik kategori ${s} (${n} daripada ${t}). Jangan tutup halaman ini.`, sent:"✓ Sudah dihantar.", err:m=>`Gagal: ${m}. Cuba tekan hantar sekali lagi.`,
  del:"Padam rakaman kategori ini?", partial:n=>`Baru ${n} daripada 4 kategori lengkap. Hantar sekarang?`, closed:"Penyertaan telah ditutup.", left:(d,h)=>`Tinggal ${d} hari ${h} jam`
};
// teks halaman dalam bahasa Inggeris, ikut nombor data-i
const PAGE_EN = `Voice Casting: Outbound Call Customer Service TTS
Deadline: 7 January 2027, 11:59 am Jakarta time (GMT+7)
About the project
TTS voice for outbound customer service calls. Commercial use, worldwide, unlimited period (buyout).
If selected: 1–2 hours of finished audio, recorded in a studio near you. Unlimited retakes.
Male and female, no age limit, beginners welcome. Call centre or voice acting experience preferred.
How to record
Four scenarios in your applied language.
Record the customer service lines only. Pause (or ask a friend to read) for the customer lines.
Speak naturally and do not read word for word. No need to introduce yourself: start the script directly.
For financial topics, be gentle and professional. State times, locations and costs clearly.
Record on this page, in a quiet room without music.
Your details
Full name
Email
WhatsApp (with country code)
Instagram (optional)
Gender
Select
Female
Male
Age
Native language
Region where you grew up
Accents you are proficient in
Relevant experience (call centre, voice-over, outbound calls)
Your rate (USD per finished hour of audio)
Non-Disclosure Agreement (NDA)
Open and read the NDA
I have read and agree to the NDA.
I agree that Sema may store my data and recordings to evaluate this casting, and I understand the terms above.
Record your voice
Pick a category, tap Start recording and read all your lines in one recording. Pause during the customer's turn. You can continue, cut or delete.
To cut: drag across the waveform to select a part, then tap Cut.
✂ Cut selection
🗑 Delete all
↶ Undo
Thank you!
We have safely received your recording.
We truly appreciate the time, effort and voice you shared. Every submission means a lot to us.
If the client selects you, we will contact you by WhatsApp or email.
You can now close this page.
Check or replace recording`.split("\n");

if (LANG === "id") Object.assign(S, S_ID);
if (X[LANG]) Object.assign(S, X[LANG].S);

document.getElementById("pilih").hidden = !!LANG;
document.querySelector("main:not(#pilih)").hidden = !LANG;
LANGS.forEach(([code, name]) => {
  const b = document.createElement("button");
  b.type = "button"; b.dir = "auto";
  b.disabled = !READY.includes(code);
  b.className = "lang-btn" + (b.disabled ? " soon" : "");
  b.textContent = name;
  b.onclick = () => location.search = "?lang=" + code;
  document.getElementById("daftarBahasa").append(b);
});
if (LANG) {
  document.documentElement.lang = LANG;
  if (LANG === "ar") document.documentElement.dir = "rtl";
  document.querySelector("[name=bahasa]").value = LANG.toUpperCase();
  const page = X[LANG] ? X[LANG].page.split("|") : LANG === "id" ? PAGE_ID : EN ? PAGE_EN : null;
  if (page) document.querySelectorAll("[data-i]").forEach(el => el.textContent = page[el.dataset.i]);
}
