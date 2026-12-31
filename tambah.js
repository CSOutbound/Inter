// Dialog tambahan: disisipkan setelah kalimat pembuka CS di tiap kategori
(() => {
  const add = (list, per) => list.forEach((t, i) => {
    const extra = per[i] ?? per[0];
    if (!extra) return;
    const at = t.indexOf("\nP:");
    list[i] = t.slice(0, at) + "\n" + extra + t.slice(at);
  });
  add(SKRIP_ID, [
`P: Sebentar, Anda dapat nomor saya dari mana?
K: Wajar kalau Bapak/Ibu tanya. Nomor ini tercatat di data akun. Kalau ragu, boleh cek dulu ke kanal resmi kami.
P: Ini bakal lama tidak? Saya lagi di tempat kerja.
K: Sekitar beberapa menit saja. Kalau mendadak harus lanjut kerja, bilang saja, nanti saya hubungi lagi.`,
`P: Oh, yang waktu itu ya? Saya sudah agak lupa.
K: Tidak apa-apa, Bapak/Ibu. Waktu itu menanyakan informasi pinjaman pribadi. Saya bantu ingatkan pelan-pelan saja.
P: Tapi ini bukan penawaran yang harus dijawab sekarang, kan?
K: Sama sekali tidak. Tidak perlu memutuskan apa pun hari ini. Boleh saya lanjut sebentar?`,
`P: Paket yang mana, ya? Saya lagi menunggu dua kiriman.
K: Yang nomor resinya berakhiran tadi, Bapak/Ibu. Boleh dicek dulu di aplikasi supaya kita membahas paket yang sama.
P: Oh, iya, yang itu. Memang penting, saya butuh minggu ini.
K: Baik, berarti kita dahulukan cari jadwal yang pasti, ya.`,
`P: Oh, pesanan yang kemarin itu?
K: Betul, Bapak/Ibu, yang nomor pesanannya berakhiran tadi. Boleh dicek dulu di aplikasi kalau mau memastikan.
P: Sudah saya cek. Sebenarnya saya agak kecewa, sih.
K: Aduh, saya minta maaf. Ceritakan saja, saya dengarkan dulu, ya.
P: Jangan lama-lama ya prosesnya. Barangnya mau saya pakai.
K: Siap, saya paham Bapak/Ibu butuh cepat. Saya catat itu, lalu kita cek kondisinya dulu.`]);
  add(SKRIP, [
`P: Sekejap, awak dapat nombor saya dari mana?
K: Elok encik/cik tanya. Nombor ini ada dalam rekod akaun. Kalau ragu-ragu, boleh semak dulu melalui saluran rasmi kami.
P: Lama ke ni? Saya tengah kerja.
K: Beberapa minit sahaja. Kalau tiba-tiba perlu sambung kerja, beritahu saja, nanti saya hubungi semula.`,
`P: Oh, yang hari tu ke? Saya dah agak lupa.
K: Tak apa. Hari itu encik/cik bertanya tentang pinjaman peribadi. Saya bantu ingatkan perlahan-lahan.
P: Tapi ini bukan kena jawab sekarang, kan?
K: Tak perlu langsung. Tiada keputusan yang perlu dibuat hari ini. Boleh saya teruskan sekejap?`,
"",
`P: Oh, pesanan yang minggu lepas tu?
K: Betul, yang nombornya berakhir seperti tadi. Boleh semak dalam aplikasi kalau nak pastikan.
P: Dah semak. Sebenarnya saya kecewa sikit.
K: Alamak, saya minta maaf. Ceritakan dulu, saya dengar.`]);
  const same = (keys, text) => keys.forEach(k => add(X[k].script, [text]));
  same(["fr"], `P: Attendez, comment avez-vous eu mon numéro ?\nK: Bonne question. Il figure dans votre dossier client. En cas de doute, vérifiez par nos canaux officiels.\nP: Ça va être long ? Je suis occupé.\nK: Quelques minutes seulement. Sinon, je peux vous rappeler.`);
  same(["es-ES","es-MX"], `P: Un momento, ¿de dónde han sacado mi número?\nK: Es normal preguntarlo. Figura en su ficha de cliente. Si tiene dudas, compruébelo en nuestros canales oficiales.\nP: ¿Va a tardar mucho? Estoy ocupado.\nK: Solo unos minutos. Si no puede, le llamo en otro momento.`);
  same(["pt-BR","pt-PT"], `P: Espere, como conseguiram o meu número?\nK: É uma boa pergunta. Ele está no cadastro. Se tiver dúvida, confirme nos nossos canais oficiais.\nP: Vai demorar? Estou no trabalho.\nK: Só alguns minutos. Se não der, ligamos em outro horário.`);
  same(["fil"], `P: Teka, saan n'yo nakuha ang number ko?\nK: Tama lang po na itanong. Nasa record po ninyo ito. Kung may duda, i-check po sa official channels namin.\nP: Matagal ba ito? Nasa trabaho ako.\nK: Ilang minuto lang po. Kung hindi puwede, tatawag na lang ulit ako.`);
  same(["ar"], `P: لحظة، من أين حصلت على رقمي؟\nK: سؤال في محله. الرقم مسجل في بياناتك، ويمكنك التأكد عبر قنواتنا الرسمية.\nP: هل سيطول الأمر؟ أنا في العمل.\nK: بضع دقائق فقط، وإن لم يناسبك نتصل لاحقاً.`);
})();
