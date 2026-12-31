const S_ID = {
  names:["Penagihan Keuangan","Pemasaran Pinjaman","Logistik Pengiriman","E-commerce Ritel"], you:"ANDA BACA", cust:"PELANGGAN (jeda sebentar)",
  stop:"■ Berhenti", more:"➕ Sambung rekaman", start:"● Mulai rekam", resume:"▶ Lanjutkan", pause:"⏸ Jeda",
  none:"Belum ada rekaman.", short:n=>`Terlalu pendek (minimal ${n} detik). Tekan Sambung rekaman.`, long:"Lebih dari 5 menit. Potong sebagian, ya.", ready:t=>`✓ Rekaman siap ${t}`,
  send:n=>`⬆ Kirim kategori ${n} saja`, all:n=>`✔ Kirim semua (${n}/4 siap)`, rec:"● Merekam", paused:"Dijeda. Tekan Lanjutkan.",
  mic:"Membuka mikrofon...", nomic:"Mikrofon tidak bisa dipakai. Izinkan akses, atau buka tautan ini di Chrome/Safari.", proc:"Memproses...", fail:"Rekaman gagal diproses. Coba lagi.",
  changed:"Rekaman diubah. Kirim ulang supaya kami menerima versi barunya.", fill:"Lengkapi data Anda dan centang persetujuannya dulu.",
  up:(s,n,t)=>`Mengunggah kategori ${s} (${n} dari ${t}). Jangan tutup halaman ini.`, sent:"✓ Sudah terkirim.", err:m=>`Gagal: ${m}. Coba tekan kirim sekali lagi.`,
  del:"Hapus rekaman kategori ini?", partial:n=>`Baru ${n} dari 4 kategori yang lengkap. Kirim sekarang?`, closed:"Pendaftaran sudah ditutup.", left:(d,h)=>`Sisa ${d} hari ${h} jam`
};
const PAGE_ID = `Casting Suara: TTS Customer Service Panggilan Keluar
Batas akhir: 7 Januari 2027, pukul 11.59 siang WIB (GMT+7)
Tentang proyek
Suara TTS untuk customer service panggilan keluar. Penggunaan komersial, seluruh dunia, tanpa batas waktu (buyout).
Jika terpilih: 1–2 jam audio jadi, direkam di studio dekat tempat tinggal Anda. Retake tanpa batas.
Pria dan wanita, tanpa batas usia, pemula boleh ikut. Diutamakan berpengalaman di call center atau voice acting.
Cara merekam
Empat skenario dalam bahasa yang Anda lamar.
Rekam bagian customer service saja. Beri jeda (atau minta teman membaca) untuk bagian pelanggan.
Bicara dengan natural, jangan membaca kata per kata. Tidak perlu memperkenalkan diri: langsung mulai naskahnya.
Untuk topik keuangan, bersikaplah lembut dan profesional. Sebutkan waktu, lokasi, dan biaya dengan jelas.
Rekam di halaman ini, di ruangan tenang tanpa musik.
Data Anda
Nama lengkap
Email
WhatsApp (dengan kode negara)
Instagram (opsional)
Jenis kelamin
Pilih
Wanita
Pria
Usia
Bahasa ibu
Daerah tempat dibesarkan
Aksen yang Anda kuasai
Pengalaman terkait (call center, sulih suara, panggilan keluar)
Rate Anda (USD per jam audio jadi)
Perjanjian Kerahasiaan (NDA)
Buka dan baca NDA
Saya sudah membaca dan menyetujui NDA.
Saya setuju Sema menyimpan data dan rekaman saya untuk menilai casting ini, dan saya memahami ketentuan di atas.
Rekam suara Anda
Pilih kategori, tekan Mulai rekam, lalu baca semua bagian Anda dalam satu rekaman. Tekan Jeda saat giliran pelanggan. Rekaman bisa disambung, dipotong, atau dihapus.
Untuk memotong: geser jari di gelombang suara untuk memilih bagiannya, lalu tekan Potong.
✂ Potong pilihan
🗑 Hapus semua
↶ Urungkan
Terima kasih!
Rekaman Anda sudah kami terima dengan aman.
Kami sangat menghargai waktu, usaha, dan suara yang sudah Anda bagikan. Setiap kiriman sangat berarti bagi kami.
Jika Anda terpilih oleh klien, kami akan menghubungi Anda lewat WhatsApp atau email.
Halaman ini sudah boleh ditutup.
Cek atau ganti rekaman`.split("\n");
const SKRIP_ID = [
`K: Halo, apakah benar saya berbicara dengan [Nama Pelanggan]? Saya [Nama Anda], customer service dari [Nama Lembaga]. Saya mau memverifikasi satu informasi di akun Anda. Apakah sekarang sedang bisa bicara? Kalau sedang menyetir atau belum sempat, saya bisa hubungi lagi di waktu yang pas.
P: Bisa sih, tapi ini dari mana, ya? Belakangan banyak sekali telepon seperti ini.
K: Saya mengerti. Silakan pastikan dulu sumbernya benar. Kami dari [Nama Lembaga], dan Bapak/Ibu bisa cek kontak ini lewat kanal resmi kami. Soal detail akun, kami verifikasi identitas dulu dengan cara yang Bapak/Ibu pilih. Saya tidak akan meminta kata sandi atau kode SMS lewat telepon.
P: Penghasilan saya lagi turun, uangnya benar-benar pas-pasan. Bukan tidak mau bayar, tapi memang belum cukup.
K: Hmm, saya paham. Penghasilan Bapak/Ibu berubah dan dananya sedang terbatas. Tidak perlu buru-buru janji yang berat ditepati. Saya cuma mau tahu, apakah sudah ada sebagian yang dikirim tapi belum masuk, atau memang belum diatur sama sekali? Supaya saya tidak salah catat.
P: Kalau begitu, bisa dicicil atau dikurangi biayanya?
K: Kita bisa cek dulu apakah Bapak/Ibu memenuhi syarat untuk mengajukan keringanan. Soal cicilan atau penyesuaian biaya, semuanya tergantung hasil pengecekan, jadi saya belum bisa menjanjikan lewat telepon. Kalau berkenan, informasinya saya kirim lewat kanal resmi supaya bisa dibaca dulu sebelum memutuskan.
P: Ya sudah, kirim dulu panduannya.
K: Baik, saya pastikan lagi: pembayarannya belum dijadwalkan, dan Bapak/Ibu mau tahu dulu syarat pengajuannya. Panduannya saya kirim lewat kanal resmi. Ada yang keliru saya tangkap?
P: Tidak, itu saja.
K: Baik, terima kasih sudah menjelaskan. Semoga harinya lancar. Selamat siang.`,
`K: Halo, saya [Nama Anda] dari [Nama Lembaga]. Bapak/Ibu pernah bertanya soal pinjaman pribadi lewat kanal resmi kami, jadi saya mau follow up sebentar, apakah informasinya masih dibutuhkan. Bisa bicara sekarang?
P: Bisa sebentar, tapi saya cuma lihat-lihat, belum tentu ambil.
K: Siap, mengerti. Cari informasi dan memutuskan mengajukan itu dua hal yang berbeda. Hari ini saya hanya mau tahu kebutuhan Bapak/Ibu, dan tidak akan memproses pengajuan hanya karena telepon ini. Waktu itu, hal apa yang ingin diketahui?
P: Yang saya khawatirkan total yang harus dibayar. Jangan cuma bilang bunganya rendah.
K: Itu penting sekali. Jangan hanya lihat satu angka bunga. Jumlah pinjaman, tenor, bunga atau biaya per tahun, biaya lain yang mungkin ada, dan cara pembayarannya harus dilihat bersamaan. Kalau jumlah dan waktunya sudah pasti, baru kita lihat pilihan yang cocok.
P: Kirim panduannya saja dulu. Tidak usah ditelepon lagi.
K: Baik, sesuai permintaan Bapak/Ibu, kami hanya kirim informasi resminya, tanpa telepon lanjutan. Silakan dibandingkan dulu dengan santai.
P: Dikirim lewat mana?
K: Lewat [Kanal Resmi] yang sudah disetujui sebelumnya. Jangan berikan kata sandi atau kode verifikasi ke nomor ini, ya. Ada hal khusus yang mau saya tandai?
P: Total biaya dan pelunasan lebih awal.
K: Siap, dua hal itu saya catat. Terima kasih atas waktunya. Semoga harinya lancar. Selamat siang.`,
`K: Halo, saya [Nama Anda], customer service dari [Perusahaan Logistik]. Saya menghubungi untuk mengatur pengiriman ulang paket dengan nomor resi berakhiran [4 Digit Terakhir]. Pengiriman tadi pagi belum berhasil. Apakah benar ini [Nama Penerima]?
P: Iya. Saya tunggu sepagian, tidak ada yang telepon. Kok bisa ditulis saya tidak ada?
K: Sudah menunggu sepagian lalu statusnya begitu, wajar kalau kesal. Saya minta maaf, dan keluhannya saya catat. Kejadian di lokasi masih harus saya cek ke kurir.
P: Terus bagaimana? Besok saya kerja.
K: Kita buat jadwalnya lebih pasti. Saat ini bisa pilih [Slot A] atau [Slot B]. Mana yang lebih pas?
P: Alamatnya juga bermasalah. Navigasi selalu mengarah ke pintu belakang.
K: Baik, alamatnya [Alamat], benar? Kurir sebaiknya masuk lewat pintu mana?
P: Lewat pintu utama, dan telepon dulu kalau sudah sampai.
K: Siap. Alamat tetap, masuk lewat pintu utama, dan kurir akan menelepon dulu. Permintaan ini saya teruskan, dan jadwalnya masih menunggu konfirmasi bagian pengiriman.
P: Oke.
K: Terima kasih sudah menjelaskan. Hasil penjadwalan ulangnya akan kami kabari. Selamat siang.`,
`K: Halo, saya [Nama Anda], customer service dari [Nama Toko]. Saya mau memastikan pesanan berakhiran [Nomor Pesanan] sudah diterima, dan apakah ada yang perlu kami bantu. Bisa bicara sebentar?
P: Sudah sampai, tapi ada satu barang yang penyok.
K: Mohon maaf barangnya diterima dalam keadaan rusak. Boleh tahu, yang rusak kemasannya saja atau produknya juga?
P: Kemasannya penyok, dan sudut produknya gompal. Yang lain aman.
K: Baik, ada kerusakan di bagian sudut, dan barang lainnya aman. Bapak/Ibu lebih pilih tukar barang atau pengembalian dana?
P: Tukar saja, tapi saya tidak mau bayar ongkir lagi.
K: Siap, saya catat: mau tukar, dan keberatan soal ongkir. Siapa yang menanggung ongkirnya perlu saya cek dulu sesuai aturan pesanan, supaya saya tidak asal janji.
P: Saya kirim fotonya dulu, ya.
K: Silakan, lewat menu layanan purnajual di pesanan. Setelah dicek, pilihannya akan kami jelaskan. Sekali lagi mohon maaf atas ketidaknyamanannya. Selamat siang.`
];
