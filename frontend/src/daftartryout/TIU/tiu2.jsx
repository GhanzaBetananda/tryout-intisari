import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "../tryout.css";
import api from "../../api/api";

// ========================================================================
// DATA SOAL — TIU (100 SOAL BERDASARKAN DAFTAR PENGGUNA, WAKTU 75 MENIT)
// CATATAN:
// - 50 soal penalaran analitis (bacaan teks) + 50 soal deret angka.
// - Kunci jawaban disesuaikan dengan daftar yang diberikan.
// ========================================================================

const soalTIU = [
  // --- Penalaran Analitis (1-50) ---
  {
    id: 1,
    section: "TIU",
    soal: "Sebuah perusahaan swasta yang tengah menawarkan pekerjaan memilih satu dari enam kantor konsultan yang masing-masing diwakili oleh Anwar, Bahtiar, Charles, Dadang, Endang, dan Fahrial untuk melakukan presentasi mengenai penawaran mereka di hadapan pimpinan perusahaan swasta tersebut. Untuk menyamakan dengan masalah yang ditawarkan, masing-masing wakil perusahaan hanya akan melakukan presentasi satu kali dan memiliki urutan sebagai berikut:\nBahtiar akan presentasi sebelum Charles.\nCharles akan presentasi pada urutan keempat atau terakhir.\nDadang akan presentasi setelah Anwar.\nFahrial akan presentasi sebelum Dadang\nDari urut-urutan berikut ini, manakah yang memenuhi persyaratan urutan presentasi tersebut?",
    opsi: {
      A: "Anwar, Fahrial, Charles, Dadang, Bahtiar, Endang.",
      B: "Bahtiar, Anwar, Fahrial, Endang, Dadang, Charles.",
      C: "Dadang, Endang, Fahrial, Anwar, Bahtiar, Charles.",
      D: "Endang, Fahrial, Anwar, Charles, Bahtiar, Dadang.",
      E: "Anwar, Fahrial, Endang, Charles, Bahtiar, Dadang",
    },
    jawaban: "B",
  },
  {
    id: 2,
    section: "TIU",
    soal: "Sebuah perusahaan swasta yang tengah menawarkan pekerjaan memilih satu dari enam kantor konsultan yang masing-masing diwakili oleh Anwar, Bahtiar, Charles, Dadang, Endang, dan Fahrial untuk melakukan presentasi mengenai penawaran mereka di hadapan pimpinan perusahaan swasta tersebut. Untuk menyamakan dengan masalah yang ditawarkan, masing-masing wakil perusahaan hanya akan melakukan presentasi satu kali dan memiliki urutan sebagai berikut:\nBahtiar akan presentasi sebelum Charles.\nCharles akan presentasi pada urutan keempat atau terakhir.\nDadang akan presentasi setelah Anwar.\nFahrial akan presentasi sebelum Dadang\nManakah dari pernyataan berikut yang salah?",
    opsi: {
      A: "Anwar akan presentasi pada urutan pertama.",
      B: "Dadang akan presentasi pada urutan ketiga.",
      C: "Endang akan presentasi pada urutan keenam.",
      D: "Fahrial akan presentasi pada urutan keenam.",
      E: "Dadang hanya akan presentasi jika Fahrial telah maju presentasi.",
    },
    jawaban: "D",
  },
  {
    id: 3,
    section: "TIU",
    soal: "Sebuah kelompok yang terdiri atas Andi, Bayu, Citra, Desi, Egi, dan Fandi sedang berlibur dan akan menginap di sebuah hotel kecil yang mempunyai enam kamar. Tiga buah kamar dengan ukuran yang berbeda. Tiga buah kamar dengan ukuran yang sama terletak pada lantai 1 dan tiga lainnya terletak di lantai 2 yang masing-masing kamar adalah nomor 4, 5, dan 6. Mengingat fasilitas yang ada pada masing-masing kamar dan privasi keenam orang tersebut maka dibuat pembatasan berikut.\nAndi akan menempati kamar nomor 2.\nKamar Bayu tidak boleh berdekatan dengan kamar Egi.\nKamar Andi tidak boleh berdekatan dengan kamar Citra.\nKamar Desi tidak boleh di atas atau di bawah kamar Egi.\nManakah pernyataan berikut yang benar?",
    opsi: {
      A: "Kamar Bayu berada di lantai 2.",
      B: "Kamar Citra berada di lantai 2.",
      C: "Kamar Desi berada di lantai 1.",
      D: "Kamar Fandi berada di bawah kamar Bayu.",
      E: "Kamar Citra berada di lantai 1.",
    },
    jawaban: "B",
  },
  {
    id: 4,
    section: "TIU",
    soal: "Sebuah kelompok yang terdiri atas Andi, Bayu, Citra, Desi, Egi, dan Fandi sedang berlibur dan akan menginap di sebuah hotel kecil yang mempunyai enam kamar. Tiga buah kamar dengan ukuran yang berbeda. Tiga buah kamar dengan ukuran yang sama terletak pada lantai 1 dan tiga lainnya terletak di lantai 2 yang masing-masing kamar adalah nomor 4, 5, dan 6. Mengingat fasilitas yang ada pada masing-masing kamar dan privasi keenam orang tersebut maka dibuat pembatasan berikut.\nAndi akan menempati kamar nomor 2.\nKamar Bayu tidak boleh berdekatan dengan kamar Egi.\nKamar Andi tidak boleh berdekatan dengan kamar Citra.\nKamar Desi tidak boleh di atas atau di bawah kamar Egi.\nApabila Egi berada di kamar 4, manakah pernyataan berikut yang benar?",
    opsi: {
      A: "Kamar Bayu berada di sebelah kamar Andi.",
      B: "Kamar Citra berada di sebelah kamar Bayu.",
      C: "Kamar Desi berada di sebelah kamar Egi.",
      D: "Kamar Citra berada di sebelah kamar Egi.",
      E: "Kamar Desi berada di bawah kamar Egi.",
    },
    jawaban: "A",
  },
  {
    id: 5,
    section: "TIU",
    soal: "Sebuah kelompok yang terdiri atas Andi, Bayu, Citra, Desi, Egi, dan Fandi sedang berlibur dan akan menginap di sebuah hotel kecil yang mempunyai enam kamar. Tiga buah kamar dengan ukuran yang berbeda. Tiga buah kamar dengan ukuran yang sama terletak pada lantai 1 dan tiga lainnya terletak di lantai 2 yang masing-masing kamar adalah nomor 4, 5, dan 6. Mengingat fasilitas yang ada pada masing-masing kamar dan privasi keenam orang tersebut maka dibuat pembatasan berikut.\nAndi akan menempati kamar nomor 2.\nKamar Bayu tidak boleh berdekatan dengan kamar Egi.\nKamar Andi tidak boleh berdekatan dengan kamar Citra.\nKamar Desi tidak boleh di atas atau di bawah kamar Egi.\nApabila kamar Bayu bernomor 4 dan Citra tepat di atas kamar Fandi, manakah pernyataan berikut yang benar?",
    opsi: {
      A: "Kamar Bayu berada di sebelah kamar Citra.",
      B: "Kamar Bayu berada di lantai 1.",
      C: "Kamar Desi berada di lantai 2.",
      D: "Kamar Egi berada di lantai 2.",
      E: "Kamar Fandi berada di bawah kamar Bayu.",
    },
    jawaban: "C",
  },
  {
    id: 6,
    section: "TIU",
    soal: "Ani dan Sinta berencana menghabiskan waktu libur semester gasal untuk wisata kuliner di Yogya. Ani dan Sinta hanya memiliki 5 hari dalam satu minggu untuk wisata kuliner. Mereka berencana wisata kuliner satu hari untuk satu tempat kuliner. Tempat-tempat kuliner yang akan mereka kunjungi adalah Gudeg Wijilan, Rumah Coklat, Sawah Resto, Ice Cream Rumi, dan Omah Pohon. Ani mempunyai waktu hari Senin, Rabu, Kamis, Sabtu dan Minggu untuk mengunjungi tempat-tempat kuliner tersebut. Sedangkan Sinta dapat bepergian selain hari Jumat. Mereka sepakat untuk memulai wisata kuliner mereka pada hari Rabu.\nIce Cream Rumi akan dikunjungi sebelum Rumah Coklat.\nRumah Coklat dikunjungi sebelum Omah Pohon.\nSawah Resto hanya boleh dikunjungi jika Gudeg Wijilan sudah dikunjungi.\nGudeg Wijilan harus dikunjungi setelah Ice Cream Rumi.\nBerdasarkan aturan tersebut, pernyataan yang benar adalah ....",
    opsi: {
      A: "Pada hari ketiga, Ani dan Sinta mengunjungi Rumah Coklat.",
      B: "Ani dan Sinta tidak mengunjungi tempat kuliner pada hari Minggu.",
      C: "Gudeg Wijilan merupakan tempat terakhir yang dikunjungi Ani dan Sinta.",
      D: "Ani dan Sinta mengunjungi Sawah Resto pada hari Rabu.",
      E: "Ani dan Sinta mengunjungi Ice Cream Rumi pada hari Senin.",
    },
    jawaban: "A",
  },
  {
    id: 7,
    section: "TIU",
    soal: "Ani dan Sinta berencana menghabiskan waktu libur semester gasal untuk wisata kuliner di Yogya. Ani dan Sinta hanya memiliki 5 hari dalam satu minggu untuk wisata kuliner. Mereka berencana wisata kuliner satu hari untuk satu tempat kuliner. Tempat-tempat kuliner yang akan mereka kunjungi adalah Gudeg Wijilan, Rumah Coklat, Sawah Resto, Ice Cream Rumi, dan Omah Pohon. Ani mempunyai waktu hari Senin, Rabu, Kamis, Sabtu dan Minggu untuk mengunjungi tempat-tempat kuliner tersebut. Sedangkan Sinta dapat bepergian selain hari Jumat. Mereka sepakat untuk memulai wisata kuliner mereka pada hari Rabu.\nIce Cream Rumi akan dikunjungi sebelum Rumah Coklat.\nRumah Coklat dikunjungi sebelum Omah Pohon.\nSawah Resto hanya boleh dikunjungi jika Gudeg Wijilan sudah dikunjungi.\nGudeg Wijilan harus dikunjungi setelah Ice Cream Rumi.\nPada hari Kamis, mereka akan mengunjungi tempat kuliner ....",
    opsi: {
      A: "Sawah Resto",
      B: "Omah Pohon",
      C: "Ice Cream Rumi",
      D: "Rumah Coklat",
      E: "Gudeg Wijilan",
    },
    jawaban: "E",
  },
  {
    id: 8,
    section: "TIU",
    soal: "Ani dan Sinta berencana menghabiskan waktu libur semester gasal untuk wisata kuliner di Yogya. Ani dan Sinta hanya memiliki 5 hari dalam satu minggu untuk wisata kuliner. Mereka berencana wisata kuliner satu hari untuk satu tempat kuliner. Tempat-tempat kuliner yang akan mereka kunjungi adalah Gudeg Wijilan, Rumah Coklat, Sawah Resto, Ice Cream Rumi, dan Omah Pohon. Ani mempunyai waktu hari Senin, Rabu, Kamis, Sabtu dan Minggu untuk mengunjungi tempat-tempat kuliner tersebut. Sedangkan Sinta dapat bepergian selain hari Jumat. Mereka sepakat untuk memulai wisata kuliner mereka pada hari Rabu.\nIce Cream Rumi akan dikunjungi sebelum Rumah Coklat.\nRumah Coklat dikunjungi sebelum Omah Pohon.\nSawah Resto hanya boleh dikunjungi jika Gudeg Wijilan sudah dikunjungi.\nGudeg Wijilan harus dikunjungi setelah Ice Cream Rumi.\nJika Gudeg Wijilan ingin dikunjungi sebelum Rumah Coklat, ....",
    opsi: {
      A: "Tempat yang dikunjungi pertama kali adalah Rumah Coklat.",
      B: "Pada hari Kamis, Ani dan Sinta mengunjungi Sawah Resto.",
      C: "Ani dan Sinta mengunjungi Omah Pohon pada hari Senin.",
      D: "Ani dan Sinta mengunjungi Gudeg Wijilan pada hari Selasa.",
      E: "Tempat yang pertama kali dikunjungi adalah Omah Pohon.",
    },
    jawaban: "C",
  },
  {
    id: 9,
    section: "TIU",
    soal: "Angela, Lilian, Marry dan Cindy adalah 4 orang petenis profesional yang bertanding di Tokyo Open. Mereka bertanding satu sama lain sehingga terdapat 6 pertandingan untuk menentukan pemenang. Setiap kali memenangkan 1 pertandingan, tiap peserta memperoleh 100 poin.\nCindy dikalahkan oleh Angela, Lilian mengalahkan Angela dan Cindy, serta Marry mengalahkan Lilian, Angela, dan Cindy.\nSiapakah pemain yang selalu kalah?",
    opsi: {
      A: "Marry",
      B: "Lilian",
      C: "Cindy",
      D: "Angela",
      E: "Cindy dan Angela",
    },
    jawaban: "C",
  },
  {
    id: 10,
    section: "TIU",
    soal: "Angela, Lilian, Marry dan Cindy adalah 4 orang petenis profesional yang bertanding di Tokyo Open. Mereka bertanding satu sama lain sehingga terdapat 6 pertandingan untuk menentukan pemenang. Setiap kali memenangkan 1 pertandingan, tiap peserta memperoleh 100 poin.\nCindy dikalahkan oleh Angela, Lilian mengalahkan Angela dan Cindy, serta Marry mengalahkan Lilian, Angela, dan Cindy.\nSiapakah pemain yang memperoleh 200 poin?",
    opsi: {
      A: "Lilian",
      B: "Marry",
      C: "Angela",
      D: "Cindy",
      E: "Lilian dan Marry",
    },
    jawaban: "A",
  },
  {
    id: 11,
    section: "TIU",
    soal: "Bus kota D, E, F, G, H dan I siap diberangkatkan. Bus D dan I dari perusahaan Trans Jaya, bus E dan G dari perusahaan Exodus, sedangkan bus H dan F berasal dari perusahaan Sentra. Jika setiap jam hanya ada dua perusahaan yang memberangkatkan bus, kemungkinan bus yang diberangkatkan bersamaan dalam satu jam adalah ....",
    opsi: {
      A: "H, F, G, D",
      B: "G, I, E, D",
      C: "F, E, G, D",
      D: "E, H, D, I",
      E: "G, D, F, I",
    },
    jawaban: "B",
  },
  {
    id: 12,
    section: "TIU",
    soal: "Di suatu taman hiburan, pengelola menetapkan bahwa satu tiket harus digunakan untuk memasuki empat wahana permainan dengan ketentuan berikut.\n(1) Wahana permainan yang dapat dipilih adalah bianglala, kereta gantung, komidi putar, mandi bola, balap mobil, rumah hantu, dan istana boneka.\n(2) Mandi bola, komidi putar, dan bianglala tidak boleh diambil dalam satu tiket yang sama.\n(3) Rumah hantu dan istana boneka wajib diambil tetapi tidak boleh pada tiket yang sama.\n(4) Peserta yang masuk rumah hantu harus juga memilih mandi bola.\n(5) Peserta yang masuk balap mobil tidak boleh memilih istana boneka.\nJika dalam suatu tiket pengunjung memilih balap mobil, area permainan lain yang dapat dimasuki ialah ....",
    opsi: {
      A: "kereta gantung, mandi bola, rumah hantu",
      B: "kereta gantung, mandi bola, istana boneka",
      C: "bianglala, mandi bola, rumah hantu",
      D: "komidi putar, mandi bola, rumah hantu",
      E: "kereta gantung, komidi putar, rumah hantu",
    },
    jawaban: "A",
  },
  {
    id: 13,
    section: "TIU",
    soal: "Suatu proyek terdiri atas beberapa jenis proyek kecil, yakni proyek A, B, C, D, E, dan F. Proyek kecil ini berkaitan satu sama lain sehingga tiap jenis pekerjaan diatur sebagai berikut:\n(1) Proyek B hanya boleh dikerjakan bersama proyek C.\n(2) Proyek A boleh dikerjakan bersama proyek E.\n(3) Proyek B tidak boleh dikerjakan bersama dengan proyek D.\n(4) Proyek E dikerjakan jika dan hanya proyek F dikerjakan.\nJika proyek A dan D dikerjakan, proyek yang pasti tidak dikerjakan ialah proyek ....",
    opsi: {
      A: "B",
      B: "C",
      C: "E",
      D: "F",
      E: "Semua jawaban benar",
    },
    jawaban: "A",
  },
  {
    id: 14,
    section: "TIU",
    soal: "Adela, Liana, Meri, dan Candra adalah 4 orang petenis profesional yang bertanding dalam suatu kejuaraan bergengsi. Mereka bertanding satu sama lain sehingga terdapat 6 pertandingan untuk menentukan pemenang. Setiap kali memenangkan 1 pertandingan, tiap peserta memperoleh 100 poin.\nCandra dikalahkan oleh Adela, Liana mengalahkan Adela dan Candra, Meri mengalahkan Liana, Adela dan Candra.\nBerapa pertandingan yang dimenangkan Liana?",
    opsi: {
      A: "1",
      B: "2",
      C: "3",
      D: "4",
      E: "5",
    },
    jawaban: "B",
  },
  {
    id: 15,
    section: "TIU",
    soal: "Adela, Liana, Meri, dan Candra adalah 4 orang petenis profesional yang bertanding dalam suatu kejuaraan bergengsi. Mereka bertanding satu sama lain sehingga terdapat 6 pertandingan untuk menentukan pemenang. Setiap kali memenangkan 1 pertandingan, tiap peserta memperoleh 100 poin.\nCandra dikalahkan oleh Adela, Liana mengalahkan Adela dan Candra, Meri mengalahkan Liana, Adela dan Candra.\nSiapa yang selalu kalah?",
    opsi: {
      A: "Meri",
      B: "Liana",
      C: "Candra",
      D: "Adela",
      E: "Meri dan Liana",
    },
    jawaban: "C",
  },
  {
    id: 16,
    section: "TIU",
    soal: "Toni memiliki sebuah rak buku kecil yang terbagi atas lima tingkat, tingkat 1, 2, 3, 4, dan 5. Tingkat 1 adalah yang teratas dan tingkat 5 adalah yang terbawah. Toni menyimpan buku-buku pelajarannya ke dalam rak dengan aturan sebagai berikut.\n(a) Buku pelajaran Matematika disimpan tepat di atas buku pelajaran Biologi, sedangkan buku pelajaran Bahasa Indonesia diletakkan tepat di bawah buku Biologi.\n(b) Buku pelajaran Ekonomi diletakkan di atas buku pelajaran Fisika, sedangkan buku pelajaran Fisika dan Kimia berada di atas buku pelajaran Matematika.\n(c) Buku pelajaran Kimia dan Geografi diletakkan saling terpisah sejauh mungkin.\nAdik Toni mengambil buku Matematika dan menyimpannya kembali di samping buku Bahasa Indonesia. Tingkatan yang kosong adalah tingkat ke ...",
    opsi: {
      A: "1",
      B: "2",
      C: "3",
      D: "4",
      E: "5",
    },
    jawaban: "C",
  },
  {
    id: 17,
    section: "TIU",
    soal: "Toni memiliki sebuah rak buku kecil yang terbagi atas lima tingkat, tingkat 1, 2, 3, 4, dan 5. Tingkat 1 adalah yang teratas dan tingkat 5 adalah yang terbawah. Toni menyimpan buku-buku pelajarannya ke dalam rak dengan aturan sebagai berikut.\n(a) Buku pelajaran Matematika disimpan tepat di atas buku pelajaran Biologi, sedangkan buku pelajaran Bahasa Indonesia diletakkan tepat di bawah buku Biologi.\n(b) Buku pelajaran Ekonomi diletakkan di atas buku pelajaran Fisika, sedangkan buku pelajaran Fisika dan Kimia berada di atas buku pelajaran Matematika.\n(c) Buku pelajaran Kimia dan Geografi diletakkan saling terpisah sejauh mungkin.\nBuku yang letaknya setingkat dengan buku Bahasa Indonesia adalah buku ....",
    opsi: {
      A: "Fisika",
      B: "Biologi",
      C: "Ekonomi",
      D: "Geografi",
      E: "Matematika",
    },
    jawaban: "D",
  },
  {
    id: 18,
    section: "TIU",
    soal: "Toni memiliki sebuah rak buku kecil yang terbagi atas lima tingkat, tingkat 1, 2, 3, 4, dan 5. Tingkat 1 adalah yang teratas dan tingkat 5 adalah yang terbawah. Toni menyimpan buku-buku pelajarannya ke dalam rak dengan aturan sebagai berikut.\n(a) Buku pelajaran Matematika disimpan tepat di atas buku pelajaran Biologi, sedangkan buku pelajaran Bahasa Indonesia diletakkan tepat di bawah buku Biologi.\n(b) Buku pelajaran Ekonomi diletakkan di atas buku pelajaran Fisika, sedangkan buku pelajaran Fisika dan Kimia berada di atas buku pelajaran Matematika.\n(c) Buku pelajaran Kimia dan Geografi diletakkan saling terpisah sejauh mungkin.\nBuku yang terletak di tingkat 1 adalah buku ....",
    opsi: {
      A: "Fisika",
      B: "Biologi",
      C: "Ekonomi",
      D: "Geografi",
      E: "Matematika",
    },
    jawaban: "C",
  },
  {
    id: 19,
    section: "TIU",
    soal: "Toni memiliki sebuah rak buku kecil yang terbagi atas lima tingkat, tingkat 1, 2, 3, 4, dan 5. Tingkat 1 adalah yang teratas dan tingkat 5 adalah yang terbawah. Toni menyimpan buku-buku pelajarannya ke dalam rak dengan aturan sebagai berikut.\n(a) Buku pelajaran Matematika disimpan tepat di atas buku pelajaran Biologi, sedangkan buku pelajaran Bahasa Indonesia diletakkan tepat di bawah buku Biologi.\n(b) Buku pelajaran Ekonomi diletakkan di atas buku pelajaran Fisika, sedangkan buku pelajaran Fisika dan Kimia berada di atas buku pelajaran Matematika.\n(c) Buku pelajaran Kimia dan Geografi diletakkan saling terpisah sejauh mungkin.\nUrutan lima buku dari tingkat tertinggi ke tingkat terendah adalah ....",
    opsi: {
      A: "Kimia, Fisika, Matematika, Ekonomi, Geografi",
      B: "Ekonomi, Fisika, Matematika, Biologi, Geografi",
      C: "Ekonomi, Bahasa Indonesia, Biologi, Geografi, Kimia",
      D: "Fisika, Matematika, Geografi, Bahasa Indonesia, Kimia",
      E: "Matematika, Geografi, Bahasa Indonesia, Biologi, Fisika",
    },
    jawaban: "B",
  },
  {
    id: 20,
    section: "TIU",
    soal: "Toni memiliki sebuah rak buku kecil yang terbagi atas lima tingkat, tingkat 1, 2, 3, 4, dan 5. Tingkat 1 adalah yang teratas dan tingkat 5 adalah yang terbawah. Toni menyimpan buku-buku pelajarannya ke dalam rak dengan aturan sebagai berikut.\n(a) Buku pelajaran Matematika disimpan tepat di atas buku pelajaran Biologi, sedangkan buku pelajaran Bahasa Indonesia diletakkan tepat di bawah buku Biologi.\n(b) Buku pelajaran Ekonomi diletakkan di atas buku pelajaran Fisika, sedangkan buku pelajaran Fisika dan Kimia berada di atas buku pelajaran Matematika.\n(c) Buku pelajaran Kimia dan Geografi diletakkan saling terpisah sejauh mungkin.\nBuku yang disimpan tidak berdampingan dengan buku yang lain adalah buku ....",
    opsi: {
      A: "Ekonomi, Kimia, Fisika",
      B: "Fisika, Matematika, Geografi",
      C: "Matematika, Ekonomi, Biologi",
      D: "Kimia, Bahasa Indonesia, Ekonomi",
      E: "Bahasa Indonesia, Biologi, Geografi",
    },
    jawaban: "B",
  },
  {
    id: 21,
    section: "TIU",
    soal: "Tujuh orang, yaitu: Mono, Nini, Odi, Pani, Qori, Reni, dan Susi sedang naik roller-coaster yang terdiri atas beberapa kereta yang saling terkait. Mereka menaiki 3 kereta terdepan, dan muatan maksimal 1 kereta adalah 4 orang. Karena telah diisi orang lain, kereta pertama hanya dapat diisi 2 orang dari mereka, kereta kedua dapat diisi 3 orang dari mereka, dan kereta ketiga dapat diisi 2 orang dari mereka. Aturannya adalah:\nMono di kereta yang sama dengan Reni\nSusi tidak satu kereta dengan Pani atau Qori\nNini tidak satu kereta dengan Qori atau Pani\nBila Mono berada di kereta kedua maka pernyataan yang benar adalah...",
    opsi: {
      A: "Qori di kereta pertama dan Pani di kereta ketiga",
      B: "Nini di kereta pertama dan Susi di kereta ketiga",
      C: "Susi dan Nini di kereta ketiga",
      D: "Nini dan Pani di kereta pertama",
      E: "Nini dan Susi di kereta kedua",
    },
    jawaban: "C",
  },
  {
    id: 22,
    section: "TIU",
    soal: "Tujuh orang, yaitu: Mono, Nini, Odi, Pani, Qori, Reni, dan Susi sedang naik roller-coaster yang terdiri atas beberapa kereta yang saling terkait. Mereka menaiki 3 kereta terdepan, dan muatan maksimal 1 kereta adalah 4 orang. Karena telah diisi orang lain, kereta pertama hanya dapat diisi 2 orang dari mereka, kereta kedua dapat diisi 3 orang dari mereka, dan kereta ketiga dapat diisi 2 orang dari mereka. Aturannya adalah:\nMono di kereta yang sama dengan Reni\nSusi tidak satu kereta dengan Pani atau Qori\nNini tidak satu kereta dengan Qori atau Pani\nBila Reni berada di kereta pertama maka pernyataan yang mungkin benar adalah...",
    opsi: {
      A: "Odi berada di kereta pertama",
      B: "Pani berada di kereta yang sama dengan Mono",
      C: "Nini dan Qori berada di kereta yang sama dengan Reni",
      D: "Qori berada di kereta kedua",
      E: "Nini dan Pani di kereta ketiga",
    },
    jawaban: "D",
  },
  {
    id: 23,
    section: "TIU",
    soal: "Tujuh orang, yaitu: Mono, Nini, Odi, Pani, Qori, Reni, dan Susi sedang naik roller-coaster yang terdiri atas beberapa kereta yang saling terkait. Mereka menaiki 3 kereta terdepan, dan muatan maksimal 1 kereta adalah 4 orang. Karena telah diisi orang lain, kereta pertama hanya dapat diisi 2 orang dari mereka, kereta kedua dapat diisi 3 orang dari mereka, dan kereta ketiga dapat diisi 2 orang dari mereka. Aturannya adalah:\nMono di kereta yang sama dengan Reni\nSusi tidak satu kereta dengan Pani atau Qori\nNini tidak satu kereta dengan Qori atau Pani\nApabila Mono dan Qori berada di kereta kedua, pernyataan berikut salah, kecuali...",
    opsi: {
      A: "Susi satu kereta dengan Pani",
      B: "Odi dan Pani berada di kereta ketiga",
      C: "Reni berada di satu kereta dengan Nini",
      D: "Pani berada di satu kereta dengan Reni",
      E: "Odi di kereta kedua",
    },
    jawaban: "B",
  },
  {
    id: 24,
    section: "TIU",
    soal: "Tujuh orang, yaitu: Mono, Nini, Odi, Pani, Qori, Reni, dan Susi sedang naik roller-coaster yang terdiri atas beberapa kereta yang saling terkait. Mereka menaiki 3 kereta terdepan, dan muatan maksimal 1 kereta adalah 4 orang. Karena telah diisi orang lain, kereta pertama hanya dapat diisi 2 orang dari mereka, kereta kedua dapat diisi 3 orang dari mereka, dan kereta ketiga dapat diisi 2 orang dari mereka. Aturannya adalah:\nMono di kereta yang sama dengan Reni\nSusi tidak satu kereta dengan Pani atau Qori\nNini tidak satu kereta dengan Qori atau Pani\nApabila Odi berada di kereta ketiga, pernyataan yang tidak mungkin benar adalah...",
    opsi: {
      A: "Mono berada di kereta pertama",
      B: "Qori berada di kereta ketiga",
      C: "Nini berada di kereta kedua",
      D: "Susi berada di kereta ketiga",
      E: "Reni berada di kereta kedua",
    },
    jawaban: "A",
  },
  {
    id: 25,
    section: "TIU",
    soal: "Hasil survei menunjukkan bahwa lagu keroncong lebih disukai daripada lagu klasik. Lagu rock dan dangdut sama-sama disukai, tetapi lagu keroncong lebih disukai daripada lagu rock dan dangdut. Lagu pop lebih disukai daripada keroncong. Lagu rock lebih disenangi daripada lagu klasik.\nUrutan jenis lagu-lagu yang paling digemari sampai yang paling tidak digemari adalah ...",
    opsi: {
      A: "Pop, keroncong, rock/dangdut, klasik.",
      B: "Klasik, pop, rock/dangdut, keroncong.",
      C: "Pop, rock/dangdut, keroncong, klasik.",
      D: "Keroncong, pop, rock/dangdut, klasik.",
      E: "Pop, rock/dangdut, klasik, keroncong.",
    },
    jawaban: "A",
  },
  {
    id: 26,
    section: "TIU",
    soal: "Hasil survei menunjukkan bahwa lagu keroncong lebih disukai daripada lagu klasik. Lagu rock dan dangdut sama-sama disukai, tetapi lagu keroncong lebih disukai daripada lagu rock dan dangdut. Lagu pop lebih disukai daripada keroncong. Lagu rock lebih disenangi daripada lagu klasik.\nJenis lagu yang paling sedikit penggemarnya adalah ...",
    opsi: {
      A: "Keroncong",
      B: "Rock",
      C: "Pop",
      D: "Klasik",
      E: "Dangdut",
    },
    jawaban: "D",
  },
  {
    id: 27,
    section: "TIU",
    soal: "Seorang wiraniaga harus memasarkan barang dagangan di lima kota H, I, J, K, dan L masing-masing sekali. Jadwal kunjungan kelima kota tadi sedemikian rupa sehingga:\nKota H harus dikunjungi sebelum kota-kota J dan K.\nKota L harus dikunjungi sesudah kunjungan ke kota J dan sebelumnya ke kota K\nUrutan kota yang harus dikunjungi wiraniaga tersebut adalah .....",
    opsi: {
      A: "K, J, L, I, dan H",
      B: "I, H, K, J, dan L",
      C: "J, L, K, H, dan I",
      D: "L, J, K, H, dan I",
      E: "H, I, J, K, dan L",
    },
    jawaban: "E",
  },
  {
    id: 28,
    section: "TIU",
    soal: "Seorang wiraniaga harus memasarkan barang dagangan di lima kota H, I, J, K, dan L masing-masing sekali. Jadwal kunjungan kelima kota tadi sedemikian rupa sehingga:\nKota H harus dikunjungi sebelum kota-kota J dan K.\nKota L harus dikunjungi sesudah kunjungan ke kota J dan sebelumnya ke kota K\nJika I dikunjungi setelah K dan sebelum J, kota yang dikunjungi pada urutan ketiga adalah ....",
    opsi: {
      A: "H",
      B: "I",
      C: "J",
      D: "K",
      E: "L",
    },
    jawaban: "B",
  },
  {
    id: 29,
    section: "TIU",
    soal: "A, B, C, D, dan E adalah lima pekerja yang mencalonkan diri menjadi ketua serikat pekerja. Ada tiga program yang diajukan para calon, yaitu:\n(i) program peningkatan keterampilan pekerja oleh A, B, dan C;\n(ii) program olahraga oleh B, C, dan D;\n(iii) program peningkatan kesejahteraan oleh D, E, dan A.\nSetiap warga hanya diperkenankan memilih satu calon berdasarkan programnya. Hasil pemungutan suara adalah sebagai berikut.\n(a) 60 pekerja memilih program peningkatan keterampilan kerja.\n(b) 45 pekerja memilih program olahraga.\n(c) 90 pekerja memilih program peningkatan kesejahteraan.\n(d) Jumlah suara terbagi sama besar pada calon-calon yang memiliki program sama.\nCalon yang memperoleh suara terbanyak adalah ....",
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
    id: 30,
    section: "TIU",
    soal: "A, B, C, D, dan E adalah lima pekerja yang mencalonkan diri menjadi ketua serikat pekerja. Ada tiga program yang diajukan para calon, yaitu:\n(i) program peningkatan keterampilan pekerja oleh A, B, dan C;\n(ii) program olahraga oleh B, C, dan D;\n(iii) program peningkatan kesejahteraan oleh D, E, dan A.\nSetiap warga hanya diperkenankan memilih satu calon berdasarkan programnya. Hasil pemungutan suara adalah sebagai berikut.\n(a) 60 pekerja memilih program peningkatan keterampilan kerja.\n(b) 45 pekerja memilih program olahraga.\n(c) 90 pekerja memilih program peningkatan kesejahteraan.\n(d) Jumlah suara terbagi sama besar pada calon-calon yang memiliki program sama.\nCalon yang memperoleh suara tersedikit adalah ....",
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
    id: 31,
    section: "TIU",
    soal: "A, B, C, D, dan E adalah lima pekerja yang mencalonkan diri menjadi ketua serikat pekerja. Ada tiga program yang diajukan para calon, yaitu:\n(i) program peningkatan keterampilan pekerja oleh A, B, dan C;\n(ii) program olahraga oleh B, C, dan D;\n(iii) program peningkatan kesejahteraan oleh D, E, dan A.\nSetiap warga hanya diperkenankan memilih satu calon berdasarkan programnya. Hasil pemungutan suara adalah sebagai berikut.\n(a) 60 pekerja memilih program peningkatan keterampilan kerja.\n(b) 45 pekerja memilih program olahraga.\n(c) 90 pekerja memilih program peningkatan kesejahteraan.\n(d) Jumlah suara terbagi sama besar pada calon-calon yang memiliki program sama.\nA dan B memiliki perbedaan perolehan suara sebanyak ... suara.",
    opsi: {
      A: "5",
      B: "10",
      C: "15",
      D: "20",
      E: "25",
    },
    jawaban: "C",
  },
  {
    id: 32,
    section: "TIU",
    soal: "A, B, C, D, dan E adalah lima pekerja yang mencalonkan diri menjadi ketua serikat pekerja. Ada tiga program yang diajukan para calon, yaitu:\n(i) program peningkatan keterampilan pekerja oleh A, B, dan C;\n(ii) program olahraga oleh B, C, dan D;\n(iii) program peningkatan kesejahteraan oleh D, E, dan A.\nSetiap warga hanya diperkenankan memilih satu calon berdasarkan programnya. Hasil pemungutan suara adalah sebagai berikut.\n(a) 60 pekerja memilih program peningkatan keterampilan kerja.\n(b) 45 pekerja memilih program olahraga.\n(c) 90 pekerja memilih program peningkatan kesejahteraan.\n(d) Jumlah suara terbagi sama besar pada calon-calon yang memiliki program sama.\nUrutan dengan perolehan tiga suara terbanyak, dimulai dari yang terbanyak adalah ....",
    opsi: {
      A: "DBE",
      B: "ECA",
      C: "ABC",
      D: "CAB",
      E: "ADC",
    },
    jawaban: "E",
  },
  {
    id: 33,
    section: "TIU",
    soal: "A, B, C, D, dan E adalah lima pekerja yang mencalonkan diri menjadi ketua serikat pekerja. Ada tiga program yang diajukan para calon, yaitu:\n(i) program peningkatan keterampilan pekerja oleh A, B, dan C;\n(ii) program olahraga oleh B, C, dan D;\n(iii) program peningkatan kesejahteraan oleh D, E, dan A.\nSetiap warga hanya diperkenankan memilih satu calon berdasarkan programnya. Hasil pemungutan suara adalah sebagai berikut.\n(a) 60 pekerja memilih program peningkatan keterampilan kerja.\n(b) 45 pekerja memilih program olahraga.\n(c) 90 pekerja memilih program peningkatan kesejahteraan.\n(d) Jumlah suara terbagi sama besar pada calon-calon yang memiliki program sama.\nJika ketua terpilih mengangkat ketua seksi olahraga dari calon yang memperoleh suara terbanyak dan mengajukan program olahraga maka yang menjadi ketua seksi olahraga adalah ....",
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
    id: 34,
    section: "TIU",
    soal: "Adi, Beti, dan Yunus sebaya. Ayah mereka mulai bekerja pada usia 25 tahun di perusahaan yang sama. Perusahaan tersebut mengharuskan pegawai yang usianya 60 tahun untuk pensiun.\n(a) Tahun ini usia ayah Adi tiga kali usia Adi.\n(b) Tahun ini usia ibu Beti tiga kali usia Beti, tiga tahun lebih muda daripada usia ayah Beti.\n(c) Tiga tahun yang lalu perbandingan antara usia Yunus dan usia ayah Yunus sama dengan perbandingan antara usia Adi dan ayah Adi tahun ini.\n(d) Tahun ini ayah Adi memasuki masa pensiun.\nBerapa tahun usia ketiga anak tersebut tahun lalu?",
    opsi: {
      A: "18",
      B: "19",
      C: "20",
      D: "21",
      E: "22",
    },
    jawaban: "B",
  },
  {
    id: 35,
    section: "TIU",
    soal: "Adi, Beti, dan Yunus sebaya. Ayah mereka mulai bekerja pada usia 25 tahun di perusahaan yang sama. Perusahaan tersebut mengharuskan pegawai yang usianya 60 tahun untuk pensiun.\n(a) Tahun ini usia ayah Adi tiga kali usia Adi.\n(b) Tahun ini usia ibu Beti tiga kali usia Beti, tiga tahun lebih muda daripada usia ayah Beti.\n(c) Tiga tahun yang lalu perbandingan antara usia Yunus dan usia ayah Yunus sama dengan perbandingan antara usia Adi dan ayah Adi tahun ini.\n(d) Tahun ini ayah Adi memasuki masa pensiun.\nUrutan ketiga anak tersebut berdasarkan usia ayahnya dari usia termuda adalah ...",
    opsi: {
      A: "Adi, Beti, Yunus",
      B: "Beti, Yunus, Adi",
      C: "Yunus, Adi, Beti",
      D: "Beti, Adi, Yunus",
      E: "Yunus, Beti, Adi",
    },
    jawaban: "C",
  },
  {
    id: 36,
    section: "TIU",
    soal: "Adi, Beti, dan Yunus sebaya. Ayah mereka mulai bekerja pada usia 25 tahun di perusahaan yang sama. Perusahaan tersebut mengharuskan pegawai yang usianya 60 tahun untuk pensiun.\n(a) Tahun ini usia ayah Adi tiga kali usia Adi.\n(b) Tahun ini usia ibu Beti tiga kali usia Beti, tiga tahun lebih muda daripada usia ayah Beti.\n(c) Tiga tahun yang lalu perbandingan antara usia Yunus dan usia ayah Yunus sama dengan perbandingan antara usia Adi dan ayah Adi tahun ini.\n(d) Tahun ini ayah Adi memasuki masa pensiun.\nBerapa tahun masa kerja ayah Yunus pada tahun ini?",
    opsi: {
      A: "19",
      B: "26",
      C: "29",
      D: "30",
      E: "32",
    },
    jawaban: "C",
  },
  {
    id: 37,
    section: "TIU",
    soal: "Sepasang pengantin akan jalan-jalan ke Yogyakarta dan berencana mengunjungi enam tempat wisata, yaitu: Malioboro, Alun-alun, Candi Borobudur, Candi Prambanan, Parangtritis, dan Keraton. Adapun aturan kunjungannya, yaitu:\nMalioboro harus dikunjungi sebelum Candi Borobudur dan Keraton\nCandi Prambanan hanya boleh dikunjungi jika Candi Borobudur sudah dikunjungi\nParangtritis harus dikunjungi setelah Malioboro namun sebelum Alun-alun\nTempat yang pertama kali harus dikunjungi adalah ....",
    opsi: {
      A: "Malioboro",
      B: "Alun-alun",
      C: "Candi Borobudur",
      D: "Candi Prambanan",
      E: "Keraton",
    },
    jawaban: "A",
  },
  {
    id: 38,
    section: "TIU",
    soal: "Sepasang pengantin akan jalan-jalan ke Yogyakarta dan berencana mengunjungi enam tempat wisata, yaitu: Malioboro, Alun-alun, Candi Borobudur, Candi Prambanan, Parangtritis, dan Keraton. Adapun aturan kunjungannya, yaitu:\nMalioboro harus dikunjungi sebelum Candi Borobudur dan Keraton\nCandi Prambanan hanya boleh dikunjungi jika Candi Borobudur sudah dikunjungi\nParangtritis harus dikunjungi setelah Malioboro namun sebelum Alun-alun\nJika Alun-alun dikunjungi sebelum Candi Borobudur, dan Parangtritis dikunjungi setelah Keraton maka yang dikunjungi terakhir adalah ....",
    opsi: {
      A: "Alun-alun",
      B: "Candi Borobudur",
      C: "Candi Prambanan",
      D: "Parangtritis",
      E: "Keraton",
    },
    jawaban: "C",
  },
  {
    id: 39,
    section: "TIU",
    soal: "Sepasang pengantin akan jalan-jalan ke Yogyakarta dan berencana mengunjungi enam tempat wisata, yaitu: Malioboro, Alun-alun, Candi Borobudur, Candi Prambanan, Parangtritis, dan Keraton. Adapun aturan kunjungannya, yaitu:\nMalioboro harus dikunjungi sebelum Candi Borobudur dan Keraton\nCandi Prambanan hanya boleh dikunjungi jika Candi Borobudur sudah dikunjungi\nParangtritis harus dikunjungi setelah Malioboro namun sebelum Alun-alun\nYang tidak mungkin dikunjungi setelah Alun-alun adalah ....",
    opsi: {
      A: "Parangtritis",
      B: "Candi Prambanan",
      C: "Candi Borobudur",
      D: "Malioboro",
      E: "Keraton",
    },
    jawaban: "D",
  },
  {
    id: 40,
    section: "TIU",
    soal: "Sepasang pengantin akan jalan-jalan ke Yogyakarta dan berencana mengunjungi enam tempat wisata, yaitu: Malioboro, Alun-alun, Candi Borobudur, Candi Prambanan, Parangtritis, dan Keraton. Adapun aturan kunjungannya, yaitu:\nMalioboro harus dikunjungi sebelum Candi Borobudur dan Keraton\nCandi Prambanan hanya boleh dikunjungi jika Candi Borobudur sudah dikunjungi\nParangtritis harus dikunjungi setelah Malioboro namun sebelum Alun-alun\nJika Keraton dikunjungi setelah Alun-alun, dan Candi Prambanan dikunjungi sebelum Parangtritis maka ...",
    opsi: {
      A: "yang dikunjungi kedua adalah Alun-alun",
      B: "yang terakhir dikunjungi adalah Parangtritis",
      C: "yang dikunjungi ketiga adalah Candi Prambanan",
      D: "yang dikunjungi kelima adalah Parangtritis",
      E: "yang dikunjungi keempat adalah Candi Borobudur",
    },
    jawaban: "C",
  },
  {
    id: 41,
    section: "TIU",
    soal: "Dalam pertandingan bulu tangkis Arman selalu kalah melawan Bambang, tetapi dalam cabang olahraga yang lainnya ia selalu menang bila bertanding melawan Bambang. Candra selalu menang dalam pertandingan tenis meja melawan Arman, tetapi dalam cabang bulu tangkis ia akan kalah bila bertanding melawan Arman. Dudi adalah pemain bulu tangkis terbaik, tetapi dalam cabang tenis meja dia tidak sebaik Bambang. Dalam cabang tenis meja, Edi lebih baik daripada Arman, sedangkan dalam cabang bulu tangkis ia menempati urutan tepat di bawah Dudi.\nSiapakah pemain tenis meja terbaik di antara kelima atlet tersebut?",
    opsi: {
      A: "Arman",
      B: "Bambang",
      C: "Candra",
      D: "Dudi",
      E: "Edi",
    },
    jawaban: "E",
  },
  {
    id: 42,
    section: "TIU",
    soal: "Dalam pertandingan bulu tangkis Arman selalu kalah melawan Bambang, tetapi dalam cabang olahraga yang lainnya ia selalu menang bila bertanding melawan Bambang. Candra selalu menang dalam pertandingan tenis meja melawan Arman, tetapi dalam cabang bulu tangkis ia akan kalah bila bertanding melawan Arman. Dudi adalah pemain bulu tangkis terbaik, tetapi dalam cabang tenis meja dia tidak sebaik Bambang. Dalam cabang tenis meja, Edi lebih baik daripada Arman, sedangkan dalam cabang bulu tangkis ia menempati urutan tepat di bawah Dudi.\nUntuk cabang olahraga tenis meja, ranking pemain terbaik yang manakah yang paling tepat dari urutan di bawah ini!",
    opsi: {
      A: "Bambang – Arman – Candra – Dudi – Edi",
      B: "Arman – Bambang – Candra – Edi – Dudi",
      C: "Dudi – Edi – Candra – Bambang – Arman",
      D: "Edi – Dudi – Candra – Bambang – Arman",
      E: "Edi – Candra – Arman – Bambang – Dudi",
    },
    jawaban: "E",
  },
  {
    id: 43,
    section: "TIU",
    soal: "Dalam pertandingan bulu tangkis Arman selalu kalah melawan Bambang, tetapi dalam cabang olahraga yang lainnya ia selalu menang bila bertanding melawan Bambang. Candra selalu menang dalam pertandingan tenis meja melawan Arman, tetapi dalam cabang bulu tangkis ia akan kalah bila bertanding melawan Arman. Dudi adalah pemain bulu tangkis terbaik, tetapi dalam cabang tenis meja dia tidak sebaik Bambang. Dalam cabang tenis meja, Edi lebih baik daripada Arman, sedangkan dalam cabang bulu tangkis ia menempati urutan tepat di bawah Dudi.\nUntuk cabang olahraga bulu tangkis, ranking pemain terbaik manakah yang paling tepat dari urutan di bawah ini?",
    opsi: {
      A: "Dudi – Edi – Arman – Bambang – Candra",
      B: "Bambang – Arman – Dudi – Edi – Candra",
      C: "Dudi – Edi – Bambang – Arman – Candra",
      D: "Bambang – Dudi – Edi – Arman – Candra",
      E: "Dudi – Edi – Candra – Bambang – Arman",
    },
    jawaban: "C",
  },
  {
    id: 44,
    section: "TIU",
    soal: "Setiap berangkat ke sekolah Nina membawa bekal makanan. Bekal yang dibawa Nina diatur ibunya tanpa memperhitungkan hari ketika Nina tidak masuk sekolah. Nasi goreng dan nasi putih dibawa Nina secara bergantian setiap hari sekolah. Lauk untuk dua hari sekolah berurutan berupa ayam goreng, baru kemudian telur goreng untuk satu hari sekolah berikutnya, dan seterusnya berulang.\n(a) Hari pertama pada minggu pertama tahun ajaran adalah hari Senin.\n(b) Bekal pertama kali yang dibawa Nina berupa nasi goreng dan ayam goreng\n(c) Nina tidak masuk sekolah pada hari Selasa dan Sabtu minggu kedua karena sakit.\n(d) Hari Rabu minggu kelima adalah hari libur nasional.\nPada hari apakah, selama lima minggu pertama, Nina dibekali dengan nasi goreng dan ayam goreng?",
    opsi: {
      A: "Senin",
      B: "Selasa",
      C: "Rabu",
      D: "Kamis",
      E: "Jumat",
    },
    jawaban: "A",
  },
  {
    id: 45,
    section: "TIU",
    soal: "Setiap berangkat ke sekolah Nina membawa bekal makanan. Bekal yang dibawa Nina diatur ibunya tanpa memperhitungkan hari ketika Nina tidak masuk sekolah. Nasi goreng dan nasi putih dibawa Nina secara bergantian setiap hari sekolah. Lauk untuk dua hari sekolah berurutan berupa ayam goreng, baru kemudian telur goreng untuk satu hari sekolah berikutnya, dan seterusnya berulang.\n(a) Hari pertama pada minggu pertama tahun ajaran adalah hari Senin.\n(b) Bekal pertama kali yang dibawa Nina berupa nasi goreng dan ayam goreng\n(c) Nina tidak masuk sekolah pada hari Selasa dan Sabtu minggu kedua karena sakit.\n(d) Hari Rabu minggu kelima adalah hari libur nasional.\nPada hari apakah, selama lima minggu pertama, Nina lebih sering membawa bekal nasi putih dan telur goreng?",
    opsi: {
      A: "Senin",
      B: "Selasa",
      C: "Rabu",
      D: "Kamis",
      E: "Jumat",
    },
    jawaban: "D",
  },
  {
    id: 46,
    section: "TIU",
    soal: "Setiap berangkat ke sekolah Nina membawa bekal makanan. Bekal yang dibawa Nina diatur ibunya tanpa memperhitungkan hari ketika Nina tidak masuk sekolah. Nasi goreng dan nasi putih dibawa Nina secara bergantian setiap hari sekolah. Lauk untuk dua hari sekolah berurutan berupa ayam goreng, baru kemudian telur goreng untuk satu hari sekolah berikutnya, dan seterusnya berulang.\n(a) Hari pertama pada minggu pertama tahun ajaran adalah hari Senin.\n(b) Bekal pertama kali yang dibawa Nina berupa nasi goreng dan ayam goreng\n(c) Nina tidak masuk sekolah pada hari Selasa dan Sabtu minggu kedua karena sakit.\n(d) Hari Rabu minggu kelima adalah hari libur nasional.\nPada hari apa sajakah, pada minggu ketiga, Nina dibekali dengan nasi putih dan ayam goreng?",
    opsi: {
      A: "Senin dan Rabu",
      B: "Selasa dan Kamis",
      C: "Rabu dan Jumat",
      D: "Kamis dan Sabtu",
      E: "Jumat dan Senin",
    },
    jawaban: "B",
  },
  {
    id: 47,
    section: "TIU",
    soal: "Setiap berangkat ke sekolah Nina membawa bekal makanan. Bekal yang dibawa Nina diatur ibunya tanpa memperhitungkan hari ketika Nina tidak masuk sekolah. Nasi goreng dan nasi putih dibawa Nina secara bergantian setiap hari sekolah. Lauk untuk dua hari sekolah berurutan berupa ayam goreng, baru kemudian telur goreng untuk satu hari sekolah berikutnya, dan seterusnya berulang.\n(a) Hari pertama pada minggu pertama tahun ajaran adalah hari Senin.\n(b) Bekal pertama kali yang dibawa Nina berupa nasi goreng dan ayam goreng\n(c) Nina tidak masuk sekolah pada hari Selasa dan Sabtu minggu kedua karena sakit.\n(d) Hari Rabu minggu kelima adalah hari libur nasional.\nSelama lima minggu pertama, berapa kalikah Nina membawa bekal nasi goreng dan telur goreng?",
    opsi: {
      A: "8",
      B: "7",
      C: "6",
      D: "5",
      E: "4",
    },
    jawaban: "E",
  },
  {
    id: 48,
    section: "TIU",
    soal: "Dalam rangka seleksi calon anggota tim bola basket putri, dilakukan pengukuran tinggi badan. Anis lebih tinggi daripada Bunga. Tinggi Centika sama dengan tinggi Esty. Fentya lebih tinggi daripada Dawiyah. Hanya ada dua peserta yang tinggi badannya sama.\nPernyataan yang pasti salah adalah ....",
    opsi: {
      A: "Bunga lebih tinggi daripada Dawiyah",
      B: "Anis lebih tinggi daripada Fentya",
      C: "Anis sama dengan Esty",
      D: "Dawiyah lebih tinggi daripada Anis",
      E: "Fentya lebih tinggi daripada Anis",
    },
    jawaban: "C",
  },
  {
    id: 49,
    section: "TIU",
    soal: "Dalam rangka seleksi calon anggota tim bola basket putri, dilakukan pengukuran tinggi badan. Anis lebih tinggi daripada Bunga. Tinggi Centika sama dengan tinggi Esty. Fentya lebih tinggi daripada Dawiyah. Hanya ada dua peserta yang tinggi badannya sama.\nJika Bunga lebih tinggi daripada Fentya maka ....",
    opsi: {
      A: "Anis lebih tinggi daripada Dawiyah",
      B: "Fentya lebih tinggi daripada Anis",
      C: "Dawiyah lebih tinggi daripada Bunga",
      D: "Centika lebih tinggi daripada Fentya",
      E: "Esty lebih tinggi dari Anis",
    },
    jawaban: "A",
  },
  {
    id: 50,
    section: "TIU",
    soal: "Dalam rangka seleksi calon anggota tim bola basket putri, dilakukan pengukuran tinggi badan. Anis lebih tinggi daripada Bunga. Tinggi Centika sama dengan tinggi Esty. Fentya lebih tinggi daripada Dawiyah. Hanya ada dua peserta yang tinggi badannya sama.\nJika Bunga lebih tinggi daripada Fentya dan Centika lebih tinggi daripada Anis maka ....",
    opsi: {
      A: "Anis lebih tinggi daripada Esty",
      B: "Esty lebih tinggi daripada Bunga",
      C: "Centika lebih tinggi daripada Dawiyah",
      D: "Fentya lebih tinggi daripada Bunga",
      E: "Anis paling tinggi",
    },
    jawaban: "B",
  },

  // --- Deret Angka (51-100) ---
  {
    id: 51,
    section: "TIU",
    soal: "4, 7, 10, 13, 16, 19, ....",
    opsi: {
      A: "20",
      B: "21",
      C: "22",
      D: "23",
      E: "24",
    },
    jawaban: "C",
  },
  {
    id: 52,
    section: "TIU",
    soal: "6, 7, 9, 12, 13, 15, ....",
    opsi: {
      A: "16",
      B: "17",
      C: "18",
      D: "19",
      E: "20",
    },
    jawaban: "C",
  },
  {
    id: 53,
    section: "TIU",
    soal: "1, 4, 5, 9, 9, 16, ....",
    opsi: {
      A: "12",
      B: "13",
      C: "16",
      D: "20",
      E: "25",
    },
    jawaban: "B",
  },
  {
    id: 54,
    section: "TIU",
    soal: "15, 19, 20, 21, 25, 23, ....",
    opsi: {
      A: "30",
      B: "28",
      C: "32",
      D: "35",
      E: "37",
    },
    jawaban: "A",
  },
  {
    id: 55,
    section: "TIU",
    soal: "2, 5, 4, 10, 8, 15, ....",
    opsi: {
      A: "8",
      B: "10",
      C: "12",
      D: "16",
      E: "32",
    },
    jawaban: "A",
  },
  {
    id: 56,
    section: "TIU",
    soal: "50, 47, 43, 38, 32, 25, ....",
    opsi: {
      A: "15",
      B: "16",
      C: "17",
      D: "18",
      E: "19",
    },
    jawaban: "C",
  },
  {
    id: 57,
    section: "TIU",
    soal: "34, 20, 30, 23, 26, 26, ....",
    opsi: {
      A: "18",
      B: "19",
      C: "22",
      D: "23",
      E: "25",
    },
    jawaban: "C",
  },
  {
    id: 58,
    section: "TIU",
    soal: "4, 6, 8, 12, 12, 24, ....",
    opsi: {
      A: "16",
      B: "20",
      C: "24",
      D: "32",
      E: "48",
    },
    jawaban: "A",
  },
  {
    id: 59,
    section: "TIU",
    soal: "1, 1, 2, 3, 5, 8, ....",
    opsi: {
      A: "9",
      B: "10",
      C: "11",
      D: "12",
      E: "13",
    },
    jawaban: "E",
  },
  {
    id: 60,
    section: "TIU",
    soal: "99, 90, 82, 75, 69, 64, ....",
    opsi: {
      A: "62",
      B: "60",
      C: "59",
      D: "58",
      E: "56",
    },
    jawaban: "B",
  },
  {
    id: 61,
    section: "TIU",
    soal: "11, 13, 15, 10, 12, 14, 9, ....",
    opsi: {
      A: "8",
      B: "10",
      C: "11",
      D: "12",
      E: "14",
    },
    jawaban: "A",
  },
  {
    id: 62,
    section: "TIU",
    soal: "76, 74, 72, 80, 78, 76, 84, ....",
    opsi: {
      A: "82",
      B: "90",
      C: "80",
      D: "98",
      E: "78",
    },
    jawaban: "A",
  },
  {
    id: 63,
    section: "TIU",
    soal: "2, 5, 10, 17, 26, 37, 50, ....",
    opsi: {
      A: "55",
      B: "59",
      C: "61",
      D: "63",
      E: "65",
    },
    jawaban: "E",
  },
  {
    id: 64,
    section: "TIU",
    soal: "1, 3, 9, 15, 25, 35, 49, ....",
    opsi: {
      A: "63",
      B: "61",
      C: "55",
      D: "53",
      E: "51",
    },
    jawaban: "A",
  },
  {
    id: 65,
    section: "TIU",
    soal: "65, 61, 57, 53, 49, 45, 41, ....",
    opsi: {
      A: "39",
      B: "37",
      C: "36",
      D: "35",
      E: "33",
    },
    jawaban: "B",
  },
  {
    id: 66,
    section: "TIU",
    soal: "66, 64, 67, 65, 68, 66, 69, ....",
    opsi: {
      A: "63",
      B: "65",
      C: "67",
      D: "69",
      E: "71",
    },
    jawaban: "C",
  },
  {
    id: 67,
    section: "TIU",
    soal: "99, 80, 63, 48, 35, 24, 15, ....",
    opsi: {
      A: "13",
      B: "12",
      C: "10",
      D: "9",
      E: "8",
    },
    jawaban: "E",
  },
  {
    id: 68,
    section: "TIU",
    soal: "5, 10, 12, 17, 19, 24, 26, ....",
    opsi: {
      A: "27",
      B: "29",
      C: "31",
      D: "33",
      E: "35",
    },
    jawaban: "C",
  },
  {
    id: 69,
    section: "TIU",
    soal: "909, 606, 900, 600, 891, 594, 882, ....",
    opsi: {
      A: "876",
      B: "873",
      C: "588",
      D: "585",
      E: "499",
    },
    jawaban: "C",
  },
  {
    id: 70,
    section: "TIU",
    soal: "−3, 6, −12, 24, −48, 96, −192, ....",
    opsi: {
      A: "−192",
      B: "192",
      C: "288",
      D: "−384",
      E: "384",
    },
    jawaban: "E",
  },
  {
    id: 71,
    section: "TIU",
    soal: "22, 25, 28, 20, 23, 26, 18, 21, ..., ....",
    opsi: {
      A: "24, 16",
      B: "24, 27",
      C: "24, 32",
      D: "16, 27",
      E: "20, 28",
    },
    jawaban: "A",
  },
  {
    id: 72,
    section: "TIU",
    soal: "31, 41, 33, 38, 35, 35, 37, 32, ..., ....",
    opsi: {
      A: "34, 19",
      B: "35, 22",
      C: "34, 35",
      D: "35, 34",
      E: "39, 29",
    },
    jawaban: "E",
  },
  {
    id: 73,
    section: "TIU",
    soal: "1, 15, 5, 9, 9, 3, 13, −3, ..., ....",
    opsi: {
      A: "17, 9",
      B: "17, −9",
      C: "19, 3",
      D: "19, −3",
      E: "−3, −9",
    },
    jawaban: "B",
  },
  {
    id: 74,
    section: "TIU",
    soal: "105, 5, 100, 10, 90, 20, 75, 35, ..., ....",
    opsi: {
      A: "55, 55",
      B: "95, 55",
      C: "55, 15",
      D: "95, 95",
      E: "15, 15",
    },
    jawaban: "A",
  },
  {
    id: 75,
    section: "TIU",
    soal: "1, 2, −3, −4, 9, 8, −27, −16, ..., ....",
    opsi: {
      A: "54, 32",
      B: "81, −32",
      C: "−81, 32",
      D: "81, 32",
      E: "−54, 32",
    },
    jawaban: "D",
  },
  {
    id: 76,
    section: "TIU",
    soal: "7, 9, 11, 22, 23, 25, 50, 52, 54, ..., ....",
    opsi: {
      A: "56, 58",
      B: "56, 112",
      C: "108, 110",
      D: "104, 108",
      E: "108, 102",
    },
    jawaban: "C",
  },
  {
    id: 77,
    section: "TIU",
    soal: "1, 2, 3, 10, 12, 14, 21, 24, 27, ..., ....",
    opsi: {
      A: "26, 34",
      B: "30, 33",
      C: "31, 34",
      D: "34, 37",
      E: "34, 38",
    },
    jawaban: "D",
  },
  {
    id: 78,
    section: "TIU",
    soal: "10, 9, 8, 13, 14, 15, 16, 19, 22, ..., ....",
    opsi: {
      A: "25, 32",
      B: "19, 27",
      C: "25, 27",
      D: "19, 24",
      E: "17, 20",
    },
    jawaban: "A",
  },
  {
    id: 79,
    section: "TIU",
    soal: "1, 2, 3, 10, 7, 8, 9, 16, 13, ..., ....",
    opsi: {
      A: "7, 9",
      B: "10, 7",
      C: "10, 9",
      D: "14, 15",
      E: "14, 19",
    },
    jawaban: "D",
  },
  {
    id: 80,
    section: "TIU",
    soal: "3, 6, 12, 4, 8, 16, 8, 16, 32, ..., ....",
    opsi: {
      A: "24, 32",
      B: "24, 48",
      C: "32, 48",
      D: "48, 48",
      E: "48, 96",
    },
    jawaban: "E",
  },
  {
    id: 81,
    section: "TIU",
    soal: "5, 6, 10, 10, 15, 14, ..., ..., 25, 22, 30",
    opsi: {
      A: "20, 16",
      B: "18, 20",
      C: "20, 22",
      D: "20, 18",
      E: "22, 20",
    },
    jawaban: "D",
  },
  {
    id: 82,
    section: "TIU",
    soal: "5, 9, 6, 8, 8, 7, ..., ..., 15, 5, 20",
    opsi: {
      A: "12, 8",
      B: "11, 6",
      C: "12, 10",
      D: "11, 8",
      E: "11, 9",
    },
    jawaban: "B",
  },
  {
    id: 83,
    section: "TIU",
    soal: "1, 1, 3, 2, 7, 4, 13, ..., ..., 11, 31",
    opsi: {
      A: "6, 19",
      B: "6, 21",
      C: "7, 17",
      D: "7, 19",
      E: "7, 21",
    },
    jawaban: "B",
  },
  {
    id: 84,
    section: "TIU",
    soal: "1, 2, 3, 5, 7, 10, 13, ..., ..., 26, 31",
    opsi: {
      A: "16, 20",
      B: "16, 21",
      C: "17, 21",
      D: "17, 22",
      E: "18, 22",
    },
    jawaban: "B",
  },
  {
    id: 85,
    section: "TIU",
    soal: "1, 2, 2, 3, 4, 5, ..., ..., 16, 12, 32",
    opsi: {
      A: "6, 8",
      B: "8, 7",
      C: "8, 8",
      D: "8, 9",
      E: "9, 9",
    },
    jawaban: "B",
  },
  {
    id: 86,
    section: "TIU",
    soal: "1, 1, 2, 4, 7, 11, ..., ..., 29, 37, 46",
    opsi: {
      A: "15, 19",
      B: "15, 20",
      C: "15, 21",
      D: "16, 21",
      E: "16, 22",
    },
    jawaban: "D",
  },
  {
    id: 87,
    section: "TIU",
    soal: "1, −10, 3, −9, 2, −7, ..., ..., 3, 0, 5",
    opsi: {
      A: "5, −4",
      B: "−5, −4",
      C: "4, −4",
      D: "−4, 6",
      E: "3, −5",
    },
    jawaban: "C",
  },
  {
    id: 88,
    section: "TIU",
    soal: "−41, −1, −38, 3, −35, 7, ..., ..., −29, 15",
    opsi: {
      A: "−31, 10",
      B: "−31, 11",
      C: "−31, 12",
      D: "−32, 11",
      E: "−32, 12",
    },
    jawaban: "D",
  },
  {
    id: 89,
    section: "TIU",
    soal: "−1, 81, −6, 63, −11, 45, ..., ..., −21, 9",
    opsi: {
      A: "−15, 26",
      B: "−16, 26",
      C: "−15, 27",
      D: "−16, 27",
      E: "−16, 28",
    },
    jawaban: "D",
  },
  {
    id: 90,
    section: "TIU",
    soal: "99, 90, 82, 75, 69, 64, ..., ..., 55, 54, 54",
    opsi: {
      A: "60, 57",
      B: "60, 56",
      C: "59, 57",
      D: "59, 56",
      E: "58, 57",
    },
    jawaban: "A",
  },
  {
    id: 91,
    section: "TIU",
    soal: "..., ..., 2, 3, −4, 8, 8, 13, −16, 18",
    opsi: {
      A: "1, 2",
      B: "−1, 2",
      C: "1, −2",
      D: "−1, −2",
      E: "2, −2",
    },
    jawaban: "D",
  },
  {
    id: 92,
    section: "TIU",
    soal: "..., ..., 12, 4, 9, 6, 6, 8, 3, 10",
    opsi: {
      A: "14, 2",
      B: "15, 1",
      C: "15, 2",
      D: "24, 2",
      E: "24, 3",
    },
    jawaban: "C",
  },
  {
    id: 93,
    section: "TIU",
    soal: "..., ..., 70, 30, 63, 27, 56, 24, 49, 21",
    opsi: {
      A: "73, 37",
      B: "73, 33",
      C: "77, 37",
      D: "77, 33",
      E: "78, 34",
    },
    jawaban: "D",
  },
  {
    id: 94,
    section: "TIU",
    soal: "..., ..., 42, 42, 44, 43, 47, 44, 51, 45",
    opsi: {
      A: "41, 41",
      B: "41, 42",
      C: "40, 40",
      D: "39, 41",
      E: "39, 40",
    },
    jawaban: "C",
  },
  {
    id: 95,
    section: "TIU",
    soal: "..., ..., 2, 1, 5, 1, 9, 1, 14, 1",
    opsi: {
      A: "0, 1",
      B: "0, −1",
      C: "0, 0",
      D: "1, 1",
      E: "−1, 1",
    },
    jawaban: "E",
  },
  {
    id: 96,
    section: "TIU",
    soal: "..., ..., 64, 18, 49, 26, 36, 34, 25, 42",
    opsi: {
      A: "81, 8",
      B: "79, 8",
      C: "81, 9",
      D: "79, 10",
      E: "81, 10",
    },
    jawaban: "E",
  },
  {
    id: 97,
    section: "TIU",
    soal: "..., ..., 3, 2, 8, 2, 15, 2, 24, 2",
    opsi: {
      A: "0, 1",
      B: "0, 2",
      C: "1, 1",
      D: "1, 2",
      E: "2, 2",
    },
    jawaban: "B",
  },
  {
    id: 98,
    section: "TIU",
    soal: "..., 10, 3, 8, 5, 6, 7, 4, 9, ...",
    opsi: {
      A: "1, 0",
      B: "1, 1",
      C: "1, 2",
      D: "0, 1",
      E: "0, 2",
    },
    jawaban: "C",
  },
  {
    id: 99,
    section: "TIU",
    soal: "..., 9, 11, 10, 12, 14, 13, 15, 17, ...",
    opsi: {
      A: "6, 15",
      B: "7, 16",
      C: "7, 18",
      D: "8, 18",
      E: "8, 19",
    },
    jawaban: "B",
  },
  {
    id: 100,
    section: "TIU",
    soal: "..., 86, 83, 82, 79, 76, 75, 72, 69, ...",
    opsi: {
      A: "89, 68",
      B: "89, 66",
      C: "88, 68",
      D: "88, 66",
      E: "87, 68",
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
const DURASI_MENIT = 60;
const JUMLAH_TIU = soalTIU.length;

const PASSING_GRADE = { TIU: 70 };

const SECTION_LABEL = {
  TIU: "Tes Inteligensia Umum",
};

// ==================== IDENTITAS PAKET TRYOUT ====================
const TRYOUT_ID = "TIU2";

const buildLegacyKeys = (uid) => [
  `tryout_answers_${uid}`,
  `tryout_time_left_${uid}`,
  `tryout_current_index_${uid}`,
  `tryout_is_finished_${uid}`,
];

const TIU2 = () => {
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

export default TIU2;