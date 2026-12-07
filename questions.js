/* questions.js — Bank soal Forensic Audit Quiz (80 soal, 5 kompetensi).
   Data soal dipisahkan dari kunci jawaban. Kunci jawaban (ANSWER_KEY) hanya dibaca
   aplikasi setelah sesi dikunci. PERHATIAN: kunci dan pembahasan adalah HASIL ANALISIS,
   bukan bagian dari dokumen sumber, dan perlu diverifikasi pengguna. */
"use strict";

const BANK_VERSION = "8834062ca6";

const COMPETENCIES = [
 {
  "id": "k18",
  "code": 18,
  "title": "Melakukan Penghitungan Kerugian Suatu Kasus/Perkara"
 },
 {
  "id": "k20",
  "code": 20,
  "title": "Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan"
 },
 {
  "id": "k25",
  "code": 25,
  "title": "Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita"
 },
 {
  "id": "k26",
  "code": 26,
  "title": "Menyusun dan Mereviu Kertas Kerja Penelusuran Aset"
 },
 {
  "id": "k27",
  "code": 27,
  "title": "Menyusun Laporan Penelusuran Aset"
 }
];

const QUESTIONS = [
 {
  "id": "k18-01",
  "competency": "k18",
  "number": 1,
  "text": "Dalam konteks audit investigatif dan penghitungan kerugian keuangan negara, syarat mutlak agar suatu berkurangnya kekayaan negara dapat ditetapkan sebagai kerugian keuangan negara adalah bersifat nyata dan pasti (actual loss), yang artinya...",
  "options": [
   {
    "id": "k18-01-a",
    "label": "A",
    "text": "Kerugian tersebut sudah diprediksi akan terjadi dalam rencana anggaran tahun depan"
   },
   {
    "id": "k18-01-b",
    "label": "B",
    "text": "Jumlah kerugian dapat dihitung secara akurat berdasarkan bukti-bukti yang sah dan dapat dipertanggungjawabkan"
   },
   {
    "id": "k18-01-c",
    "label": "C",
    "text": "Terdapat potensi hilangnya keuntungan bisnis BUMN akibat fluktuasi pasar global"
   },
   {
    "id": "k18-01-d",
    "label": "D",
    "text": "Terjadi kesalahan administratif yang belum menimbulkan pengeluaran kas negara"
   }
  ]
 },
 {
  "id": "k18-02",
  "competency": "k18",
  "number": 2,
  "text": "Metode penghitungan kerugian keuangan negara yang membandingkan antara total pengeluaran kas negara yang telah dibayarkan dengan nilai realisasi fisik pekerjaan yang terpasang di lapangan (biasanya pada kasus konstruksi fiktif sebagian/kurang volume) disebut...",
  "options": [
   {
    "id": "k18-02-a",
    "label": "A",
    "text": "Metode Net Worth"
   },
   {
    "id": "k18-02-b",
    "label": "B",
    "text": "Metode Total Loss"
   },
   {
    "id": "k18-02-c",
    "label": "C",
    "text": "Metode Value in Place / Penilaian Fisik (Physical Valuation)"
   },
   {
    "id": "k18-02-d",
    "label": "D",
    "text": "Metode Bank Deposit"
   }
  ]
 },
 {
  "id": "k18-03",
  "competency": "k18",
  "number": 3,
  "text": "Pada kasus pengadaan barang/jasa dengan modus kemahalan harga (mark-up), auditor memperoleh data harga dari penyedia barang yang sesungguhnya (pabrikan/distributor utama) serta harga pembanding pasar yang wajar pada periode transaksi. Rumus dasar penghitungan kerugiannya adalah...",
  "options": [
   {
    "id": "k18-03-a",
    "label": "A",
    "text": "Nilai Kontrak Bruto dikurangi Pajak Pertambahan Nilai (PPN)"
   },
   {
    "id": "k18-03-b",
    "label": "B",
    "text": "Realisasi Pembayaran Bersih (setelah pajak) dikurangi Harga Wajar/Pembanding yang Sah"
   },
   {
    "id": "k18-03-c",
    "label": "C",
    "text": "Harga Perkiraan Sendiri (HPS) dikurangi Nilai Kontrak"
   },
   {
    "id": "k18-03-d",
    "label": "D",
    "text": "Total Anggaran DIPA dikurangi Sisa Lebih Pembiayaan Anggaran (SiLPA)"
   }
  ]
 },
 {
  "id": "k18-04",
  "competency": "k18",
  "number": 4,
  "text": "Kapan metode Total Loss (Kerugian Total) tepat diterapkan oleh auditor dalam menghitung kerugian keuangan negara?",
  "options": [
   {
    "id": "k18-04-a",
    "label": "A",
    "text": "Ketika spesifikasi barang yang dikirimkan sedikit berbeda warna dari kontrak namun berfungsi penuh"
   },
   {
    "id": "k18-04-b",
    "label": "B",
    "text": "Ketika pekerjaan mengalami keterlambatan penyelesaian selama 10 hari kalender"
   },
   {
    "id": "k18-04-c",
    "label": "C",
    "text": "Ketika pengadaan barang/jasa bersifat fiktif sepenuhnya atau barang yang diserahkan sama sekali tidak dapat dimanfaatkan sesuai tujuan pengadaannya"
   },
   {
    "id": "k18-04-d",
    "label": "D",
    "text": "Ketika panitia pengadaan lupa melampirkan dokumen survei harga pembanding"
   }
  ]
 },
 {
  "id": "k18-05",
  "competency": "k18",
  "number": 5,
  "text": "Dalam melakukan penghitungan kerugian keuangan negara pada proyek pembangunan gedung yang mangkrak dan tidak dapat dilanjutkan lagi pemanfaatannya, perlakuan terhadap pajak (PPN dan PPh) yang telah disetorkan ke kas negara dalam penghitungan kerugian adalah...",
  "options": [
   {
    "id": "k18-05-a",
    "label": "A",
    "text": "Tetap dimasukkan sebagai penambah nilai kerugian keuangan negara"
   },
   {
    "id": "k18-05-b",
    "label": "B",
    "text": "Dikeluarkan (tidak diperhitungkan) sebagai kerugian keuangan negara karena uang pajak tersebut telah masuk kembali ke kas negara"
   },
   {
    "id": "k18-05-c",
    "label": "C",
    "text": "Dikalikan dua sebagai bentuk sanksi denda kepada penyedia jasa"
   },
   {
    "id": "k18-05-d",
    "label": "D",
    "text": "Diabaikan seluruhnya tanpa perlu diverifikasi bukti setornya (SSP/NTPN)"
   }
  ]
 },
 {
  "id": "k18-06",
  "competency": "k18",
  "number": 6,
  "text": "Hubungan kausalitas (sebab-akibat) dalam penghitungan kerugian keuangan negara memiliki arti penting bagi auditor karena...",
  "options": [
   {
    "id": "k18-06-a",
    "label": "A",
    "text": "Menentukan besaran honorarium tim auditor forensik"
   },
   {
    "id": "k18-06-b",
    "label": "B",
    "text": "Membuktikan bahwa kerugian yang timbul merupakan akibat langsung dari penyimpangan/perbuatan melawan hukum, bukan karena faktor eksternal seperti bencana alam (force majeure)"
   },
   {
    "id": "k18-06-c",
    "label": "C",
    "text": "Menggantikan tugas hakim dalam menentukan lama hukuman pidana terdakwa"
   },
   {
    "id": "k18-06-d",
    "label": "D",
    "text": "Mempermudah penghitungan rasio likuiditas instansi yang diaudit"
   }
  ]
 },
 {
  "id": "k18-07",
  "competency": "k18",
  "number": 7,
  "text": "Seorang auditor menghitung kerugian keuangan negara menggunakan pendekatan Net Worth Method (Metode Kekayaan Bersih). Pendekatan ini umumnya digunakan ketika...",
  "options": [
   {
    "id": "k18-07-a",
    "label": "A",
    "text": "Tersangka melakukan penyimpangan melalui berbagai transaksi yang kompleks dan menyembunyikan hasil kejahatannya dalam bentuk aset serta gaya hidup mewah"
   },
   {
    "id": "k18-07-b",
    "label": "B",
    "text": "Terjadi selisih kas kecil (petty cash) sebesar Rp5.000.000 pada bendahara pengeluaran"
   },
   {
    "id": "k18-07-c",
    "label": "C",
    "text": "Pekerjaan pengaspalan jalan mengalami kekurangan ketebalan aspal sebesar 2 cm"
   },
   {
    "id": "k18-07-d",
    "label": "D",
    "text": "Ditemukan pemalsuan kuitansi perjalanan dinas oleh satu orang pegawai"
   }
  ]
 },
 {
  "id": "k18-08",
  "competency": "k18",
  "number": 8,
  "text": "Perhatikan data kasus pengadaan alat kesehatan berikut:\n• Nilai Kontrak (termasuk PPN 11%): Rp2.220.000.000\n• Pembayaran telah dilakukan 100% (dipotong PPN 11% dan PPh Pasal 22 sebesar 1,5% yang telah disetor ke kas negara).\n• Berdasarkan penelusuran ke distributor resmi, harga wajar seluruh alat tersebut (sebelum pajak) adalah Rp1.200.000.000.\nBerapakah nilai kerugian keuangan negara atas kasus kemahalan harga tersebut?",
  "options": [
   {
    "id": "k18-08-a",
    "label": "A",
    "text": "Rp1.020.000.000"
   },
   {
    "id": "k18-08-b",
    "label": "B",
    "text": "Rp800.000.000"
   },
   {
    "id": "k18-08-c",
    "label": "C",
    "text": "Rp770.000.000"
   },
   {
    "id": "k18-08-d",
    "label": "D",
    "text": "Rp600.000.000"
   }
  ]
 },
 {
  "id": "k18-09",
  "competency": "k18",
  "number": 9,
  "text": "Dalam kasus pemberian kredit fiktif pada bank milik negara (BUMN), komponen manakah yang umumnya diperhitungkan sebagai pokok kerugian keuangan negara?",
  "options": [
   {
    "id": "k18-09-a",
    "label": "A",
    "text": "Proyeksi pendapatan bunga selama 10 tahun ke depan ditambah denda keterlambatan"
   },
   {
    "id": "k18-09-b",
    "label": "B",
    "text": "Baki debet (pokok pinjaman yang dicairkan dan tidak tertagih) dikurangi nilai likuidasi agunan yang sah dan dapat dieksekusi (jika ada)"
   },
   {
    "id": "k18-09-c",
    "label": "C",
    "text": "Seluruh biaya operasional pegawai bank yang memproses kredit tersebut"
   },
   {
    "id": "k18-09-d",
    "label": "D",
    "text": "Nilai plafon kredit yang diajukan meskipun belum pernah dicairkan ke rekening debitur"
   }
  ]
 },
 {
  "id": "k18-10",
  "competency": "k18",
  "number": 10,
  "text": "Apabila dalam proses penghitungan kerugian keuangan negara ditemukan bahwa pelaku telah mengembalikan sebagian uang hasil penyimpangan ke kas negara sebelum laporan audit diterbitkan, bagaimana sikap auditor?",
  "options": [
   {
    "id": "k18-10-a",
    "label": "A",
    "text": "Menganggap kasus telah selesai dan menghentikan proses penghitungan kerugian"
   },
   {
    "id": "k18-10-b",
    "label": "B",
    "text": "Tetap menghitung total kerugian keuangan negara secara utuh sesuai perbuatan melawan hukum yang terjadi, serta mencatat pengembalian tersebut sebagai informasi pengurang beban pemulihan kerugian"
   },
   {
    "id": "k18-10-c",
    "label": "C",
    "text": "Mengurangi nilai total kerugian awal sehingga seolah-olah tidak pernah terjadi penyimpangan pada nilai yang dikembalikan"
   },
   {
    "id": "k18-10-d",
    "label": "D",
    "text": "Menyimpan bukti pengembalian tersebut tanpa mencantumkannya dalam laporan audit"
   }
  ]
 },
 {
  "id": "k18-11",
  "competency": "k18",
  "number": 11,
  "text": "Dalam memilih harga pembanding (benchmark price) untuk menghitung kemahalan harga (mark-up), urutan prioritas sumber data yang paling kuat pembuktiannya di persidangan adalah...",
  "options": [
   {
    "id": "k18-11-a",
    "label": "A",
    "text": "Opini pribadi auditor berdasarkan pengalaman audit tahun-tahun sebelumnya"
   },
   {
    "id": "k18-11-b",
    "label": "B",
    "text": "Harga perolehan riil dari pabrikan/distributor utama pada waktu yang sama, diikuti harga kontrak sejenis yang sah, dan harga pasar wajar yang terverifikasi"
   },
   {
    "id": "k18-11-c",
    "label": "C",
    "text": "Harga penawaran tertinggi dari peserta lelang yang gugur"
   },
   {
    "id": "k18-11-d",
    "label": "D",
    "text": "Estimasi harga dari media sosial atau forum diskusi daring"
   }
  ]
 },
 {
  "id": "k18-12",
  "competency": "k18",
  "number": 12,
  "text": "Apa yang dimaksud dengan Opportunity Cost (biaya peluang) dalam konteks penghitungan kerugian keuangan negara?",
  "options": [
   {
    "id": "k18-12-a",
    "label": "A",
    "text": "Biaya yang wajib dimasukkan dalam setiap penghitungan kerugian keuangan negara"
   },
   {
    "id": "k18-12-b",
    "label": "B",
    "text": "Keuntungan yang diharapkan atau potensi penerimaan yang hilang di masa depan, yang pada umumnya tidak dapat dikategorikan sebagai kerugian nyata dan pasti (actual loss) kecuali diatur khusus secara kontraktual/undang-undang"
   },
   {
    "id": "k18-12-c",
    "label": "C",
    "text": "Biaya perjalanan dinas auditor saat melakukan cek fisik di lapangan"
   },
   {
    "id": "k18-12-d",
    "label": "D",
    "text": "Biaya pemeliharaan aset sitaan selama proses penyidikan berlangsung"
   }
  ]
 },
 {
  "id": "k18-13",
  "competency": "k18",
  "number": 13,
  "text": "Pada kasus perjalanan dinas fiktif, ditemukan bukti pertanggungjawaban berupa tiket pesawat dan boarding pass palsu, sementara uang harian dan biaya penginapan telah dicairkan penuh kepada pelaksana perjalanan dinas. Kerugian keuangan negara pada kasus ini dihitung sebesar...",
  "options": [
   {
    "id": "k18-13-a",
    "label": "A",
    "text": "Selisih antara harga tiket kelas bisnis dan kelas ekonomi"
   },
   {
    "id": "k18-13-b",
    "label": "B",
    "text": "Seluruh realisasi pencairan biaya perjalanan dinas yang dipertanggungjawabkan secara fiktif tersebut"
   },
   {
    "id": "k18-13-c",
    "label": "C",
    "text": "Hanya sebesar biaya tiket pesawat palsu saja"
   },
   {
    "id": "k18-13-d",
    "label": "D",
    "text": "Sebesar 50% dari total pagu anggaran perjalanan dinas satu tahun"
   }
  ]
 },
 {
  "id": "k18-14",
  "competency": "k18",
  "number": 14,
  "text": "Ketika menghitung kerugian akibat kekurangan volume pekerjaan fisik konstruksi, auditor wajib melibatkan tenaga ahli teknis (insinyur sipil/arsitek) untuk...",
  "options": [
   {
    "id": "k18-14-a",
    "label": "A",
    "text": "Menentukan pasal tindak pidana korupsi yang akan didakwakan kepada tersangka"
   },
   {
    "id": "k18-14-b",
    "label": "B",
    "text": "Melakukan pengukuran fisik terpasang dan menguji spesifikasi teknis material sesuai standar konstruksi sebagai dasar penghitungan nilai pekerjaan riil"
   },
   {
    "id": "k18-14-c",
    "label": "C",
    "text": "Menggantikan tanggung jawab auditor dalam menandatangani Laporan Hasil Audit"
   },
   {
    "id": "k18-14-d",
    "label": "D",
    "text": "Melakukan negosiasi harga ulang dengan kontraktor pelaksana"
   }
  ]
 },
 {
  "id": "k18-15",
  "competency": "k18",
  "number": 15,
  "text": "Mengapa auditor dilarang menggunakan asumsi atau perkiraan kasar (rough estimation) dalam menetapkan angka kerugian keuangan negara?",
  "options": [
   {
    "id": "k18-15-a",
    "label": "A",
    "text": "Karena standar akuntansi pemerintahan melarang penggunaan angka desimal"
   },
   {
    "id": "k18-15-b",
    "label": "B",
    "text": "Karena angka kerugian akan digunakan sebagai dasar tuntutan pidana dan penetapan uang pengganti di pengadilan yang menuntut kepastian hukum (beyond reasonable doubt)"
   },
   {
    "id": "k18-15-c",
    "label": "C",
    "text": "Karena penyidik tidak dapat membaca tabel penghitungan yang kompleks"
   },
   {
    "id": "k18-15-d",
    "label": "D",
    "text": "Karena asumsi hanya boleh digunakan pada audit kinerja"
   }
  ]
 },
 {
  "id": "k18-16",
  "competency": "k18",
  "number": 16,
  "text": "Tahap akhir sebelum angka kerugian keuangan negara dituangkan ke dalam Laporan Hasil Audit Penghitungan Kerugian Keuangan Negara (LHA PKKN) adalah melakukan gelar perkara/ekspose internal dan eksternal bersama penyidik dengan tujuan untuk...",
  "options": [
   {
    "id": "k18-16-a",
    "label": "A",
    "text": "Meminta persetujuan tersangka atas besaran kerugian yang dihitung"
   },
   {
    "id": "k18-16-b",
    "label": "B",
    "text": "Memastikan keselarasan antara konstruksi hukum perbuatan melawan hukum yang dibangun penyidik dengan metodologi serta bukti penghitungan kerugian auditor"
   },
   {
    "id": "k18-16-c",
    "label": "C",
    "text": "Menentukan besaran pembagian aset rampasan untuk tim audit"
   },
   {
    "id": "k18-16-d",
    "label": "D",
    "text": "Mengubah temuan audit agar sesuai dengan target kinerja instansi penyidik"
   }
  ]
 },
 {
  "id": "k20-01",
  "competency": "k20",
  "number": 1,
  "text": "Tujuan utama penyusunan Kertas Kerja Audit (KKA) dalam penugasan penghitungan kerugian keuangan negara adalah...",
  "options": [
   {
    "id": "k20-01-a",
    "label": "A",
    "text": "Sebagai dokumen pengganti surat perintah penyidikan dari aparat penegak hukum"
   },
   {
    "id": "k20-01-b",
    "label": "B",
    "text": "Menyediakan dokumentasi yang sistematis, lengkap, dan kompeten sebagai dasar penyusunan laporan serta pembuktian di pengadilan"
   },
   {
    "id": "k20-01-c",
    "label": "C",
    "text": "Menyimpan catatan pribadi auditor yang bersifat rahasia dan tidak boleh direviu"
   },
   {
    "id": "k20-01-d",
    "label": "D",
    "text": "Memenuhi syarat administratif pencairan anggaran perjalanan dinas tim audit"
   }
  ]
 },
 {
  "id": "k20-02",
  "competency": "k20",
  "number": 2,
  "text": "Dalam KKA Penghitungan Kerugian Keuangan, prinsip 'Self-Contained' (lengkap dengan sendirinya) memiliki makna bahwa...",
  "options": [
   {
    "id": "k20-02-a",
    "label": "A",
    "text": "KKA hanya boleh disusun oleh satu orang auditor dari awal hingga akhir"
   },
   {
    "id": "k20-02-b",
    "label": "B",
    "text": "KKA harus memuat seluruh informasi, sumber data, rumus, dan simpulan secara jelas sehingga reviewer atau pihak lain dapat memahaminya tanpa harus bertanya langsung kepada penyusunnya"
   },
   {
    "id": "k20-02-c",
    "label": "C",
    "text": "KKA tidak perlu melampirkan salinan dokumen bukti transaksi pihak ketiga"
   },
   {
    "id": "k20-02-d",
    "label": "D",
    "text": "KKA disimpan secara terpisah dari berkas perkara utama"
   }
  ]
 },
 {
  "id": "k20-03",
  "competency": "k20",
  "number": 3,
  "text": "Fungsi pemberian indeks dan referensi silang (cross-referencing) pada KKA Penghitungan Kerugian Keuangan adalah untuk...",
  "options": [
   {
    "id": "k20-03-a",
    "label": "A",
    "text": "Mempercantik tampilan visual dokumen saat dicetak"
   },
   {
    "id": "k20-03-b",
    "label": "B",
    "text": "Menghubungkan secara cepat dan akurat antara angka pada ikhtisar utama (lead schedule) dengan rincian perhitungan dan bukti pendukungnya"
   },
   {
    "id": "k20-03-c",
    "label": "C",
    "text": "Menyamarkan identitas pihak-pihak yang terlibat dalam transaksi"
   },
   {
    "id": "k20-03-d",
    "label": "D",
    "text": "Membatasi akses penyidik terhadap dokumen tertentu"
   }
  ]
 },
 {
  "id": "k20-04",
  "competency": "k20",
  "number": 4,
  "text": "Simbol audit (tickmarks) yang dicantumkan pada KKA wajib disertai dengan legenda/keterangan yang jelas karena...",
  "options": [
   {
    "id": "k20-04-a",
    "label": "A",
    "text": "Setiap auditor memiliki standar simbol yang berbeda-beda sehingga perlu dijelaskan prosedur pengujian yang telah dilakukan pada angka tersebut"
   },
   {
    "id": "k20-04-b",
    "label": "B",
    "text": "Tickmarks berfungsi sebagai tanda tangan digital resmi instansi"
   },
   {
    "id": "k20-04-c",
    "label": "C",
    "text": "Simbol tersebut menggantikan fungsi berita acara klarifikasi saksi"
   },
   {
    "id": "k20-04-d",
    "label": "D",
    "text": "Tanpa tickmarks, dokumen tidak dapat dipindai (scan) ke dalam arsip elektronik"
   }
  ]
 },
 {
  "id": "k20-05",
  "competency": "k20",
  "number": 5,
  "text": "Dalam konteks pembuktian hukum, pendokumentasian rantai penguasaan bukti (Chain of Custody) di dalam KKA bertujuan untuk membuktikan...",
  "options": [
   {
    "id": "k20-05-a",
    "label": "A",
    "text": "Bahwa bukti tersebut diperoleh melalui pembelian langsung dari tersangka"
   },
   {
    "id": "k20-05-b",
    "label": "B",
    "text": "Integritas, keaslian, dan kronologi perpindahan dokumen bukti sejak diterima hingga dianalisis agar tidak diragukan keabsahannya di persidangan"
   },
   {
    "id": "k20-05-c",
    "label": "C",
    "text": "Bahwa seluruh dokumen asli telah dimusnahkan setelah difotokopi"
   },
   {
    "id": "k20-05-d",
    "label": "D",
    "text": "Besaran biaya penggandaan dokumen selama masa audit"
   }
  ]
 },
 {
  "id": "k20-06",
  "competency": "k20",
  "number": 6,
  "text": "Susunan hierarki KKA Penghitungan Kerugian Keuangan yang tepat dari tingkat paling ringkas ke tingkat paling rinci adalah...",
  "options": [
   {
    "id": "k20-06-a",
    "label": "A",
    "text": "Bukti Pendukung -> Supporting Schedule -> Lead Schedule -> Ikhtisar Laporan"
   },
   {
    "id": "k20-06-b",
    "label": "B",
    "text": "Lead Schedule (Ikhtisar Utama) -> Supporting Schedule (Skedul Pendukung) -> Dokumen Sumber/Bukti Audit"
   },
   {
    "id": "k20-06-c",
    "label": "C",
    "text": "Dokumen Sumber -> Lead Schedule -> Program Kerja Audit -> Surat Tugas"
   },
   {
    "id": "k20-06-d",
    "label": "D",
    "text": "Supporting Schedule -> Berita Acara Ekspose -> Lead Schedule -> Bukti Kas"
   }
  ]
 },
 {
  "id": "k20-07",
  "competency": "k20",
  "number": 7,
  "text": "Ketika auditor membuat skedul perhitungan selisih kemahalan harga (mark-up) menggunakan perangkat lunak pengolah angka (spreadsheet), hal wajib yang harus didokumentasikan dalam KKA adalah...",
  "options": [
   {
    "id": "k20-07-a",
    "label": "A",
    "text": "Riwayat pembaruan sistem operasi komputer yang digunakan"
   },
   {
    "id": "k20-07-b",
    "label": "B",
    "text": "Formula/rumus perhitungan yang transparan, asumsi dasar (jika ada), serta sumber data setiap variabel angka"
   },
   {
    "id": "k20-07-c",
    "label": "C",
    "text": "Daftar merek perangkat keras milik tim audit"
   },
   {
    "id": "k20-07-d",
    "label": "D",
    "text": "Waktu mulai dan selesai mengetik setiap sel tabel"
   }
  ]
 },
 {
  "id": "k20-08",
  "competency": "k20",
  "number": 8,
  "text": "Bukti audit yang dilampirkan dalam KKA Penghitungan Kerugian Keuangan sebaiknya berupa salinan yang telah dilegalisasi (fotokopi sesuai asli) oleh pejabat berwenang/penyidik, sedangkan dokumen asli umumnya...",
  "options": [
   {
    "id": "k20-08-a",
    "label": "A",
    "text": "Dibuang setelah proses penyusunan KKA selesai"
   },
   {
    "id": "k20-08-b",
    "label": "B",
    "text": "Dikuasai oleh penyidik sebagai barang bukti perkara untuk dihadirkan di persidangan"
   },
   {
    "id": "k20-08-c",
    "label": "C",
    "text": "Dikembalikan kepada tersangka untuk disimpan"
   },
   {
    "id": "k20-08-d",
    "label": "D",
    "text": "Dijilid menjadi satu dengan laporan keuangan tahunan instansi auditor"
   }
  ]
 },
 {
  "id": "k20-09",
  "competency": "k20",
  "number": 9,
  "text": "Apabila terdapat perbedaan angka antara dokumen kontrak, kuitansi pembayaran, dan mutasi rekening koran, bagaimana perlakuan yang tepat dalam KKA?",
  "options": [
   {
    "id": "k20-09-a",
    "label": "A",
    "text": "Memilih angka yang paling besar tanpa perlu mencatat perbedaannya"
   },
   {
    "id": "k20-09-b",
    "label": "B",
    "text": "Mendokumentasikan ketiga sumber tersebut secara berdampingan, melakukan rekonsiliasi/analisis penyebab selisih, dan menyimpulkan angka riil yang didukung bukti terkuat"
   },
   {
    "id": "k20-09-c",
    "label": "C",
    "text": "Menghapus dokumen yang angkanya tidak sesuai dengan kontrak"
   },
   {
    "id": "k20-09-d",
    "label": "D",
    "text": "Meminta penyidik untuk mengubah angka pada rekening koran"
   }
  ]
 },
 {
  "id": "k20-10",
  "competency": "k20",
  "number": 10,
  "text": "Berita Acara Klarifikasi/Permintaan Keterangan yang disusun oleh auditor selama proses penghitungan kerugian dimasukkan ke dalam KKA sebagai...",
  "options": [
   {
    "id": "k20-10-a",
    "label": "A",
    "text": "Bukti utama yang berdiri sendiri tanpa memerlukan bukti dokumen"
   },
   {
    "id": "k20-10-b",
    "label": "B",
    "text": "Bukti pendukung (testimonial evidence) untuk memperkuat pemahaman atas kronologi transaksi dan mengonfirmasi bukti dokumenter"
   },
   {
    "id": "k20-10-c",
    "label": "C",
    "text": "Pengganti Berita Acara Pemeriksaan (BAP) pro-justitia milik penyidik"
   },
   {
    "id": "k20-10-d",
    "label": "D",
    "text": "Dokumen rahasia yang tidak boleh diketahui oleh pengendali teknis"
   }
  ]
 },
 {
  "id": "k20-11",
  "competency": "k20",
  "number": 11,
  "text": "Salah satu kelemahan fatal yang sering ditemukan saat reviu KKA Penghitungan Kerugian Keuangan adalah 'unsupported conclusion', yaitu...",
  "options": [
   {
    "id": "k20-11-a",
    "label": "A",
    "text": "Kesimpulan penghitungan kerugian yang tidak didukung oleh bukti audit yang cukup, relevan, dan kompeten di dalam KKA"
   },
   {
    "id": "k20-11-b",
    "label": "B",
    "text": "KKA yang dicetak menggunakan ukuran kertas yang berbeda-beda"
   },
   {
    "id": "k20-11-c",
    "label": "C",
    "text": "Penggunaan tinta warna biru untuk penulisan indeks KKA"
   },
   {
    "id": "k20-11-d",
    "label": "D",
    "text": "KKA yang disusun sebelum surat tugas diterbitkan"
   }
  ]
 },
 {
  "id": "k20-12",
  "competency": "k20",
  "number": 12,
  "text": "Dalam KKA penghitungan kerugian konstruksi yang melibatkan tenaga ahli teknik, dokumen hasil pengukuran fisik dan pengujian laboratorium dari tenaga ahli tersebut diperlakukan sebagai...",
  "options": [
   {
    "id": "k20-12-a",
    "label": "A",
    "text": "Opini hukum yang mengikat majelis hakim"
   },
   {
    "id": "k20-12-b",
    "label": "B",
    "text": "KKA Pendukung (Supporting Evidence) yang terlebih dahulu dievaluasi kecukupan dan relevansinya oleh auditor sebelum dijadikan dasar perhitungan nilai"
   },
   {
    "id": "k20-12-c",
    "label": "C",
    "text": "Dokumen eksternal yang tidak perlu diberi indeks KKA"
   },
   {
    "id": "k20-12-d",
    "label": "D",
    "text": "Pengganti seluruh dokumen kontrak pengadaan"
   }
  ]
 },
 {
  "id": "k20-13",
  "competency": "k20",
  "number": 13,
  "text": "Pengamanan dan kerahasiaan KKA Penghitungan Kerugian Keuangan harus dijaga ketat karena...",
  "options": [
   {
    "id": "k20-13-a",
    "label": "A",
    "text": "KKA berisi informasi pro-justitia dan data sensitif kasus tindak pidana yang berpotensi disalahgunakan atau membocorkan strategi penyidikan jika jatuh ke pihak tidak berwenang"
   },
   {
    "id": "k20-13-b",
    "label": "B",
    "text": "KKA mengandung resep rahasia perusahaan penyedia barang"
   },
   {
    "id": "k20-13-c",
    "label": "C",
    "text": "KKA merupakan aset tetap milik instansi yang diaudit"
   },
   {
    "id": "k20-13-d",
    "label": "D",
    "text": "Agar auditor lain tidak dapat mempelajari metode audit yang digunakan"
   }
  ]
 },
 {
  "id": "k20-14",
  "competency": "k20",
  "number": 14,
  "text": "Ketika terjadi perubahan angka kerugian setelah dilakukan gelar perkara (ekspose) bersama penyidik karena adanya tambahan bukti baru, bagaimana tata cara revisi KKA yang baik?",
  "options": [
   {
    "id": "k20-14-a",
    "label": "A",
    "text": "Menghapus KKA lama secara permanen sehingga tidak ada jejak perubahan"
   },
   {
    "id": "k20-14-b",
    "label": "B",
    "text": "Membuat KKA revisi/penyesuaian dengan mencantumkan tanggal, alasan perubahan, dasar bukti baru, serta tetap menyimpan versi sebelumnya sebagai jejak reviu"
   },
   {
    "id": "k20-14-c",
    "label": "C",
    "text": "Mengubah angka akhir pada laporan tanpa mengubah rincian pada KKA"
   },
   {
    "id": "k20-14-d",
    "label": "D",
    "text": "Menolak seluruh bukti baru meskipun sah dan relevan"
   }
  ]
 },
 {
  "id": "k20-15",
  "competency": "k20",
  "number": 15,
  "text": "Dalam KKA, pengujian matematis terhadap penjumlahan ke bawah dalam suatu kolom tabel perhitungan disebut prosedur...",
  "options": [
   {
    "id": "k20-15-a",
    "label": "A",
    "text": "Cross-footing"
   },
   {
    "id": "k20-15-b",
    "label": "B",
    "text": "Footing"
   },
   {
    "id": "k20-15-c",
    "label": "C",
    "text": "Vouching"
   },
   {
    "id": "k20-15-d",
    "label": "D",
    "text": "Tracing"
   }
  ]
 },
 {
  "id": "k20-16",
  "competency": "k20",
  "number": 16,
  "text": "Siapakah pihak yang memiliki hak kepemilikan atas KKA Penghitungan Kerugian Keuangan yang disusun oleh tim auditor?",
  "options": [
   {
    "id": "k20-16-a",
    "label": "A",
    "text": "Ketua tim auditor secara pribadi"
   },
   {
    "id": "k20-16-b",
    "label": "B",
    "text": "Instansi/organisasi tempat auditor bekerja (kantor akuntan publik atau instansi auditor pemerintah)"
   },
   {
    "id": "k20-16-c",
    "label": "C",
    "text": "Tersangka atau penasihat hukumnya"
   },
   {
    "id": "k20-16-d",
    "label": "D",
    "text": "Saksi ahli yang memberikan keterangan di persidangan"
   }
  ]
 },
 {
  "id": "k25-01",
  "competency": "k25",
  "number": 1,
  "text": "Tujuan utama dilakukannya inventarisasi dan verifikasi terhadap aset yang telah disita oleh pihak berwenang adalah...",
  "options": [
   {
    "id": "k25-01-a",
    "label": "A",
    "text": "Menentukan harga jual minimum pada saat pelelangan umum"
   },
   {
    "id": "k25-01-b",
    "label": "B",
    "text": "Memastikan keberadaan fisik, identitas, jumlah, kondisi aktual, serta kesesuaian aset dengan dokumen penyitaan dan bukti kepemilikannya"
   },
   {
    "id": "k25-01-c",
    "label": "C",
    "text": "Memindahkan hak milik aset secara langsung kepada instansi pemeriksa"
   },
   {
    "id": "k25-01-d",
    "label": "D",
    "text": "Menghapus kewajiban pajak pemilik aset selama masa penyidikan"
   }
  ]
 },
 {
  "id": "k25-02",
  "competency": "k25",
  "number": 2,
  "text": "Dokumen dasar yang menjadi acuan utama bagi tim verifikator sebelum turun ke lapangan untuk memeriksa aset sitaan adalah...",
  "options": [
   {
    "id": "k25-02-a",
    "label": "A",
    "text": "Laporan keuangan tahunan perusahaan milik tersangka"
   },
   {
    "id": "k25-02-b",
    "label": "B",
    "text": "Surat Permintaan Bantuan dari Pihak Berwenang, Surat Perintah Penyitaan, dan Berita Acara Penyitaan"
   },
   {
    "id": "k25-02-c",
    "label": "C",
    "text": "Akta pendirian perusahaan penilai publik"
   },
   {
    "id": "k25-02-d",
    "label": "D",
    "text": "Daftar hadir pegawai di rumah penyimpanan benda sitaan negara"
   }
  ]
 },
 {
  "id": "k25-03",
  "competency": "k25",
  "number": 3,
  "text": "Dalam memverifikasi aset tidak bergerak berupa tanah dan bangunan yang telah disita, langkah fisik dan administratif yang wajib dilakukan meliputi...",
  "options": [
   {
    "id": "k25-03-a",
    "label": "A",
    "text": "Membongkar sebagian bangunan untuk memeriksa kualitas pondasi"
   },
   {
    "id": "k25-03-b",
    "label": "B",
    "text": "Melakukan peninjauan lokasi (cek fisik), mengukur/mencocokkan batas dan luas bidang, memverifikasi keberadaan plang sita, serta mencocokkan dengan Sertifikat (SHM/SHGB) dan PBB"
   },
   {
    "id": "k25-03-c",
    "label": "C",
    "text": "Menyewakan bangunan tersebut kepada pihak ketiga agar menghasilkan pendapatan"
   },
   {
    "id": "k25-03-d",
    "label": "D",
    "text": "Menerbitkan sertifikat hak milik baru atas nama penyidik"
   }
  ]
 },
 {
  "id": "k25-04",
  "competency": "k25",
  "number": 4,
  "text": "Apabila aset yang disita berupa logam mulia (emas batangan) atau perhiasan bernilai tinggi, prosedur verifikasi yang tepat untuk memastikan keaslian dan kadarnya adalah...",
  "options": [
   {
    "id": "k25-04-a",
    "label": "A",
    "text": "Menaksir berat dan kadarnya hanya berdasarkan penglihatan mata telanjang"
   },
   {
    "id": "k25-04-b",
    "label": "B",
    "text": "Melakukan penimbangan presisi, memeriksa nomor seri sertifikat (jika ada), serta melibatkan tenaga ahli/penaksir bersertifikat (misalnya dari Pegadaian atau Antam)"
   },
   {
    "id": "k25-04-c",
    "label": "C",
    "text": "Melebur emas tersebut untuk menguji titik leburnya"
   },
   {
    "id": "k25-04-d",
    "label": "D",
    "text": "Menyimpannya di meja kerja tim verifikator selama proses audit"
   }
  ]
 },
 {
  "id": "k25-05",
  "competency": "k25",
  "number": 5,
  "text": "Saat melakukan inventarisasi aset berupa saham atau efek yang disimpan dalam rekening efek di perusahaan sekuritas, dokumen verifikasi yang paling relevan adalah...",
  "options": [
   {
    "id": "k25-05-a",
    "label": "A",
    "text": "Bukti pembayaran tagihan listrik kantor sekuritas"
   },
   {
    "id": "k25-05-b",
    "label": "B",
    "text": "Konfirmasi tertulis dari Kustodian Sentral Efek Indonesia (KSEI) / perusahaan sekuritas dan berita acara pemblokiran rekening efek"
   },
   {
    "id": "k25-05-c",
    "label": "C",
    "text": "Kliping berita pergerakan indeks harga saham gabungan"
   },
   {
    "id": "k25-05-d",
    "label": "D",
    "text": "Kartu nama direktur utama perusahaan sekuritas"
   }
  ]
 },
 {
  "id": "k25-06",
  "competency": "k25",
  "number": 6,
  "text": "Mengapa dokumentasi visual (foto/video berpenanda waktu dan lokasi/geotagging) sangat penting saat melakukan inventarisasi fisik aset sitaan?",
  "options": [
   {
    "id": "k25-06-a",
    "label": "A",
    "text": "Sebagai bahan publikasi di media sosial instansi"
   },
   {
    "id": "k25-06-b",
    "label": "B",
    "text": "Memberikan bukti objektif mengenai kondisi fisik aset pada saat diperiksa, sehingga mencegah sengketa jika terjadi kerusakan atau penyusutan nilai di kemudian hari"
   },
   {
    "id": "k25-06-c",
    "label": "C",
    "text": "Menggantikan kewajiban penandatanganan Berita Acara Pemeriksaan Fisik"
   },
   {
    "id": "k25-06-d",
    "label": "D",
    "text": "Menghitung luas tanah secara otomatis tanpa perlu alat ukur"
   }
  ]
 },
 {
  "id": "k25-07",
  "competency": "k25",
  "number": 7,
  "text": "Ketika memverifikasi aset bergerak berupa alat berat (seperti ekskavator atau dump truck) di lokasi penyimpanan, hal apa yang harus dicatat selain nomor seri rangka dan mesin?",
  "options": [
   {
    "id": "k25-07-a",
    "label": "A",
    "text": "Nama sopir yang pernah mengendarainya lima tahun lalu"
   },
   {
    "id": "k25-07-b",
    "label": "B",
    "text": "Kelengkapan komponen utama, kondisi operasional (berfungsi/rusak berat), jam kerja mesin (hour meter), dan keberadaan kunci kontak/dokumen pendukung"
   },
   {
    "id": "k25-07-c",
    "label": "C",
    "text": "Warna seragam operator alat berat"
   },
   {
    "id": "k25-07-d",
    "label": "D",
    "text": "Riwayat pelanggaran lalu lintas pemilik sebelumnya"
   }
  ]
 },
 {
  "id": "k25-08",
  "competency": "k25",
  "number": 8,
  "text": "Apa yang harus dilakukan tim verifikator apabila menemukan barang sitaan disimpan di tempat yang tidak layak (misalnya kendaraan mewah terparkir di ruang terbuka tanpa atap hingga berkarat)?",
  "options": [
   {
    "id": "k25-08-a",
    "label": "A",
    "text": "Membiarkannya saja karena pemeliharaan bukan tugas tim verifikasi"
   },
   {
    "id": "k25-08-b",
    "label": "B",
    "text": "Mencatat kondisi tempat penyimpanan dan risiko penurunan nilai/kerusakan dalam laporan hasil verifikasi serta merekomendasikan pemindahan/perawatan kepada pihak berwenang"
   },
   {
    "id": "k25-08-c",
    "label": "C",
    "text": "Membawa pulang kendaraan tersebut ke garasi pribadi anggota tim"
   },
   {
    "id": "k25-08-d",
    "label": "D",
    "text": "Menjual kendaraan tersebut secara langsung kepada penawar tertinggi"
   }
  ]
 },
 {
  "id": "k25-09",
  "competency": "k25",
  "number": 9,
  "text": "Dalam proses verifikasi dokumen kepemilikan aset sitaan, ditemukan bahwa sertifikat tanah masih atas nama pihak ketiga (bukan tersangka), namun tercantum dalam daftar sitaan. Langkah verifikasi yang tepat adalah...",
  "options": [
   {
    "id": "k25-09-a",
    "label": "A",
    "text": "Mengeluarkan tanah tersebut dari daftar verifikasi tanpa penjelasan"
   },
   {
    "id": "k25-09-b",
    "label": "B",
    "text": "Mencatat identitas pemilik terdaftar sesuai sertifikat, menelusuri riwayat peralihan hak (AJB/PPJB/kuasa menjual), dan mendokumentasikan keterkaitannya sesuai keterangan penyidik"
   },
   {
    "id": "k25-09-c",
    "label": "C",
    "text": "Mencoret nama pemilik lama pada sertifikat dengan tinta hitam"
   },
   {
    "id": "k25-09-d",
    "label": "D",
    "text": "Meminta pihak ketiga tersebut menandatangani surat pengakuan bersalah"
   }
  ]
 },
 {
  "id": "k25-10",
  "competency": "k25",
  "number": 10,
  "text": "Pihak-pihak yang idealnya hadir dan menandatangani Berita Acara Inventarisasi dan Verifikasi Fisik Aset Sitaan di lapangan adalah...",
  "options": [
   {
    "id": "k25-10-a",
    "label": "A",
    "text": "Hanya ketua tim verifikasi seorang diri"
   },
   {
    "id": "k25-10-b",
    "label": "B",
    "text": "Tim verifikator, perwakilan penyidik yang menyita, serta petugas pengelola/penjaga tempat penyimpanan barang sitaan (seperti Rupbasan)"
   },
   {
    "id": "k25-10-c",
    "label": "C",
    "text": "Seluruh anggota keluarga tersangka dan wartawan"
   },
   {
    "id": "k25-10-d",
    "label": "D",
    "text": "Hakim ketua majelis yang akan menyidangkan perkara"
   }
  ]
 },
 {
  "id": "k25-11",
  "competency": "k25",
  "number": 11,
  "text": "Verifikasi terhadap aset sitaan berupa rekening bank (saldo uang yang diblokir/disita) dilakukan dengan cara...",
  "options": [
   {
    "id": "k25-11-a",
    "label": "A",
    "text": "Menghitung uang tunai di brankas kantor cabang bank secara acak"
   },
   {
    "id": "k25-11-b",
    "label": "B",
    "text": "Meminta rekening koran resmi dan surat konfirmasi saldo terblokir per tanggal tertentu dari pihak bank melalui koordinasi dengan penyidik"
   },
   {
    "id": "k25-11-c",
    "label": "C",
    "text": "Mentransfer seluruh saldo ke rekening pribadi ketua tim audit"
   },
   {
    "id": "k25-11-d",
    "label": "D",
    "text": "Menanyakan perkiraan saldo kepada petugas keamanan bank"
   }
  ]
 },
 {
  "id": "k25-12",
  "competency": "k25",
  "number": 12,
  "text": "Jika dalam daftar aset sitaan terdapat ternak atau barang yang mudah rusak/busuk (perishable goods), informasi penting apa yang perlu ditekankan dalam hasil verifikasi?",
  "options": [
   {
    "id": "k25-12-a",
    "label": "A",
    "text": "Silsilah genetik ternak hingga sepuluh generasi ke atas"
   },
   {
    "id": "k25-12-b",
    "label": "B",
    "text": "Jumlah riil yang masih hidup/layak, kondisi kesehatan/kesegaran terkini, serta urgensi tindakan pelelangan cepat sesuai ketentuan hukum acara pidana"
   },
   {
    "id": "k25-12-c",
    "label": "C",
    "text": "Rencana bisnis peternakan untuk lima tahun mendatang"
   },
   {
    "id": "k25-12-d",
    "label": "D",
    "text": "Daftar menu pakan ternak selama satu tahun penuh"
   }
  ]
 },
 {
  "id": "k25-13",
  "competency": "k25",
  "number": 13,
  "text": "Perbedaan mendasar antara kegiatan 'inventarisasi' dan 'verifikasi' dalam konteks aset sitaan adalah...",
  "options": [
   {
    "id": "k25-13-a",
    "label": "A",
    "text": "Inventarisasi hanya dilakukan pada malam hari, sedangkan verifikasi pada siang hari"
   },
   {
    "id": "k25-13-b",
    "label": "B",
    "text": "Inventarisasi berfokus pada pencatatan dan penghitungan fisik seluruh item aset, sedangkan verifikasi berfokus pada pengujian keabsahan dokumen kepemilikan dan kesesuaiannya dengan fakta fisik"
   },
   {
    "id": "k25-13-c",
    "label": "C",
    "text": "Inventarisasi dilakukan oleh hakim, sedangkan verifikasi dilakukan oleh terdakwa"
   },
   {
    "id": "k25-13-d",
    "label": "D",
    "text": "Tidak ada perbedaan sama sekali antara kedua istilah tersebut"
   }
  ]
 },
 {
  "id": "k25-14",
  "competency": "k25",
  "number": 14,
  "text": "Apabila pada saat verifikasi lapangan ditemukan segel penyitaan pada suatu gudang aset dalam keadaan rusak atau terbuka, tindakan pertama yang wajib dilakukan tim verifikator adalah...",
  "options": [
   {
    "id": "k25-14-a",
    "label": "A",
    "text": "Langsung masuk ke dalam gudang dan merapikan barang-barang di dalamnya"
   },
   {
    "id": "k25-14-b",
    "label": "B",
    "text": "Mendokumentasikan kondisi segel yang rusak dengan foto/video sebelum masuk, segera memberitahukan kepada penyidik yang berwenang, dan mencatatnya dalam berita acara"
   },
   {
    "id": "k25-14-c",
    "label": "C",
    "text": "Memasang segel baru buatan sendiri tanpa melapor ke penyidik"
   },
   {
    "id": "k25-14-d",
    "label": "D",
    "text": "Membatalkan seluruh penugasan verifikasi secara sepihak"
   }
  ]
 },
 {
  "id": "k25-15",
  "competency": "k25",
  "number": 15,
  "text": "Dalam menguji keaslian dokumen BPKB kendaraan bermotor yang disita, verifikator dapat melakukan konfirmasi silang dengan instansi...",
  "options": [
   {
    "id": "k25-15-a",
    "label": "A",
    "text": "Badan Pertanahan Nasional (BPN)"
   },
   {
    "id": "k25-15-b",
    "label": "B",
    "text": "Kepolisian Republik Indonesia (Direktorat Lalu Lintas / Samsat)"
   },
   {
    "id": "k25-15-c",
    "label": "C",
    "text": "Kementerian Hukum dan HAM (Direktorat Jenderal AHU)"
   },
   {
    "id": "k25-15-d",
    "label": "D",
    "text": "Otoritas Jasa Keuangan (OJK)"
   }
  ]
 },
 {
  "id": "k25-16",
  "competency": "k25",
  "number": 16,
  "text": "Output utama dari pelaksanaan tugas inventarisasi dan verifikasi aset yang telah disita adalah...",
  "options": [
   {
    "id": "k25-16-a",
    "label": "A",
    "text": "Surat keputusan penetapan tersangka baru"
   },
   {
    "id": "k25-16-b",
    "label": "B",
    "text": "Berita Acara Pemeriksaan Fisik dan Laporan Hasil Inventarisasi serta Verifikasi Aset Sitaan yang memuat daftar rincian, kondisi, status dokumen, dan selisih (jika ada)"
   },
   {
    "id": "k25-16-c",
    "label": "C",
    "text": "Sertifikat kelayakan bangunan gedung"
   },
   {
    "id": "k25-16-d",
    "label": "D",
    "text": "Akta jual beli aset kepada pihak swasta"
   }
  ]
 },
 {
  "id": "k26-01",
  "competency": "k26",
  "number": 1,
  "text": "Fokus utama dari penyusunan Kertas Kerja Penelusuran Aset (Asset Tracing Working Papers) adalah...",
  "options": [
   {
    "id": "k26-01-a",
    "label": "A",
    "text": "Menghitung rasio profitabilitas perusahaan selama sepuluh tahun terakhir"
   },
   {
    "id": "k26-01-b",
    "label": "B",
    "text": "Memetakan aliran dana hasil tindak pidana (follow the money) serta mendokumentasikan bukti kepemilikan dan keberadaan aset yang teridentifikasi untuk pemulihan kerugian"
   },
   {
    "id": "k26-01-c",
    "label": "C",
    "text": "Menyusun anggaran belanja tahunan instansi penegak hukum"
   },
   {
    "id": "k26-01-d",
    "label": "D",
    "text": "Mengevaluasi kinerja pegawai bagian umum dan perlengkapan"
   }
  ]
 },
 {
  "id": "k26-02",
  "competency": "k26",
  "number": 2,
  "text": "Dalam KKA penelusuran aset, diagram aliran dana (flow of funds chart) sangat berguna untuk...",
  "options": [
   {
    "id": "k26-02-a",
    "label": "A",
    "text": "Menggantikan seluruh bukti mutasi rekening koran"
   },
   {
    "id": "k26-02-b",
    "label": "B",
    "text": "Memvisualisasikan secara ringkas dan jelas perpindahan dana dari sumber ilegal melalui berbagai rekening perantara hingga berubah bentuk menjadi aset"
   },
   {
    "id": "k26-02-c",
    "label": "C",
    "text": "Menghitung tarif pajak penghasilan badan secara otomatis"
   },
   {
    "id": "k26-02-d",
    "label": "D",
    "text": "Menentukan lokasi geografis kantor cabang bank"
   }
  ]
 },
 {
  "id": "k26-03",
  "competency": "k26",
  "number": 3,
  "text": "Ketika pelaku menggunakan nama pihak lain (keluarga, sopir, atau kerabat) untuk membeli dan mendaftarkan aset hasil kejahatan, praktik ini dalam kertas kerja penelusuran aset diidentifikasi sebagai...",
  "options": [
   {
    "id": "k26-03-a",
    "label": "A",
    "text": "Joint Venture"
   },
   {
    "id": "k26-03-b",
    "label": "B",
    "text": "Penggunaan Nominee / Beneficial Ownership (Pemilik Manfaat Sebenarnya)"
   },
   {
    "id": "k26-03-c",
    "label": "C",
    "text": "Diversifikasi Portofolio"
   },
   {
    "id": "k26-03-d",
    "label": "D",
    "text": "Penyertaan Modal Negara"
   }
  ]
 },
 {
  "id": "k26-04",
  "competency": "k26",
  "number": 4,
  "text": "Bukti apa yang paling kuat untuk didokumentasikan dalam KKA guna membuktikan bahwa suatu properti atas nama 'nominee' sebenarnya dimiliki oleh tersangka?",
  "options": [
   {
    "id": "k26-04-a",
    "label": "A",
    "text": "Keterangan lisan tetangga sekitar yang menduga-duga"
   },
   {
    "id": "k26-04-b",
    "label": "B",
    "text": "Bukti aliran pembayaran pembelian properti yang berasal dari rekening tersangka, serta dokumen penguasaan fisik/pembayaran tagihan rutin oleh tersangka"
   },
   {
    "id": "k26-04-c",
    "label": "C",
    "text": "Foto tersangka sedang melintas di depan properti tersebut"
   },
   {
    "id": "k26-04-d",
    "label": "D",
    "text": "Kesamaan daerah asal antara tersangka dan nominee"
   }
  ]
 },
 {
  "id": "k26-05",
  "competency": "k26",
  "number": 5,
  "text": "Teknik analisis mutasi rekening bank dalam KKA penelusuran aset yang bertujuan mengelompokkan transaksi masuk dan keluar berdasarkan pihak lawan transaksi dan tujuan penggunaan dana disebut...",
  "options": [
   {
    "id": "k26-05-a",
    "label": "A",
    "text": "Analisis Rasio Likuiditas"
   },
   {
    "id": "k26-05-b",
    "label": "B",
    "text": "Analisis Sumber dan Penggunaan Dana (Source and Application of Funds / Bank Account Analysis)"
   },
   {
    "id": "k26-05-c",
    "label": "C",
    "text": "Analisis Umur Piutang"
   },
   {
    "id": "k26-05-d",
    "label": "D",
    "text": "Analisis Titik Impas (Break-Even Point)"
   }
  ]
 },
 {
  "id": "k26-06",
  "competency": "k26",
  "number": 6,
  "text": "Dalam proses penelusuran aset, data dari Pusat Pelaporan dan Analisis Transaksi Keuangan (PPATK) seperti Laporan Hasil Analisis (LHA) diperlakukan dalam KKA sebagai...",
  "options": [
   {
    "id": "k26-06-a",
    "label": "A",
    "text": "Alat bukti tunggal yang langsung dapat membuktikan kesalahan terdakwa di pengadilan tanpa verifikasi lanjut"
   },
   {
    "id": "k26-06-b",
    "label": "B",
    "text": "Informasi intelijen keuangan awal yang wajib ditindaklanjuti dan diverifikasi dengan bukti primer (seperti rekening koran resmi dan akta transaksi)"
   },
   {
    "id": "k26-06-c",
    "label": "C",
    "text": "Dokumen publik yang boleh dilampirkan secara terbuka untuk umum"
   },
   {
    "id": "k26-06-d",
    "label": "D",
    "text": "Pengganti surat perintah penyitaan dari pengadilan"
   }
  ]
 },
 {
  "id": "k26-07",
  "competency": "k26",
  "number": 7,
  "text": "Saat mereviu KKA Penelusuran Aset, seorang pengendali teknis menemukan bahwa tim mencantumkan sebuah rumah mewah sebagai aset tersangka hanya berdasarkan unggahan media sosial tanpa didukung bukti sertifikat dari BPN atau akta PPAT. Reviu yang tepat adalah...",
  "options": [
   {
    "id": "k26-07-a",
    "label": "A",
    "text": "Langsung menyetujui pencantuman aset tersebut agar daftar aset terlihat banyak"
   },
   {
    "id": "k26-07-b",
    "label": "B",
    "text": "Meminta tim melengkapi bukti kepemilikan formal (konfirmasi BPN/PPAT) dan bukti aliran dana perolehannya sebelum menyimpulkan aset tersebut terkait perkara"
   },
   {
    "id": "k26-07-c",
    "label": "C",
    "text": "Menghapus seluruh KKA yang sudah dibuat tim"
   },
   {
    "id": "k26-07-d",
    "label": "D",
    "text": "Mengganti nama pemilik rumah di dalam KKA menjadi nama tersangka"
   }
  ]
 },
 {
  "id": "k26-08",
  "competency": "k26",
  "number": 8,
  "text": "Dokumen hasil penelusuran pada Direktorat Jenderal Administrasi Hukum Umum (Ditjen AHU) Kementerian Hukum dan HAM digunakan dalam KKA untuk memverifikasi...",
  "options": [
   {
    "id": "k26-08-a",
    "label": "A",
    "text": "Riwayat pembayaran pajak kendaraan bermotor"
   },
   {
    "id": "k26-08-b",
    "label": "B",
    "text": "Struktur kepemilikan saham, susunan direksi/komisaris, dan data pemilik manfaat (beneficial owner) suatu perseroan terbatas (PT)"
   },
   {
    "id": "k26-08-c",
    "label": "C",
    "text": "Status sengketa tanah adat di daerah terpencil"
   },
   {
    "id": "k26-08-d",
    "label": "D",
    "text": "Saldo tabungan valuta asing di bank luar negeri"
   }
  ]
 },
 {
  "id": "k26-09",
  "competency": "k26",
  "number": 9,
  "text": "Salah satu indikator penting dalam mereviu kelengkapan KKA Penelusuran Aset adalah pengujian 'cut-off' (pisah batas waktu), yaitu memastikan bahwa...",
  "options": [
   {
    "id": "k26-09-a",
    "label": "A",
    "text": "Aset yang ditelusuri diperoleh dalam rentang waktu yang relevan dengan terjadinya tindak pidana (tempus delicti), kecuali terdapat pencampuran dana"
   },
   {
    "id": "k26-09-b",
    "label": "B",
    "text": "Semua aset yang dibeli tersangka sejak lahir hingga dewasa wajib disita"
   },
   {
    "id": "k26-09-c",
    "label": "C",
    "text": "Penelusuran hanya dilakukan pada transaksi yang terjadi di hari kerja"
   },
   {
    "id": "k26-09-d",
    "label": "D",
    "text": "KKA hanya mencakup transaksi di bawah seratus juta rupiah"
   }
  ]
 },
 {
  "id": "k26-10",
  "competency": "k26",
  "number": 10,
  "text": "Dalam KKA penelusuran aset, pencampuran antara dana hasil tindak pidana dengan dana usaha yang sah di dalam satu rekening bank dikenal dengan istilah...",
  "options": [
   {
    "id": "k26-10-a",
    "label": "A",
    "text": "Layering"
   },
   {
    "id": "k26-10-b",
    "label": "B",
    "text": "Commingling"
   },
   {
    "id": "k26-10-c",
    "label": "C",
    "text": "Structuring"
   },
   {
    "id": "k26-10-d",
    "label": "D",
    "text": "Under-invoicing"
   }
  ]
 },
 {
  "id": "k26-11",
  "competency": "k26",
  "number": 11,
  "text": "Bagaimana cara mendokumentasikan aset berupa aset kripto (cryptocurrency) dalam KKA Penelusuran Aset?",
  "options": [
   {
    "id": "k26-11-a",
    "label": "A",
    "text": "Mencetak gambar logo koin kripto dari internet"
   },
   {
    "id": "k26-11-b",
    "label": "B",
    "text": "Mencatat alamat dompet digital (wallet address), hash transaksi (TXID), hasil penelusuran blockchain, serta konfirmasi dari pedagang fisik aset kripto (exchange) terdaftar"
   },
   {
    "id": "k26-11-c",
    "label": "C",
    "text": "Menghitung nilai kripto berdasarkan harga terendah lima tahun lalu"
   },
   {
    "id": "k26-11-d",
    "label": "D",
    "text": "Mengabaikan aset kripto karena tidak berbentuk fisik"
   }
  ]
 },
 {
  "id": "k26-12",
  "competency": "k26",
  "number": 12,
  "text": "Aspek ketelitian (accuracy) yang diperiksa saat mereviu tabel rekapitulasi aset dalam KKA mencakup...",
  "options": [
   {
    "id": "k26-12-a",
    "label": "A",
    "text": "Penggunaan jenis huruf yang artistik pada judul tabel"
   },
   {
    "id": "k26-12-b",
    "label": "B",
    "text": "Kebenaran penjumlahan estimasi nilai aset, ketepatan penulisan nomor sertifikat/identitas aset, serta konsistensi antara KKA pendukung dan ringkasan"
   },
   {
    "id": "k26-12-c",
    "label": "C",
    "text": "Banyaknya warna yang digunakan untuk menandai baris tabel"
   },
   {
    "id": "k26-12-d",
    "label": "D",
    "text": "Panjang kalimat pada setiap catatan kaki"
   }
  ]
 },
 {
  "id": "k26-13",
  "competency": "k26",
  "number": 13,
  "text": "Apabila tim penelusur menemukan aset tersangka yang berada di luar negeri, langkah dokumentasi yang tepat dalam KKA adalah...",
  "options": [
   {
    "id": "k26-13-a",
    "label": "A",
    "text": "Melakukan perjalanan dinas ke luar negeri tanpa koordinasi dengan aparat penegak hukum"
   },
   {
    "id": "k26-13-b",
    "label": "B",
    "text": "Mendokumentasikan informasi awal keberadaan aset, jalur aliran dana keluar negeri (wire transfer/SWIFT), dan merekomendasikan mekanisme Mutual Legal Assistance (MLA) kepada penyidik"
   },
   {
    "id": "k26-13-c",
    "label": "C",
    "text": "Mencoret aset luar negeri tersebut karena dianggap tidak mungkin dipulihkan"
   },
   {
    "id": "k26-13-d",
    "label": "D",
    "text": "Menghubungi otoritas pajak negara setempat secara langsung atas nama pribadi"
   }
  ]
 },
 {
  "id": "k26-14",
  "competency": "k26",
  "number": 14,
  "text": "Mengapa status pembebanan hak tanggungan (hipotek/fidusia) atas suatu aset harus dicatat secara rinci dalam KKA Penelusuran Aset?",
  "options": [
   {
    "id": "k26-14-a",
    "label": "A",
    "text": "Untuk menentukan apakah aset tersebut sedang dijaminkan kepada kreditur yang beritikad baik, yang memengaruhi eksekusi pemulihan aset"
   },
   {
    "id": "k26-14-b",
    "label": "B",
    "text": "Untuk menghitung biaya notaris pembuatan akta pendirian perusahaan"
   },
   {
    "id": "k26-14-c",
    "label": "C",
    "text": "Untuk membebaskan tersangka dari kewajiban membayar utang bank"
   },
   {
    "id": "k26-14-d",
    "label": "D",
    "text": "Agar tim audit mendapatkan komisi dari pihak bank"
   }
  ]
 },
 {
  "id": "k26-15",
  "competency": "k26",
  "number": 15,
  "text": "Prinsip kehati-hatian (due professional care) dalam mereviu KKA Penelusuran Aset mengharuskan reviewer untuk memastikan bahwa...",
  "options": [
   {
    "id": "k26-15-a",
    "label": "A",
    "text": "Tidak ada aset milik pihak ketiga yang tidak terkait perkara ikut disimpulkan sebagai aset hasil tindak pidana tanpa bukti keterkaitan"
   },
   {
    "id": "k26-15-b",
    "label": "B",
    "text": "Semua rekan bisnis tersangka otomatis ditetapkan sebagai pihak terafiliasi"
   },
   {
    "id": "k26-15-c",
    "label": "C",
    "text": "Nilai taksiran aset selalu dinaikkan agar melampaui nilai kerugian negara"
   },
   {
    "id": "k26-15-d",
    "label": "D",
    "text": "Proses reviu diselesaikan dalam waktu kurang dari sepuluh menit"
   }
  ]
 },
 {
  "id": "k26-16",
  "competency": "k26",
  "number": 16,
  "text": "Lembar reviu (review sheet / review notes) yang dibuat oleh pengendali teknis saat mereviu KKA Penelusuran Aset berfungsi untuk...",
  "options": [
   {
    "id": "k26-16-a",
    "label": "A",
    "text": "Menilai kinerja tahunan pegawai bagian keuangan"
   },
   {
    "id": "k26-16-b",
    "label": "B",
    "text": "Mencatat pertanyaan, koreksi, dan instruksi pendalaman bukti kepada tim penyusun KKA, serta mendokumentasikan tindak lanjut penyelesaiannya"
   },
   {
    "id": "k26-16-c",
    "label": "C",
    "text": "Menggantikan surat tugas penelusuran aset"
   },
   {
    "id": "k26-16-d",
    "label": "D",
    "text": "Diserahkan kepada tersangka sebagai bahan pembelaan di pengadilan"
   }
  ]
 },
 {
  "id": "k27-01",
  "competency": "k27",
  "number": 1,
  "text": "Tujuan utama penyusunan Laporan Penelusuran Aset yang diserahkan kepada aparat penegak hukum adalah...",
  "options": [
   {
    "id": "k27-01-a",
    "label": "A",
    "text": "Memberikan rekomendasi vonis pidana penjara bagi terdakwa"
   },
   {
    "id": "k27-01-b",
    "label": "B",
    "text": "Menyajikan informasi yang akurat, objektif, dan didukung bukti mengenai jenis, lokasi, status hukum, dan estimasi nilai aset guna mendukung tindakan penyitaan dan pemulihan kerugian"
   },
   {
    "id": "k27-01-c",
    "label": "C",
    "text": "Menyusun laporan keuangan konsolidasian instansi pemerintah"
   },
   {
    "id": "k27-01-d",
    "label": "D",
    "text": "Mengumumkan nama-nama tersangka kepada media massa"
   }
  ]
 },
 {
  "id": "k27-02",
  "competency": "k27",
  "number": 2,
  "text": "Karakteristik informasi yang wajib dipenuhi dalam penyusunan Laporan Penelusuran Aset meliputi...",
  "options": [
   {
    "id": "k27-02-a",
    "label": "A",
    "text": "Subjektif, spekulatif, dan menggunakan bahasa sastra"
   },
   {
    "id": "k27-02-b",
    "label": "B",
    "text": "Objektif, akurat, jelas, ringkas, lengkap, dan tepat waktu (timely)"
   },
   {
    "id": "k27-02-c",
    "label": "C",
    "text": "Panjang lebar, memuat opini pribadi, dan merahasiakan sumber bukti"
   },
   {
    "id": "k27-02-d",
    "label": "D",
    "text": "Hanya memuat aset yang bernilai di atas sepuluh miliar rupiah"
   }
  ]
 },
 {
  "id": "k27-03",
  "competency": "k27",
  "number": 3,
  "text": "Mengapa faktor ketepatan waktu (timeliness) sangat krusial dalam penyusunan dan penyampaian Laporan Penelusuran Aset?",
  "options": [
   {
    "id": "k27-03-a",
    "label": "A",
    "text": "Agar tim audit segera mendapatkan penugasan baru di kota lain"
   },
   {
    "id": "k27-03-b",
    "label": "B",
    "text": "Karena aset memiliki mobilitas tinggi dan sangat rentan dipindahtangankan, dijual, atau disembunyikan oleh pelaku jika penanganan terlambat"
   },
   {
    "id": "k27-03-c",
    "label": "C",
    "text": "Untuk mengejar batas waktu pelaporan pajak tahunan"
   },
   {
    "id": "k27-03-d",
    "label": "D",
    "text": "Agar laporan dapat dicetak sebelum akhir bulan"
   }
  ]
 },
 {
  "id": "k27-04",
  "competency": "k27",
  "number": 4,
  "text": "Dalam struktur Laporan Penelusuran Aset, bagian 'Ruang Lingkup dan Metodologi Penelusuran' berfungsi untuk menjelaskan...",
  "options": [
   {
    "id": "k27-04-a",
    "label": "A",
    "text": "Riwayat pendidikan seluruh anggota tim penelusur aset"
   },
   {
    "id": "k27-04-b",
    "label": "B",
    "text": "Batasan periode waktu transaksi yang ditelusuri, subjek/pihak yang ditelusuri, sumber data yang digunakan, serta teknik penelusuran yang diterapkan"
   },
   {
    "id": "k27-04-c",
    "label": "C",
    "text": "Daftar pasal-pasal KUHP yang dilanggar oleh tersangka"
   },
   {
    "id": "k27-04-d",
    "label": "D",
    "text": "Rincian biaya transportasi dan akomodasi tim selama penugasan"
   }
  ]
 },
 {
  "id": "k27-05",
  "competency": "k27",
  "number": 5,
  "text": "Apabila selama proses penelusuran terdapat hambatan akses data (misalnya permintaan konfirmasi kepada bank luar negeri belum mendapat balasan hingga laporan disusun), bagaimana cara menyajikannya dalam laporan?",
  "options": [
   {
    "id": "k27-05-a",
    "label": "A",
    "text": "Mengarang angka perkiraan saldo rekening tersebut agar laporan terlihat lengkap"
   },
   {
    "id": "k27-05-b",
    "label": "B",
    "text": "Mengungkapkan pembatasan ruang lingkup (scope limitation) tersebut secara jujur dan jelas dalam laporan serta merekomendasikan tindak lanjut koordinasi kepada penyidik"
   },
   {
    "id": "k27-05-c",
    "label": "C",
    "text": "Menyembunyikan fakta adanya rekening di luar negeri tersebut"
   },
   {
    "id": "k27-05-d",
    "label": "D",
    "text": "Menunda penerbitan laporan hingga sepuluh tahun ke depan"
   }
  ]
 },
 {
  "id": "k27-06",
  "competency": "k27",
  "number": 6,
  "text": "Informasi minimum yang harus disajikan untuk setiap item aset tidak bergerak (tanah/bangunan) dalam lampiran daftar aset pada Laporan Penelusuran Aset adalah...",
  "options": [
   {
    "id": "k27-06-a",
    "label": "A",
    "text": "Nama arsitek yang merancang bangunan dan warna cat dinding"
   },
   {
    "id": "k27-06-b",
    "label": "B",
    "text": "Jenis hak dan nomor sertifikat, luas tanah/bangunan, alamat/lokasi lengkap, nama pemegang hak terdaftar, estimasi nilai (NJOP/nilai pasar), serta status penguasaan/agunan"
   },
   {
    "id": "k27-06-c",
    "label": "C",
    "text": "Jumlah penghuni rumah dan daftar perabotan rumah tangga di dalamnya"
   },
   {
    "id": "k27-06-d",
    "label": "D",
    "text": "Sejarah berdirinya kelurahan tempat tanah tersebut berada"
   }
  ]
 },
 {
  "id": "k27-07",
  "competency": "k27",
  "number": 7,
  "text": "Dalam menyajikan estimasi nilai aset pada Laporan Penelusuran Aset, auditor sebaiknya mencantumkan dasar penilaian yang digunakan, seperti...",
  "options": [
   {
    "id": "k27-07-a",
    "label": "A",
    "text": "Tebakan pribadi anggota tim berdasarkan pengalaman membeli rumah"
   },
   {
    "id": "k27-07-b",
    "label": "B",
    "text": "Nilai perolehan sesuai akta transaksi (AJB), Nilai Jual Objek Pajak (NJOP), nilai pasar wajar berdasarkan data pembanding, atau hasil penilaian penilai publik (KJPP)"
   },
   {
    "id": "k27-07-c",
    "label": "C",
    "text": "Harga tertinggi yang pernah ditawarkan di media sosial tanpa verifikasi"
   },
   {
    "id": "k27-07-d",
    "label": "D",
    "text": "Nilai buku setelah disusutkan hingga nol rupiah"
   }
  ]
 },
 {
  "id": "k27-08",
  "competency": "k27",
  "number": 8,
  "text": "Ketika hasil penelusuran menunjukkan bahwa suatu aset telah dijual oleh tersangka kepada pihak ketiga yang beritikad baik sebelum penyidikan dimulai, bagaimana penyajiannya dalam laporan?",
  "options": [
   {
    "id": "k27-08-a",
    "label": "A",
    "text": "Tetap merekomendasikan penyitaan paksa terhadap aset milik pembeli beritikad baik tersebut"
   },
   {
    "id": "k27-08-b",
    "label": "B",
    "text": "Menyajikan kronologi penjualan aset tersebut dan mengalihkan fokus rekomendasi pada penelusuran uang hasil penjualan aset yang diterima oleh tersangka"
   },
   {
    "id": "k27-08-c",
    "label": "C",
    "text": "Menghapus riwayat transaksi jual beli tersebut dari laporan"
   },
   {
    "id": "k27-08-d",
    "label": "D",
    "text": "Menetapkan pembeli aset sebagai tersangka baru"
   }
  ]
 },
 {
  "id": "k27-09",
  "competency": "k27",
  "number": 9,
  "text": "Bagian 'Rekomendasi' dalam Laporan Penelusuran Aset yang ditujukan kepada penyidik umumnya berisi saran tindakan hukum seperti...",
  "options": [
   {
    "id": "k27-09-a",
    "label": "A",
    "text": "Penjatuhan hukuman maksimal kepada terdakwa di pengadilan"
   },
   {
    "id": "k27-09-b",
    "label": "B",
    "text": "Permintaan pemblokiran rekening/aset, penerbitan surat perintah penyitaan atas aset yang teridentifikasi, serta permintaan keterangan kepada pihak nominee"
   },
   {
    "id": "k27-09-c",
    "label": "C",
    "text": "Pemberhentian tidak dengan hormat terhadap atasan langsung tersangka"
   },
   {
    "id": "k27-09-d",
    "label": "D",
    "text": "Perubahan struktur organisasi instansi tempat tersangka bekerja"
   }
  ]
 },
 {
  "id": "k27-10",
  "competency": "k27",
  "number": 10,
  "text": "Penggunaan bahasa dalam Laporan Penelusuran Aset harus menghindari istilah yang bersifat menghakimi atau menyimpulkan kesalahan pidana (seperti menyebut 'uang hasil korupsi terdakwa X'), dan sebagai gantinya menggunakan frasa yang objektif seperti...",
  "options": [
   {
    "id": "k27-10-a",
    "label": "A",
    "text": "'Harta haram milik penjahat X'"
   },
   {
    "id": "k27-10-b",
    "label": "B",
    "text": "'Dana yang teridentifikasi berasal dari rekening pencairan proyek Y dan dialirkan untuk pembelian aset Z'"
   },
   {
    "id": "k27-10-c",
    "label": "C",
    "text": "'Kekayaan ilegal yang pasti dirampas negara'"
   },
   {
    "id": "k27-10-d",
    "label": "D",
    "text": "'Uang suap yang dinikmati oleh pelaku X'"
   }
  ]
 },
 {
  "id": "k27-11",
  "competency": "k27",
  "number": 11,
  "text": "Mengapa ringkasan eksekutif (Executive Summary) ditempatkan pada bagian awal Laporan Penelusuran Aset?",
  "options": [
   {
    "id": "k27-11-a",
    "label": "A",
    "text": "Untuk memperbanyak jumlah halaman laporan"
   },
   {
    "id": "k27-11-b",
    "label": "B",
    "text": "Memberikan gambaran cepat dan menyeluruh bagi pimpinan aparat penegak hukum mengenai total nilai estimasi aset yang berhasil dilacak, jenis aset utama, dan poin rekomendasi penting"
   },
   {
    "id": "k27-11-c",
    "label": "C",
    "text": "Menggantikan seluruh isi laporan utama dan lampiran"
   },
   {
    "id": "k27-11-d",
    "label": "D",
    "text": "Sebagai halaman sampul pelindung dokumen"
   }
  ]
 },
 {
  "id": "k27-12",
  "competency": "k27",
  "number": 12,
  "text": "Distribusi Laporan Penelusuran Aset bersifat sangat terbatas dan rahasia (Pro-Justitia / Rahasia Jabatan), sehingga laporan tersebut hanya boleh diserahkan kepada...",
  "options": [
   {
    "id": "k27-12-a",
    "label": "A",
    "text": "Pihak berwenang yang secara resmi meminta penugasan penelusuran aset (misalnya Penyidik Kepolisian, Kejaksaan, atau KPK)"
   },
   {
    "id": "k27-12-b",
    "label": "B",
    "text": "Penasihat hukum tersangka untuk dipelajari sebelum persidangan"
   },
   {
    "id": "k27-12-c",
    "label": "C",
    "text": "Wartawan peliput berita hukum dan kriminal"
   },
   {
    "id": "k27-12-d",
    "label": "D",
    "text": "Lembaga swadaya masyarakat dan akademisi"
   }
  ]
 },
 {
  "id": "k27-13",
  "competency": "k27",
  "number": 13,
  "text": "Apabila setelah laporan final diterbitkan ditemukan informasi aset baru yang signifikan dan masih terkait dengan perkara yang sama, mekanisme pelaporan yang tepat adalah...",
  "options": [
   {
    "id": "k27-13-a",
    "label": "A",
    "text": "Mengabaikan informasi baru tersebut karena laporan sudah ditutup"
   },
   {
    "id": "k27-13-b",
    "label": "B",
    "text": "Menerbitkan Laporan Penelusuran Aset Tambahan / Susulan (Addendum/Supplementary Report) yang merujuk pada laporan sebelumnya"
   },
   {
    "id": "k27-13-c",
    "label": "C",
    "text": "Meminta penyidik mengembalikan laporan lama untuk dihancurkan"
   },
   {
    "id": "k27-13-d",
    "label": "D",
    "text": "Menyampaikan informasi baru tersebut hanya melalui pesan singkat tanpa laporan tertulis"
   }
  ]
 },
 {
  "id": "k27-14",
  "competency": "k27",
  "number": 14,
  "text": "Dalam menyajikan hubungan antara pihak-pihak yang terlibat dalam skema penyembunyian aset (seperti tersangka, perusahaan cangkang, dan nominee), lampiran laporan sebaiknya dilengkapi dengan...",
  "options": [
   {
    "id": "k27-14-a",
    "label": "A",
    "text": "Silsilah keluarga hingga lima generasi sebelumnya"
   },
   {
    "id": "k27-14-b",
    "label": "B",
    "text": "Bagan keterkaitan pihak (link analysis chart) dan tabel matriks transaksi yang merujuk silang ke bukti dokumen"
   },
   {
    "id": "k27-14-c",
    "label": "C",
    "text": "Daftar riwayat hidup lengkap seluruh karyawan perusahaan"
   },
   {
    "id": "k27-14-d",
    "label": "D",
    "text": "Peta wisata kota tempat perusahaan tersebut berdomisili"
   }
  ]
 },
 {
  "id": "k27-15",
  "competency": "k27",
  "number": 15,
  "text": "Sebelum Laporan Penelusuran Aset ditandatangani oleh pimpinan instansi auditor, proses pengendalian mutu terakhir yang wajib dilalui adalah...",
  "options": [
   {
    "id": "k27-15-a",
    "label": "A",
    "text": "Uji publik melalui seminar terbuka"
   },
   {
    "id": "k27-15-b",
    "label": "B",
    "text": "Reviu berjenjang (oleh ketua tim, pengendali teknis, dan pengendali mutu) untuk memastikan kesesuaian antara simpulan laporan dengan KKA dan standar pelaporan"
   },
   {
    "id": "k27-15-c",
    "label": "C",
    "text": "Permintaan persetujuan dari pihak perbankan tempat rekening tersangka berada"
   },
   {
    "id": "k27-15-d",
    "label": "D",
    "text": "Pemeriksaan tata bahasa oleh pihak percetakan"
   }
  ]
 },
 {
  "id": "k27-16",
  "competency": "k27",
  "number": 16,
  "text": "Perbedaan mendasar antara 'Laporan Hasil Audit Penghitungan Kerugian Keuangan Negara' dan 'Laporan Penelusuran Aset' terletak pada fokus utamanya, yaitu...",
  "options": [
   {
    "id": "k27-16-a",
    "label": "A",
    "text": "Laporan PKKN berfokus pada pembuktian besaran berkurangnya kekayaan negara akibat perbuatan melawan hukum, sedangkan Laporan Penelusuran Aset berfokus pada identifikasi keberadaan, kepemilikan, dan nilai aset untuk tujuan pemulihan (asset recovery)"
   },
   {
    "id": "k27-16-b",
    "label": "B",
    "text": "Laporan PKKN tidak memerlukan bukti dokumen, sedangkan Laporan Penelusuran Aset memerlukan bukti dokumen"
   },
   {
    "id": "k27-16-c",
    "label": "C",
    "text": "Laporan PKKN disusun oleh hakim, sedangkan Laporan Penelusuran Aset disusun oleh terdakwa"
   },
   {
    "id": "k27-16-d",
    "label": "D",
    "text": "Laporan PKKN hanya berlaku untuk kasus perdata, sedangkan Laporan Penelusuran Aset untuk kasus pidana"
   }
  ]
 }
];

/* ---- KUNCI JAWABAN & PEMBAHASAN (hasil analisis, perlu verifikasi) ---- */
const ANSWER_KEY = {
 "k18-01": {
  "correct": "k18-01-b",
  "explanation": "Kerugian keuangan negara harus nyata dan pasti (actual loss): jumlahnya dapat dihitung secara akurat berdasarkan bukti yang sah, bukan sekadar potensi atau prediksi.",
  "verify": false
 },
 "k18-02": {
  "correct": "k18-02-c",
  "explanation": "Membandingkan total pengeluaran kas dengan nilai pekerjaan fisik yang benar-benar terpasang adalah metode Value in Place (penilaian fisik), lazim untuk kasus kekurangan volume pekerjaan konstruksi.",
  "verify": false
 },
 "k18-03": {
  "correct": "k18-03-b",
  "explanation": "Pada kemahalan harga, kerugian = realisasi pembayaran bersih (setelah pajak) dikurangi harga wajar/pembanding yang sah. Pajak yang sudah disetor ke kas negara tidak dihitung sebagai kerugian.",
  "verify": true
 },
 "k18-04": {
  "correct": "k18-04-c",
  "explanation": "Total Loss diterapkan bila pengadaan fiktif seluruhnya atau barang/jasa sama sekali tidak dapat dimanfaatkan sesuai tujuan pengadaan.",
  "verify": false
 },
 "k18-05": {
  "correct": "k18-05-b",
  "explanation": "Pajak (PPN/PPh) yang telah disetor kembali masuk ke kas negara, sehingga dikeluarkan dari perhitungan kerugian keuangan negara.",
  "verify": false
 },
 "k18-06": {
  "correct": "k18-06-b",
  "explanation": "Kausalitas membuktikan bahwa kerugian merupakan akibat langsung dari penyimpangan/perbuatan melawan hukum, bukan faktor eksternal seperti force majeure.",
  "verify": false
 },
 "k18-07": {
  "correct": "k18-07-a",
  "explanation": "Net Worth Method dipakai ketika pelaku menyembunyikan hasil kejahatan dalam bentuk aset dan gaya hidup, dengan membandingkan kekayaan bersih sebelum dan sesudah periode kejahatan.",
  "verify": false
 },
 "k18-08": {
  "correct": "k18-08-c",
  "explanation": "Nilai kontrak Rp2,22 M sudah termasuk PPN 11%, jadi DPP Rp2,0 M; PPN Rp220 juta dan PPh 22 (1,5% x Rp2,0 M = Rp30 juta) disetor ke kas negara. Pembayaran bersih = Rp2,22 M - Rp220 juta - Rp30 juta = Rp1,97 M. Kerugian = Rp1,97 M - Rp1,2 M = Rp770 juta (konsisten dengan rumus soal 3). Opsi B (Rp800 juta) memakai DPP tanpa memotong PPh.",
  "verify": true
 },
 "k18-09": {
  "correct": "k18-09-b",
  "explanation": "Pokok kerugian kredit fiktif adalah baki debet (pokok pinjaman yang dicairkan dan tidak tertagih) dikurangi nilai agunan sah yang dapat dieksekusi.",
  "verify": false
 },
 "k18-10": {
  "correct": "k18-10-b",
  "explanation": "Kerugian dihitung utuh sesuai perbuatan melawan hukum; pengembalian dicatat sebagai informasi pengurang beban pemulihan, bukan menghapus kerugian.",
  "verify": true
 },
 "k18-11": {
  "correct": "k18-11-b",
  "explanation": "Bukti paling kuat adalah harga riil dari pabrikan/distributor utama pada waktu yang sama, lalu harga kontrak sejenis yang sah, dan harga pasar wajar yang terverifikasi.",
  "verify": false
 },
 "k18-12": {
  "correct": "k18-12-b",
  "explanation": "Opportunity cost adalah keuntungan/penerimaan yang hilang di masa depan; umumnya bukan kerugian nyata dan pasti kecuali diatur khusus oleh kontrak/undang-undang.",
  "verify": false
 },
 "k18-13": {
  "correct": "k18-13-b",
  "explanation": "Karena bukti pertanggungjawaban fiktif, seluruh realisasi pencairan biaya perjalanan dinas yang dipertanggungjawabkan secara fiktif menjadi kerugian.",
  "verify": false
 },
 "k18-14": {
  "correct": "k18-14-b",
  "explanation": "Ahli teknis melakukan pengukuran fisik terpasang dan menguji spesifikasi material sesuai standar sebagai dasar nilai pekerjaan riil.",
  "verify": false
 },
 "k18-15": {
  "correct": "k18-15-b",
  "explanation": "Angka kerugian menjadi dasar tuntutan pidana dan uang pengganti sehingga menuntut kepastian hukum; asumsi kasar tidak dapat dipertanggungjawabkan.",
  "verify": false
 },
 "k18-16": {
  "correct": "k18-16-b",
  "explanation": "Ekspose bersama penyidik memastikan keselarasan antara konstruksi hukum perbuatan melawan hukum dan metodologi serta bukti penghitungan auditor.",
  "verify": false
 },
 "k20-01": {
  "correct": "k20-01-b",
  "explanation": "KKA menyediakan dokumentasi sistematis, lengkap, dan kompeten sebagai dasar laporan dan pembuktian di pengadilan.",
  "verify": false
 },
 "k20-02": {
  "correct": "k20-02-b",
  "explanation": "Self-contained: KKA memuat informasi, sumber data, rumus, dan simpulan secara jelas sehingga reviewer paham tanpa bertanya kepada penyusun.",
  "verify": false
 },
 "k20-03": {
  "correct": "k20-03-b",
  "explanation": "Indeks dan referensi silang menghubungkan angka di lead schedule dengan rincian perhitungan dan bukti pendukungnya.",
  "verify": false
 },
 "k20-04": {
  "correct": "k20-04-a",
  "explanation": "Setiap auditor dapat memakai simbol berbeda, sehingga legenda diperlukan untuk menjelaskan prosedur pengujian yang dilakukan pada angka tersebut.",
  "verify": false
 },
 "k20-05": {
  "correct": "k20-05-b",
  "explanation": "Chain of custody membuktikan integritas, keaslian, dan kronologi perpindahan bukti sehingga keabsahannya tidak diragukan di persidangan.",
  "verify": false
 },
 "k20-06": {
  "correct": "k20-06-b",
  "explanation": "Hierarki KKA dari ringkas ke rinci: lead schedule (ikhtisar utama), supporting schedule, lalu dokumen sumber/bukti audit.",
  "verify": false
 },
 "k20-07": {
  "correct": "k20-07-b",
  "explanation": "Skedul spreadsheet harus transparan: rumus, asumsi dasar, dan sumber data tiap variabel didokumentasikan agar dapat ditelusuri dan direviu.",
  "verify": false
 },
 "k20-08": {
  "correct": "k20-08-b",
  "explanation": "Dokumen asli umumnya dikuasai penyidik sebagai barang bukti perkara; auditor melampirkan salinan yang dilegalisasi.",
  "verify": false
 },
 "k20-09": {
  "correct": "k20-09-b",
  "explanation": "Perbedaan angka didokumentasikan berdampingan, direkonsiliasi penyebab selisihnya, lalu disimpulkan angka riil yang didukung bukti terkuat.",
  "verify": false
 },
 "k20-10": {
  "correct": "k20-10-b",
  "explanation": "Berita acara klarifikasi berfungsi sebagai bukti pendukung (testimonial) untuk menguatkan kronologi dan mengonfirmasi bukti dokumenter.",
  "verify": false
 },
 "k20-11": {
  "correct": "k20-11-a",
  "explanation": "Unsupported conclusion adalah simpulan yang tidak didukung bukti audit yang cukup, relevan, dan kompeten dalam KKA.",
  "verify": false
 },
 "k20-12": {
  "correct": "k20-12-b",
  "explanation": "Hasil pengukuran dan uji laboratorium ahli adalah supporting evidence yang harus dievaluasi kecukupan dan relevansinya oleh auditor sebelum dipakai.",
  "verify": false
 },
 "k20-13": {
  "correct": "k20-13-a",
  "explanation": "KKA memuat informasi pro-justitia dan data sensitif yang dapat disalahgunakan atau membocorkan strategi penyidikan jika jatuh ke pihak tidak berwenang.",
  "verify": false
 },
 "k20-14": {
  "correct": "k20-14-b",
  "explanation": "Revisi dilakukan dengan KKA penyesuaian yang mencantumkan tanggal, alasan, dan dasar bukti baru, serta menyimpan versi sebelumnya sebagai jejak reviu.",
  "verify": false
 },
 "k20-15": {
  "correct": "k20-15-b",
  "explanation": "Footing adalah pengujian penjumlahan vertikal (ke bawah) pada kolom; cross-footing adalah penjumlahan horizontal (ke samping).",
  "verify": false
 },
 "k20-16": {
  "correct": "k20-16-b",
  "explanation": "KKA dimiliki oleh instansi/organisasi tempat auditor bekerja, bukan oleh individu auditor.",
  "verify": false
 },
 "k25-01": {
  "correct": "k25-01-b",
  "explanation": "Tujuan inventarisasi dan verifikasi adalah memastikan keberadaan, identitas, jumlah, kondisi aktual, dan kesesuaian aset dengan dokumen penyitaan dan bukti kepemilikan.",
  "verify": false
 },
 "k25-02": {
  "correct": "k25-02-b",
  "explanation": "Acuan utama sebelum turun ke lapangan adalah surat permintaan dari pihak berwenang, surat perintah penyitaan, dan berita acara penyitaan.",
  "verify": false
 },
 "k25-03": {
  "correct": "k25-03-b",
  "explanation": "Aset tidak bergerak diverifikasi dengan cek fisik, pencocokan batas dan luas, pemeriksaan plang sita, serta pencocokan dengan sertifikat dan PBB.",
  "verify": false
 },
 "k25-04": {
  "correct": "k25-04-b",
  "explanation": "Logam mulia diverifikasi lewat penimbangan presisi, pemeriksaan sertifikat, dan penaksir bersertifikat, tanpa merusak aset.",
  "verify": false
 },
 "k25-05": {
  "correct": "k25-05-b",
  "explanation": "Efek diverifikasi lewat konfirmasi tertulis dari KSEI/perusahaan sekuritas dan berita acara pemblokiran rekening efek.",
  "verify": false
 },
 "k25-06": {
  "correct": "k25-06-b",
  "explanation": "Foto/video bertanda waktu dan lokasi menjadi bukti objektif kondisi aset saat diperiksa, mencegah sengketa bila terjadi kerusakan atau penyusutan nilai.",
  "verify": false
 },
 "k25-07": {
  "correct": "k25-07-b",
  "explanation": "Untuk alat berat dicatat kelengkapan komponen, kondisi operasional, hour meter, serta keberadaan kunci dan dokumen pendukung.",
  "verify": false
 },
 "k25-08": {
  "correct": "k25-08-b",
  "explanation": "Kondisi tempat penyimpanan dan risiko penurunan nilai dicatat dalam laporan, disertai rekomendasi pemindahan/perawatan kepada pihak berwenang.",
  "verify": false
 },
 "k25-09": {
  "correct": "k25-09-b",
  "explanation": "Verifikator mencatat pemilik terdaftar, menelusuri riwayat peralihan hak (AJB/PPJB/kuasa menjual), dan mendokumentasikan keterkaitannya sesuai keterangan penyidik.",
  "verify": false
 },
 "k25-10": {
  "correct": "k25-10-b",
  "explanation": "Berita acara idealnya ditandatangani tim verifikator, perwakilan penyidik, dan petugas pengelola tempat penyimpanan (mis. Rupbasan).",
  "verify": false
 },
 "k25-11": {
  "correct": "k25-11-b",
  "explanation": "Saldo rekening diverifikasi lewat rekening koran resmi dan surat konfirmasi saldo terblokir dari bank melalui koordinasi dengan penyidik.",
  "verify": false
 },
 "k25-12": {
  "correct": "k25-12-b",
  "explanation": "Untuk barang mudah rusak ditekankan jumlah riil yang layak, kondisi terkini, dan urgensi pelelangan cepat sesuai hukum acara pidana.",
  "verify": false
 },
 "k25-13": {
  "correct": "k25-13-b",
  "explanation": "Inventarisasi berfokus pada pencatatan dan penghitungan fisik; verifikasi menguji keabsahan dokumen kepemilikan dan kesesuaiannya dengan fakta fisik.",
  "verify": false
 },
 "k25-14": {
  "correct": "k25-14-b",
  "explanation": "Segel rusak didokumentasikan lebih dulu sebelum masuk, segera dilaporkan kepada penyidik, dan dicatat dalam berita acara.",
  "verify": false
 },
 "k25-15": {
  "correct": "k25-15-b",
  "explanation": "BPKB kendaraan dikonfirmasi silang ke Polri (Ditlantas/Samsat), instansi penerbit dokumen tersebut.",
  "verify": false
 },
 "k25-16": {
  "correct": "k25-16-b",
  "explanation": "Output utama adalah berita acara pemeriksaan fisik dan laporan hasil inventarisasi serta verifikasi yang memuat rincian, kondisi, status dokumen, dan selisih.",
  "verify": false
 },
 "k26-01": {
  "correct": "k26-01-b",
  "explanation": "Penelusuran aset berfokus memetakan aliran dana hasil tindak pidana (follow the money) dan mendokumentasikan bukti kepemilikan serta keberadaan aset untuk pemulihan kerugian.",
  "verify": false
 },
 "k26-02": {
  "correct": "k26-02-b",
  "explanation": "Flow of funds chart memvisualisasikan perpindahan dana dari sumber ilegal melalui rekening perantara hingga menjadi aset.",
  "verify": false
 },
 "k26-03": {
  "correct": "k26-03-b",
  "explanation": "Penggunaan nama pihak lain untuk membeli dan mendaftarkan aset dikenal sebagai nominee / beneficial ownership (pemilik manfaat sebenarnya).",
  "verify": false
 },
 "k26-04": {
  "correct": "k26-04-b",
  "explanation": "Bukti terkuat adalah aliran pembayaran dari rekening tersangka serta penguasaan fisik atau pembayaran tagihan rutin oleh tersangka.",
  "verify": false
 },
 "k26-05": {
  "correct": "k26-05-b",
  "explanation": "Source and application of funds / bank account analysis mengelompokkan transaksi berdasarkan lawan transaksi dan tujuan penggunaan dana.",
  "verify": false
 },
 "k26-06": {
  "correct": "k26-06-b",
  "explanation": "LHA PPATK adalah informasi intelijen keuangan awal yang harus ditindaklanjuti dan diverifikasi dengan bukti primer.",
  "verify": false
 },
 "k26-07": {
  "correct": "k26-07-b",
  "explanation": "Aset dari media sosial belum cukup; reviewer meminta bukti kepemilikan formal (BPN/PPAT) dan bukti aliran dana perolehannya.",
  "verify": false
 },
 "k26-08": {
  "correct": "k26-08-b",
  "explanation": "Data Ditjen AHU memverifikasi struktur kepemilikan saham, direksi/komisaris, dan pemilik manfaat suatu PT.",
  "verify": false
 },
 "k26-09": {
  "correct": "k26-09-a",
  "explanation": "Pengujian cut-off memastikan aset yang ditelusuri berada dalam rentang waktu yang relevan dengan terjadinya tindak pidana (tempus delicti), kecuali ada pencampuran dana.",
  "verify": true
 },
 "k26-10": {
  "correct": "k26-10-b",
  "explanation": "Pencampuran dana hasil tindak pidana dengan dana usaha yang sah dalam satu rekening disebut commingling; layering adalah pemindahan berlapis, structuring adalah memecah transaksi.",
  "verify": false
 },
 "k26-11": {
  "correct": "k26-11-b",
  "explanation": "Aset kripto didokumentasikan dengan alamat wallet, hash transaksi (TXID), hasil penelusuran blockchain, dan konfirmasi dari exchange terdaftar.",
  "verify": false
 },
 "k26-12": {
  "correct": "k26-12-b",
  "explanation": "Ketelitian mencakup kebenaran penjumlahan nilai, ketepatan nomor sertifikat/identitas aset, serta konsistensi KKA pendukung dengan ringkasan.",
  "verify": false
 },
 "k26-13": {
  "correct": "k26-13-b",
  "explanation": "Untuk aset di luar negeri didokumentasikan informasi keberadaan dan jalur dana (SWIFT), lalu direkomendasikan mekanisme Mutual Legal Assistance kepada penyidik.",
  "verify": false
 },
 "k26-14": {
  "correct": "k26-14-a",
  "explanation": "Status hak tanggungan/fidusia menunjukkan apakah aset dijaminkan kepada kreditur beritikad baik, yang memengaruhi eksekusi pemulihan aset.",
  "verify": false
 },
 "k26-15": {
  "correct": "k26-15-a",
  "explanation": "Due professional care mengharuskan reviewer memastikan aset pihak ketiga yang tidak terkait perkara tidak disimpulkan sebagai hasil tindak pidana tanpa bukti keterkaitan.",
  "verify": false
 },
 "k26-16": {
  "correct": "k26-16-b",
  "explanation": "Review sheet mencatat pertanyaan, koreksi, dan instruksi pendalaman kepada penyusun KKA, serta tindak lanjut penyelesaiannya.",
  "verify": false
 },
 "k27-01": {
  "correct": "k27-01-b",
  "explanation": "Laporan menyajikan informasi akurat, objektif, dan berbukti tentang jenis, lokasi, status hukum, dan estimasi nilai aset guna mendukung penyitaan dan pemulihan kerugian.",
  "verify": false
 },
 "k27-02": {
  "correct": "k27-02-b",
  "explanation": "Informasi dalam laporan harus objektif, akurat, jelas, ringkas, lengkap, dan tepat waktu.",
  "verify": false
 },
 "k27-03": {
  "correct": "k27-03-b",
  "explanation": "Aset mudah dipindahtangankan, dijual, atau disembunyikan pelaku, sehingga ketepatan waktu sangat krusial.",
  "verify": false
 },
 "k27-04": {
  "correct": "k27-04-b",
  "explanation": "Bagian ruang lingkup dan metodologi menjelaskan periode, subjek, sumber data, dan teknik penelusuran yang digunakan.",
  "verify": false
 },
 "k27-05": {
  "correct": "k27-05-b",
  "explanation": "Hambatan akses data diungkapkan jujur sebagai pembatasan ruang lingkup disertai rekomendasi tindak lanjut; angka tidak boleh dikarang.",
  "verify": false
 },
 "k27-06": {
  "correct": "k27-06-b",
  "explanation": "Item tanah/bangunan memuat jenis hak dan nomor sertifikat, luas, lokasi, pemegang hak terdaftar, estimasi nilai, dan status penguasaan/agunan.",
  "verify": false
 },
 "k27-07": {
  "correct": "k27-07-b",
  "explanation": "Dasar penilaian dapat berupa nilai perolehan (AJB), NJOP, nilai pasar wajar berdasarkan pembanding, atau penilaian KJPP.",
  "verify": false
 },
 "k27-08": {
  "correct": "k27-08-b",
  "explanation": "Aset yang telah dijual kepada pihak ketiga beritikad baik disajikan kronologinya, dan fokus dialihkan ke penelusuran uang hasil penjualan.",
  "verify": false
 },
 "k27-09": {
  "correct": "k27-09-b",
  "explanation": "Rekomendasi kepada penyidik berupa pemblokiran rekening/aset, surat perintah penyitaan, dan permintaan keterangan kepada nominee.",
  "verify": false
 },
 "k27-10": {
  "correct": "k27-10-b",
  "explanation": "Bahasa laporan harus objektif dan tidak menghakimi, misalnya menjelaskan sumber dan aliran dana yang teridentifikasi.",
  "verify": false
 },
 "k27-11": {
  "correct": "k27-11-b",
  "explanation": "Ringkasan eksekutif memberi gambaran cepat bagi pimpinan tentang total estimasi aset, jenis aset utama, dan rekomendasi penting.",
  "verify": false
 },
 "k27-12": {
  "correct": "k27-12-a",
  "explanation": "Laporan bersifat rahasia (pro-justitia) dan hanya diserahkan kepada pihak berwenang yang secara resmi meminta penugasan.",
  "verify": false
 },
 "k27-13": {
  "correct": "k27-13-b",
  "explanation": "Informasi aset baru setelah laporan final dituangkan dalam laporan tambahan/susulan (addendum) yang merujuk laporan sebelumnya.",
  "verify": false
 },
 "k27-14": {
  "correct": "k27-14-b",
  "explanation": "Hubungan pihak dalam skema penyembunyian aset disajikan dengan bagan keterkaitan (link analysis) dan matriks transaksi yang merujuk silang ke bukti.",
  "verify": false
 },
 "k27-15": {
  "correct": "k27-15-b",
  "explanation": "Pengendalian mutu akhir berupa reviu berjenjang (ketua tim, pengendali teknis, pengendali mutu) agar simpulan sesuai KKA dan standar pelaporan.",
  "verify": false
 },
 "k27-16": {
  "correct": "k27-16-a",
  "explanation": "Laporan PKKN membuktikan besaran berkurangnya kekayaan negara; Laporan Penelusuran Aset mengidentifikasi keberadaan, kepemilikan, dan nilai aset untuk pemulihan.",
  "verify": false
 }
};
