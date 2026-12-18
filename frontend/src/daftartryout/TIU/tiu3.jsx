import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "../tryout.css";
import api from "../../api/api";

// ========================================================================
// DATA SOAL — TIU PAKET 3 (100 SOAL BERHITUNG CEPAT + PERBANDINGAN KUANTITATIF)
// CATATAN:
// - Soal 1-50: Paket Soal Berhitung Cepat (aritmatika).
// - Soal 51-100: Paket Soal Perbandingan Kuantitatif.
// - Kunci jawaban disesuaikan dengan daftar yang diberikan.
// ========================================================================

const soalTIU = [
  {
    id: 1,
    section: "TIU",
    soal: "2 × 15 + 75 : 15 − 5 × 12 = ....",
    opsi: {
      A: "−24",
      B: "24",
      C: "−25",
      D: "25",
      E: "360",
    },
    jawaban: "C",
  },
  {
    id: 2,
    section: "TIU",
    soal: "8,91 × 16 + 8,91 × 19 − 8,91 × 33 = ....",
    opsi: {
      A: "15,41",
      B: "17,82",
      C: "35,64",
      D: "64,72",
      E: "191,44",
    },
    jawaban: "B",
  },
  {
    id: 3,
    section: "TIU",
    soal: "4,2 × 23 + 2,1 × 27 + 23 × 1,7 + 27 × 4,2 = ....",
    opsi: {
      A: "8,27",
      B: "112,4",
      C: "224",
      D: "295",
      E: "309",
    },
    jawaban: "D",
  },
  {
    id: 4,
    section: "TIU",
    soal: "562,3455 : 6,99 = ....",
    opsi: {
      A: "9,55",
      B: "50,15",
      C: "80,45",
      D: "100,35",
      E: "200,52",
    },
    jawaban: "C",
  },
  {
    id: 5,
    section: "TIU",
    soal: "67,68² − 32,32² = ....",
    opsi: {
      A: "2.994",
      B: "3.536",
      C: "3.636",
      D: "3.836",
      E: "4.056",
    },
    jawaban: "B",
  },
  {
    id: 6,
    section: "TIU",
    soal: "Hasil dari (1/2)² + 3 × 7/9 − 5/6 = ....",
    opsi: {
      A: "5/12",
      B: "7/12",
      C: "11/12",
      D: "11/12",
      E: "13/12",
    },
    jawaban: "C",
  },
  {
    id: 7,
    section: "TIU",
    soal: "16 2/3% dari 4.500 adalah ....",
    opsi: {
      A: "750",
      B: "705,33",
      C: "667,67",
      D: "560",
      E: "450",
    },
    jawaban: "A",
  },
  {
    id: 8,
    section: "TIU",
    soal: "Hasil dari 5,6 : (4/10 + 16%) × 5,12 = ....",
    opsi: {
      A: "51,2",
      B: "51,8",
      C: "60,12",
      D: "62,4",
      E: "70,6",
    },
    jawaban: "A",
  },
  {
    id: 9,
    section: "TIU",
    gambar: "/tiu3/TIU3.09.png",
    opsi: {
      A: "1,20",
      B: "1,44",
      C: "1,33",
      D: "2,56",
      E: "4,00",
    },
    jawaban: "A",
  },
  {
    id: 10,
    section: "TIU",
    gambar: "/tiu3/TIU3.10.png",
    opsi: {
      A: "2",
      B: "3",
      C: "6",
      D: "9",
      E: "27",
    },
    jawaban: "B",
  },
  {
    id: 11,
    section: "TIU",
    soal: "444,88 : 88,4 = ....",
    opsi: {
      A: "5,033",
      B: "50,33",
      C: "51,23",
      D: "7,881",
      E: "70,81",
    },
    jawaban: "A",
  },
  {
    id: 12,
    section: "TIU",
    soal: "256,374 + 6,246 − 176,27 = ....",
    opsi: {
      A: "44,55",
      B: "50,4",
      C: "86,35",
      D: "124,45",
      E: "144,5",
    },
    jawaban: "C",
  },
  {
    id: 13,
    section: "TIU",
    soal: "Nilai dari (2014 − 2055 − 2088 − 2199) + (2087 − 2015 + 2200 + 2057) adalah ....",
    opsi: {
      A: "−1",
      B: "0",
      C: "1",
      D: "2",
      E: "2013",
    },
    jawaban: "C",
  },
  {
    id: 14,
    section: "TIU",
    soal: "0,575 : 0,025 = .....",
    opsi: {
      A: "25",
      B: "23",
      C: "22",
      D: "21",
      E: "27",
    },
    jawaban: "B",
  },
  {
    id: 15,
    section: "TIU",
    soal: "999% dari 0,637637637… adalah ...",
    opsi: {
      A: "63",
      B: "64",
      C: "63,7",
      D: "0,637",
      E: "6,37",
    },
    jawaban: "E",
  },
  {
    id: 16,
    section: "TIU",
    soal: "Jika 6⁴ + 6⁴ + 6⁴ + 6⁴ + 6⁴ + 6⁴ = (2 × a)ⁿ, dengan a dan n bilangan bulat maka nilai a + n ....",
    opsi: {
      A: "3",
      B: "4",
      C: "5",
      D: "8",
      E: "9",
    },
    jawaban: "D",
  },
  {
    id: 17,
    section: "TIU",
    soal: "(17 × 125 + 83 × 125) : 25 = ....",
    opsi: {
      A: "20",
      B: "200",
      C: "320",
      D: "500",
      E: "720",
    },
    jawaban: "D",
  },
  {
    id: 18,
    section: "TIU",
    soal: "634 + 8 × 125 − 2.048 : 64 = ....",
    opsi: {
      A: "1.456",
      B: "1.602",
      C: "1.666",
      D: "1.774",
      E: "1.888",
    },
    jawaban: "B",
  },
  {
    id: 19,
    section: "TIU",
    soal: "(180 : 9)² − (120 − 101)² = ...",
    opsi: {
      A: "29",
      B: "31",
      C: "33",
      D: "37",
      E: "39",
    },
    jawaban: "E",
  },
  {
    id: 20,
    section: "TIU",
    soal: "6,655² − 3,345² + 756,2 = ...",
    opsi: {
      A: "789,3",
      B: "679,3",
      C: "885,4",
      D: "837,4",
      E: "998,7",
    },
    jawaban: "A",
  },
  {
    id: 21,
    section: "TIU",
    soal: "51% dari 576% dari 22/576 = ...",
    opsi: {
      A: "0,0221",
      B: "0,1122",
      C: "1,2452",
      D: "4,2248",
      E: "45,162",
    },
    jawaban: "B",
  },
  {
    id: 22,
    section: "TIU",
    soal: "(6 × 31)² − (201 − 14)² = ...",
    opsi: {
      A: "373",
      B: "186",
      C: "36",
      D: "−186",
      E: "−373",
    },
    jawaban: "E",
  },
  {
    id: 23,
    section: "TIU",
    soal: "Nilai 37,5% dari 0,333 adalah ...",
    opsi: {
      A: "0,008",
      B: "0,015",
      C: "0,1",
      D: "0,125",
      E: "0,321",
    },
    jawaban: "D",
  },
  {
    id: 24,
    section: "TIU",
    soal: "225,225 : 22,5 = ....",
    opsi: {
      A: "100",
      B: "100,01",
      C: "10",
      D: "10,1",
      E: "10,01",
    },
    jawaban: "E",
  },
  {
    id: 25,
    section: "TIU",
    soal: "3/2 dari (2/3 + 2/7) adalah ....",
    opsi: {
      A: "1/7",
      B: "8/21",
      C: "10/21",
      D: "13/21",
      E: "16/21",
    },
    jawaban: "D",
  },
  {
    id: 26,
    section: "TIU",
    soal: "(1/8 + 1/3) dibagi 2 7/24 adalah ....",
    opsi: {
      A: "0,333",
      B: "0,125",
      C: "0,375",
      D: "0,2",
      E: "0,4",
    },
    jawaban: "D",
  },
  {
    id: 27,
    section: "TIU",
    soal: "2 1/3 − 3 1/2 + 4 1/4 = ...",
    opsi: {
      A: "3 1/12",
      B: "2 5/12",
      C: "2 7/12",
      D: "4 1/2",
      E: "5 5/12",
    },
    jawaban: "A",
  },
  {
    id: 28,
    section: "TIU",
    soal: "5/4 + 3 1/3 ÷ 10/11 ÷ 1/3 = ...",
    opsi: {
      A: "12 1/4",
      B: "11 3/4",
      C: "12 3/4",
      D: "11 1/4",
      E: "13 1/2",
    },
    jawaban: "A",
  },
  {
    id: 29,
    section: "TIU",
    soal: "Manakah nilai berikut yang terbesar?",
    opsi: {
      A: "1/3 dari 24",
      B: "2/7 dari 28",
      C: "1/9 dari 72",
      D: "1/4 dari 32",
      E: "2/3 dari 15",
    },
    jawaban: "E",
  },
  {
    id: 30,
    section: "TIU",
    soal: "Nilai dari 1/6 + (1/6 ÷ 1/6) + 1/6 adalah ....",
    opsi: {
      A: "1 1/6",
      B: "1 1/3",
      C: "1 1/2",
      D: "1 5/6",
      E: "1 2/3",
    },
    jawaban: "B",
  },
  {
    id: 31,
    section: "TIU",
    soal: "15,01% dari 1.501 adalah ....",
    opsi: {
      A: "221,3001",
      B: "222,3001",
      C: "223,3001",
      D: "224,3001",
      E: "225,3001",
    },
    jawaban: "E",
  },
  {
    id: 32,
    section: "TIU",
    soal: "6 × 2³ × 3² = ....",
    opsi: {
      A: "36 × 9",
      B: "18 × 6 × 3",
      C: "63 × 8",
      D: "40 × 2 × 3",
      E: "36 × 6 × 2",
    },
    jawaban: "E",
  },
  {
    id: 33,
    section: "TIU",
    soal: "Jika 3ab + 6b = 18, maka ab + 2b = ....",
    opsi: {
      A: "2",
      B: "3",
      C: "4",
      D: "6",
      E: "9",
    },
    jawaban: "D",
  },
  {
    id: 34,
    section: "TIU",
    soal: "Jika 3a − c = 3b dan a − b = 4 maka c = ....",
    opsi: {
      A: "3",
      B: "4",
      C: "6",
      D: "12",
      E: "72",
    },
    jawaban: "D",
  },
  {
    id: 35,
    section: "TIU",
    soal: "Jika a = 4 dan b < 8 maka ....",
    opsi: {
      A: "8a − 2b > 15",
      B: "8a − 2b ≥ 16",
      C: "8a − 2b ≤ 16",
      D: "8a − 2b < 16",
      E: "8a − 2b > 16",
    },
    jawaban: "E",
  },
  {
    id: 36,
    section: "TIU",
    soal: "Diketahui p, q adalah dua bilangan yang berbeda. Jika pq = 0 dan p − q = p − 1 maka ....",
    opsi: {
      A: "2p = 3q",
      B: "pq = 2q",
      C: "pq = 1",
      D: "2p = 0",
      E: "2q = 0",
    },
    jawaban: "E",
  },
  {
    id: 37,
    section: "TIU",
    soal: "Bilangan bulat positif genap yang habis dibagi 3, 4, dan 8 maka 2k − 8 adalah ....",
    opsi: {
      A: "186",
      B: "≥ 88",
      C: "88",
      D: "40",
      E: "≥ 40",
    },
    jawaban: "E",
  },
  {
    id: 38,
    section: "TIU",
    soal: "Jika a > b dan b = √36 maka a × b adalah ....",
    opsi: {
      A: "> 36",
      B: "= 36",
      C: "< 36",
      D: "≥ 36",
      E: "≤ 36",
    },
    jawaban: "A",
  },
  {
    id: 39,
    section: "TIU",
    soal: "Jika X, Y, dan Z adalah bilangan bulat positif kurang dari 25 dan TIDAK habis dibagi 3, tetapi habis dibagi 5, jika X < Y < Z maka nilai dari XZ − Y adalah ....",
    opsi: {
      A: "65",
      B: "85",
      C: "90",
      D: "135",
      E: "185",
    },
    jawaban: "C",
  },
  {
    id: 40,
    section: "TIU",
    soal: "Jika a = b maka 4a + 3b = ....",
    opsi: {
      A: "7",
      B: "7b",
      C: "7ab",
      D: "2ab",
      E: "2a",
    },
    jawaban: "B",
  },
  {
    id: 41,
    section: "TIU",
    soal: "Jika a × b = 12 dengan a dan b adalah bilangan bulat positif maka nilai maksimum a + b − 1 adalah ....",
    opsi: {
      A: "6",
      B: "7",
      C: "8",
      D: "12",
      E: "13",
    },
    jawaban: "D",
  },
  {
    id: 42,
    section: "TIU",
    soal: "Jika p > 3 dan q > 4 maka nilai p × q adalah ....",
    opsi: {
      A: "<12",
      B: "=12",
      C: ">12",
      D: "≥20",
      E: ">20",
    },
    jawaban: "C",
  },
  {
    id: 43,
    section: "TIU",
    soal: "Jika p = a + 4 dan q = b − 4 dengan a < 0 dan b < 0, maka nilai 2p + 2q − 4 adalah ....",
    opsi: {
      A: "< −7",
      B: "< −6",
      C: "> −5",
      D: "< −4",
      E: "> −3",
    },
    jawaban: "D",
  },
  {
    id: 44,
    section: "TIU",
    soal: "Hasil dari penjumlahan: 11³ + 12³ + 13³ + 14³ + 15³ + 16³ adalah ....",
    opsi: {
      A: "5.981",
      B: "8.965",
      C: "11.228",
      D: "13.287",
      E: "15.471",
    },
    jawaban: "E",
  },
  {
    id: 45,
    section: "TIU",
    soal: "Diberikan x, y bilangan bulat positif. Jika x² adalah bilangan antara 9 dan 49 dan y = 50%x maka 2y − 1 adalah ...",
    opsi: {
      A: "3 < 2y − 1 < 6",
      B: "2 < 2y − 1 < 4",
      C: "2 < 2y − 1 < 6",
      D: "3 < 2y − 1 < 4",
      E: "4 < 2y − 1 < 5",
    },
    jawaban: "C",
  },
  {
    id: 46,
    section: "TIU",
    gambar: "/tiu3/TIU3.46.png",
    opsi: {
      A: "0,3",
      B: "0,03",
      C: "0,003",
      D: "0,0003",
      E: "0,00003",
    },
    jawaban: "D",
  },
  {
    id: 47,
    section: "TIU",
    soal: "Urutan bilangan dari terkecil hingga terbesar yang paling tepat adalah ...",
    opsi: {
      A: "0.3; 3/4; 0.7; 8/9",
      B: "0.3; 7/9; 0.7; 3/4",
      C: "0.35; 3/4; 0.8; 7/9",
      D: "0.35; 2/3; 0.8; 7/9",
      E: "0.3; 3/5; 0.7; 3/4",
    },
    jawaban: "E",
  },
  {
    id: 48,
    section: "TIU",
    soal: "Bentuk pecahan dari 0,1111… + 0,4444… − 0,7777… adalah ....",
    opsi: {
      A: "4/3",
      B: "2/9",
      C: "−4/3",
      D: "−2/9",
      E: "1/3",
    },
    jawaban: "D",
  },
  {
    id: 49,
    section: "TIU",
    soal: "7/70 − 7/700 − 7/7000 − 7/70000 = ....",
    opsi: {
      A: "6.123/70.000",
      B: "6.223/70.000",
      C: "6.233/70.000",
      D: "6.323/70.000",
      E: "6.333/70.000",
    },
    jawaban: "B",
  },
  {
    id: 50,
    section: "TIU",
    gambar: "/tiu3/TIU3.50.png",
    opsi: {
      A: "3",
      B: "6",
      C: "2/3",
      D: "1/6",
      E: "9",
    },
    jawaban: "E",
  },

  // --- Perbandingan Kuantitatif (51-100) ---
  {
    id: 51,
    section: "TIU",
    soal: "Jika a ≤ b dan b = c, relasi manakah di bawah ini yang TIDAK tepat?",
    opsi: {
      A: "a − 3 ≤ c − 3",
      B: "5a ≤ 5c",
      C: "a − c ≤ 0",
      D: "a + c > 2b",
      E: "3 − a ≥ 3 − b",
    },
    jawaban: "D",
  },
  {
    id: 52,
    section: "TIU",
    soal: "Jika a, b, c, d, e adalah bilangan bulat positif yang kurang dari 6 dengan a > b > c > d > e. Diketahui X = (a + e)/2, sementara Y = c maka ....",
    opsi: {
      A: "X < Y",
      B: "X = Y",
      C: "X > Y",
      D: "2X = Y",
      E: "X = 2Y",
    },
    jawaban: "B",
  },
  {
    id: 53,
    section: "TIU",
    soal: "Jika p adalah bilangan habis dibagi 6 dan nilainya di antara 13 dan 23, sedangkan q adalah bilangan yang habis dibagi 5 dan nilainya di antara 11 dan 19 maka pernyataan yang paling tepat adalah ....",
    opsi: {
      A: "p = q",
      B: "p > q",
      C: "p < q",
      D: "2p < q",
      E: "2q < p",
    },
    jawaban: "B",
  },
  {
    id: 54,
    section: "TIU",
    soal: "Jika a ≥ 3 maka nilai 5a + 3 ...",
    opsi: {
      A: "≥ 8",
      B: "= 18",
      C: "≥ 18",
      D: "= 23",
      E: "≥ 23",
    },
    jawaban: "C",
  },
  {
    id: 55,
    section: "TIU",
    soal: "Jika p = a + 8 dan q = a + 4 maka 3p − 2q = ....",
    opsi: {
      A: "a + 4",
      B: "a + 16",
      C: "a − 16",
      D: "5a + 12",
      E: "5a + 32",
    },
    jawaban: "B",
  },
  {
    id: 56,
    section: "TIU",
    soal: "Jika p = q + 2, q = r − 3, dan r = 6 maka yang benar adalah ....",
    opsi: {
      A: "p < q < r",
      B: "p < r < q",
      C: "q < r < p",
      D: "q < p < r",
      E: "r < p < q",
    },
    jawaban: "D",
  },
  {
    id: 57,
    section: "TIU",
    soal: "Diketahui x, y, dan z adalah bilangan positif, jika 2x < y dan 2y < 5z maka ....",
    opsi: {
      A: "y < z",
      B: "2x − y > z",
      C: "2x < z",
      D: "x < z",
      E: "x < 5/4 z",
    },
    jawaban: "E",
  },
  {
    id: 58,
    section: "TIU",
    soal: "Jika a > 0 dan b < 0 maka ....",
    opsi: {
      A: "a/b = 0",
      B: "a/b < 0",
      C: "a/b > 0",
      D: "a/b ≤ 0",
      E: "a/b ≥ 0",
    },
    jawaban: "B",
  },
  {
    id: 59,
    section: "TIU",
    gambar: "/tiu3/TIU3.59.png",
    opsi: {
      A: "p > q",
      B: "p = q",
      C: "p = 2q",
      D: "2p = q",
      E: "3q < p",
    },
    jawaban: "D",
  },
  {
    id: 60,
    section: "TIU",
    soal: "Diketahui x bilangan asli, jika p = 4x² + 4 dan q = (x − 1)(x + 1) maka ...",
    opsi: {
      A: "p = q",
      B: "p > q",
      C: "p < q",
      D: "p = 2q",
      E: "p dan q tidak dapat ditentukan",
    },
    jawaban: "B",
  },
  {
    id: 61,
    section: "TIU",
    soal: "Diketahui x, y, z bilangan positif. Jika x = 4³ + 5y, y = 4³, dan y = 1/6 z maka pernyataan yang benar adalah ...",
    opsi: {
      A: "z = x + y",
      B: "y = x + z",
      C: "x > z",
      D: "z < x",
      E: "x = z",
    },
    jawaban: "E",
  },
  {
    id: 62,
    section: "TIU",
    soal: "Jika x adalah 25,25% dari 0,375 dan y adalah 5/8 dari 0,275 maka ...",
    opsi: {
      A: "x = y",
      B: "x = 2y",
      C: "x = 3y",
      D: "x < y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "D",
  },
  {
    id: 63,
    section: "TIU",
    soal: "Diketahui A = 5/11 dari 55, B = 3/7 dari 84, dan C = 1/2 dari 122 maka pernyataan berikut yang benar adalah ...",
    opsi: {
      A: "A = B − C",
      B: "B = 2C − A",
      C: "C = A + 2B",
      D: "B = A − C",
      E: "C = A + B",
    },
    jawaban: "E",
  },
  {
    id: 64,
    section: "TIU",
    soal: "Diketahui a, b bilangan bulat positif dengan a < b. Jika x = 1/a − 1/b dan y = 1/(a − 1) − 1/(b + 1) maka ...",
    opsi: {
      A: "x < y",
      B: "x = y",
      C: "x = 2y",
      D: "x = 3y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "A",
  },
  {
    id: 65,
    section: "TIU",
    soal: "Diketahui x, y > 1. Jika y = √x − 5 maka ....",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "x = 12y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "A",
  },
  {
    id: 66,
    section: "TIU",
    soal: "Diketahui a dan b adalah bilangan positif. Jika a + b = 16 dan ab = 60 adalah ...",
    opsi: {
      A: "a < b",
      B: "a > b",
      C: "a = b",
      D: "2a = b",
      E: "Hubungan a dan b tidak dapat ditentukan",
    },
    jawaban: "E",
  },
  {
    id: 67,
    section: "TIU",
    soal: "Jika 4p/(2q − 3) = 2 dengan p dan q adalah bilangan asli maka ....",
    opsi: {
      A: "p < q",
      B: "p > q",
      C: "p = q",
      D: "p = 2q",
      E: "Hubungan p dan q tidak dapat ditentukan",
    },
    jawaban: "A",
  },
  {
    id: 68,
    section: "TIU",
    soal: "Jati memikirkan suatu bilangan positif kemudian mengalikannya dengan 5 dan mengkuadratkan hasilnya, kemudian menambahkannya dengan 100. Jati mendapatkan bilangan 356. Jika bilangan yang dipikirkan Jati adalah x dan y = 4 maka ....",
    opsi: {
      A: "x + y < 4",
      B: "x > y",
      C: "x < y",
      D: "x = y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "C",
  },
  {
    id: 69,
    section: "TIU",
    soal: "Jika x adalah luas persegi panjang dengan sisi-sisinya 56 cm dan 11 cm dan y adalah luas lingkaran yang mempunyai diameter 28 cm maka ....",
    opsi: {
      A: "x + y < 4",
      B: "x > y",
      C: "x < y",
      D: "x = y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "D",
  },
  {
    id: 70,
    section: "TIU",
    soal: "Jika x adalah panjang sisi miring segitiga siku-siku dengan panjang sisi tegaknya 24 dan 10 dan y adalah panjang sisi persegi yang luasnya 729 maka ....",
    opsi: {
      A: "x > y",
      B: "y < x + 2",
      C: "x > y + 2",
      D: "x = y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "B",
  },
  {
    id: 71,
    section: "TIU",
    soal: "Jika x = volume balok dengan panjang rusuk-rusuknya 20 cm, 24 cm, 30 cm dan y = volume tabung dengan jari-jari 14 cm dan tinggi 20 cm maka ....",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "x = y + 300",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "A",
  },
  {
    id: 72,
    section: "TIU",
    soal: "Jika P bilangan yang menyatakan 0,895 dari R dan Q bilangan yang menyatakan 44,75% dari 2R maka ...",
    opsi: {
      A: "P = Q",
      B: "P < Q",
      C: "P > Q",
      D: "P + 0,3 = Q",
      E: "P = Q + 0,5",
    },
    jawaban: "A",
  },
  {
    id: 73,
    section: "TIU",
    soal: "Jika x adalah jumlah bilangan genap antara 1 sampai dengan 1000 dan y adalah jumlah bilangan ganjil antara 1 sampai dengan 1000 maka ....",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "x = y + 100.101",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "B",
  },
  {
    id: 74,
    section: "TIU",
    soal: "Jika a sembarang bilangan, x = 9(−a)² + 6 dan y = −9a² + 6 maka ...",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "x = 9y + 8",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "A",
  },
  {
    id: 75,
    section: "TIU",
    soal: "Jika x = 1/5 − 1/7 dan y = 1/7 − 1/5 maka:",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "y = 2x − 15",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "A",
  },
  {
    id: 76,
    section: "TIU",
    soal: "Jika x = −5, y = 5, a = (x − y)² dan b = (y − x)² maka ...",
    opsi: {
      A: "a > b",
      B: "a < b",
      C: "a = b",
      D: "ab > b",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "C",
  },
  {
    id: 77,
    section: "TIU",
    soal: "Jika x²  − 16 = 0 dan y = 4 maka ...",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "2x > 2y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "D",
  },
  {
    id: 78,
    section: "TIU",
    soal: "Jika a = 4, b = 3, x = 3(4a − b), dan y = 4(3b − a) maka....",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "x ≤ y",
      E: "x dan y tidak dapat ditentukan",
    },
    jawaban: "A",
  },
  {
    id: 79,
    section: "TIU",
    soal: "Jika b < c + d dan a + b > c maka....",
    opsi: {
      A: "a < b < c",
      B: "d < c < a + b + c",
      C: "a + d < c < b + d",
      D: "a − d < c < a + b",
      E: "b − d < c < a + b",
    },
    jawaban: "E",
  },
  {
    id: 80,
    section: "TIU",
    soal: "Jika x = 6,5643 × 0,0005 + 100,352 × 0,0004 dan y = 1,2 maka ....",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "3x > y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "B",
  },
  {
    id: 81,
    section: "TIU",
    soal: "Diketahui jarak kota A dan B adalah 60 km. Jika X = lama waktu tempuh dengan kecepatan 60 km/jam dan Y = lama waktu tempuh dengan kecepatan 15 m/s maka ...",
    opsi: {
      A: "X > Y",
      B: "X < Y",
      C: "X = Y",
      D: "2X > 2Y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "B",
  },
  {
    id: 82,
    section: "TIU",
    soal: "Jika x = berat total 5 kotak dengan masing-masing kotak memiliki berat 10 pon dan y = berat 50 kotak dengan masing-masing kotak beratnya 5 ons maka ...",
    opsi: {
      A: "x > y",
      B: "x < y",
      C: "x = y",
      D: "2x > 2y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "C",
  },
  {
    id: 83,
    section: "TIU",
    soal: "Jika x adalah munculnya jumlah mata dadu berjumlah 9 pada pelemparan dua buah mata dadu bersamaan dan y adalah 25% dari 4/9 maka ...",
    opsi: {
      A: "x < y",
      B: "x = y",
      C: "x > y",
      D: "x = y + 40%",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "B",
  },
  {
    id: 84,
    section: "TIU",
    soal: "Karna memperoleh keuntungan 16% selama setahun, dengan investasi awal Rp120.000.000,00. Destra mendapatkan rata-rata keuntungan 12% per bulan dari omset Rp15.000.000,00. Tanpa menggunakan anuitas, jika x adalah keuntungan Karna selama setahun dan y adalah keuntungan Destra selama setahun maka ...",
    opsi: {
      A: "x < y",
      B: "x = y",
      C: "x > y",
      D: "y = 2x",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "A",
  },
  {
    id: 85,
    section: "TIU",
    soal: "Selama bulan Maret-Juni, Asrul berjualan masker dan hand sanitizer. Asrul berhasil menjual rata-rata 250 lusin masker setiap bulan dengan harga tiap masker adalah Rp3.000,00. Untuk hand sanitizer, Asrul berhasil menjual rata-rata 25 kodi setiap bulan dengan harga satuannya adalah Rp25.000,00. Jika x adalah omset penjualan masker selama 4 bulan dan y adalah omset penjualan hand sanitizer selama 4 bulan maka ...",
    opsi: {
      A: "x < y",
      B: "x = y",
      C: "x > y",
      D: "y = 2x",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "A",
  },
  {
    id: 86,
    section: "TIU",
    soal: "Diketahui a dan b adalah nilai positif dari a = √6 dan b = √3. Jika x = √a − √b dan y = √b maka ...",
    opsi: {
      A: "x < y",
      B: "x = y",
      C: "x > y",
      D: "y = 2x",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "A",
  },
  {
    id: 87,
    section: "TIU",
    soal: "Fredi menempuh jarak kota A dan B yang ditempuh dengan kecepatan 15 m/s dalam waktu 2,5 jam. Piter menempuh jarak A dan C yang ditempuh dengan kecepatan 60 km/jam dalam waktu 135 menit. Jika x adalah jarak kota A dan B dan y adalah jarak kota A dan C maka ....",
    opsi: {
      A: "x < y",
      B: "x = y",
      C: "x > y",
      D: "y = 2x",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "B",
  },
  {
    id: 88,
    section: "TIU",
    soal: "Jika x = 21² + 22² + 23² + ... + 30² dan y = 1² + 2² + 3² + ... + 100² maka ...",
    opsi: {
      A: "x < y",
      B: "x = y",
      C: "x > y",
      D: "y = 2x",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "C",
  },
  {
    id: 89,
    section: "TIU",
    soal: "Jika x adalah rata-rata dari 1, 2, 3, 4, 5, ..., 98, 99, dan y adalah median dari 51, 50, 52, 48, 47, 40, 60 maka ....",
    opsi: {
      A: "x < y",
      B: "x = y",
      C: "x > y",
      D: "y = 2x",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "B",
  },
  {
    id: 90,
    section: "TIU",
    soal: "Jika x adalah keliling segitiga siku-siku dengan panjang sisi siku-sikunya adalah 9 cm dan 14 cm, sedangkan y adalah keliling persegi Panjang dengan ukuran Panjang dan lebarnya yaitu 11 cm dan 7 cm maka ...",
    opsi: {
      A: "x + 6 < y",
      B: "x = y",
      C: "x > y",
      D: "y = x + 6",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "D",
  },
  {
    id: 91,
    section: "TIU",
    soal: "Nilai rata-rata seleksi kompetensi dasar (SKD) adalah 300. Rata-rata nilai SKD peserta laki-laki dan peserta perempuan di kelas tersebut berturut-turut 315 dan 280. Jika x adalah banyak peserta laki-laki dan y adalah banyak peserta perempuan maka ....",
    opsi: {
      A: "x < y",
      B: "x = y",
      C: "x > y",
      D: "x = 4/5 y",
      E: "Hubungan x dan y tidak dapat ditentukan",
    },
    jawaban: "A",
  },
  {
    id: 92,
    section: "TIU",
    soal: "Dalam suatu kelas perbandingan antara siswa perempuan dan siswa laki-laki adalah 4 : 3. Jika selisih jumlah siswa perempuan dan laki-laki adalah 5 maka banyak siswa dalam kelas tersebut adalah ....",
    opsi: {
      A: "28",
      B: "35",
      C: "40",
      D: "42",
      E: "50",
    },
    jawaban: "B",
  },
  {
    id: 93,
    section: "TIU",
    soal: "Asrul memproduksi masker kain dengan cara menjahit sendiri. Ia hanya mampu memproduksi 90 buah masker kain dalam 3 hari. Bila ia bekerja selama empat minggu, masker kain yang dapat diproduksi adalah ...",
    opsi: {
      A: "15 kodi",
      B: "20 kodi",
      C: "21 kodi",
      D: "24 kodi",
      E: "42 kodi",
    },
    jawaban: "E",
  },
  {
    id: 94,
    section: "TIU",
    soal: "Seorang peternak sapi memperkirakan jika persediaan pakannya cukup untuk 16 hari bila dimakan oleh 20 ekor sapi. Jika pada hari kelima sapi terjual 4 maka sisa persediaan pakan dapat digunakan untuk ... hari.",
    opsi: {
      A: "12",
      B: "13",
      C: "14",
      D: "15",
      E: "16",
    },
    jawaban: "D",
  },
  {
    id: 95,
    section: "TIU",
    soal: "Sebuah pembangunan rumah dapat diselesaikan dalam waktu 60 hari oleh 4 orang pekerja. Agar pekerjaan cepat selesai dalam jangka waktu 24 hari, jumlah tambahan pekerja yang dibutuhkan adalah ....",
    opsi: {
      A: "2 orang",
      B: "3 orang",
      C: "4 orang",
      D: "5 orang",
      E: "6 orang",
    },
    jawaban: "E",
  },
  {
    id: 96,
    section: "TIU",
    soal: "Seekor kambing dapat menghabiskan ladang rumput selama 6 hari, sedangkan seekor sapi dapat menghabiskan ladang rumput selama 3 hari. Jika seekor kambing dan sapi bersama sama menghabiskan sebuah ladang rumput maka waktu yang diperlukan adalah ...",
    opsi: {
      A: "2 hari",
      B: "3 hari",
      C: "4 hari",
      D: "5 hari",
      E: "6 hari",
    },
    jawaban: "A",
  },
  {
    id: 97,
    section: "TIU",
    soal: "Satu tim yang terdiri atas 9 orang dapat menyelesaikan sebuah pekerjaan dalam 16 hari. Bila tiga orang dari tim tersebut tidak dapat bekerja karena sakit, berapa persen penambahan hari untuk menyelesaikan pekerjaan tersebut?",
    opsi: {
      A: "25%",
      B: "33,33%",
      C: "40%",
      D: "50%",
      E: "60%",
    },
    jawaban: "D",
  },
  {
    id: 98,
    section: "TIU",
    soal: "Pak Dharma pergi berkendara menggunakan mobil dari kota Semarang ke Pekalongan dengan kecepatan rata-rata 56 km/jam, kemudian pulang dari Pekalongan ke Semarang dengan kecepatan rata-rata 42 km/jam. Berapakah rata-rata kecepatan pergi-pulang ...",
    opsi: {
      A: "48 km/jam",
      B: "48,33 km/jam",
      C: "49 km/jam",
      D: "50 km/jam",
      E: "52,14 km/jam",
    },
    jawaban: "A",
  },
  {
    id: 99,
    section: "TIU",
    soal: "Sebuah mesin dapat memproduksi barang sebanyak 15 lusin dalam waktu 4 jam. Banyak produksi yang dikerjakan oleh 8 mesin dalam waktu 6 jam adalah...",
    opsi: {
      A: "64 kodi",
      B: "90 kodi",
      C: "105 kodi",
      D: "108 kodi",
      E: "120 kodi",
    },
    jawaban: "D",
  },
  {
    id: 100,
    section: "TIU",
    soal: "Seseorang bersepeda motor dengan kecepatan tetap menempuh jarak 30 km dalam waktu 45 menit. Berapa jam waktu yang ia perlukan untuk menempuh jarak 120 km?",
    opsi: {
      A: "2",
      B: "2,5",
      C: "3",
      D: "3,5",
      E: "4",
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
const TRYOUT_ID = "TIU3";

const buildLegacyKeys = (uid) => [
  `tryout_answers_${uid}`,
  `tryout_time_left_${uid}`,
  `tryout_current_index_${uid}`,
  `tryout_is_finished_${uid}`,
];

const TIU3 = () => {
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
        jenis_tryout: "TIU Paket 3",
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

export default TIU3;
