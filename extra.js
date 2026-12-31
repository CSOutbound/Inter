// [media sosial, level, pilih, pemula, profesional, cara, rekam, upload, download naskah, pilih file]
const EXTRA = {
en:["Active social media (required)","Your level in voice over / customer service","Select","Beginner","Professional","How will you submit? (choose one)","Record on this page","Upload audio files","⬇ Download scripts","Choose the audio file for this category"],
ms:["Media sosial aktif (wajib)","Tahap anda dalam suara latar / khidmat pelanggan","Pilih","Pemula","Profesional","Cara penghantaran (pilih satu)","Rakam di laman ini","Muat naik fail audio","⬇ Muat turun skrip","Pilih fail audio untuk kategori ini"],
id:["Media sosial aktif (wajib)","Level Anda di voice over / customer service","Pilih","Pemula","Profesional","Cara mengirim (pilih salah satu)","Rekam langsung di web","Upload file audio","⬇ Download naskah","Pilih file audio untuk kategori ini"],
fr:["Réseau social actif (obligatoire)","Votre niveau en voix off / service client","Choisir","Débutant","Professionnel","Mode d’envoi (un seul choix)","Enregistrer sur cette page","Importer des fichiers audio","⬇ Télécharger les textes","Choisissez le fichier de cette catégorie"],
"es-ES":["Red social activa (obligatorio)","Tu nivel en locución / atención al cliente","Elegir","Principiante","Profesional","¿Cómo lo enviarás? (elige uno)","Grabar en esta página","Subir archivos de audio","⬇ Descargar guiones","Elige el audio de esta categoría"],
"pt-BR":["Rede social ativa (obrigatório)","Seu nível em locução / atendimento","Selecionar","Iniciante","Profissional","Como vai enviar? (escolha um)","Gravar nesta página","Enviar arquivos de áudio","⬇ Baixar roteiros","Escolha o áudio desta categoria"],
"pt-PT":["Rede social ativa (obrigatório)","O seu nível em locução / apoio ao cliente","Selecionar","Principiante","Profissional","Como vai enviar? (escolha um)","Gravar nesta página","Carregar ficheiros de áudio","⬇ Transferir guiões","Escolha o áudio desta categoria"],
fil:["Aktibong social media (kailangan)","Level mo sa voice over / customer service","Pumili","Baguhan","Propesyonal","Paano mo ipapadala? (pumili ng isa)","Mag-record sa page na ito","Mag-upload ng audio file","⬇ I-download ang script","Piliin ang audio file ng category na ito"],
ar:["حساب التواصل الاجتماعي النشط (إلزامي)","مستواك في التعليق الصوتي / خدمة العملاء","اختر","مبتدئ","محترف","كيف سترسل؟ (اختر واحداً)","التسجيل في هذه الصفحة","رفع ملفات صوتية","⬇ تنزيل النصوص","اختر الملف الصوتي لهذه الفئة"]
};
EXTRA["es-MX"] = EXTRA["es-ES"];
const T = EXTRA[LANG] || EXTRA.en;
// [pilih fail, pilih folder, petunjuk]
const FILES = {
en:["Choose files","Or choose a folder","Name your files 1 to 4 (or Collection, Loan, Logistics, Retail). A single file goes to the selected category. Then tap Send."],
ms:["Pilih fail","Atau pilih folder","Namakan fail 1 hingga 4 (atau Collection, Loan, Logistics, Retail). Satu fail masuk ke kategori yang dipilih. Kemudian tekan Hantar."],
id:["Pilih file","Atau pilih folder","Beri nama file 1 sampai 4 (atau Collection, Loan, Logistics, Retail). Satu file masuk ke kategori yang dipilih. Lalu tekan Kirim."]};
const F = FILES[LANG] || FILES.en;
document.querySelector("[for=instagram]").textContent = T[0];
$("instagram").required = true; $("instagram").maxLength = 120;
$("usia").closest(".grid").insertAdjacentHTML("afterend", `<p><b>${T[1]}</b></p>
<label class="pilih"><input type="radio" name="level" value="Beginner" required><span>${T[3]}</span></label>
<label class="pilih"><input type="radio" name="level" value="Professional"><span>${T[4]}</span></label>`);

$("tabs").insertAdjacentHTML("beforebegin", `<p><b>${T[5]}</b></p>
<label class="pilih"><input type="radio" name="mode" value="record" required><span>${T[6]}</span></label>
<label class="pilih"><input type="radio" name="mode" value="upload"><span>${T[7]}</span></label>`);
$("script").insertAdjacentHTML("afterend", `<div id="upbox" hidden><button type="button" id="unduh">${T[8]}</button>
<label for="berkas">📄 ${F[0]}</label><input type="file" id="berkas" accept="audio/*,.wav,.mp3,.m4a" multiple><label for="map">📁 ${F[1]}</label><input type="file" id="map" webkitdirectory multiple><p class="small">${F[2]}</p></div>`);

const area = [$("tabs"), document.querySelector(".turn"), $("send"), $("semua")];
area.forEach(el => el.style.display = "none");
form.querySelectorAll("[name=mode]").forEach(r => r.addEventListener("change", () => {
  if (rec) rec.stop();
  const up = r.value === "upload";
  area.forEach(el => el.style.display = "");
  $("upbox").hidden = !up;
  $("script").hidden = up;
  $("rec").style.display = $("pause").style.display = up ? "none" : "";
}));

$("unduh").addEventListener("click", () => {
  const text = SCRIPT.map((s, i) => `${i + 1}. ${S.names[i]}\n\n` +
    s.split("\n").map(l => `${l[0] === "K" ? S.you : S.cust}: ${l.slice(2).trim()}`).join("\n\n")).join("\n\n\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + text], { type: "text/plain" }));
  a.download = `script-${LANG}.txt`; a.click();
});
// kenal pasti kategori daripada nama fail
const categoryOf = name => {
  const k = [/collection|kutipan|penagihan/i, /loan|pinjaman/i, /logisti|cargo|kargo/i, /retail|commerce|runcit/i].findIndex(re => re.test(name));
  return k >= 0 ? k : /^[1-4](?!\d)/.test(name) ? Number(name[0]) - 1 : -1;
};
["berkas", "map"].forEach(id => $(id).addEventListener("change", async e => {
  const files = [...e.target.files].filter(f => /\.(wav|mp3|m4a)$/i.test(f.name)).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  e.target.value = "";
  if (working) return;
  if (!files.length || files.length > 4) { render(S.fail + " (WAV, MP3, M4A: 1–4)"); return; }
  let slots = files.map(f => categoryOf(f.name));
  if (slots.some(s => s < 0) || new Set(slots).size < slots.length) slots = files.map((f, n) => files.length === 1 ? scene : n);
  working = true; render(S.proc);
  let note;
  for (const [n, file] of files.entries()) {
    try { const x = await decode(file); if (file.size <= 30 * 1024 * 1024) x.asli = file; setClip(slots[n], x); } catch (err) { note = `${S.fail} ${file.name}`; }
  }
  working = false; render(note);
}));

// pilihan cara kirim tampil sebelum petunjuk rekam; petunjuk disembunyikan saat upload
(() => {
  const judul = form.querySelector('[data-i="31"]');
  const radios = [...form.querySelectorAll("[name=mode]")];
  const box = document.createElement("div"); box.className = "cara";
  box.append(...radios.map(r => r.closest("label")));
  const tanya = [...form.querySelectorAll("p > b")].find(b => b.textContent === T[5]).parentElement;
  const petunjuk = [judul, judul.nextElementSibling];
  petunjuk[0].before(tanya, box);
  box.after($("unduh"));   // tombol unduh skrip selalu terlihat
  petunjuk.forEach(el => el.hidden = true);
  radios.forEach(r => r.addEventListener("change", () => {
    petunjuk.forEach(el => el.hidden = r.value === "upload");
    box.scrollIntoView({ behavior: "smooth" });
  }));
})();
