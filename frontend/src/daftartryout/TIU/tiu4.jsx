import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "../tryout.css";
import api from "../../api/api";

// ========================================================================
// DATA SOAL — TIU PAKET 4 (100 SOAL)
// CATATAN:
// - Soal 1-70: Soal cerita / berhitung cepat.
// - Soal 71-100: Analogi gambar (kunci jawaban sesuai daftar yang diberikan).
// - Soal yang merujuk gambar menggunakan format "/tiu4/TIU4.nomor.png".
// ========================================================================

const soalTIU = [
  {
    id: 1,
    section: "TIU",
    soal: "Rata-rata usia A, B, dan C adalah 37 tahun. Jika rata-rata usia A dan B adalah 30 tahun dan rata-rata usia B dan C adalah 43 tahun maka usia B adalah ….",
    opsi: {
      A: "33,5 tahun",
      B: "35 tahun",
      C: "37 tahun",
      D: "37,3 tahun",
      E: "37,7 tahun",
    },
    jawaban: "B",
  },
  {
    id: 2,
    section: "TIU",
    soal: "Perbandingan berat badan 4 orang siswa adalah sebagai berikut. P memiliki 3 kg lebih berat daripada S, Q lebih ringan 6 kg dibandingkan R, S lebih berat 2 kg dibandingkan Q. Jika diketahui berat badan S adalah 40 kg, manakah pernyataan berikut yang paling tepat?",
    opsi: {
      A: "Berat badan P > R",
      B: "Berat badan S > R",
      C: "Berat badan R > P",
      D: "Berat badan Q > P",
      E: "Berat badan S > P",
    },
    jawaban: "C",
  },
  {
    id: 3,
    section: "TIU",
    soal: "Biaya parkir mobil satu jam pertama Rp5.000,00 dan Rp2.000,00 setiap 30 menit tambahan. Jika seseorang parkir selama 2,5 jam, biaya parkir yang harus dibayarkan adalah ….",
    opsi: {
      A: "Rp5.000,00",
      B: "Rp8.000,00",
      C: "Rp10.000,00",
      D: "Rp11.000,00",
      E: "Rp15.000,00",
    },
    jawaban: "D",
  },
  {
    id: 4,
    section: "TIU",
    soal: "Ihsan mengikuti lima kali tes matematika. Nilai empat tes pertamanya berturut-turut adalah 8, 7, 3, dan 7. Jika nilai tes terakhir Ihsan diikutkan pada data tersebut akan menghasilkan modus sama dengan rata-rata nilai maka nilai terakhir Ihsan adalah ….",
    opsi: {
      A: "6",
      B: "7",
      C: "8",
      D: "9",
      E: "10",
    },
    jawaban: "E",
  },
  {
    id: 5,
    section: "TIU",
    soal: "Diketahui median dan rata-rata berat badan 5 balita adalah sama. Setelah ditambahkan satu data berat badan balita, rata-ratanya meningkat 1 kg, sedangkan mediannya tetap. Jika 6 data berat badan tersebut diurutkan dari yang paling ringan ke yang paling berat maka selisih berat badan antara balita terakhir yang ditambahkan dan balita di urutan ke-4 adalah … kg.",
    opsi: {
      A: "4",
      B: "92",
      C: "5",
      D: "6",
      E: "132",
    },
    jawaban: "D",
  },
  {
    id: 6,
    section: "TIU",
    gambar: "/tiu4/TIU4.06.png",
    soal: "Harga saham lima perusahaan properti adalah sebagai berikut.\nNama perusahaan | Harga beli (per lembar) | Harga jual (per lembar) | Jumlah saham dimiliki\nA | 4.000 | 5.200 | 400\nB | 2.500 | 4.100 | 350\nC | 4.500 | 6.350 | 250\nD | 10.000 | 11.025 | 540\nE | 18.000 | 17.500 | 650\nBerdasarkan tabel di atas, keuntungan terbesar diperoleh oleh saham perusahaan …",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "B",
  },
  {
    id: 7,
    section: "TIU",
    gambar: "/tiu4/TIU4.07.png",
    soal: "Pada seleksi beasiswa ada 5 siswa (A, B, C, D, dan E) yang telah memenuhi kriteria pemberian beasiswa. Dari 5 orang siswa yang diseleksi, hanya 2 orang yang diberi pembebasan biaya masuk perguruan tinggi X.\nSiswa | Nilai 1 | Nilai 2 | Nilai 3\nA | 70 | 80 | 70\nB | 80 | 75 | 75\nC | 80 | 85 | 90\nD | 80 | 75 | 85\nE | 80 | 90 | 70\nBeasiswa akan diberikan pada siswa yang memiliki rata-rata nilai tertinggi. Apabila ada siswa yang memiliki nilai yang sama maka urutan nilai yang diutamakan adalah nilai 3, nilai 2, dan kemudian nilai 1. Siapakah yang paling mungkin mendapat beasiswa karena menempati peringkat 1 dan 2 berdasarkan kriteria seleksi tersebut?",
    opsi: {
      A: "A dan C",
      B: "B dan D",
      C: "C dan D",
      D: "C dan E",
      E: "D dan E",
    },
    jawaban: "C",
  },
  {
    id: 8,
    section: "TIU",
    soal: "Dari persediaan 5 ton beras seorang pedagang hanya bisa menjual maksimal 90% dari persediaannya. Bila harga beli beras 9.000 /kg, berapakah harga jual beras per kg agar ia tetap mendapat untung 15%?",
    opsi: {
      A: "Rp10.350,00",
      B: "Rp10.500,00",
      C: "Rp11.350,00",
      D: "Rp11.500,00",
      E: "Rp12.500,00",
    },
    jawaban: "D",
  },
  {
    id: 9,
    section: "TIU",
    soal: "Jati menggunakan 5/8 luas tanahnya untuk sawah. Kemudian 1/3 dari sisanya ia gunakan untuk kolam ikan dan sisanya ia jual dengan harga Rp420.000,00 per m². Jika Jati mendapat uang Rp75.600.000,00 dari penjualan itu maka berapa luas kolam ikannya?",
    opsi: {
      A: "270 m²",
      B: "240 m²",
      C: "180 m²",
      D: "150 m²",
      E: "90 m²",
    },
    jawaban: "E",
  },
  {
    id: 10,
    section: "TIU",
    soal: "Seorang peternak memiliki sejumlah sapi. Jika ia memasukkan lima ekor sapi ke dalam setiap kandang maka jumlah kandang yang dibutuhkan empat buah lebih banyak dibandingkan apabila setiap kandang diisi enam ekor sapi. Berapa banyak sapi yang dimiliki peternak tersebut?",
    opsi: {
      A: "80",
      B: "90",
      C: "100",
      D: "110",
      E: "120",
    },
    jawaban: "E",
  },
  {
    id: 11,
    section: "TIU",
    soal: "Yanti berlari dengan kecepatan 3 km/jam dan beristirahat selama 10 menit setiap 1,5 jam. Sedangkan Ela berjalan dengan kecepatan 2 km/jam tanpa beristirahat selama 3 jam. Apabila keduanya memulai dari tempat dan waktu yang sama maka jarak keduanya setelah 2,5 jam perjalanan adalah … km.",
    opsi: {
      A: "0,5",
      B: "1",
      C: "1,5",
      D: "2",
      E: "2,5",
    },
    jawaban: "D",
  },
  {
    id: 12,
    section: "TIU",
    soal: "Neti bersepeda santai dengan kecepatan 100 m/15 detik selama 5 menit dan mempercepat kayuhannya menjadi 200 m/10 detik selama 3 menit. Jika Neti mengayuh sepedanya dengan pola 3 kali lambat dan 2 kali cepat sebanyak 2 kali maka total jarak yang ditempuh Neti adalah …",
    opsi: {
      A: "1.400 meter",
      B: "2.800 meter",
      C: "3.000 meter",
      D: "26,4 kilometer",
      E: "72 kilometer",
    },
    jawaban: "D",
  },
  {
    id: 13,
    section: "TIU",
    soal: "Pesawat P tinggal landas pada pukul 02.00 dan terbang dengan kecepatan konstan x km/jam. Pesawat Q tinggal landas pada pukul 03.30 dengan rute yang sama dengan P, tetapi dengan kecepatan y km/jam. Jika y lebih besar daripada x maka berapa jamkah setelah pukul 03.30 pesawat Q akan menyusul pesawat P?",
    opsi: {
      A: "1,5 x jam",
      B: "3/2 y jam",
      C: "3/2 (y − x) jam",
      D: "3/2 (9y − x) jam",
      E: "3x / 2(y − x) jam",
    },
    jawaban: "E",
  },
  {
    id: 14,
    section: "TIU",
    soal: "Nilai rata-rata ujian suatu kelas adalah 75. Jika nilai rata-rata siswa putri dan siswa putra di kelas tersebut berturut-turut adalah 77 dan 74,5 maka perbandingan jumlah siswa putri dan putra adalah ….",
    opsi: {
      A: "1 : 3",
      B: "1 : 4",
      C: "3 : 1",
      D: "3 : 4",
      E: "4 : 1",
    },
    jawaban: "B",
  },
  {
    id: 15,
    section: "TIU",
    soal: "Uang Satin Rp20.000,00 lebih banyak daripada uang Tata ditambah dua kali uang Unang. Uang Satin, Tata, dan Unang adalah Rp100.000,00. Uang Tata lebih banyak dari uang Unang dengan selisih uang Tata dan Unang adalah Rp10.000,00. Uang Satin adalah ….",
    opsi: {
      A: "Rp22.000,00",
      B: "Rp33.000,00",
      C: "Rp51.000,00",
      D: "Rp66.000,00",
      E: "Rp67.000,00",
    },
    jawaban: "D",
  },
  {
    id: 16,
    section: "TIU",
    soal: "Pada sebuah instansi akan mengadakan pelatihan guna meningkatkan keahlian pegawainya. Pelatihan yang dilaksanakan antara lain pelatihan pemrograman Java dan Python. Dari 780 pegawai, 220 pegawai memilih pemrograman Python, 90 memilih kedua pemrograman, dan 24 orang tidak memilih. Jika satu kelas memuat maksimal 40 peserta pelatihan, berapa kelas yang harus disediakan untuk mata kuliah tambahan pemrograman Java?",
    opsi: {
      A: "5",
      B: "8",
      C: "10",
      D: "11",
      E: "16",
    },
    jawaban: "E",
  },
  {
    id: 17,
    section: "TIU",
    soal: "Dari 10.000 peserta tes CPNS Kabupaten Banyumas, 3.900 di antaranya memilih instansi dinas PU. Di antara peserta yang memilih dinas PU ini 1.100 peserta juga memilih instansi dinas pertanian. Jika ternyata 3.200 peserta tidak memilih instansi dinas PU dan dinas pertanian maka berapa persen peserta yang memilih dinas pertanian saja di antara 10.000 orang tersebut …",
    opsi: {
      A: "11%",
      B: "29%",
      C: "39%",
      D: "40%",
      E: "50%",
    },
    jawaban: "D",
  },
  {
    id: 18,
    section: "TIU",
    soal: "Sebuah kaleng berisi penuh beratnya 660 gram. Ketika kaleng tersebut hanya terisi setengah, beratnya 420 gram. Jika kaleng yang telah kosong dapat dijual ke pemulung seharga Rp5 per gram. Berapa harga jual kaleng tersebut adalah …",
    opsi: {
      A: "Rp600,00",
      B: "Rp900,00",
      C: "Rp1.200,00",
      D: "Rp1.650,00",
      E: "Rp1.800,00",
    },
    jawaban: "B",
  },
  {
    id: 19,
    section: "TIU",
    soal: "Kolil membuat 780 ml sirop yang ia tuangkan ke dalam setengah jumlah botol miliknya. Jika masing-masing botol berisi 80 ml sirop dan sirop Kolil bersisa 60 ml maka berapa jumlah botol Kolil seluruhnya?",
    opsi: {
      A: "4",
      B: "8",
      C: "9",
      D: "16",
      E: "18",
    },
    jawaban: "E",
  },
  {
    id: 20,
    section: "TIU",
    soal: "10% dari suatu bilangan sama dengan 20% dari bilangan lainnya. Jika jumlah kedua bilangan tersebut sama dengan 45 maka selisih kedua bilangan tersebut adalah …",
    opsi: {
      A: "3",
      B: "5",
      C: "6",
      D: "15",
      E: "10",
    },
    jawaban: "D",
  },
  {
    id: 21,
    section: "TIU",
    soal: "Surya akan memasukkan kotak sereal yang berukuran 6 cm × 5 cm × 7 cm ke dalam kardus berukuran 28 cm × 24 cm × 60 cm. Berapa jumlah kotak sereal yang dapat dimasukkan ke dalam kardus tersebut?",
    opsi: {
      A: "128",
      B: "144",
      C: "192",
      D: "210",
      E: "216",
    },
    jawaban: "C",
  },
  {
    id: 22,
    section: "TIU",
    soal: "Sebuah tumpeng berbentuk kerucut. Berapakah penambahan volume tumpeng jika tingginya ditambahkan menjadi tiga kali tinggi tumpeng semula?",
    opsi: {
      A: "Sepertiga kali",
      B: "Dua per tiga kali",
      C: "Dua kali",
      D: "Tiga kali",
      E: "Tiga per empat kali",
    },
    jawaban: "D",
  },
  {
    id: 23,
    section: "TIU",
    gambar: "/tiu4/TIU4.23.png",
    soal: "Diketahui persegi panjang ABCD. Jika panjang BE = panjang EF = panjang FC = 5 cm dan panjang DG = panjang GH = panjang HC = 3 cm maka luas daerah yang diarsir hitam adalah … cm².",
    opsi: {
      A: "22,5",
      B: "45",
      C: "60",
      D: "67,5",
      E: "90",
    },
    jawaban: "D",
  },
  {
    id: 24,
    section: "TIU",
    gambar: "/tiu4/TIU4.24.png",
    soal: "Jika tiga lingkaran berjari-jari 1 disusun seperti pada gambar di bawah ini maka luas daerah yang diarsir hitam pada gambar di bawah ini adalah ….",
    opsi: {
      A: "𝝅/2 − √3",
      B: "√3 + 𝝅/2",
      C: "π − √3",
      D: "√3 − 𝝅/2",
      E: "2 − 𝝅/2",
    },
    jawaban: "D",
  },
  {
    id: 25,
    section: "TIU",
    soal: "Segitiga ABC sama kaki, yaitu AB = AC. Segitiga tersebut memiliki keliling 32. Jika panjang garis tinggi dari A adalah 8 maka panjang AC adalah ….",
    opsi: {
      A: "10",
      B: "11 1/3",
      C: "12",
      D: "13 1/3",
      E: "20",
    },
    jawaban: "A",
  },
  {
    id: 26,
    section: "TIU",
    soal: "Yoga memperoleh hadiah uang dari ayahnya. Jika sepertiganya untuk membeli mainan dan setengah dari sisanya untuk membeli buku maka diperoleh sisa Rp50.000. Banyak uang yang diterima Yoga adalah ….",
    opsi: {
      A: "Rp120.000,00",
      B: "Rp150.000,00",
      C: "Rp100.000,00",
      D: "Rp160.000,00",
      E: "Rp180.000,00",
    },
    jawaban: "B",
  },
  {
    id: 27,
    section: "TIU",
    soal: "Dalam kegiatan kerja bakti. Jika dikerjakan oleh 24 orang maka selesai dalam waktu 4 jam. Jika banyaknya yang datang adalah 36 orang maka banyaknya waktu yang diperlukan adalah …",
    opsi: {
      A: "1 jam 30 menit",
      B: "1 jam 50 menit",
      C: "2 jam 40 menit",
      D: "2 jam 45 menit",
      E: "3 jam 20 menit",
    },
    jawaban: "C",
  },
  {
    id: 28,
    section: "TIU",
    soal: "Seutas tali dipotong menjadi dua bagian dengan bagian yang panjang adalah 1,5 kali bagian yang pendek. Jika bagian yang panjang adalah 18 m maka panjang tali sebelum dipotong adalah ….",
    opsi: {
      A: "27 m",
      B: "30 m",
      C: "33 m",
      D: "36 m",
      E: "39 m",
    },
    jawaban: "B",
  },
  {
    id: 29,
    section: "TIU",
    soal: "Diketahui data: 228, 229, 226, 227, 233, 232, 231, 234, 230. Rata-rata data tersebut adalah …",
    opsi: {
      A: "232",
      B: "229",
      C: "230",
      D: "233",
      E: "231",
    },
    jawaban: "C",
  },
  {
    id: 30,
    section: "TIU",
    soal: "Rata-rata penjualan kebab dalam 13 hari adalah 50. Pada hari ke-14 penjualan kebab adalah 64 maka rata-rata penjualan dalam 14 hari adalah …",
    opsi: {
      A: "49",
      B: "50",
      C: "51",
      D: "52",
      E: "57",
    },
    jawaban: "C",
  },
  {
    id: 31,
    section: "TIU",
    soal: "Dalam kegiatan kerja bakti, 20 orang membawa cangkul, 40 orang membawa arit, 10 orang membawa cangkul dan arit. Jika banyaknya orang yang tidak membawa keduanya 15 orang maka banyaknya orang yang ikut kerja bakti adalah ….",
    opsi: {
      A: "55",
      B: "65",
      C: "70",
      D: "75",
      E: "85",
    },
    jawaban: "B",
  },
  {
    id: 32,
    section: "TIU",
    soal: "Dalam kegiatan pramuka, sebanyak 50 siswa membawa tongkat dan 65 siswa membawa tali. Jika banyaknya peserta adalah 90 dan tidak ada yang tidak membawa salah satu dari keduanya maka banyaknya peserta yang membawa tongkat dan tali adalah ….",
    opsi: {
      A: "25 peserta",
      B: "26 peserta",
      C: "30 peserta",
      D: "35 peserta",
      E: "38 peserta",
    },
    jawaban: "A",
  },
  {
    id: 33,
    section: "TIU",
    soal: "Nilai rata-rata siswa putra adalah 78 dan nilai rata-rata siswa putri adalah 70. Jika nilai rata-rata siswa dalam kelas adalah 73 maka perbandingan banyaknya siswa putra dengan siswa putri adalah …",
    opsi: {
      A: "3 : 5",
      B: "3 : 4",
      C: "4 : 5",
      D: "5 : 3",
      E: "5 : 6",
    },
    jawaban: "A",
  },
  {
    id: 34,
    section: "TIU",
    soal: "Rata-rata tinggi badan pada suatu kelompok siswa yang terdiri atas 5 orang adalah 155 cm dan setelah anggota kelompok bertambah satu orang, rata-rata tinggi badan menjadi 156 cm. Tinggi badan siswa yang terakhir masuk ke kelompok tersebut adalah…",
    opsi: {
      A: "1,60 m",
      B: "1,61 m",
      C: "1,56 m",
      D: "1,57 m",
      E: "1,58 m",
    },
    jawaban: "B",
  },
  {
    id: 35,
    section: "TIU",
    soal: "Terdapat pakan 45 kg yang dapat dihabiskan oleh 120 ekor ayam dalam 1 hari. Jika ditambahkan ayam sebanyak 160 ekor, berapakah pakan yang harus ditambah dalam 3 hari?",
    opsi: {
      A: "60 kg",
      B: "45 kg",
      C: "135 kg",
      D: "120 kg",
      E: "180 kg",
    },
    jawaban: "C",
  },
  {
    id: 36,
    section: "TIU",
    soal: "Perbandingan uang Soim dan Galih adalah 3 : 5. Jika jumlah uang mereka adalah Rp720.000,00, selisih uang Soim dan Galih adalah ….",
    opsi: {
      A: "Rp90.000,00",
      B: "Rp100.000,00",
      C: "Rp120.000,00",
      D: "Rp150.000,00",
      E: "Rp180.000,00",
    },
    jawaban: "E",
  },
  {
    id: 37,
    section: "TIU",
    soal: "Dalam suatu kelas terdapat 60 siswa. Banyaknya yang gemar sepakbola ada 40 siswa, yang gemar bulu tangkis ada 29 siswa. Jika yang gemar keduanya ada 23 siswa maka banyaknya siswa yang tidak gemar keduanya adalah ….",
    opsi: {
      A: "10",
      B: "14",
      C: "16",
      D: "18",
      E: "20",
    },
    jawaban: "B",
  },
  {
    id: 38,
    section: "TIU",
    soal: "Ada 8 orang yang akan duduk di meja melingkar. Banyaknya cara duduk mereka adalah ….",
    opsi: {
      A: "49 cara",
      B: "120 cara",
      C: "343 cara",
      D: "720 cara",
      E: "840 cara",
    },
    jawaban: "D",
  },
  {
    id: 39,
    section: "TIU",
    soal: "Sebotol sirop dapat dibuat 120 gelas minuman jika dilarutkan dalam air dengan perbandingan 1 bagian sirop untuk 5 bagian air. Berapa gelas minuman yang diperoleh dari sebotol sirup jika perbandingan larutannya 1 bagian sirop untuk 4 bagian air?",
    opsi: {
      A: "100 gelas",
      B: "120 gelas",
      C: "96 gelas",
      D: "105 gelas",
      E: "90 gelas",
    },
    jawaban: "A",
  },
  {
    id: 40,
    section: "TIU",
    soal: "Umur B tiga kali umur A, sedangkan umur C 6 tahun lebih muda dari umur B. Jika rata-rata umur A, B, dan C adalah sama dengan umur C − 8, berapakah jumlah umur B dan C?",
    opsi: {
      A: "36",
      B: "40",
      C: "44",
      D: "48",
      E: "102",
    },
    jawaban: "D",
  },
  {
    id: 41,
    section: "TIU",
    soal: "Suatu kaleng tabung dengan diameter 28 cm dan tinggi 60 cm. Pewangi tersebut akan dituangkan ke dalam botol-botol kecil berbentuk silinder dengan diameter 7 cm dan tingginya 10 cm. Banyak botol kecil yang diperlukan untuk menampung pewangi tersebut adalah …",
    opsi: {
      A: "90 botol",
      B: "96 botol",
      C: "100 botol",
      D: "108 botol",
      E: "112 botol",
    },
    jawaban: "B",
  },
  {
    id: 42,
    section: "TIU",
    gambar: "/tiu4/TIU4.42.png",
    soal: "Perhatikan gambar di bawah ini! Diketahui diameter alas tabung adalah 21 cm dan tinggi tabung 20 cm. Volume tabung di luar kerucut adalah …",
    opsi: {
      A: "4.760 cm³",
      B: "4.620 cm³",
      C: "4.540 cm³",
      D: "4.440 cm³",
      E: "4.320 cm³",
    },
    jawaban: "B",
  },
  {
    id: 43,
    section: "TIU",
    gambar: "/tiu4/TIU4.43.png",
    soal: "Perhatikan gambar di bawah ini!\nVolume daerah yang diarsir adalah …",
    opsi: {
      A: "7.880 liter",
      B: "8.360 liter",
      C: "8.880 liter",
      D: "9.240 liter",
      E: "10.240 liter",
    },
    jawaban: "D",
  },
  {
    id: 44,
    section: "TIU",
    soal: "Dodi akan membuat kotak berbentuk balok dengan perbandingan panjang : lebar : tinggi = 4 : 2 : 3. Jika panjang kotak 12 cm maka luas seluruh permukaan kotak adalah …",
    opsi: {
      A: "468 cm²",
      B: "516 cm²",
      C: "576 cm²",
      D: "624 cm²",
      E: "688 cm²",
    },
    jawaban: "A",
  },
  {
    id: 45,
    section: "TIU",
    soal: "Sebuah tempat air berbentuk balok dibuat model berukuran 8 cm × 6 cm × 2 cm menggunakan skala 1 : 100. Volume tempat air tersebut adalah …",
    opsi: {
      A: "9.600 liter",
      B: "960.000 liter",
      C: "96 liter",
      D: "960 liter",
      E: "96.000 liter",
    },
    jawaban: "E",
  },
  {
    id: 46,
    section: "TIU",
    soal: "Panjang, lebar, dan tinggi balok berturut-turut adalah 15 cm, 10 cm, 5 cm. Jika Irvan ingin membuat 10 buah kerangka balok menggunakan kawat, panjang kawat yang harus disediakan adalah ….",
    opsi: {
      A: "6 m",
      B: "8 m",
      C: "10 m",
      D: "12 m",
      E: "14 m",
    },
    jawaban: "D",
  },
  {
    id: 47,
    section: "TIU",
    soal: "Sebuah bak mandi berbentuk balok dengan ukuran 6 m × 4 m × 1 m. Jika bak tersebut dalam keadaan kosong dan akan diisi air dengan kecepatan air 40 liter/menit maka lama waktu untuk mengisi bak adalah …",
    opsi: {
      A: "10 jam",
      B: "9 jam",
      C: "7 jam",
      D: "5 jam",
      E: "4 jam",
    },
    jawaban: "A",
  },
  {
    id: 48,
    section: "TIU",
    soal: "Sebuah persegi panjang memiliki luas 128 cm² dengan panjang : lebar = 2 : 1. Keliling persegi panjang tersebut adalah…",
    opsi: {
      A: "32 cm",
      B: "36 cm",
      C: "48 cm",
      D: "24 cm",
      E: "30 cm",
    },
    jawaban: "C",
  },
  {
    id: 49,
    section: "TIU",
    soal: "Pada segitiga PQR, bila diketahui perbandingan sisi-sisinya adalah p : q : r = 5 : 3 : 7 dan kelilingnya 120 cm maka panjang PR adalah…",
    opsi: {
      A: "48 cm",
      B: "40 cm",
      C: "32 cm",
      D: "28 cm",
      E: "24 cm",
    },
    jawaban: "E",
  },
  {
    id: 50,
    section: "TIU",
    soal: "Sebuah segitiga siku-siku memiliki luas 60 cm². Diketahui panjang salah satu sisi penyikunya adalah 8 cm. Kelilingnya adalah …",
    opsi: {
      A: "40 cm",
      B: "48 cm",
      C: "54 cm",
      D: "64 cm",
      E: "80 cm",
    },
    jawaban: "A",
  },
  {
    id: 51,
    section: "TIU",
    gambar: "/tiu4/TIU4.51.png",
    soal: "Sudut-sudut segitiga pada gambar di bawah ini berada di pusat lingkaran-lingkaran yang diameternya sama. Jika keliling segitiga sama dengan 48 cm maka keliling setiap lingkaran adalah ….",
    opsi: {
      A: "16π cm",
      B: "14π cm",
      C: "13π cm",
      D: "12π cm",
      E: "11π cm",
    },
    jawaban: "A",
  },
  {
    id: 52,
    section: "TIU",
    gambar: "/tiu4/TIU4.52.png",
    soal: "Perbandingan luas daerah yang berwarna abu-abu terhadap luas persegi dalam gambar ini adalah ….",
    opsi: {
      A: "5 : 16",
      B: "6 : 16",
      C: "8 : 16",
      D: "10 : 16",
      E: "12 : 16",
    },
    jawaban: "C",
  },
  {
    id: 53,
    section: "TIU",
    gambar: "/tiu4/TIU4.53.png",
    soal: "Dalam segitiga ABC berikut ini, urutan sisi-sisi dari yang terpanjang adalah ….",
    opsi: {
      A: "BC, AB, AC",
      B: "AC, BC, AB",
      C: "AB, BC, AC",
      D: "AC, AB, BC",
      E: "BC, AC, AB",
    },
    jawaban: "E",
  },
  {
    id: 54,
    section: "TIU",
    gambar: "/tiu4/TIU4.54.png",
    soal: "Jika luas persegi yang tidak berwarna gelap sama dengan 8 cm² maka luas daerah yang berwarna gelap adalah ….",
    opsi: {
      A: "(π − 8) cm²",
      B: "(4π − 8) cm²",
      C: "(3π − 8) cm²",
      D: "(π − 3) cm²",
      E: "(4π − 3) cm²",
    },
    jawaban: "B",
  },
  {
    id: 55,
    section: "TIU",
    gambar: "/tiu4/TIU4.55.png",
    soal: "Jika PQ sejajar RS maka nilai x adalah ….",
    opsi: {
      A: "76°",
      B: "86°",
      C: "90°",
      D: "92°",
      E: "94°",
    },
    jawaban: "E",
  },
  {
    id: 56,
    section: "TIU",
    gambar: "/tiu4/TIU4.56.png",
    soal: "Luas daerah yang berwarna gelap pada gambar di bawah ini adalah ….",
    opsi: {
      A: "256 cm²",
      B: "225 cm²",
      C: "305 cm²",
      D: "207 cm²",
      E: "248 cm²",
    },
    jawaban: "A",
  },
  {
    id: 57,
    section: "TIU",
    gambar: "/tiu4/TIU4.57.png",
    soal: "Jika setiap sel memiliki sisi yang sama maka perbandingan keliling bidang yang berwarna gelap dengan keliling bidang ABCD adalah ….",
    opsi: {
      A: "5 : 3",
      B: "3 : 2",
      C: "4 : 3",
      D: "5 : 4",
      E: "1 : 1",
    },
    jawaban: "E",
  },
  {
    id: 58,
    section: "TIU",
    gambar: "/tiu4/TIU4.58.png",
    soal: "Jika CD = √50 cm dan AC tegak lurus AB maka panjang AB adalah ….",
    opsi: {
      A: "20 cm",
      B: "19 cm",
      C: "18 cm",
      D: "17 cm",
      E: "16 cm",
    },
    jawaban: "A",
  },
  {
    id: 59,
    section: "TIU",
    gambar: "/tiu4/TIU4.59.png",
    soal: "Jika AB sejajar CD maka nilai y − x adalah ….",
    opsi: {
      A: "49",
      B: "48",
      C: "57",
      D: "78",
      E: "119",
    },
    jawaban: "B",
  },
  {
    id: 60,
    section: "TIU",
    gambar: "/tiu4/TIU4.60.png",
    soal: "Selisih luas kedua bidang yang diarsih adalah ….",
    opsi: {
      A: "100",
      B: "110",
      C: "150",
      D: "200",
      E: "160",
    },
    jawaban: "A",
  },
  {
    id: 61,
    section: "TIU",
    soal: "Pada suatu permainan diperlukan beberapa pasangan anak laki-laki dan anak perempuan. Jika diketahui 8/11 dari 220 anak perempuan tidak mengikuti permainan, dan 2/3 dari 180 anak laki-laki juga tidak mengikuti permainan maka persentase anak perempuan dan laki-laki yang mengikuti permainan adalah …",
    opsi: {
      A: "10%",
      B: "15%",
      C: "20%",
      D: "30%",
      E: "40%",
    },
    jawaban: "D",
  },
  {
    id: 62,
    section: "TIU",
    soal: "Umur Rahmi 3/7 kali umur ayahnya. Umur ibunya 6/7 kali umur ayahnya. Jika umur Rahmi 21 tahun maka umur ibunya adalah …",
    opsi: {
      A: "36 tahun",
      B: "42 tahun",
      C: "45 tahun",
      D: "49 tahun",
      E: "54 tahun",
    },
    jawaban: "B",
  },
  {
    id: 63,
    section: "TIU",
    soal: "Diketahui dosis pemberian suatu obat sebanding dengan berat badan pasien. Jika dosis untuk pasien dengan berat badan 60 kg adalah 15 mg obat maka dosis yang diberikan kepada pasien dengan berat badan 50 kg adalah …",
    opsi: {
      A: "6 mg",
      B: "8 mg",
      C: "18 mg",
      D: "14 mg",
      E: "12,5 mg",
    },
    jawaban: "E",
  },
  {
    id: 64,
    section: "TIU",
    soal: "Rendi mempunyai permen sebanyak 3 kali banyaknya permen yang dimiliki oleh Sule. Sule mempunyai permen 12 lebih sedikit dari Teguh. Teguh mempunyai permen 4 lebih banyak dari Rendi. Perbandingan banyaknya permen yang dimiliki oleh Rendi, Sule, dan Teguh adalah …",
    opsi: {
      A: "3 : 6 : 2",
      B: "6 : 2 : 4",
      C: "3 : 1 : 4",
      D: "1 : 3 : 4",
      E: "1 : 2 : 4",
    },
    jawaban: "C",
  },
  {
    id: 65,
    section: "TIU",
    soal: "Suatu kotak berisi sejumlah kelereng. Alex mengambil sepertiga dari kelereng di kotak, dan seperempat sisanya diambil oleh Bogi. Jika Cahya mengambil ¾ dari kelereng sisa di kotak, kemudian menaruh kembali 4 kelereng, sisa kelereng dalam kotak adalah 10. Kelereng semula adalah …",
    opsi: {
      A: "12",
      B: "18",
      C: "24",
      D: "30",
      E: "48",
    },
    jawaban: "E",
  },
  {
    id: 66,
    section: "TIU",
    soal: "Lima tahun yang lalu jumlah usia dua orang bersaudara adalah 26 tahun, sedangkan sekarang perbandingan yang tua dan muda adalah 3 : 1. Sembilan tahun kemudian, perbandingan yang tua dan muda adalah ….",
    opsi: {
      A: "3 : 1",
      B: "2 : 1",
      C: "3 : 2",
      D: "4 : 3",
      E: "5 : 4",
    },
    jawaban: "B",
  },
  {
    id: 67,
    section: "TIU",
    soal: "Diketahui barisan: 2, 5, 8, 11, … Jumlah 10 suku pertama barisan tersebut adalah …",
    opsi: {
      A: "155",
      B: "166",
      C: "175",
      D: "196",
      E: "200",
    },
    jawaban: "A",
  },
  {
    id: 68,
    section: "TIU",
    soal: "Suatu ameba membelah 2 kali setiap 20 menit. Jika semula terdapat 50 ameba, banyaknya ameba setelah 2 jam adalah …",
    opsi: {
      A: "3.200",
      B: "1.600",
      C: "1.000",
      D: "800",
      E: "640",
    },
    jawaban: "A",
  },
  {
    id: 69,
    section: "TIU",
    soal: "Anang menabung di bank dengan tabungan bulan pertama 50.000. Tabungan bulan kedua 100.000, ketiga 150.000, dan seterusnya dengan setiap bulan bertambah tetap. Banyak tabungan Anang setelah 12 bulan adalah ….",
    opsi: {
      A: "Rp2.000.000,00",
      B: "Rp2.700.000,00",
      C: "Rp3.000.000,00",
      D: "Rp3.500.000,00",
      E: "Rp3.900.000,00",
    },
    jawaban: "E",
  },
  {
    id: 70,
    section: "TIU",
    soal: "Jumlah 10 suku pertama dari deret: 1, 2, 4, 8, … adalah …",
    opsi: {
      A: "512",
      B: "1.023",
      C: "1.024",
      D: "2.047",
      E: "2.048",
    },
    jawaban: "B",
  },
  {
    id: 71,
    section: "TIU",
    gambar: "/tiu4/TIU4.71.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "B",
  },
  {
    id: 72,
    section: "TIU",
    gambar: "/tiu4/TIU4.72.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "E",
  },
  {
    id: 73,
    section: "TIU",
    gambar: "/tiu4/TIU4.73.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "B",
  },
  {
    id: 74,
    section: "TIU",
    gambar: "/tiu4/TIU4.74.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "A",
  },
  {
    id: 75,
    section: "TIU",
    gambar: "/tiu4/TIU4.75.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "C",
  },
  {
    id: 76,
    section: "TIU",
    gambar: "/tiu4/TIU4.76.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "B",
  },
  {
    id: 77,
    section: "TIU",
    gambar: "/tiu4/TIU4.77.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "E",
  },
  {
    id: 78,
    section: "TIU",
    gambar: "/tiu4/TIU4.78.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "C",
  },
  {
    id: 79,
    section: "TIU",
    gambar: "/tiu4/TIU4.79.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "C",
  },
  {
    id: 80,
    section: "TIU",
    gambar: "/tiu4/TIU4.80.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "C",
  },
  {
    id: 81,
    section: "TIU",
    gambar: "/tiu4/TIU4.81.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "E",
  },
  {
    id: 82,
    section: "TIU",
    gambar: "/tiu4/TIU4.82.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "B",
  },
  {
    id: 83,
    section: "TIU",
    gambar: "/tiu4/TIU4.83.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "E",
  },
  {
    id: 84,
    section: "TIU",
    gambar: "/tiu4/TIU4.84.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "B",
  },
  {
    id: 85,
    section: "TIU",
    gambar: "/tiu4/TIU4.85.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "D",
  },
  {
    id: 86,
    section: "TIU",
    gambar: "/tiu4/TIU4.86.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "D",
  },
  {
    id: 87,
    section: "TIU",
    gambar: "/tiu4/TIU4.87.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "C",
  },
  {
    id: 88,
    section: "TIU",
    gambar: "/tiu4/TIU4.88.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "E",
  },
  {
    id: 89,
    section: "TIU",
    gambar: "/tiu4/TIU4.89.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "D",
  },
  {
    id: 90,
    section: "TIU",
    gambar: "/tiu4/TIU4.90.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "C",
  },
  {
    id: 91,
    section: "TIU",
    gambar: "/tiu4/TIU4.91.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "C",
  },
  {
    id: 92,
    section: "TIU",
    gambar: "/tiu4/TIU4.92.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "D",
  },
  {
    id: 93,
    section: "TIU",
    gambar: "/tiu4/TIU4.93.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "E",
  },
  {
    id: 94,
    section: "TIU",
    gambar: "/tiu4/TIU4.94.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "B",
  },
  {
    id: 95,
    section: "TIU",
    gambar: "/tiu4/TIU4.95.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "A",
  },
  {
    id: 96,
    section: "TIU",
    gambar: "/tiu4/TIU4.96.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "E",
  },
  {
    id: 97,
    section: "TIU",
    gambar: "/tiu4/TIU4.97.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "D",
  },
  {
    id: 98,
    section: "TIU",
    gambar: "/tiu4/TIU4.98.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "A",
  },
  {
    id: 99,
    section: "TIU",
    gambar: "/tiu4/TIU4.99.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "B",
  },
  {
    id: 100,
    section: "TIU",
    gambar: "/tiu4/TIU4.100.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi analogi gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "C",
  },
];

// --- Gabungkan soal (hanya TIU) ---
const soalData = [...soalTIU];

// ==================== PENGACAKAN (FISHER-YATES) ====================
const shuffleArray = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

// ========================================================================
// KONFIGURASI
// ========================================================================
const DURASI_MENIT = 110;
const JUMLAH_TIU = soalTIU.length;

const PASSING_GRADE = { TIU: 70 };

const SECTION_LABEL = {
  TIU: "Tes Inteligensia Umum",
};

// ==================== IDENTITAS PAKET TRYOUT ====================
const TRYOUT_ID = "TIU4";

const buildLegacyKeys = (uid) => [
  `tryout_answers_${uid}`,
  `tryout_time_left_${uid}`,
  `tryout_current_index_${uid}`,
  `tryout_is_finished_${uid}`,
];

const TIU4 = () => {
  const navigate = useNavigate();

  const [userId] = useState(() => sessionStorage.getItem("userId"));

  const STORAGE_KEYS = useMemo(
    () => ({
      ANSWERS: `tryout_${TRYOUT_ID}_${DURASI_MENIT}m_answers_${userId}`,
      TIME_LEFT: `tryout_${TRYOUT_ID}_${DURASI_MENIT}m_time_left_${userId}`,
      CURRENT_INDEX: `tryout_${TRYOUT_ID}_${DURASI_MENIT}m_current_index_${userId}`,
      IS_FINISHED: `tryout_${TRYOUT_ID}_${DURASI_MENIT}m_is_finished_${userId}`,
      ORDER: `tryout_${TRYOUT_ID}_${DURASI_MENIT}m_order_${userId}`,
    }),
    [userId, DURASI_MENIT],
  );

  useEffect(() => {
    if (!userId) return;
    buildLegacyKeys(userId).forEach((key) => {
      localStorage.removeItem(key);
    });
  }, [userId]);

  const getInitialAnswers = () => {
    const saved = localStorage.getItem(STORAGE_KEYS.ANSWERS);
    return saved ? JSON.parse(saved) : {};
  };

  const getInitialTimeLeft = () => {
    const saved = localStorage.getItem(STORAGE_KEYS.TIME_LEFT);
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (parsed > 0 && parsed <= DURASI_MENIT * 60) {
        return parsed;
      }
    }
    return DURASI_MENIT * 60;
  };

  const getInitialIndex = () => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_INDEX);
    return saved ? parseInt(saved, 10) : 0;
  };

  const getInitialIsFinished = () => {
    const saved = localStorage.getItem(STORAGE_KEYS.IS_FINISHED);
    return saved ? JSON.parse(saved) : false;
  };

  const getInitialOrder = () => {
    const saved = localStorage.getItem(STORAGE_KEYS.ORDER);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (
          Array.isArray(parsed) &&
          parsed.length === soalData.length &&
          new Set(parsed).size === parsed.length &&
          parsed.every((id) => soalData.some((s) => s.id === id))
        ) {
          return parsed;
        }
      } catch {}
    }
    const urutanBaru = shuffleArray(soalData).map((s) => s.id);
    localStorage.setItem(STORAGE_KEYS.ORDER, JSON.stringify(urutanBaru));
    return urutanBaru;
  };

  const [currentIndex, setCurrentIndex] = useState(getInitialIndex);
  const [answers, setAnswers] = useState(getInitialAnswers);
  const [timeLeft, setTimeLeft] = useState(getInitialTimeLeft);
  const [isFinished, setIsFinished] = useState(getInitialIsFinished);
  const [showConfirm, setShowConfirm] = useState(false);

  const [panelOpen, setPanelOpen] = useState(
    () => typeof window === "undefined" || window.innerWidth >= 1024,
  );

  const [order] = useState(getInitialOrder);

  const soalTeracak = useMemo(
    () => order.map((id) => soalData.find((s) => s.id === id)),
    [order],
  );

  const totalSoal = soalTeracak.length;
  const currentSoal = soalTeracak[currentIndex];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ANSWERS, JSON.stringify(answers));
  }, [answers, STORAGE_KEYS]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_INDEX, currentIndex.toString());
  }, [currentIndex, STORAGE_KEYS]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TIME_LEFT, timeLeft.toString());
  }, [timeLeft, STORAGE_KEYS]);

  useEffect(() => {
    if (isFinished) {
      localStorage.setItem(
        STORAGE_KEYS.IS_FINISHED,
        JSON.stringify(isFinished),
      );
    }
  }, [isFinished, STORAGE_KEYS]);

  useEffect(() => {
    if (isFinished) return;

    if (timeLeft <= 0) {
      handleFinish();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;
        localStorage.setItem(STORAGE_KEYS.TIME_LEFT, newTime.toString());
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isFinished]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleSelectAnswer = (opsi) => {
    setAnswers((prev) => ({
      ...prev,
      [currentSoal.id]: opsi,
    }));
  };

  const goToQuestion = (index) => setCurrentIndex(index);

  const handleNext = () => {
    if (currentIndex < totalSoal - 1) setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  const hitungSkor = useCallback(() => {
    let tiuBenar = 0;
    soalTIU.forEach((soal) => {
      if (answers[soal.id] === soal.jawaban) tiuBenar += 1;
    });
    const tiuSalahKosong = JUMLAH_TIU - tiuBenar;
    const tiuNilai = tiuBenar * 1;

    const nilaiMaksTIU = JUMLAH_TIU * 1;
    const totalNilai = tiuNilai;
    const totalNilaiMaks = nilaiMaksTIU;

    return {
      tiu: {
        benar: tiuBenar,
        salahKosong: tiuSalahKosong,
        nilai: tiuNilai,
        maks: nilaiMaksTIU,
      },
      total: totalNilai,
      totalMaks: totalNilaiMaks,
    };
  }, [answers]);

  const clearTryoutStorage = () => {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  };

  const handleFinish = async () => {
    try {
      const hasil = hitungSkor();

      const payload = {
        user_id: userId,
        jenis_tryout: "TIU Paket 4",
        total_nilai: hasil.total,
        durasi: Math.round((DURASI_MENIT * 60 - timeLeft) / 60),
        detail: [
          {
            kategori: "TIU",
            benar: hasil.tiu.benar,
            salah: hasil.tiu.salahKosong,
            terjawab: null,
            nilai: hasil.tiu.nilai,
          },
        ],
      };

      await api.post("/hasil-tryout", payload);
      console.log(payload);

      setIsFinished(true);
      setShowConfirm(false);

      localStorage.removeItem(STORAGE_KEYS.ANSWERS);
      localStorage.removeItem(STORAGE_KEYS.TIME_LEFT);
      localStorage.removeItem(STORAGE_KEYS.CURRENT_INDEX);
      localStorage.removeItem(STORAGE_KEYS.ORDER);
    } catch (error) {
      console.log(error);
      alert("Gagal menyimpan hasil tryout");
    }
  };

  const jumlahTerjawab = Object.keys(answers).length;

  if (isFinished) {
    const hasil = hitungSkor();
    const lulusTIU = hasil.tiu.nilai >= PASSING_GRADE.TIU;
    const lulusSemua = lulusTIU;

    return (
      <div className="tryout-container tryout-hasil">
        <div className="hasil-card">
          <h2>Hasil Try Out TIU</h2>

          <div className="nilai-total-box">
            <div className="nilai-besar">{hasil.total}</div>
            <p className="nilai-label">
              Total Nilai (dari maksimal {hasil.totalMaks})
            </p>
          </div>

          <div className="hasil-section-card">
            <h4>TIU</h4>
            <p className="section-nilai">{hasil.tiu.nilai}</p>
            <p className="section-sub">
              Benar {hasil.tiu.benar} dari {JUMLAH_TIU} soal
            </p>
            <p className="section-sub">
              Passing grade: {PASSING_GRADE.TIU}{" "}
              <span className={lulusTIU ? "status-lulus" : "status-belum"}>
                {lulusTIU ? "Tercapai" : "Belum tercapai"}
              </span>
            </p>
          </div>

          <p className={`status-akhir ${lulusSemua ? "lulus" : "belum"}`}>
            {lulusSemua
              ? "Selamat! Nilai kamu memenuhi passing grade TIU."
              : "Nilai kamu belum memenuhi passing grade TIU. Terus berlatih!"}
          </p>

          <div className="hasil-actions">
            <button className="btn btn-outline" onClick={() => navigate("/")}>
              Kembali ke Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tryout-container">
      <div className="tryout-header">
        <button
          className="panel-toggle"
          onClick={() => setPanelOpen((v) => !v)}
          title={panelOpen ? "Tutup panel nomor" : "Buka panel nomor"}
          aria-label={panelOpen ? "Tutup panel nomor" : "Buka panel nomor"}
        >
          {panelOpen ? "✕" : "☰"}
        </button>
        <div>
          <h2>Try Out TIU</h2>
          <span className={`badge badge-${currentSoal.section.toLowerCase()}`}>
            {currentSoal.section} — {SECTION_LABEL[currentSoal.section]}
          </span>
        </div>
        <div className={`timer ${timeLeft < 300 ? "timer-warning" : ""}`}>
          ⏱ {formatTime(timeLeft)}
        </div>
      </div>

      <div className={`tryout-body1 ${panelOpen ? "with-panel" : "no-panel"}`}>
        <div className={`nomor-panel ${panelOpen ? "" : "panel-hidden"}`}>
          <p className="nomor-panel-title">
            Terjawab: {jumlahTerjawab}/{totalSoal}
            <button
              className="panel-close"
              onClick={() => setPanelOpen(false)}
              title="Tutup panel nomor"
              aria-label="Tutup panel nomor"
            >
              ✕
            </button>
          </p>

          <div className="nomor-grid">
            {soalTeracak.map((soal, i) => (
              <button
                key={soal.id}
                className={`nomor-btn ${i === currentIndex ? "active" : ""} ${answers[soal.id] ? "terjawab" : ""}`}
                onClick={() => goToQuestion(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            className="btn btn-selesai"
            onClick={() => setShowConfirm(true)}
          >
            Selesai Try Out
          </button>
        </div>

        <div className="soal-panel">
          <p className="soal-nomor">
            Soal {currentIndex + 1} dari {totalSoal} ({currentSoal.section})
          </p>
          <div className="soal-teks">
            {Array.isArray(currentSoal.soal) ? (
              currentSoal.soal.map((item, index) => <p key={index}>{item}</p>)
            ) : (
              <p>{currentSoal.soal}</p>
            )}

            {currentSoal.gambar &&
              (Array.isArray(currentSoal.gambar) ? (
                currentSoal.gambar.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Soal ${currentSoal.id}`}
                    className="gambar-soal"
                  />
                ))
              ) : (
                <img
                  src={currentSoal.gambar}
                  alt={`Soal ${currentSoal.id}`}
                  className="gambar-soal"
                />
              ))}
          </div>
          <div className="opsi-list">
            {Object.entries(currentSoal.opsi).map(([key, value]) => (
              <label
                key={key}
                className={`opsi-item ${answers[currentSoal.id] === key ? "selected" : ""}`}
              >
                <input
                  type="radio"
                  name={`soal-${currentSoal.id}`}
                  value={key}
                  checked={answers[currentSoal.id] === key}
                  onChange={() => handleSelectAnswer(key)}
                />
                <span className="opsi-label">{key}</span>
                <span className="opsi-teks">{value}</span>
              </label>
            ))}
          </div>

          <div className="soal-actions">
            <button
              className="btn btn-outline"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              ← Sebelumnya
            </button>

            <button
              className="btn btn-primary"
              onClick={handleNext}
              disabled={currentIndex === totalSoal - 1}
            >
              Selanjutnya →
            </button>
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Selesaikan Try Out?</h3>
            <p>
              Kamu sudah menjawab {jumlahTerjawab} dari {totalSoal} soal.
              {jumlahTerjawab < totalSoal &&
                ` Masih ada ${totalSoal - jumlahTerjawab} soal yang belum dijawab.`}
            </p>
            <div className="modal-actions">
              <button
                className="btn btn-outline"
                onClick={() => setShowConfirm(false)}
              >
                Batal
              </button>
              <button className="btn btn-primary" onClick={handleFinish}>
                Ya, Selesaikan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TIU4;
