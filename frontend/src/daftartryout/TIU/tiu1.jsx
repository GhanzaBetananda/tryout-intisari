import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "../tryout.css";
import api from "../../api/api";

// ========================================================================
// DATA SOAL — TIU (HANYA TIU, 100 SOAL, WAKTU 45 MENIT)
// CATATAN:
// - 50 soal analogi + 50 soal logika/silogisme berdasarkan daftar yang diberikan.
// - Kunci jawaban disesuaikan dengan daftar soal.
// ========================================================================

const soalTIU = [
  // --- Analogi (1-50) ---
  {
    id: 1,
    section: "TIU",
    soal: "Reptilia : Kadal = ... : ...",
    opsi: {
      A: "Mamalia : Ayam",
      B: "Ular : Reptilia",
      C: "Aves : Bebek",
      D: "Menyusui : Mamalia",
      E: "Telur : Ayam",
    },
    jawaban: "C",
  },
  {
    id: 2,
    section: "TIU",
    soal: "Lumpia : Semarang = ... : ...",
    opsi: {
      A: "Sop Konro : Manado",
      B: "Surabaya : Rujak Cingur",
      C: "Gudeg : Solo",
      D: "Mendoan : Palembang",
      E: "Dodol : Garut",
    },
    jawaban: "C",
  },
  {
    id: 3,
    section: "TIU",
    soal: "Pontianak : Kalimantan Barat = ... : ...",
    opsi: {
      A: "Kendari : Sulawesi Tenggara",
      B: "Banyuwangi : Jawa Timur",
      C: "Cirebon : Jawa Barat",
      D: "Banjarmasin : Kalimantan Timur",
      E: "Surakarta : Solo",
    },
    jawaban: "A",
  },
  {
    id: 4,
    section: "TIU",
    soal: "Anemometer : Angin = ... : ...",
    opsi: {
      A: "Mistar : Meter",
      B: "Dinamometer : Gaya",
      C: "Neraca : Dacin",
      D: "Termometer : Cuaca",
      E: "Barometer : Hujan",
    },
    jawaban: "B",
  },
  {
    id: 5,
    section: "TIU",
    soal: "Energi : Kalori = ... : ...",
    opsi: {
      A: "Tegangan : Volt",
      B: "Berat : Massa",
      C: "Listrik : Arus",
      D: "Usaha : Newton",
      E: "Mistar : Panjang",
    },
    jawaban: "A",
  },
  {
    id: 6,
    section: "TIU",
    soal: "Rel : Kereta Api = ... : ...",
    opsi: {
      A: "Garasi : Mobil",
      B: "Bandara : Pesawat",
      C: "Pelabuhan : Kapal Laut",
      D: "Jalan Raya : Truk",
      E: "Lapangan : Helikopter",
    },
    jawaban: "C",
  },
  {
    id: 7,
    section: "TIU",
    soal: "Hanggar : Pesawat = ... : ...",
    opsi: {
      A: "Rel : Kereta Api",
      B: "Terminal : Bus",
      C: "Garasi : Mobil",
      D: "Jalan Raya : Truk",
      E: "Nakhoda : Kapal Laut",
    },
    jawaban: "C",
  },
  {
    id: 8,
    section: "TIU",
    soal: "Topi : Kepala = ... : ...",
    opsi: {
      A: "Pintu : Kamar",
      B: "Atap : Rumah",
      C: "Sepatu : Kaos Kaki",
      D: "Gelang : Tangan",
      E: "Tikar : Lantai",
    },
    jawaban: "D",
  },
  {
    id: 9,
    section: "TIU",
    soal: "Diabetes : Gula = ... : ...",
    opsi: {
      A: "Anemia : Daging",
      B: "TBC : Batuk",
      C: "Stroke : Kolesterol",
      D: "Astigmatisme : Mata",
      E: "Gondok : Kelenjar",
    },
    jawaban: "C",
  },
  {
    id: 10,
    section: "TIU",
    soal: "Katak : Bertelur = ... : ...",
    opsi: {
      A: "Elang : Terbang",
      B: "Ular : Melata",
      C: "Kanguru : Kantung",
      D: "Lumba-Lumba : Beranak",
      E: "Ayam : Menetas",
    },
    jawaban: "A",
  },
  {
    id: 11,
    section: "TIU",
    soal: "Taj Mahal : India = ... : ...",
    opsi: {
      A: "Eiffel : Roma",
      B: "Piramida : Arab",
      C: "Patung Liberty : Inggris",
      D: "Sfinks : Inggris",
      E: "Borobudur : Indonesia",
    },
    jawaban: "E",
  },
  {
    id: 12,
    section: "TIU",
    soal: "Zoologi : Hewan = ... : ...",
    opsi: {
      A: "Etnologi : Bangsa",
      B: "Antropologi : Bangsa",
      C: "Histologi : Sejarah",
      D: "Antrologi : Manusia",
      E: "Demografi : Jiwa",
    },
    jawaban: "E",
  },
  {
    id: 13,
    section: "TIU",
    soal: "Aljabar : Matematika = ... : ...",
    opsi: {
      A: "PH : Fisika",
      B: "Fisiologi : Biologi",
      C: "Hambatan : Kimia",
      D: "Jagat Raya : Astrologi",
      E: "Listrik Magnet : Kimia",
    },
    jawaban: "B",
  },
  {
    id: 14,
    section: "TIU",
    soal: "Alami : Artifisial = ... : ...",
    opsi: {
      A: "Daratan : Lautan",
      B: "Bintang : Bersinar",
      C: "Nabati : Tumbuhan",
      D: "Energi : Gerak",
      E: "Daratan : Pegunungan",
    },
    jawaban: "A",
  },
  {
    id: 15,
    section: "TIU",
    soal: "Mawar : Duri = ... : ...",
    opsi: {
      A: "Bunglon : Mimikri",
      B: "Teratai : Mengapung",
      C: "Pisang : Bergetah",
      D: "Kelapa : Tunas",
      E: "Ayam : Bertelur",
    },
    jawaban: "C",
  },
  {
    id: 16,
    section: "TIU",
    soal: "Seudati : Aceh = ... : ...",
    opsi: {
      A: "Gambyong : Bengkulu",
      B: "Piring : Bali",
      C: "Lilin : Aceh",
      D: "Monong : Sumatera Utara",
      E: "Jepin Lembut : Kalimantan Barat",
    },
    jawaban: "E",
  },
  {
    id: 17,
    section: "TIU",
    soal: "Mineral : Sayur dan Buah = ... : ...",
    opsi: {
      A: "Nabati : Lemak",
      B: "Energi : Karbohidrat",
      C: "Protein : Ikan Asin",
      D: "Lemak : Tempe",
      E: "Hewani : Protein",
    },
    jawaban: "C",
  },
  {
    id: 18,
    section: "TIU",
    soal: "Kesultanan : Sultan = ... : ...",
    opsi: {
      A: "Monarki : Presiden",
      B: "Republik : Raja",
      C: "Malaysia : Presiden",
      D: "Inggris : Ratu",
      E: "Republik : Presiden",
    },
    jawaban: "E",
  },
  {
    id: 19,
    section: "TIU",
    soal: "Dokter : Diagnosis = ... : ...",
    opsi: {
      A: "Pedagogik : Sekolah",
      B: "Guru : Mendidik",
      C: "Astronot : Tata Surya",
      D: "Polisi : PNS",
      E: "Apoteker : Apotek",
    },
    jawaban: "B",
  },
  {
    id: 20,
    section: "TIU",
    soal: "Marconi : Radio = ... : ...",
    opsi: {
      A: "Singer : Mesin Jahit",
      B: "Bell : Telegraf",
      C: "Newton : Mesin Uap",
      D: "Otties : Mobil",
      E: "Currie : Kapal",
    },
    jawaban: "A",
  },
  {
    id: 21,
    section: "TIU",
    soal: "Provence : Perancis = ... : ...",
    opsi: {
      A: "Colombia : Meksiko",
      B: "Gangga : India",
      C: "Yogyakarta : Indonesia",
      D: "Kanguru : Australia",
      E: "Tulip : Belanda",
    },
    jawaban: "B",
  },
  {
    id: 22,
    section: "TIU",
    soal: "Desainer : Baju = ... : ...",
    opsi: {
      A: "Dokter : Pasien",
      B: "Guru : Murid",
      C: "Penyair : Puisi",
      D: "Polisi : Lalu Lintas",
      E: "Hakim : Terdakwa",
    },
    jawaban: "C",
  },
  {
    id: 23,
    section: "TIU",
    soal: "Ikan : Insang = ... : ...",
    opsi: {
      A: "Manusia : Jantung",
      B: "Serangga : Trakea",
      C: "Arthropoda : Paru-Paru",
      D: "Ayam : Bulu",
      E: "Burung : Tembolok",
    },
    jawaban: "B",
  },
  {
    id: 24,
    section: "TIU",
    soal: "Mengkudu : Hipertensi = ... : ...",
    opsi: {
      A: "Cabai : Diare",
      B: "Melon : Hipotensi",
      C: "Kina : Malaria",
      D: "Belimbing : Manis",
      E: "Jeruk : Asam",
    },
    jawaban: "C",
  },
  {
    id: 25,
    section: "TIU",
    soal: "Malam : Bulan = ... : ...",
    opsi: {
      A: "Hujan : Pelangi",
      B: "Kemarau : Kering",
      C: "Tsunami : Pantai",
      D: "Siang : Matahari",
      E: "Banjir : Hujan",
    },
    jawaban: "D",
  },
  {
    id: 26,
    section: "TIU",
    soal: "Stetoskop : Dokter = ... : ...",
    opsi: {
      A: "Pilot : Pramugari",
      B: "Guru : Buku",
      C: "Hakim : Pengadilan",
      D: "Chef : Resep",
      E: "Traktor : Petani",
    },
    jawaban: "E",
  },
  {
    id: 27,
    section: "TIU",
    soal: "Api : Kebakaran = ... : ...",
    opsi: {
      A: "Air : Mencair",
      B: "Angin : Banjir",
      C: "Es : Dingin",
      D: "Salju : Beku",
      E: "Hujan : Banjir",
    },
    jawaban: "E",
  },
  {
    id: 28,
    section: "TIU",
    soal: "Pisang : Tunas = ... : ...",
    opsi: {
      A: "Cacing : Membelah Diri",
      B: "Mawar : Cangkok",
      C: "Manusia : Mengandung",
      D: "Kaktus : Duri",
      E: "Ikan : Sirip",
    },
    jawaban: "B",
  },
  {
    id: 29,
    section: "TIU",
    soal: "Fotografer : Kamera = ... : ...",
    opsi: {
      A: "Aktor : Film",
      B: "Presenter : Jurnalis",
      C: "Chef : Masakan",
      D: "Penyanyi : Mikrofon",
      E: "Desainer : Model",
    },
    jawaban: "D",
  },
  {
    id: 30,
    section: "TIU",
    soal: "Bangkok : Thailand = ... : ...",
    opsi: {
      A: "Oxford : Inggris",
      B: "Washington DC : Amerika Serikat",
      C: "Kyoto : Jepang",
      D: "Agra : India",
      E: "Yogyakarta : Indonesia",
    },
    jawaban: "B",
  },
  {
    id: 31,
    section: "TIU",
    soal: "Air : Mencair = ... : ...",
    opsi: {
      A: "Besi : Menguap",
      B: "Lilin : Menyublim",
      C: "Kapur Barus : Mendeposit",
      D: "Embun : Menguap",
      E: "Es : Mencair",
    },
    jawaban: "E",
  },
  {
    id: 32,
    section: "TIU",
    soal: "Erosi : Tanah = ... : ...",
    opsi: {
      A: "Hutan : Gundul",
      B: "Tsunami : Gempa",
      C: "Banjir : Sampah",
      D: "Abrasi : Pantai",
      E: "Polusi : Asap",
    },
    jawaban: "D",
  },
  {
    id: 33,
    section: "TIU",
    soal: "Urbanisasi : Kota = ... : ...",
    opsi: {
      A: "Transmigrasi : Bedol Desa",
      B: "Imigrasi : Negara",
      C: "Wisatawan : Domestik",
      D: "Sosialisasi : Narkoba",
      E: "Transportasi : Kereta",
    },
    jawaban: "A",
  },
  {
    id: 34,
    section: "TIU",
    soal: "Nahkoda : Kapal = ... : ...",
    opsi: {
      A: "Pramugari : Pesawat",
      B: "Pramusaji : Restoran",
      C: "Ojek : Motor",
      D: "Masinis : Kereta",
      E: "Kondektur : Bus",
    },
    jawaban: "D",
  },
  {
    id: 35,
    section: "TIU",
    soal: "Harimau : Sumatra = ... : ...",
    opsi: {
      A: "Beruk : Jawa",
      B: "Cendrawasih : Papua",
      C: "Koala : Sulawesi",
      D: "Komodo : Bali",
      E: "Ular : Jawa",
    },
    jawaban: "B",
  },
  {
    id: 36,
    section: "TIU",
    soal: "Kintamani : Bali = ... : ...",
    opsi: {
      A: "Subang : Jawa Barat",
      B: "Merauke : Maluku",
      C: "Pontianak : Kalimantan Selatan",
      D: "Ambarawa : Jawa Timur",
      E: "Bantul : Jawa Tengah",
    },
    jawaban: "A",
  },
  {
    id: 37,
    section: "TIU",
    soal: "Suhu : Kelvin = ... : ...",
    opsi: {
      A: "Termometer : Suhu",
      B: "Seismograf : Getaran",
      C: "Tekanan : Pascal",
      D: "Massa : Neraca",
      E: "Isobar : Tekanan",
    },
    jawaban: "C",
  },
  {
    id: 38,
    section: "TIU",
    soal: "Dayung : Perahu = ... : ...",
    opsi: {
      A: "Klakson : Sepeda",
      B: "Helm : Sepeda Motor",
      C: "Sayap : Burung",
      D: "Kantong : Kanguru",
      E: "Rel : Kereta Api",
    },
    jawaban: "E",
  },
  {
    id: 39,
    section: "TIU",
    soal: "Monas : Jakarta = ... : ...",
    opsi: {
      A: "Malioboro : Yogyakarta",
      B: "Bandung : Jalan Braga",
      C: "Musium KAA : Semarang",
      D: "Tugu Pahlawan : Surabaya",
      E: "Jam Gadang : Aceh",
    },
    jawaban: "D",
  },
  {
    id: 40,
    section: "TIU",
    soal: "Daun Pepaya : Menjari = ... : ...",
    opsi: {
      A: "Daun Singkong : Menyirip",
      B: "Daun Jambu Biji : Menyirip",
      C: "Daun Padi : Menjari",
      D: "Daun Jagung : Menyirip",
      E: "Daun Mangga : Sejajar",
    },
    jawaban: "B",
  },
  {
    id: 41,
    section: "TIU",
    soal: "Tumbuhan : Karbondioksida = ... : ...",
    opsi: {
      A: "Manusia : Oksigen",
      B: "Ikan : Laut",
      C: "Katak : Insang",
      D: "Bumi : Rotasi",
      E: "Lumba-Lumba : Mamalia",
    },
    jawaban: "A",
  },
  {
    id: 42,
    section: "TIU",
    soal: "Harimau : Karnivora = ... : ...",
    opsi: {
      A: "Kucing : Herbivora",
      B: "Sapi : Pemamah Biak",
      C: "Kambing : Herbivora",
      D: "Kolibri : Karnivora",
      E: "Kucing : Herbivora",
    },
    jawaban: "C",
  },
  {
    id: 43,
    section: "TIU",
    soal: "Teratai : Air = ... : ...",
    opsi: {
      A: "Mawar : Duri",
      B: "Jati : Gurun",
      C: "Kaktus : Batang",
      D: "Enceng Gondok : Lembab",
      E: "Lumut : Lembab",
    },
    jawaban: "E",
  },
  {
    id: 44,
    section: "TIU",
    soal: "Kereta : Mobil = ... : ...",
    opsi: {
      A: "Pesawat : Kapal",
      B: "Kapal Selam : Feri",
      C: "Mobil : Helikopter",
      D: "Pesawat : Rakit",
      E: "Helikopter : Baling-Baling",
    },
    jawaban: "B",
  },
  {
    id: 45,
    section: "TIU",
    soal: "Emas : Cincin = ... : ...",
    opsi: {
      A: "Akik : Mahal",
      B: "Perak : Panci",
      C: "Aluminium : Wajan",
      D: "Baja : Pintu",
      E: "Perak : Sepuh",
    },
    jawaban: "C",
  },
  {
    id: 46,
    section: "TIU",
    soal: "Bola : Basket = ... : ...",
    opsi: {
      A: "Dayung : Renang",
      B: "Gawang : Maraton",
      C: "Gawang : Kasti",
      D: "Ring : Golf",
      E: "Stik : Biliar",
    },
    jawaban: "E",
  },
  {
    id: 47,
    section: "TIU",
    soal: "Maraton : Lari = ... : ...",
    opsi: {
      A: "Bola : Basket",
      B: "Raket : Badminton",
      C: "Golf : Lapangan",
      D: "Gaya Punggung : Renang",
      E: "Loncat Indah : Papan",
    },
    jawaban: "D",
  },
  {
    id: 48,
    section: "TIU",
    soal: "Hujan : Indonesia = ... : ...",
    opsi: {
      A: "Gugur : Jepang",
      B: "Gurun : Arab",
      C: "Dingin : Malaysia",
      D: "Tropis : Australia",
      E: "Semi : Timor Leste",
    },
    jawaban: "B",
  },
  {
    id: 49,
    section: "TIU",
    soal: "Cabai : Pedas = ... : ...",
    opsi: {
      A: "Garam : Laut",
      B: "Ayam : Gurih",
      C: "Pare : Pahit",
      D: "Semangka : Asam",
      E: "Kopi : Manis",
    },
    jawaban: "C",
  },
  {
    id: 50,
    section: "TIU",
    soal: "Kompor : Dapur = ... : ...",
    opsi: {
      A: "Gayung : Kamar Mandi",
      B: "Selimut : Dingin",
      C: "Kasur : Tempat Tidur",
      D: "Gelas : Kaca",
      E: "Lemari : Baju",
    },
    jawaban: "A",
  },

  // --- Logika / Silogisme (51-100) ---
  {
    id: 51,
    section: "TIU",
    soal: "Perhatikan premis berikut.\nP1: Semua siswa kelas XII harus berseragam batik.\nP2: Sebagian siswa yang dihukum adalah siswa kelas XII.\nSimpulan manakah yang benar?",
    opsi: {
      A: "Sebagian siswa yang berseragam batik bukan siswa kelas XII.",
      B: "Sebagian siswa yang dihukum berseragam batik.",
      C: "Semua siswa di sekolah harus berseragam batik.",
      D: "Semua siswa kelas XII yang dihukum tidak berseragam batik.",
      E: "Sebagian siswa yang tidak berseragam batik tidak dihukum.",
    },
    jawaban: "B",
  },
  {
    id: 52,
    section: "TIU",
    soal: "Dani dipromosikan untuk mendapat posisi baru di perusahaan X sebagai Kepala Divisi Pemasaran atau Sekretaris Direksi. Ternyata Budi terpilih sebagai Sekretaris Direksi di perusahaan X sehingga posisi tersebut telah terisi. Simpulan yang paling tepat adalah ....",
    opsi: {
      A: "Dani tidak mendapatkan posisi baru di perusahaan X.",
      B: "Budi tidak mendapatkan posisi baru di Perusahaan X.",
      C: "Dani tidak cocok mendapatkan posisi sebagai Sekretaris Direksi di Perusahaan X.",
      D: "Budi tidak cocok mendapatkan posisi sebagai Kepala Divisi Pemasaran di Perusahaan X.",
      E: "Dani mendapatkan posisi baru sebagai Kepala Divisi Pemasaran di Perusahaan X.",
    },
    jawaban: "E",
  },
  {
    id: 53,
    section: "TIU",
    soal: "Jika pola makan teratur, berat badan seseorang bisa terkontrol. Jika makan tidak terlalu kenyang, program diet dapat berhasil. Saat ini berat badan seseorang tidak dapat dikontrol atau program diet tidak berhasil. Simpulan yang paling tepat adalah ....",
    opsi: {
      A: "Orang tersebut memiliki pola makan teratur, tetapi makan terlalu kenyang.",
      B: "Orang tersebut makan tidak terlalu kenyang, tetapi pola makan tidak teratur.",
      C: "Orang tersebut tidak memiliki pola makan teratur atau makan terlalu kenyang.",
      D: "Orang tersebut makan dengan pola tidak teratur atau makan tidak terlalu kenyang.",
      E: "Orang tersebut makan terlalu kenyang sehingga pola makannya tidak teratur.",
    },
    jawaban: "C",
  },
  {
    id: 54,
    section: "TIU",
    soal: "Jika bahagia itu sederhana, hal-hal sepele akan mendatangkan kebahagiaan. Jika hal-hal sepele mendatangkan kebahagiaan, orang-orang tidak perlu susah payah untuk mendapatkannya. Banyak orang yang mendapatkan kebahagiaan dengan susah payah. Simpulan yang tepat adalah ....",
    opsi: {
      A: "Bahagia itu tidak sederhana",
      B: "Bahagia itu sederhana",
      C: "Bahagia itu butuh perjuangan yang tidak sepele",
      D: "Jika hal-hal sepele mendatangkan kebahagiaan, orang-orang selalu bahagia dalam hidupnya.",
      E: "Jika bahagia itu sederhana, seseorang tidak perlu susah payah untuk mendapatkannya.",
    },
    jawaban: "A",
  },
  {
    id: 55,
    section: "TIU",
    soal: "Mahasiswa mendapatkan IPK lebih dari 3,50 dan berhasil lolos seleksi mahasiswa berprestasi, dia akan memperoleh predikat cum laude dan beasiswa melanjutkan S2 ke luar negeri. Teguh mendapatkan IPK 3,85 dan berhasil lolos seleksi mahasiswa berprestasi. Simpulan yang tepat adalah ....",
    opsi: {
      A: "Teguh tidak memperoleh predikat cum laude dan beasiswa melanjutkan S2 ke luar negeri.",
      B: "Teguh adalah mahasiswa terbaik di universitasnya.",
      C: "Teguh akan memperoleh predikat cum laude dan beasiswa melanjutkan S2 ke luar negeri.",
      D: "IPK Teguh yang tinggi menjadikan dia sebagai mahasiswa berprestasi",
      E: "Teguh dinyatakan sebagai mahasiswa cum laude, tetapi tidak melanjutkan S2 ke luar negeri.",
    },
    jawaban: "C",
  },
  {
    id: 56,
    section: "TIU",
    soal: "Semua pelajar memakai sepatu hitam. Beberapa yang hadir di sekolah tidak memakai sepatu hitam. Berdasarkan dua pernyataan di atas simpulan yang paling tepat adalah ....",
    opsi: {
      A: "Beberapa yang hadir di sekolah bukan pelajar.",
      B: "Beberapa yang hadir di sekolah memakai sepatu hitam.",
      C: "Beberapa yang memakai sepatu hitam bukan pelajar.",
      D: "Semua pelajar tidak memakai sepatu hitam.",
      E: "Semua yang memakai sepatu hitam adalah pelajar.",
    },
    jawaban: "A",
  },
  {
    id: 57,
    section: "TIU",
    soal: "Ketua regu menyampaikan bahwa pada hari Minggu semua anggota regu Bunga melaksanakan latihan rutin berupa baris-berbaris di taman kota atau belajar tali-temali di sekolah. Ternyata, pada hari Minggu sekolah ditutup sehingga tidak dapat digunakan untuk tempat kegiatan. Simpulan yang paling tepat adalah ....",
    opsi: {
      A: "Pada hari Minggu, semua anggota Regu Bunga tidak melaksanakan latihan rutin karena sekolah tutup.",
      B: "Pada hari Minggu, semua anggota Regu Bunga tidak melaksanakan latihan rutin di taman kota.",
      C: "Pada hari Minggu, semua anggota Regu Bunga melaksanakan latihan baris-berbaris di taman kota.",
      D: "Ketua regu tidak meminta semua anggota Regu Bunga untuk menghadiri kegiatan latihan pada hari Minggu.",
      E: "Ketua regu tidak menghadiri kegiatan latihan rutin pada hari Minggu.",
    },
    jawaban: "C",
  },
  {
    id: 58,
    section: "TIU",
    soal: "Jika curah hujan tinggi, petani terancam gagal panen.\nJika kemarau berkepanjangan, penduduk kekurangan air.\nSaat ini, petani sedang panen atau penduduk tidak kekurangan air.\nSimpulan yang paling tepat adalah sebagai berikut ....",
    opsi: {
      A: "Saat ini penduduk tidak gagal panen karena tidak kekurangan air.",
      B: "Saat ini, petani tidak kekurangan air dan curah hujan tidak tinggi.",
      C: "Saat ini curah hujan tidak tinggi atau kemarau tidak berkepanjangan.",
      D: "Kemarau panjang berpengaruh terhadap jumlah panen dan curah hujan.",
      E: "Curah hujan tidak dapat dipakai untuk membantu panen.",
    },
    jawaban: "C",
  },
  {
    id: 59,
    section: "TIU",
    soal: "Semua kota yang bersih dan teratur mendapat Piala Adipura dari Kementerian Negara Lingkungan Hidup. Tidak ada kota yang terkenal macet mendapat Piala Adipura dari Kementerian Negara Lingkungan Hidup. Berdasarkan dua pernyataan tersebut, simpulan yang tepat adalah ....",
    opsi: {
      A: "Semua kota yang tidak bersih dan teratur yang tidak mendapat Piala Adipura dari Kementerian Negara Lingkungan Hidup adalah kota yang terkenal macet.",
      B: "Semua yang mendapat Piala Adipura dari Kementerian Negara Lingkungan Hidup adalah kota yang tidak bersih dan teratur.",
      C: "Tidak ada kota yang terkenal macet merupakan kota yang bersih dan teratur.",
      D: "Tidak ada kota yang terkenal macet yang bukan merupakan kota yang bersih dan teratur",
      E: "Ada kota yang tidak bersih dan teratur yang tidak mendapat penghargaan pemerintah karena macet.",
    },
    jawaban: "C",
  },
  {
    id: 60,
    section: "TIU",
    soal: "Menjelang semester dua, Dino berencana ikut ekstrakurikuler. Jika ia mengikuti ekstrakurikuler sepak bola, ia membeli sepatu bola. Jika ia mengikuti ekstrakurikuler paskibra, ia membeli sepatu pantofel. Saat semester dua, Dino tidak membeli sepatu bola atau sepatu pantofel. Simpulan yang paling tepat adalah ....",
    opsi: {
      A: "Dino mengikuti ekstrakurikuler sepak bola atau paskibra.",
      B: "Dino tidak mengikuti ekstrakurikuler sepak bola, tetapi paskibra.",
      C: "Dino tidak mengikuti ekstrakurikuler paskibra, tetapi sepak bola.",
      D: "Dino tidak mengikuti ekstrakurikuler sepak bola atau paskibra.",
      E: "Dino mengikuti ekstrakurikuler yang lain.",
    },
    jawaban: "D",
  },
  {
    id: 61,
    section: "TIU",
    soal: "Semua rumah sakit memiliki bagian gawat darurat. Sebagian rumah sakit adalah rumah sakit bersalin. Jadi ....",
    opsi: {
      A: "Ada rumah sakit bersalin yang tidak memiliki bagian gawat darurat.",
      B: "Rumah sakit bersalin pasti memiliki bagian gawat darurat.",
      C: "Sebagian rumah sakit tidak memiliki bagian gawat darurat.",
      D: "Semua rumah sakit yang tidak memiliki bagian gawat darurat adalah rumah sakit bersalin.",
      E: "Semua rumah sakit memiliki bagian gawat darurat dan merupakan rumah sakit bersalin.",
    },
    jawaban: "B",
  },
  {
    id: 62,
    section: "TIU",
    soal: "Semua ikan hidup di air. Beberapa ikan hidup di air tawar. Jadi ...",
    opsi: {
      A: "Semua ikan dapat hidup di air tawar dan air laut.",
      B: "Beberapa ikan yang hidup di air tawar tidak dapat hidup di air laut.",
      C: "Sebagian ikan tidak hidup di air tawar.",
      D: "Tidak ada ikan yang hidup di air laut.",
      E: "Semua ikan hidup di air laut.",
    },
    jawaban: "C",
  },
  {
    id: 63,
    section: "TIU",
    soal: "Semua donor harus berbadan sehat. Sebagian donor darah memiliki golongan darah O. Jadi ...",
    opsi: {
      A: "Sebagian orang yang bergolongan darah O dan menjadi donor darah berbadan sehat.",
      B: "Semua donor harus memiliki golongan darah O dan berbadan sehat.",
      C: "Semua donor darah yang memiliki golongan darah O harus berbadan sehat.",
      D: "Orang yang berbadan sehat adalah orang yang memiliki golongan darah O dan menjadi donor darah.",
      E: "Semua donor tidak harus memiliki golongan darah O dan tidak harus berbadan sehat.",
    },
    jawaban: "A",
  },
  {
    id: 64,
    section: "TIU",
    soal: "Jika A = B maka A tidak sama dengan C. Apabila P = C maka....",
    opsi: {
      A: "P = B",
      B: "P tidak sama dengan A",
      C: "P tidak sama dengan B",
      D: "P = A = B.",
      E: "B bukan A.",
    },
    jawaban: "C",
  },
  {
    id: 65,
    section: "TIU",
    soal: "Apabila kendaraan lewat jalan tol harus membayar. Sebagian kendaraan tak punya uang. Jadi ...",
    opsi: {
      A: "Semua kendaraan tidak lewat jalan tol.",
      B: "Semua kendaraan lewat jalan tol.",
      C: "Sebagian kendaraan tak punya uang.",
      D: "Sebagian kendaraan tidak lewat jalan tol.",
      E: "Sebagian kendaraan lewat jalan tol tanpa membayar.",
    },
    jawaban: "D",
  },
  {
    id: 66,
    section: "TIU",
    soal: "Semua murid yang mengikuti ujian tidak menggunakan kalkulator. Sebagian murid yang ujian mengenakan jam tangan. Jadi ....",
    opsi: {
      A: "Semua murid yang ujian mengenakan jam tangan.",
      B: "Sementara murid yang ujian tidak mengenakan jam tangan.",
      C: "Semua murid yang ujian tidak menggunakan kalkulator dan tidak mengenakan jam tangan.",
      D: "Sebagian murid yang ujian mengenakan jam tangan dan tidak menggunakan kalkulator.",
      E: "Sebagian murid yang ujian mengenakan jam tangan dan menggunakan kalkulator.",
    },
    jawaban: "D",
  },
  {
    id: 67,
    section: "TIU",
    soal: "Semua U bukan B. Sebagian U adalah C. Jadi ....",
    opsi: {
      A: "Semua B adalah C.",
      B: "Semua U bukan B dan C.",
      C: "Sebagian U bukan C adalah B.",
      D: "Semua U adalah C.",
      E: "Sebagian U adalah C bukan B.",
    },
    jawaban: "E",
  },
  {
    id: 68,
    section: "TIU",
    soal: "Akhmad adalah pekerja. Akhmad menjadi buruh di sebuah pabrik. Banyak di antara buruh-buruhnya yang malas bekerja. Badrun adalah teman Akhmad. Jadi ....",
    opsi: {
      A: "Akhmad itu malas.",
      B: "Badrun itu malas.",
      C: "Badrun mungkin teman sekerja Akhmad.",
      D: "Teman-teman Badrun semuanya rajin.",
      E: "Akhmad dan Badrun pasti rajin.",
    },
    jawaban: "C",
  },
  {
    id: 69,
    section: "TIU",
    soal: "Semua peserta CPNS menempuh tes kemampuan dasar. Sebagian peserta CPNS mengikuti tes kemampuan bidang. Jadi ...",
    opsi: {
      A: "Semua peserta CPNS yang menempuh tes kemampuan dasar tidak mengikuti tes kemampuan bidang.",
      B: "Semua peserta CPNS yang mengikuti tes kemampuan bidang tidak menempuh tes kemampuan dasar.",
      C: "Semua peserta CPNS yang tidak mengikuti tes kemampuan bidang tidak menempuh tes kemampuan dasar.",
      D: "Sebagian peserta CPNS yang tidak mengikuti tes kemampuan bidang menempuh tes kemampuan dasar.",
      E: "Sebagian peserta CPNS yang mengikuti tes kemampuan bidang tidak menempuh tes kemampuan dasar.",
    },
    jawaban: "D",
  },
  {
    id: 70,
    section: "TIU",
    soal: "Semua siswa kelas A dapat berbahasa Inggris. Sebagian siswa kelas A mendapat nilai tinggi. Jadi ...",
    opsi: {
      A: "Sebagian siswa kelas A mendapat nilai tinggi dan dapat berbahasa Inggris.",
      B: "Sebagian siswa kelas A mendapat nilai tinggi dan tidak dapat berbahasa Inggris.",
      C: "Sebagian siswa kelas A tidak mendapat nilai tinggi dan tidak dapat berbahasa Inggris.",
      D: "Semua siswa kelas A mendapat nilai tinggi dan tidak dapat berbahasa Inggris.",
      E: "Semua siswa kelas A tidak mendapat nilai tinggi dan tidak dapat berbahasa Inggris.",
    },
    jawaban: "A",
  },
  {
    id: 71,
    section: "TIU",
    soal: "Semua model mengenakan gaun pengantin. Semua yang mengenakan gaun pengantin terlihat cantik. Jadi ...",
    opsi: {
      A: "Semua yang terlihat cantik adalah model.",
      B: "Semua model terlihat cantik.",
      C: "Semua yang tidak terlihat cantik adalah bukan model.",
      D: "Semua yang tidak mengenakan gaun pengantin adalah model yang cantik.",
      E: "Semua model terlihat tidak cantik.",
    },
    jawaban: "B",
  },
  {
    id: 72,
    section: "TIU",
    soal: "Semua dokter adalah profesional. Semua penghuni perumahan adalah dokter. Jadi ...",
    opsi: {
      A: "Semua yang profesional bukan penghuni perumahan.",
      B: "Semua penghuni perumahan adalah profesional.",
      C: "Sebagian profesional adalah penghuni perumahan.",
      D: "Sebagian dokter bukan penghuni perumahan.",
      E: "Semua yang tidak profesional adalah penghuni perumahan.",
    },
    jawaban: "B",
  },
  {
    id: 73,
    section: "TIU",
    soal: "Jika air sungai jernih maka tidak terkandung zat pencemar. Jika beberapa ikan mati maka terkandung zat tercemar. Jadi ...",
    opsi: {
      A: "Jika air sungai jernih maka beberapa ikan tidak mati.",
      B: "Jika air sungai jernih maka semua ikan tidak mati.",
      C: "Jika air sungai tidak jernih maka semua ikan mati.",
      D: "Jika terkandung zat pencemar maka semua ikan mati.",
      E: "Jika tidak terkandung zat pencemar maka semua ikan tidak mati.",
    },
    jawaban: "A",
  },
  {
    id: 74,
    section: "TIU",
    soal: "Semua pencuri adalah penjahat. Semua koruptor adalah penjahat. Jadi ...",
    opsi: {
      A: "Tidak semua koruptor adalah penjahat.",
      B: "Beberapa koruptor adalah penjahat.",
      C: "Tidak ada koruptor yang penjahat.",
      D: "Semua koruptor dan pencuri adalah penjahat.",
      E: "Semua koruptor adalah pencuri.",
    },
    jawaban: "B",
  },
  {
    id: 75,
    section: "TIU",
    soal: "Semua guru adalah pegawai negeri; Sebagian guru adalah penulis. Jadi ...",
    opsi: {
      A: "Sebagian penulis adalah pegawai negeri.",
      B: "Sebagian pegawai negeri adalah guru.",
      C: "Sebagian penulis adalah guru.",
      D: "Semua penulis adalah pegawai negeri.",
      E: "Semua guru adalah pegawai negeri dan penulis.",
    },
    jawaban: "A",
  },
  {
    id: 76,
    section: "TIU",
    soal: "Semua musim berlangsung selama tiga bulan. Sebagian musim terasa dingin. Jadi ....",
    opsi: {
      A: "Semua musim dingin tidak berlangsung tiga bulan.",
      B: "Tidak semua musim berlangsung tiga bulan.",
      C: "Semua musim terasa dingin dalam tiga bulan.",
      D: "Sebagian musim tidak berlangsung selama tiga bulan.",
      E: "Semua musim yang terasa dingin berlangsung selama tiga bulan.",
    },
    jawaban: "E",
  },
  {
    id: 77,
    section: "TIU",
    soal: "Semua rumput adalah ilalang. Beberapa ilalang berduri. Jadi ....",
    opsi: {
      A: "Semua rumput berduri.",
      B: "Semua ilalang adalah rumput.",
      C: "Sebagian rumput bukan ilalang.",
      D: "Semua yang berduri adalah rumput.",
      E: "Sebagian yang berduri bukan rumput.",
    },
    jawaban: "E",
  },
  {
    id: 78,
    section: "TIU",
    soal: "Jika merasa lapar maka harus makan. Jika makan maka perlu mencuci tangan. Jadi ....",
    opsi: {
      A: "Sebagian yang makan merasa lapar.",
      B: "Semua yang mencuci tangan tentu lapar.",
      C: "Semua yang mencuci tangan, tidak lapar.",
      D: "Semua yang merasa lapar mencuci tangan.",
      E: "Sebagian yang merasa lapar mencuci tangan.",
    },
    jawaban: "D",
  },
  {
    id: 79,
    section: "TIU",
    soal: "Semua lapangan luas dan terbuka. Sebagian lapangan dijadikan ladang. Jadi ....",
    opsi: {
      A: "Semua lapangan dijadikan ladang.",
      B: "Semua yang luas dan terbuka adalah lapangan.",
      C: "Semua yang dijadikan ladang adalah lapangan.",
      D: "Semua yang luas dan terbuka dijadikan ladang.",
      E: "Sebagian yang luas dan terbuka dijadikan ladang.",
    },
    jawaban: "E",
  },
  {
    id: 80,
    section: "TIU",
    soal: "Jika bepergian ke Timbuktu maka harus datang ke Patena. Jika datang ke Patena maka harus melalui jembatan Torosi. Jadi ....",
    opsi: {
      A: "Sebagian yang datang ke Patena, melalui jembatan Torosi.",
      B: "Sebagian yang pergi ke Timbuktu melalui jembatan Torosi.",
      C: "Semua yang melalui jembatan Torosi tentu bepergian ke Timbuktu.",
      D: "Semua yang bepergian ke Timbuktu harus melalui jembatan Torosi.",
      E: "Semua yang tidak bepergian ke Timbuktu tidak melalui jembatan Torosi.",
    },
    jawaban: "D",
  },
  {
    id: 81,
    section: "TIU",
    soal: "Maya selalu memberi hadiah barang-barang mahal. Andi diberi hadiah dasi oleh Maya. Jadi ....",
    opsi: {
      A: "Maya selalu membeli dasi.",
      B: "Dasi adalah barang mahal.",
      C: "Andi selalu diberi hadiah barang-barang mahal.",
      D: "Tak ada hadiah yang tidak mahal.",
      E: "Dasi pemberian Maya mahal.",
    },
    jawaban: "E",
  },
  {
    id: 82,
    section: "TIU",
    soal: "Tidak ada tanaman sayur yang bisa tumbuh di padang pasir. Kaktus bukan tanaman sayur. Jadi ....",
    opsi: {
      A: "Kaktus bukan tanaman padang pasir.",
      B: "Kaktus bisa tumbuh di padang pasir.",
      C: "Tidak ada kaktus yang tumbuh di padang pasir.",
      D: "Semua kaktus hanya tumbuh di padang pasir.",
      E: "Semua kaktus tidak dapat tumbuh di padang pasir.",
    },
    jawaban: "B",
  },
  {
    id: 83,
    section: "TIU",
    soal: "Semua aliran sungai menuju ke laut. Sebagian sungai memiliki aliran deras. Jadi ....",
    opsi: {
      A: "Beberapa sungai yang memiliki aliran deras tidak menuju ke laut.",
      B: "Sebagian aliran sungai yang tidak menuju ke laut beraliran deras.",
      C: "Sebagian sungai yang memiliki aliran deras tidak menuju ke laut.",
      D: "Semua aliran sungai menuju ke laut dan beraliran deras.",
      E: "Sebagian aliran sungai menuju ke laut dan memiliki aliran deras.",
    },
    jawaban: "E",
  },
  {
    id: 84,
    section: "TIU",
    soal: "Semua buah yang manis berulat. Sebagian buah yang telah masak rasanya manis. Jadi ....",
    opsi: {
      A: "Sebagian buah yang telah masak berulat.",
      B: "Sebagian buah yang manis berulat.",
      C: "Semua buah yang telah masak berulat.",
      D: "Sebagian buah yang berulat rasanya manis.",
      E: "Semua buah yang masak berulat dan manis.",
    },
    jawaban: "A",
  },
  {
    id: 85,
    section: "TIU",
    soal: "Semua Kepala Sekolah adalah sarjana. Sementara Kepala Sekolah adalah guru. Jadi ....",
    opsi: {
      A: "Sementara guru adalah sarjana.",
      B: "Sementara sarjana adalah Kepala Sekolah.",
      C: "Sementara guru adalah Kepala Sekolah.",
      D: "Semua guru adalah sarjana.",
      E: "Semua Kepala Sekolah sarjana dan guru.",
    },
    jawaban: "A",
  },
  {
    id: 86,
    section: "TIU",
    soal: "Semua polisi berbadan tegap. Sebagian polisi adalah polisi lalu lintas. Jadi ....",
    opsi: {
      A: "Polisi lalu lintas pasti berbadan tegap.",
      B: "Ada polisi yang tidak berbadan tegap.",
      C: "Semua polisi pasti polisi lalu lintas.",
      D: "Sebagian polisi lalu lintas berbadan tegap.",
      E: "Semua polisi berbadan tegap dan polisi lalu lintas.",
    },
    jawaban: "D",
  },
  {
    id: 87,
    section: "TIU",
    soal: "Semua pejabat tidak miskin. Semua mahasiswa tidak dapat dibohongi. Maka ....",
    opsi: {
      A: "Pejabat tidak dapat dibohongi.",
      B: "Mahasiswa tidak miskin.",
      C: "Pejabat dan mahasiswa tidak miskin dan tidak dapat di bohongi.",
      D: "Semua pejabat adalah mahasiswa",
      E: "Tidak dapat ditarik kesimpulan.",
    },
    jawaban: "E",
  },
  {
    id: 88,
    section: "TIU",
    soal: "Semua ponsel ada fasilitas SMS. Sebagian ponsel ada fasilitas internet. Jadi ....",
    opsi: {
      A: "Semua ponsel ada fasilitas SMS dan internet.",
      B: "Sebagian ponsel ada fasilitas SMS dan internet.",
      C: "Sebagian ponsel ada fasilitas internet namun tidak ada fasilitas SMS.",
      D: "Semua yang ada fasilitas internet selalu ada fasilitas SMS.",
      E: "Semua ponsel yang ada fasilitas SMS pasti ada fasilitas internet.",
    },
    jawaban: "B",
  },
  {
    id: 89,
    section: "TIU",
    soal: "Semua dosen adalah sarjana. Sementara dosen adalah ahli bahasa. Jadi ....",
    opsi: {
      A: "Sementara dosen adalah sarjana dan ahli bahasa.",
      B: "Sementara sarjana adalah dosen.",
      C: "Sementara ahli bahasa adalah dosen.",
      D: "Semua ahli bahasa adalah sarjana.",
      E: "Semua dosen adalah sarjana dan ahli bahasa.",
    },
    jawaban: "C",
  },
  {
    id: 90,
    section: "TIU",
    soal: "Semua insinyur sipil pandai matematika. Sarwono bukan insinyur sipil. Jadi...",
    opsi: {
      A: "Sarwono tidak pandai dalam matematika.",
      B: "Sarwono adalah sarjana sastra.",
      C: "Tidak ada kesimpulan yang benar.",
      D: "Sarwono pandai dalam matematika.",
      E: "Sarwono adalah ahli hukum.",
    },
    jawaban: "C",
  },
  {
    id: 91,
    section: "TIU",
    soal: "Ima mengikuti lomba memasak. Ia bercita-cita menjadi seorang koki. Rita, sepupu Ima, mengikuti lomba memasak di sekolahnya. Simpulan yang paling tepat adalah ....",
    opsi: {
      A: "Ima dan Rita ingin menjadi koki.",
      B: "Ima dan Rita senang memasak bersama.",
      C: "Ima dan Rita memasak bersama di sekolah.",
      D: "Ima dan Rita mendaftar lomba bersama.",
      E: "Ima dan Rita mengikuti lomba memasak.",
    },
    jawaban: "E",
  },
  {
    id: 92,
    section: "TIU",
    soal: "Sesuai dengan kesepakatan direktur dengan karyawan perusahaan “Karya Maju”, karyawan mengundurkan diri dengan diberi pesangon atau perusahaan ditutup. Ternyata perusahaan ditutup. Simpulan yang paling tepat adalah ....",
    opsi: {
      A: "Sebagian karyawan diberi pesangon.",
      B: "Direktur memberhentikan sebagian karyawan.",
      C: "Sebagian karyawan tidak mau mengundurkan diri.",
      D: "Perusahaan tidak memberi pesangon kepada karyawan.",
      E: "Karyawan memilih perusahaan ditutup.",
    },
    jawaban: "D",
  },
  {
    id: 93,
    section: "TIU",
    soal: "Semua wisatawan membawa tas. Beberapa orang berambut pirang adalah wisatawan. Simpulan yang paling tepat adalah ....",
    opsi: {
      A: "Beberapa orang berambut pirang membawa tas.",
      B: "Semua orang berambut pirang adalah wisatawan.",
      C: "Beberapa wisatawan tidak membawa tas.",
      D: "Semua wisatawan tidak berambut pirang.",
      E: "Beberapa orang berambut pirang bukan wisatawan.",
    },
    jawaban: "A",
  },
  {
    id: 94,
    section: "TIU",
    soal: "Semua siswa yang lulus ujian pasti pandai. Sebagian siswa kelas 12 bukan siswa yang pandai. Simpulan yang paling tepat adalah ....",
    opsi: {
      A: "Semua siswa yang pandai adalah siswa kelas 12.",
      B: "Sebagian siswa kelas 12 tidak mengikuti ujian.",
      C: "Sebagian siswa kelas 12 tidak lulus ujian.",
      D: "Semua yang lulus ujian adalah siswa kelas 12.",
      E: "Sebagian siswa yang pandai tidak lulus ujian.",
    },
    jawaban: "C",
  },
  {
    id: 95,
    section: "TIU",
    soal: "Jika Diba sakit, maka ia memakai jaket. Jika Diba memakai jaket, maka ia tidak merasa kedinginan. Kemarin Diba memakai jaket. Simpulan yang paling tepat adalah ....",
    opsi: {
      A: "Diba memakai jaket karena kedinginan.",
      B: "Diba tidak kedinginan tanpa jaket.",
      C: "Diba kedinginan karena sakit.",
      D: "Diba memakai jaket karena sakit.",
      E: "Diba tidak merasa kedinginan kemarin.",
    },
    jawaban: "E",
  },
  {
    id: 96,
    section: "TIU",
    soal: "Jika binatang itu kuda maka binatang itu berkaki empat. Ternyata binatang itu tidak berkaki empat. Kesimpulannya adalah ...",
    opsi: {
      A: "Binatang itu kuda.",
      B: "Binatang itu bebek.",
      C: "Binatang itu pasti bukan ayam.",
      D: "Binatang itu bukan kuda.",
      E: "Pasti itu kuda nil.",
    },
    jawaban: "D",
  },
  {
    id: 97,
    section: "TIU",
    soal: "Pernyataan: “Jika laba tinggi maka karyawan sejahtera” mempunyai invers yaitu ....",
    opsi: {
      A: "Jika laba tinggi maka karyawan tidak sejahtera.",
      B: "Jika laba rendah maka karyawan tidak sejahtera.",
      C: "Jika laba rendah maka karyawan sejahtera.",
      D: "Jika laba tinggi maka karyawan sejahtera.",
      E: "Jika laba tinggi maka karyawan tidak sejahtera.",
    },
    jawaban: "B",
  },
  {
    id: 98,
    section: "TIU",
    soal: "Konvers pernyataan “Jika saya mengantuk maka saya akan tidur” adalah ....",
    opsi: {
      A: "Jika tidak mengantuk, saya tidak tidur.",
      B: "Saya mengantuk, saya nonton liga Inggris.",
      C: "Saya tidak mengantuk dan saya tidak tidur.",
      D: "Jika saya akan tidur maka saya mengantuk.",
      E: "Jika saya tidak tidur maka saya tidak mengantuk.",
    },
    jawaban: "D",
  },
  {
    id: 99,
    section: "TIU",
    soal: "Pernyataan “Jika laut pasang maka tiang dermaga tenggelam” ekuivalen dengan ...",
    opsi: {
      A: "Jika laut pasang maka dermaga tenggelam.",
      B: "Jika laut pasang maka tiang dermaga tidak tenggelam.",
      C: "Jika laut tidak pasang maka tiang dermaga tenggelam.",
      D: "Jika laut tidak pasang maka tiang dermaga tidak tenggelam.",
      E: "Jika tiang dermaga tidak tenggelam maka laut tidak pasang.",
    },
    jawaban: "E",
  },
  {
    id: 100,
    section: "TIU",
    soal: "Diberikan pernyataan-pernyataan sebagai berikut:\n1. Jika penguasaan matematika rendah maka sulit untuk menguasai IPA.\n2. IPA tidak sulit dikuasai atau IPTEK tidak berkembang.\n3. Jika IPTEK tidak berkembang maka negara akan semakin tertinggal.\nDari ketiga pernyataan di atas, dapat disimpulkan ...",
    opsi: {
      A: "Jika penguasaan matematika rendah maka negara akan semakin tertinggal.",
      B: "Jika penguasaan matematika rendah maka IPTEK berkembang.",
      C: "IPTEK dan IPA berkembang.",
      D: "IPTEK dan IPA tidak berkembang.",
      E: "Sulit untuk memajukan negara.",
    },
    jawaban: "A",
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
const DURASI_MENIT = 45;
const JUMLAH_TIU = soalTIU.length;

const PASSING_GRADE = { TIU: 70 };

const SECTION_LABEL = {
  TIU: "Tes Inteligensia Umum",
};

// ==================== IDENTITAS PAKET TRYOUT ====================
const TRYOUT_ID = "TIU1";

const buildLegacyKeys = (uid) => [
  `tryout_answers_${uid}`,
  `tryout_time_left_${uid}`,
  `tryout_current_index_${uid}`,
  `tryout_is_finished_${uid}`,
];

const TIU1 = () => {
  const navigate = useNavigate();

  const [userId] = useState(() => sessionStorage.getItem("userId"));

  const STORAGE_KEYS = useMemo(
    () => ({
      ANSWERS: `tryout_${TRYOUT_ID}_answers_${userId}`,
      TIME_LEFT: `tryout_${TRYOUT_ID}_time_left_${userId}`,
      CURRENT_INDEX: `tryout_${TRYOUT_ID}_current_index_${userId}`,
      IS_FINISHED: `tryout_${TRYOUT_ID}_is_finished_${userId}`,
      ORDER: `tryout_${TRYOUT_ID}_order_${userId}`,
    }),
    [userId],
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
      localStorage.setItem(STORAGE_KEYS.IS_FINISHED, JSON.stringify(isFinished));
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
        jenis_tryout: "TIU Paket 1",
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

          <button className="btn btn-selesai" onClick={() => setShowConfirm(true)}>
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
                  <img key={index} src={img} alt={`Soal ${currentSoal.id}`} className="gambar-soal" />
                ))
              ) : (
                <img src={currentSoal.gambar} alt={`Soal ${currentSoal.id}`} className="gambar-soal" />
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
            <button className="btn btn-outline" onClick={handlePrev} disabled={currentIndex === 0}>
              ← Sebelumnya
            </button>

            <button className="btn btn-primary" onClick={handleNext} disabled={currentIndex === totalSoal - 1}>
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
              <button className="btn btn-outline" onClick={() => setShowConfirm(false)}>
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

export default TIU1;
