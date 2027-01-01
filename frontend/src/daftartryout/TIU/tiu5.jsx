import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "../tryout.css";
import api from "../../api/api";

// ========================================================================
// DATA SOAL — TIU PAKET 5
// - Soal 1-30: Ketidaksamaan gambar (carilah gambar yang berbeda)
// - Soal 31-60: Serial gambar (carilah gambar selanjutnya pada seri)
// - Soal 61-91: Matriks gambar (irama dan analogi)
// - Soal 92-96: Soal cerita / berhitung
// - Soal 97-101: Gambar tiga dimensi (jaring-jaring kubus)
// ========================================================================

const soalTIU = [
  // ================= KETIDAKSAMAAN GAMBAR (1-30) =================
  {
    id: 1,
    section: "TIU",
    gambar: "/tiu5/TIU5.01.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 2,
    section: "TIU",
    gambar: "/tiu5/TIU5.02.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 3,
    section: "TIU",
    gambar: "/tiu5/TIU5.03.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 4,
    section: "TIU",
    gambar: "/tiu5/TIU5.04.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 5,
    section: "TIU",
    gambar: "/tiu5/TIU5.05.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 6,
    section: "TIU",
    gambar: "/tiu5/TIU5.06.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 7,
    section: "TIU",
    gambar: "/tiu5/TIU5.07.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 8,
    section: "TIU",
    gambar: "/tiu5/TIU5.08.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 9,
    section: "TIU",
    gambar: "/tiu5/TIU5.09.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 10,
    section: "TIU",
    gambar: "/tiu5/TIU5.10.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 11,
    section: "TIU",
    gambar: "/tiu5/TIU5.11.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 12,
    section: "TIU",
    gambar: "/tiu5/TIU5.12.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 13,
    section: "TIU",
    gambar: "/tiu5/TIU5.13.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 14,
    section: "TIU",
    gambar: "/tiu5/TIU5.14.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 15,
    section: "TIU",
    gambar: "/tiu5/TIU5.15.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 16,
    section: "TIU",
    gambar: "/tiu5/TIU5.16.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 17,
    section: "TIU",
    gambar: "/tiu5/TIU5.17.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 18,
    section: "TIU",
    gambar: "/tiu5/TIU5.18.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 19,
    section: "TIU",
    gambar: "/tiu5/TIU5.19.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 20,
    section: "TIU",
    gambar: "/tiu5/TIU5.20.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 21,
    section: "TIU",
    gambar: "/tiu5/TIU5.21.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 22,
    section: "TIU",
    gambar: "/tiu5/TIU5.22.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 23,
    section: "TIU",
    gambar: "/tiu5/TIU5.23.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 24,
    section: "TIU",
    gambar: "/tiu5/TIU5.24.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 25,
    section: "TIU",
    gambar: "/tiu5/TIU5.25.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 26,
    section: "TIU",
    gambar: "/tiu5/TIU5.26.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 27,
    section: "TIU",
    gambar: "/tiu5/TIU5.27.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 28,
    section: "TIU",
    gambar: "/tiu5/TIU5.28.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 29,
    section: "TIU",
    gambar: "/tiu5/TIU5.29.png",
    soal: "Carilah gambar yang berbeda.",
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
    id: 30,
    section: "TIU",
    gambar: "/tiu5/TIU5.30.png",
    soal: "Carilah gambar yang berbeda.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "A",
  },

  // ================= SERIAL GAMBAR (31-60) =================
  {
    id: 31,
    section: "TIU",
    gambar: "/tiu5/TIU5.31.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 32,
    section: "TIU",
    gambar: "/tiu5/TIU5.32.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 33,
    section: "TIU",
    gambar: "/tiu5/TIU5.33.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    gambar: "/tiu5/TIU5.34.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 35,
    section: "TIU",
    gambar: "/tiu5/TIU5.35.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 36,
    section: "TIU",
    gambar: "/tiu5/TIU5.36.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 37,
    section: "TIU",
    gambar: "/tiu5/TIU5.37.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 38,
    section: "TIU",
    gambar: "/tiu5/TIU5.38.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 39,
    section: "TIU",
    gambar: "/tiu5/TIU5.39.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 40,
    section: "TIU",
    gambar: "/tiu5/TIU5.40.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 41,
    section: "TIU",
    gambar: "/tiu5/TIU5.41.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 42,
    section: "TIU",
    gambar: "/tiu5/TIU5.42.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 43,
    section: "TIU",
    gambar: "/tiu5/TIU5.43.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 44,
    section: "TIU",
    gambar: "/tiu5/TIU5.44.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 45,
    section: "TIU",
    gambar: "/tiu5/TIU5.45.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 46,
    section: "TIU",
    gambar: "/tiu5/TIU5.46.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 47,
    section: "TIU",
    gambar: "/tiu5/TIU5.47.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 48,
    section: "TIU",
    gambar: "/tiu5/TIU5.48.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 49,
    section: "TIU",
    gambar: "/tiu5/TIU5.49.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 50,
    section: "TIU",
    gambar: "/tiu5/TIU5.50.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 51,
    section: "TIU",
    gambar: "/tiu5/TIU5.51.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 52,
    section: "TIU",
    gambar: "/tiu5/TIU5.52.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 53,
    section: "TIU",
    gambar: "/tiu5/TIU5.53.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 54,
    section: "TIU",
    gambar: "/tiu5/TIU5.54.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 55,
    section: "TIU",
    gambar: "/tiu5/TIU5.55.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 56,
    section: "TIU",
    gambar: "/tiu5/TIU5.56.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 57,
    section: "TIU",
    gambar: "/tiu5/TIU5.57.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 58,
    section: "TIU",
    gambar: "/tiu5/TIU5.58.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 59,
    section: "TIU",
    gambar: "/tiu5/TIU5.59.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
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
    id: 60,
    section: "TIU",
    gambar: "/tiu5/TIU5.60.png",
    soal: "Carilah gambar selanjutnya pada seri gambar berikut ini.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "C",
  },

  // ================= MATRIKS GAMBAR (61-91) =================
  {
    id: 61,
    section: "TIU",
    gambar: "/tiu5/TIU5.61.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 62,
    section: "TIU",
    gambar: "/tiu5/TIU5.62.png",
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
    id: 63,
    section: "TIU",
    gambar: "/tiu5/TIU5.63.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 64,
    section: "TIU",
    gambar: "/tiu5/TIU5.64.png",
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
    id: 65,
    section: "TIU",
    gambar: "/tiu5/TIU5.65.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 66,
    section: "TIU",
    gambar: "/tiu5/TIU5.66.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 67,
    section: "TIU",
    gambar: "/tiu5/TIU5.67.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 68,
    section: "TIU",
    gambar: "/tiu5/TIU5.68.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 69,
    section: "TIU",
    gambar: "/tiu5/TIU5.69.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 70,
    section: "TIU",
    gambar: "/tiu5/TIU5.70.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 71,
    section: "TIU",
    gambar: "/tiu5/TIU5.71.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 72,
    section: "TIU",
    gambar: "/tiu5/TIU5.72.png",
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
    id: 73,
    section: "TIU",
    gambar: "/tiu5/TIU5.73.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 74,
    section: "TIU",
    gambar: "/tiu5/TIU5.74.png",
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
    id: 75,
    section: "TIU",
    gambar: "/tiu5/TIU5.75.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 76,
    section: "TIU",
    gambar: "/tiu5/TIU5.76.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    gambar: "/tiu5/TIU5.77.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 78,
    section: "TIU",
    gambar: "/tiu5/TIU5.78.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 79,
    section: "TIU",
    gambar: "/tiu5/TIU5.79.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 80,
    section: "TIU",
    gambar: "/tiu5/TIU5.80.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 81,
    section: "TIU",
    gambar: "/tiu5/TIU5.81.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 82,
    section: "TIU",
    gambar: "/tiu5/TIU5.82.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 83,
    section: "TIU",
    gambar: "/tiu5/TIU5.83.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 84,
    section: "TIU",
    gambar: "/tiu5/TIU5.84.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 85,
    section: "TIU",
    gambar: "/tiu5/TIU5.85.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 86,
    section: "TIU",
    gambar: "/tiu5/TIU5.86.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 87,
    section: "TIU",
    gambar: "/tiu5/TIU5.87.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 88,
    section: "TIU",
    gambar: "/tiu5/TIU5.88.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    gambar: "/tiu5/TIU5.89.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 90,
    section: "TIU",
    gambar: "/tiu5/TIU5.90.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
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
    id: 91,
    section: "TIU",
    gambar: "/tiu5/TIU5.91.png",
    soal: "Carilah gambar yang sesuai untuk melengkapi irama gambar berikut.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "E",
  },

  // ================= SOAL CERITA (92-96) =================
  {
    id: 92,
    section: "TIU",
    soal: "Jarak kota Surabaya-Yogyakarta adalah 360 km. Robi berangkat pada pukul 08.00 dengan kecepatan 40 km/jam, sedangkan Irvan berangkat pada pukul 09.00 dengan kecepatan 50 km/jam. Pada pukul berapakah Irvan akan menyusul Robi?",
    opsi: {
      A: "11.00",
      B: "12.00",
      C: "13.00",
      D: "14.00",
      E: "15.00",
    },
    jawaban: "C",
  },
  {
    id: 93,
    section: "TIU",
    soal: "Jarak kota A dan B adalah 320 km. Rendra berkendara dari kota A dengan kecepatan 30 km/jam, sedangkan Ansori berkendara dari kota B dengan kecepatan 50 km/jam. Jika mereka berangkat pada jam yang sama, yaitu pukul 08.00, mereka akan berpapasan pada pukul …",
    opsi: {
      A: "10.00",
      B: "11.00",
      C: "12.00",
      D: "13.00",
      E: "14.00",
    },
    jawaban: "C",
  },
  {
    id: 94,
    section: "TIU",
    soal: "Pak Sarto pergi berkendara menggunakan sepeda motor dari kota Yogyakarta ke Solo dengan kecepatan rata-rata 60 km/jam, kemudian pulang dari Solo-Yogyakarta dengan kecepatan rata-rata 50 km/jam. Berapakah rata-rata kecepatan pergi-pulang …",
    opsi: {
      A: "48,33 km/jam",
      B: "54,33 km/jam",
      C: "55 km/jam",
      D: "54,54 km/jam",
      E: "60 km/jam",
    },
    jawaban: "D",
  },
  {
    id: 95,
    section: "TIU",
    soal: "Sebuah truk yang bermuatan 118 ton gula, masih bisa dimuati lagi sebanyak 400 kg. Banyaknya kapasitas truk tersebut adalah … pon.",
    opsi: {
      A: "1.525 pon",
      B: "3.050 pon",
      C: "762,5 pon",
      D: "7.625 pon",
      E: "15.250 pon",
    },
    jawaban: "E",
  },
  {
    id: 96,
    section: "TIU",
    soal: "Seseorang membeli 4 buah buku dengan harga per buah Rp4.000,00 dan membeli lagi 8 buku dengan harga Rp5.500,00. Rata-rata harga keseluruhan buku adalah ….",
    opsi: {
      A: "Rp5.300,00",
      B: "Rp4.500,00",
      C: "Rp4.800,00",
      D: "Rp5.250,00",
      E: "Rp5.000,00",
    },
    jawaban: "E",
  },

  // ================= GAMBAR TIGA DIMENSI / JARING-JARING KUBUS (97-101) =================
  {
    id: 97,
    section: "TIU",
    gambar: "/tiu5/TIU5.97.png",
    soal: "Carilah jaring-jaring kubus yang sesuai.",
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
    id: 98,
    section: "TIU",
    gambar: "/tiu5/TIU5.98.png",
    soal: "Carilah jaring-jaring kubus yang sesuai.",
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
    id: 99,
    section: "TIU",
    gambar: "/tiu5/TIU5.99.png",
    soal: "Carilah jaring-jaring kubus yang sesuai.",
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
    id: 100,
    section: "TIU",
    gambar: "/tiu5/TIU5.100.png",
    soal: "Carilah jaring-jaring kubus yang sesuai.",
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
    id: 101,
    section: "TIU",
    gambar: "/tiu5/TIU5.101.png",
    soal: "Carilah jaring-jaring kubus yang sesuai.",
    opsi: {
      A: "A",
      B: "B",
      C: "C",
      D: "D",
      E: "E",
    },
    jawaban: "E",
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
const TRYOUT_ID = "TIU5";

const buildLegacyKeys = (uid) => [
  `tryout_answers_${uid}`,
  `tryout_time_left_${uid}`,
  `tryout_current_index_${uid}`,
  `tryout_is_finished_${uid}`,
];

const TIU5 = () => {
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
        jenis_tryout: "TIU Paket 5",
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

export default TIU5;

