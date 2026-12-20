import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import api from "../api/api";

// Worker PDF lokal (public/pdf.worker.min.js) agar viewer tidak
// bergantung pada CDN dan tetap jalan di jaringan lambat.
pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.js`;

export default function Peserta() {
  const [akun, setAkun] = useState(null);
  const [riwayat, setRiwayat] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [viewerFile, setViewerFile] = useState(null);
  const [viewerTitle, setViewerTitle] = useState("");
  const [viewerNumPages, setViewerNumPages] = useState(null);
  const [viewerScale, setViewerScale] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? 0.6 : 1,
  );
  const [viewerError, setViewerError] = useState(null);
  const viewerBoxRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showMateri, setShowMateri] = useState(false);
  const [showPembahasan, setShowPembahasan] = useState(false);

  useEffect(() => {
    fetchRiwayat();
  }, []);

  const fetchRiwayat = async () => {
    setLoading(true);
    setError(null);

    const isLoggedIn = sessionStorage.getItem("isLoggedIn");
    const userId = sessionStorage.getItem("userId");

    if (isLoggedIn !== "true" || !userId) {
      setError("Sesi login tidak ditemukan. Silakan login kembali.");
      setLoading(false);
      return;
    }

    try {
      const res = await api.get("/peserta/riwayat", {
        params: { user_id: userId },
      });

      // Tambahkan password dummy
      if (res.data.akun) {
        res.data.akun.password = "••••••••";
      }

      setAkun(res.data.akun);
      setRiwayat(res.data.riwayat);
    } catch (err) {
      console.error(err);
      setError("Gagal memuat riwayat tryout. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Paket BASARNAS mencakup semua tryout berskala maks 100 dengan passing
  // grade 70: jenis yang mengandung kata "basarnas" (Try Out Basarnas,
  // Kompetensi Umum/Khusus BASARNAS, dll.) DAN paket "Paket Khusus Operasi
  // SAR 1/2" yang dikirim dari basarnas6.jsx / basarnas7.jsx tetapi TIDAK
  // mengandung kata "basarnas".
  const isBasarnas = (jenis) => {
    const j = String(jenis || "").toLowerCase();
    return j.includes("basarnas") || j.includes("operasi sar");
  };

  // Passing grade per jenis tryout.
  // BUG lama: semua jenis memakai >= 300, sehingga nilai Basarnas
  // (maks 100, lulus >= 70) selalu terbaca "Tidak Lulus".
  const getPassingGrade = (jenis) => {
    if (!jenis) return 300;
    if (isBasarnas(jenis)) return 70;
    const j = String(jenis).toLowerCase();
    if (j === "twk") return 65;
    if (j === "tiu") return 80;
    if (j === "tkp") return 166;
    return 300; // TRYOUT_LENGKAP / TO BKN (total TWK+TIU+TKP)
  };

  const isLulus = (jenis, nilai) =>
    Number(nilai) >= Number(getPassingGrade(jenis));

  const getScoreColor = (score, jenis) => {
    const nilai = Number(score) || 0;
    if (isBasarnas(jenis)) {
      if (nilai >= 85) return "#2563EB";
      if (nilai >= 70) return "#10b981";
      if (nilai >= 50) return "#f59e0b";
      return "#ef4444";
    }
    if (nilai >= 400) return "#2563EB";
    if (nilai >= 300) return "#10b981";
    if (nilai >= 200) return "#f59e0b";
    return "#ef4444";
  };

  const getScoreLabel = (score, jenis) => {
    const nilai = Number(score) || 0;
    if (isBasarnas(jenis)) {
      if (nilai >= 85) return "Excellent";
      if (nilai >= 70) return "Good";
      if (nilai >= 50) return "Average";
      return "Needs Improvement";
    }
    if (nilai >= 400) return "Excellent";
    if (nilai >= 300) return "Good";
    if (nilai >= 200) return "Average";
    return "Needs Improvement";
  };

  // Handle logout
  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    // Hapus semua data session
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("userId");
    sessionStorage.removeItem("userRole");
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    // Redirect ke halaman login
    window.location.href = "/login";
  };

  // Calculate statistics
  const totalTryouts = riwayat.length;
  const lowestScore =
    totalTryouts > 0 ? Math.min(...riwayat.map((r) => r.total_nilai)) : 0;
  const highestScore =
    totalTryouts > 0 ? Math.max(...riwayat.map((r) => r.total_nilai)) : 0;
  const totalDuration =
    totalTryouts > 0
      ? riwayat.reduce((a, r) => a + (parseInt(r.durasi) || 0), 0)
      : 0;

  const isReleased = (releaseDate) => {
    return new Date() >= new Date(releaseDate);
  };
  const openPembahasan = async (file, title) => {
    // Cek dulu file benar-benar ada di server. Kalau 404 (mis. salah nama
    // file di mapping), Vercel mengembalikan index.html sehingga iframe
    // malah memuat halaman web + error jQuery/$ di console.
    try {
      const res = await fetch(encodeURI(file), { method: "HEAD" });
      if (!res.ok) {
        alert(
          `File "${title || "PDF"}" belum tersedia di server. Silakan hubungi admin.`,
        );
        return;
      }
    } catch {
      // Gagal verifikasi (mis. offline) — tetap coba buka viewer.
    }
    setViewerFile(file);
    setViewerTitle(title || "Pembahasan");
    setViewerNumPages(null);
    setViewerError(null);
  };

  const closeViewer = () => {
    // Keluar fullscreen dulu bila aktif
    if (document.fullscreenElement) {
      document
        .exitFullscreen?.()
        .catch(() => {});
    }
    setViewerFile(null);
    setViewerTitle("");
    setViewerNumPages(null);
    setViewerError(null);
    setIsFullscreen(false);
  };

  // ==================== FULLSCREEN VIEWER ====================
  const toggleViewerFullscreen = async () => {
    const el = viewerBoxRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await (el.requestFullscreen?.() ||
          el.webkitRequestFullscreen?.() ||
          Promise.reject());
      } else {
        await (document.exitFullscreen?.() ||
          document.webkitExitFullscreen?.() ||
          Promise.reject());
      }
    } catch (err) {
      console.error("Gagal mengubah fullscreen:", err);
    }
  };

  // Sinkronisasi state fullscreen (mis. user menekan Esc browser / F11)
  useEffect(() => {
    const onFsChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      // Reset scale + zoom default saat masuk fullscreen agar muat layar
      if (active) setViewerScale(window.innerWidth < 768 ? 0.6 : 1);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const onViewerDocLoad = ({ numPages }) => {
    setViewerNumPages(numPages);
    setViewerError(null);
  };

  const onViewerDocError = (err) => {
    console.error("Gagal memuat PDF:", err);
    setViewerError("Gagal memuat dokumen. Periksa koneksi lalu coba lagi.");
  };

  // Tutup viewer dengan tombol Escape + kunci scroll saat terbuka
  useEffect(() => {
    if (!viewerFile) return;
    const onKey = (e) => {
      if (e.key === "Escape" && !document.fullscreenElement) closeViewer();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [viewerFile]);

  // ===============================
  // Mapping Pembahasan PDF
  // ===============================
  const pembahasanMap = {
    TRYOUT_LENGKAP: {
      file: "/pdf/pembahasan1.pdf",
      releaseDate: "2026-07-26",
    },

    "TO BKN Paket 3": {
      file: "/pdf/pembahasan3.pdf",
      releaseDate: "2026-08-15",
    },

    "TO BKN Paket 4": {
      file: "/pdf/pembahasan4.pdf",
      releaseDate: "2026-08-22",
    },

    "TO BKN Paket 5": {
      file: "/pdf/pembahasan5.pdf",
      releaseDate: "2026-08-29",
    },

    "TO BKN Paket 6": {
      file: "/pdf/pembahasan6.pdf",
      releaseDate: "2026-09-06",
    },

    "TO BKN Paket 7": {
      file: "/pdf/pembahasan7.pdf",
      releaseDate: "2026-09-12",
    },

    "TO BKN Paket 8": {
      file: "/pdf/pembahasan8.pdf",
      releaseDate: "2026-11-08",
    },

    "TO BKN Paket 9": {
      file: "/pdf/pembahasan9.pdf",
      releaseDate: "2026-11-14",
    },

     "TO BKN Paket 10": {
      file: "/pdf/pembahasan10.pdf",
      releaseDate: "2026-11-22",
    },

     "TO BKN Paket 11": {
      file: "/pdf/pembahasan11.pdf",
      releaseDate: "2026-11-29",
    },

     "TO BKN Paket 12": {
      file: "/pdf/pembahasan12.pdf",
      releaseDate: "2026-12-06",
    },

    "TIU Paket 1": {
      file: "/pdf/tiu1.pdf",
      releaseDate: "2026-12-13",
    },

    "TIU Paket 2": {
      file: "/pdf/tiu2.pdf",
      releaseDate: "2026-12-20",
    },

    "TIU Paket 3": {
      file: "/pdf/tiu3.pdf",
      releaseDate: "2026-12-27",
    },

    "Try Out Basarnas 1": {
      file: "/pdf/basarnas1.pdf",
      releaseDate: "2026-09-20",
    },

    // Alias: versi lama basarnas1.jsx mengirim tanpa angka " 1",
    // sehingga baris riwayat lama tidak cocok dengan key di atas.
    "Try Out Basarnas": {
      file: "/pdf/basarnas1.pdf",
      releaseDate: "2026-09-20",
    },

    "Kompetensi Umum BASARNAS": {
      file: "/pdf/basarnas2.pdf",
      releaseDate: "2026-09-27",
    },

    "Kompetensi Khusus BASARNAS": {
      file: "/pdf/basarnas3.pdf",
      releaseDate: "2026-10-03",
    },

    "Peraturan-peraturan Basarnas": {
      file: "/pdf/basarnas4.pdf",
      releaseDate: "2026-10-10",
    },

      "Organisasi Basarnas": {
      file: "/pdf/basarnas5.pdf",
      releaseDate: "2026-10-17",
    },

      "Paket Khusus Operasi SAR 1": {
      file: "/pdf/basarnas6.pdf",
      releaseDate: "2026-10-24",
    },

    "Paket Khusus Operasi SAR 2": {
      file: "/pdf/basarnas7.pdf",
      releaseDate: "2026-10-31",
    },

    TWK: {
      file: "/pdf/pdf",
      releaseDate: "2026-08-03",
    },

    "Tryout 3": {
      file: "/pdf/pembahasan.pdf",
      releaseDate: "2026-08-15",
    },

    "Tryout 4": {
      file: "/pdf/pembahasan4.pdf",
      releaseDate: "2026-08-17",
    },

    "Tryout 5": {
      file: "/pdf/pembahasan5.pdf",
      releaseDate: "2026-08-24",
    },

    "Tryout 6": {
      file: "/pdf/pembahasan6.pdf",
      releaseDate: "2026-08-31",
    },

    "Tryout 7": {
      file: "/pdf/pembahasan7.pdf",
      releaseDate: "2026-09-07",
    },

    "Tryout 8": {
      file: "/pdf/pembahasan8.pdf",
      releaseDate: "2026-09-14",
    },

    "Tryout 9": {
      file: "/pdf/pembahasan9.pdf",
      releaseDate: "2026-09-21",
    },

    "Tryout 10": {
      file: "/pdf/pembahasan10.pdf",
      releaseDate: "2026-09-28",
    },

    "Tryout 11": {
      file: "/pdf/pembahasan11.pdf",
      releaseDate: "2026-10-05",
    },

    "Tryout 12": {
      file: "/pdf/pembahasan12.pdf",
      releaseDate: "2026-10-12",
    },
  };

  // Pencocokan nama tryout dibuat toleran (huruf besar/kecil & spasi),
  // karena isi DB bisa beda dengan key di atas (mis. data lama).
  const normJenis = (s) =>
    String(s || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();

  // Alias nama lama / varian penulisan -> key resmi di pembahasanMap.
  const pembahasanAlias = {
    "try out basarnas": "Try Out Basarnas 1",
    "tryout basarnas": "Try Out Basarnas 1",
    "tryout basarnas 1": "Try Out Basarnas 1",
    "basarnas 1": "Try Out Basarnas 1",
    "kompetensi umum basarnas": "Kompetensi Umum BASARNAS",
  };

  const getPembahasan = (jenis) => {
    if (!jenis) return undefined;
    if (pembahasanMap[jenis]) return pembahasanMap[jenis];
    const n = normJenis(jenis);
    const aliasKey = pembahasanAlias[n];
    if (aliasKey && pembahasanMap[aliasKey]) return pembahasanMap[aliasKey];
    const hit = Object.keys(pembahasanMap).find((k) => normJenis(k) === n);
    if (hit) return pembahasanMap[hit];
    console.warn(
      "[peserta] pembahasan tidak cocok untuk jenis_tryout:",
      JSON.stringify(jenis),
    );
    return undefined;
  };

  // ===============================
  // Materi PDF (15 file non-pembahasan dari public/pdf)
  // ===============================
  const materiPdfList = [
    {
      judul: "PERBAN PP RI Nomor 3 Tahun 2020",
      file: "/pdf/PERBAN PP RI NOMOR 3 TAHUN 2020.pdf",
    },
    {
      judul: "PERBAN PP RI Nomor 3 Tahun 2023",
      file: "/pdf/PERBAN PP RI NOMOR 3 TAHUN 2023.pdf",
    },
    {
      judul: "PERBAN PP RI Nomor 4 Tahun 2023",
      file: "/pdf/PERBAN PP RI NOMOR 4 TAHUN 2023.pdf",
    },
    {
      judul: "PERBAN PP RI Nomor 5 Tahun 2021",
      file: "/pdf/PERBAN PP RI NOMOR 5 TAHUN 2021.pdf",
    },
    {
      judul: "PERBAN PP RI Nomor 5 Tahun 2022",
      file: "/pdf/PERBAN PP RI NOMOR 5 TAHUN 2022.pdf",
    },
    {
      judul: "PERBAN PP RI Nomor 6 Tahun 2019",
      file: "/pdf/PERBAN PP RI NOMOR 6 TAHUN 2019.pdf",
    },
    {
      judul: "PERBAN PP RI Nomor 6 Tahun 2022",
      file: "/pdf/PERBAN PP RI NOMOR 6 TAHUN 2022.pdf",
    },
    {
      judul: "PERBAN PP RI Nomor 7 Tahun 2022",
      file: "/pdf/PERBAN PP RI NOMOR 7 TAHUN 2022.pdf",
    },
    {
      judul: "PERBAN PP RI Nomor 8 Tahun 2021",
      file: "/pdf/PERBAN PP RI NOMOR 8 TAHUN 2021.pdf",
    },
    {
      judul: "PERBAN PP RI Nomor 9 Tahun 2020",
      file: "/pdf/PERBAN PP RI NOMOR 9 TAHUN 2020.pdf",
    },
    {
      judul: "Permen PANRB No. 33 Tahun 2021",
      file: "/pdf/Permen PANRB No. 33 Tahun 2021.pdf",
    },
    {
      judul: "Perpres Nomor 83 Tahun 2016",
      file: "/pdf/Perpres Nomor 83 Tahun 2016.pdf",
    },
    {
      judul: "PP 21 Tahun 2017",
      file: "/pdf/PP 21 2017.pdf",
    },
    {
      judul: "PP 22 Tahun 2017",
      file: "/pdf/PP 22 Tahun 2017.pdf",
    },
    {
      judul: "UU Nomor 29 Tahun 2014",
      file: "/pdf/UU Nomor 29 Tahun 2014.pdf",
    },
  ];

  // ===============================
  // Pembahasan Tryout LENGKAP (pembahasan1.pdf – pembahasan11.pdf)
  // ===============================
  const pembahasanList = Array.from({ length: 11 }, (_, i) => ({
    judul: `Pembahasan Tryout ${i + 1}`,
    file: `/pdf/pembahasan${i + 1}.pdf`,
  }));

  return (
    <>
      <style>{`
        /* ============================================
           PREMIUM DASHBOARD - Pure CSS
           ============================================ */

        /* ----- BASE ----- */
        .peserta-page {
          min-height: 100vh;
          padding-top: 80px;
          background: #f8fafc;
          animation: fadeIn 0.6s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .peserta-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 32px 24px 60px;
        }

        /* ----- PROFILE CARD ----- */
        .profil-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          background: linear-gradient(135deg, #1e293b, #334155);
          border-radius: 20px;
          padding: 28px 32px;
          margin-bottom: 32px;
          box-shadow: 0 8px 32px rgba(30, 41, 59, 0.15);
          position: relative;
          overflow: hidden;
          flex-wrap: wrap;
        }

        .profil-card::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -20%;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(37, 99, 235, 0.15), transparent 70%);
          border-radius: 50%;
        }

        .profil-left {
          display: flex;
          align-items: center;
          gap: 24px;
          position: relative;
          z-index: 1;
          flex: 1;
        }

        .profil-avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: linear-gradient(135deg, #2563EB, #3b82f6);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          font-weight: 700;
          flex-shrink: 0;
          color: white;
          box-shadow: 0 4px 16px rgba(37, 99, 235, 0.4);
          position: relative;
          z-index: 1;
        }

        .profil-info {
          flex: 1;
          position: relative;
          z-index: 1;
        }

        .profil-info h2 {
          margin: 0 0 6px 0;
          font-size: 22px;
          font-weight: 700;
          color: #ffffff;
        }

        .profil-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 6px 20px;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
        }

        .profil-meta span {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .profil-role-badge {
          display: inline-block;
          padding: 4px 14px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 999px;
          color: white;
          position: relative;
          z-index: 1;
          margin-top: 8px;
        }

        /* ----- Action Buttons di Profile Card ----- */
        .profil-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          position: relative;
          z-index: 1;
          flex-shrink: 0;
          flex-wrap: wrap;
        }

        .btn-action {
          padding: 10px 20px;
          border-radius: 12px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.25s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.15);
        }

        .btn-refresh {
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
        }

        .btn-refresh:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        }

        .btn-logout {
          background: rgba(239, 68, 68, 0.2);
          color: #fca5a5;
          border-color: rgba(239, 68, 68, 0.2);
        }

        .btn-logout:hover {
          background: rgba(239, 68, 68, 0.35);
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(239, 68, 68, 0.2);
        }

        /* ----- HERO TITLE (di bawah profile) ----- */
        .hero-section {
          text-align: center;
          margin-bottom: 32px;
          padding: 32px 20px 28px;
          background: #ffffff;
          border-radius: 20px;
          border: 1px solid #f1f5f9;
          box-shadow: 0 1px 3px rgba(0,0,0,0.03);
        }

        .hero-title {
          font-size: 28px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 8px 0;
          letter-spacing: -0.5px;
        }

        .hero-title span {
          color: #2563EB;
        }

        .hero-subtitle {
          font-size: 15px;
          color: #64748b;
          margin: 0 0 16px 0;
          max-width: 550px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }

        .hero-divider {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #2563EB, #3b82f6);
          border-radius: 999px;
          margin: 0 auto;
        }

        /* ----- STATS GRID ----- */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 36px;
        }

        .stat-card {
          background: #ffffff;
          padding: 20px 24px;
          border-radius: 18px;
          border: 1px solid #f1f5f9;
          transition: all 0.25s ease;
          text-align: center;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.06);
          border-color: #e2e8f0;
        }

        .stat-number {
          font-size: 30px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.5px;
          line-height: 1.2;
        }

        .stat-number.blue { color: #2563EB; }
        .stat-number.green { color: #10b981; }
        .stat-number.orange { color: #f59e0b; }
        .stat-number.purple { color: #8b5cf6; }
        .stat-number.red { color: #ef4444; }

        .stat-label {
          font-size: 13px;
          color: #94a3b8;
          font-weight: 500;
          margin-top: 4px;
        }

        /* ----- LOADING SKELETON ----- */
        .skeleton-wrapper {
          animation: shimmer 1.5s ease-in-out infinite;
        }

        @keyframes shimmer {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }

        .skeleton-profile {
          height: 120px;
          background: #e2e8f0;
          border-radius: 20px;
          margin-bottom: 32px;
        }

        .skeleton-hero {
          height: 120px;
          background: #e2e8f0;
          border-radius: 20px;
          margin-bottom: 32px;
        }

        .skeleton-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 32px;
        }

        .skeleton-stat {
          height: 80px;
          background: #e2e8f0;
          border-radius: 16px;
        }

        .skeleton-card {
          height: 72px;
          background: #e2e8f0;
          border-radius: 16px;
          margin-bottom: 12px;
        }

        /* ----- ERROR STATE ----- */
        .error-state {
          text-align: center;
          padding: 60px 20px;
          background: #fef2f2;
          border-radius: 20px;
          border: 1px solid #fecaca;
        }

        .error-icon {
          font-size: 56px;
          margin-bottom: 16px;
          display: block;
        }

        .error-state h3 {
          color: #991b1b;
          margin-bottom: 8px;
          font-size: 20px;
        }

        .error-state p {
          color: #7f1d1d;
          margin-bottom: 20px;
        }

        .btn-retry {
          padding: 12px 32px;
          background: #2563EB;
          color: white;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.25s ease;
        }

        .btn-retry:hover {
          background: #1d4ed8;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(37, 99, 235, 0.3);
        }

        /* ----- EMPTY STATE ----- */
        .empty-state {
          text-align: center;
          padding: 80px 20px;
          background: #ffffff;
          border-radius: 20px;
          border: 2px dashed #e2e8f0;
        }

        .empty-icon {
          font-size: 72px;
          margin-bottom: 16px;
          display: block;
        }

        .empty-state h3 {
          color: #0f172a;
          margin-bottom: 8px;
          font-size: 22px;
        }

        .empty-state p {
          color: #94a3b8;
          margin-bottom: 20px;
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
        }

        .btn-primary {
          padding: 12px 32px;
          background: #2563EB;
          color: white;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.25s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .btn-primary:hover {
          background: #1d4ed8;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(37, 99, 235, 0.3);
        }

        /* ----- TRYOUT CARDS ----- */
        .tryout-card {
          background: #ffffff;
          border-radius: 18px;
          margin-bottom: 14px;
          border: 1px solid #f1f5f9;
          transition: all 0.3s ease;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0,0,0,0.02);
        }

        .tryout-card:hover {
          border-color: #e2e8f0;
          box-shadow: 0 8px 24px rgba(0,0,0,0.06);
          transform: translateY(-2px);
        }

        .tryout-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          cursor: pointer;
          transition: background 0.2s ease;
          gap: 16px;
        }

        .tryout-header:hover {
          background: #fafbfc;
        }

        .tryout-left {
          display: flex;
          align-items: center;
          gap: 16px;
          flex: 1;
          min-width: 0;
        }

        .tryout-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #eff6ff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
          color: #2563EB;
        }

        .tryout-info {
          flex: 1;
          min-width: 0;
        }

        .tryout-info h3 {
          margin: 0 0 4px 0;
          font-size: 16px;
          font-weight: 600;
          color: #0f172a;
        }

        .tryout-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 4px 16px;
          font-size: 13px;
          color: #94a3b8;
        }

        .tryout-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 2px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
        }

        .status-badge.lulus {
          background: #ecfdf5;
          color: #10b981;
        }

        .status-badge.tidak {
          background: #fef2f2;
          color: #ef4444;
        }

        .tryout-right {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-shrink: 0;
        }

        .tryout-duration {
          font-size: 13px;
          color: #94a3b8;
          background: #f8fafc;
          padding: 4px 12px;
          border-radius: 999px;
          white-space: nowrap;
        }

        .score-pill {
          padding: 4px 16px;
          border-radius: 999px;
          color: white;
          font-weight: 700;
          font-size: 18px;
          min-width: 56px;
          text-align: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
          transition: all 0.25s ease;
        }

        .score-pill:hover {
          transform: scale(1.05);
        }

        .score-label-small {
          font-size: 11px;
          font-weight: 600;
          color: #94a3b8;
          text-align: center;
          margin-top: 2px;
        }

        .chevron-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          color: #94a3b8;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          font-size: 18px;
        }

        .chevron-btn:hover {
          color: #2563EB;
        }

        .chevron-btn.open {
          transform: rotate(180deg);
          color: #2563EB;
        }

        /* ----- DETAIL EXPAND ----- */
        .tryout-detail {
          border-top: 1px solid #f1f5f9;
          padding: 20px 24px 24px;
          background: #fafbfc;
          animation: slideDown 0.35s ease;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .detail-table-wrapper {
          overflow-x: auto;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          background: white;
        }

        .detail-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }

        .detail-table thead {
          background: #f8fafc;
        }

        .detail-table th {
          padding: 14px 18px;
          text-align: left;
          font-weight: 600;
          color: #475569;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid #e2e8f0;
        }

        .detail-table td {
          padding: 12px 18px;
          border-bottom: 1px solid #f1f5f9;
          color: #0f172a;
        }

        .detail-table tbody tr:last-child td {
          border-bottom: none;
        }

        .detail-table tbody tr:nth-child(even) {
          background: #fafbfc;
        }

        .detail-table tbody tr:hover {
          background: #f1f5f9;
        }

        .detail-table .category-cell {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
        }

        .detail-table .nilai-cell {
          font-weight: 700;
          color: #2563EB;
        }

        .detail-table .stat-cell {
          display: flex;
          gap: 16px;
          color: #64748b;
        }

        .detail-table .stat-cell span {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        /* ----- LOGOUT MODAL ----- */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: fadeInOverlay 0.3s ease;
        }

        @keyframes fadeInOverlay {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .modal-box {
          background: #ffffff;
          border-radius: 24px;
          padding: 40px 48px;
          max-width: 420px;
          width: 90%;
          box-shadow: 0 24px 64px rgba(0,0,0,0.2);
          animation: slideUpModal 0.3s ease;
        }

        @keyframes slideUpModal {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .modal-icon {
          font-size: 48px;
          text-align: center;
          display: block;
          margin-bottom: 12px;
        }

        .modal-title {
          font-size: 20px;
          font-weight: 700;
          color: #0f172a;
          text-align: center;
          margin: 0 0 8px 0;
        }

        .modal-subtitle {
          font-size: 14px;
          color: #64748b;
          text-align: center;
          margin: 0 0 24px 0;
          line-height: 1.6;
        }

        .modal-actions {
          display: flex;
          gap: 12px;
          justify-content: center;
        }

        .modal-btn {
          padding: 10px 28px;
          border-radius: 12px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.25s ease;
          border: none;
          flex: 1;
        }

        .modal-btn-cancel {
          background: #f1f5f9;
          color: #475569;
        }

        .modal-btn-cancel:hover {
          background: #e2e8f0;
        }

        .modal-btn-logout {
          background: #ef4444;
          color: white;
        }

        .modal-btn-logout:hover {
          background: #dc2626;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(239, 68, 68, 0.3);
        }
          .pdf-actions{
    display:flex;
    justify-content:center;
    gap:8px;
    flex-wrap:wrap;
}

.btn-view-pdf{
    background:#dc2626;
    color:#fff;
    border:none;
    border-radius:8px;
    padding:8px 18px;
    cursor:pointer;
    font-size:14px;
    font-weight:600;
    transition:.3s;
}

.btn-view-pdf:hover{
    background:#b91c1c;
}

.btn-view-pdf i{
    margin-right:8px;
}

.btn-disabled{
    background:#e5e7eb;
    color:#9ca3af;
    border:none;
    border-radius:8px;
    padding:8px 18px;
    cursor:not-allowed;
    font-size:14px;
    font-weight:600;
}

.btn-disabled i{
    margin-right:8px;
}

.release-info{
    margin-top:8px;
    text-align:center;
    font-size:12px;
    color:#64748b;
}

.release-info.available{
    color:#16a34a;
    font-weight:600;
}

.pdf-viewer-overlay{
    position:fixed;
    top:0;
    left:0;
    right:0;
    bottom:0;
    background:rgba(15, 23, 42, 0.75);
    backdrop-filter:blur(8px);
    display:flex;
    align-items:center;
    justify-content:center;
    z-index:10000;
    padding:20px;
    animation:fadeInOverlay 0.25s ease;
}

.pdf-viewer-box{
    background:#0f172a;
    border-radius:20px;
    width:min(1000px, 100%);
    max-height:92vh;
    display:flex;
    flex-direction:column;
    overflow:hidden;
    box-shadow:0 24px 64px rgba(0,0,0,0.4);
    border:1px solid rgba(255,255,255,0.1);
}

.pdf-viewer-header{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:12px;
    padding:14px 20px;
    background:#1e293b;
    color:#fff;
    flex-shrink:0;
}

.pdf-viewer-title{
    font-size:15px;
    font-weight:700;
    white-space:nowrap;
    overflow:hidden;
    text-overflow:ellipsis;
    flex:1;
}

.pdf-viewer-badge{
    font-size:11px;
    font-weight:700;
    background:rgba(37, 99, 235, 0.25);
    color:#bfdbfe;
    border:1px solid rgba(147, 197, 253, 0.3);
    padding:3px 12px;
    border-radius:999px;
    white-space:nowrap;
}

.pdf-viewer-close{
    background:rgba(239, 68, 68, 0.2);
    color:#fca5a5;
    border:1px solid rgba(239, 68, 68, 0.3);
    border-radius:10px;
    padding:7px 16px;
    cursor:pointer;
    font-size:13px;
    font-weight:700;
    transition:.2s;
    flex-shrink:0;
}

.pdf-viewer-close:hover{
    background:rgba(239, 68, 68, 0.4);
    color:#fff;
}

.pdf-viewer-fullscreen{
    background:rgba(37, 99, 235, 0.2);
    color:#93c5fd;
    border:1px solid rgba(37, 99, 235, 0.35);
    border-radius:10px;
    padding:7px 16px;
    cursor:pointer;
    font-size:13px;
    font-weight:700;
    transition:.2s;
    flex-shrink:0;
}

.pdf-viewer-fullscreen:hover{
    background:rgba(37, 99, 235, 0.4);
    color:#fff;
}

.pdf-viewer-fullscreen.active{
    background:rgba(34, 197, 94, 0.2);
    color:#86efac;
    border-color:rgba(34, 197, 94, 0.35);
}

.pdf-viewer-fullscreen.active:hover{
    background:rgba(34, 197, 94, 0.4);
    color:#fff;
}

/* ----- Fullscreen viewer ----- */
.pdf-viewer-box:fullscreen{
    width:100%;
    height:100%;
    max-height:none;
    border-radius:0;
}

.pdf-viewer-box:fullscreen .pdf-viewer-frame-wrap{
    max-height:none;
}

.pdf-viewer-box:fullscreen .pdf-viewer-footer{
    opacity:0.85;
}

.pdf-viewer-box:-webkit-full-screen{
    width:100%;
    height:100%;
    max-height:none;
    border-radius:0;
}

.pdf-viewer-box:-webkit-full-screen .pdf-viewer-frame-wrap{
    max-height:none;
}

.pdf-viewer-controls{
    display:flex;
    align-items:center;
    justify-content:center;
    gap:10px;
    flex-wrap:wrap;
    padding:10px 16px;
    background:#0f172a;
    border-top:1px solid rgba(255,255,255,0.08);
    flex-shrink:0;
}

.pdf-viewer-btn{
    background:rgba(255,255,255,0.1);
    color:#fff;
    border:1px solid rgba(255,255,255,0.15);
    border-radius:9px;
    padding:6px 14px;
    cursor:pointer;
    font-size:13px;
    font-weight:700;
    transition:.2s;
}

.pdf-viewer-btn:hover:not(:disabled){
    background:rgba(255,255,255,0.2);
}

.pdf-viewer-btn:disabled{
    opacity:0.35;
    cursor:not-allowed;
}

.pdf-viewer-pageinfo{
    color:#cbd5e1;
    font-size:13px;
    font-weight:600;
    min-width:70px;
    text-align:center;
}

.pdf-viewer-zoomwrap{
    display:flex;
    align-items:center;
    gap:8px;
    margin-left:8px;
}

.pdf-viewer-frame-wrap{
    position:relative;
    flex:1;
    min-height:50vh;
    max-height:70vh;
    overflow:auto;
    background:#334155;
    user-select:none;
    -webkit-user-select:none;
    display:flex;
    justify-content:center;
    padding:16px;
}

.pdf-viewer-frame-wrap .react-pdf__Document{
    display:flex;
    flex-direction:column;
    align-items:center;
}

.pdf-page-gap{
    margin-bottom:16px;
}

.pdf-page-gap:last-child{
    margin-bottom:0;
}

.pdf-page-wrap{
    position:relative;
    display:inline-block;
    box-shadow:0 8px 32px rgba(0,0,0,0.45);
}

.pdf-page-wrap canvas{
    display:block;
    max-width:100%;
    height:auto !important;
}

.pdf-watermark{
    position:absolute;
    top:0;
    left:0;
    right:0;
    bottom:0;
    overflow:hidden;
    display:flex;
    flex-direction:column;
    justify-content:space-around;
    align-items:center;
    pointer-events:none;
    user-select:none;
    -webkit-user-select:none;
    z-index:2;
}

.pdf-watermark span{
    display:block;
    white-space:nowrap;
    font-size:22px;
    font-weight:800;
    color:rgba(37, 99, 235, 0.14);
    transform:rotate(-30deg);
    letter-spacing:2px;
}

.pdf-viewer-status{
    color:#e2e8f0;
    font-size:14px;
    font-weight:600;
    padding:60px 20px;
    text-align:center;
}

.pdf-viewer-error{
    color:#fca5a5;
}

.pdf-viewer-footer{
    padding:10px 20px;
    background:#1e293b;
    color:#94a3b8;
    font-size:12px;
    text-align:center;
    flex-shrink:0;
}

        /* ----- MATERI PDF SECTION ----- */
        .materi-section {
          background: #ffffff;
          border-radius: 20px;
          border: 1px solid #f1f5f9;
          box-shadow: 0 1px 3px rgba(0,0,0,0.03);
          padding: 28px;
          margin-bottom: 32px;
        }

        .materi-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 6px;
          flex-wrap: wrap;
        }

        .materi-header h2 {
          margin: 0 0 6px 0;
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.3px;
        }

        .materi-header p {
          margin: 0;
          font-size: 14px;
          color: #64748b;
          line-height: 1.6;
          max-width: 640px;
        }

        .materi-count {
          font-size: 13px;
          font-weight: 700;
          color: #2563EB;
          background: #eff6ff;
          border: 1px solid #dbeafe;
          padding: 6px 14px;
          border-radius: 999px;
          white-space: nowrap;
        }

        .materi-divider {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #2563EB, #3b82f6);
          border-radius: 999px;
          margin: 14px 0 20px 0;
        }

        .materi-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }

        .materi-card {
          display: flex;
          align-items: center;
          gap: 14px;
          border: 1px solid #f1f5f9;
          background: #fafbfc;
          border-radius: 16px;
          padding: 16px;
          transition: all 0.25s ease;
        }

        .materi-card:hover {
          background: #ffffff;
          border-color: #e2e8f0;
          box-shadow: 0 8px 24px rgba(0,0,0,0.06);
          transform: translateY(-2px);
        }

        .materi-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #fef2f2;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          flex-shrink: 0;
        }

        .materi-info {
          flex: 1;
          min-width: 0;
        }

        .materi-info h4 {
          margin: 0 0 8px 0;
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .materi-actions {
          display: flex;
          gap: 8px;
        }

        .btn-materi-view {
          padding: 7px 14px;
          border-radius: 9px;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s ease;
          border: 1px solid transparent;
          background: #2563EB;
          color: #fff;
          border: none;
        }

        .btn-materi-view:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }

        .btn-materi-toggle {
          margin: 8px 0 4px 0;
          padding: 10px 20px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          border: 1px solid #dbeafe;
          background: #eff6ff;
          color: #2563EB;
        }

        .btn-materi-toggle:hover {
          background: #dbeafe;
          transform: translateY(-1px);
        }

        /* ----- RESPONSIVE ----- */
        @media (max-width: 1024px) {
          .materi-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .skeleton-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .materi-section { padding: 20px 16px; }
          .materi-grid { grid-template-columns: 1fr; }
          .materi-header h2 { font-size: 18px; }
          .peserta-container { padding: 16px; }
          .hero-title { font-size: 22px; }
          .hero-subtitle { font-size: 14px; }
          .profil-card { flex-direction: column; text-align: center; padding: 24px; }
          .profil-left { flex-direction: column; text-align: center; }
          .profil-meta { justify-content: center; }
          .profil-actions { width: 100%; justify-content: center; }
          .btn-action { flex: 1; justify-content: center; }
          .stats-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
          .stat-card { padding: 16px; }
          .stat-number { font-size: 24px; }
          .tryout-header { flex-direction: column; align-items: stretch; padding: 16px 20px; }
          .tryout-left { flex-wrap: wrap; }
          .tryout-right { justify-content: space-between; flex-wrap: wrap; }
          .score-pill { font-size: 16px; padding: 4px 14px; min-width: 48px; }
          .skeleton-stats { grid-template-columns: 1fr 1fr; }
          .detail-table th, .detail-table td { padding: 10px 12px; font-size: 13px; }
          .detail-table .stat-cell { flex-direction: column; gap: 4px; }
          .modal-box { padding: 32px 24px; }
          .pdf-viewer-overlay { padding: 12px; }
          .pdf-viewer-header { flex-wrap: wrap; }
          .pdf-viewer-frame-wrap { min-height: 55vh; padding: 10px; }
        }

        @media (max-width: 480px) {
          .peserta-container { padding: 12px; }
          .hero-title { font-size: 18px; }
          .hero-section { padding: 20px 16px; }
          .stats-grid { grid-template-columns: 1fr 1fr; gap: 8px; }
          .stat-card { padding: 12px 14px; }
          .stat-number { font-size: 20px; }
          .profil-avatar { width: 56px; height: 56px; font-size: 22px; }
          .profil-info h2 { font-size: 18px; }
          .tryout-info h3 { font-size: 14px; }
          .score-pill { font-size: 14px; padding: 2px 12px; min-width: 40px; }
          .tryout-detail { padding: 16px; }
          .skeleton-stats { grid-template-columns: 1fr 1fr; }
          .profil-actions { flex-direction: column; }
          .btn-action { width: 100%; justify-content: center; }
          .modal-actions { flex-direction: column; }
        }
      `}</style>

      <div className="peserta-page">
        <div className="peserta-container">
          {/* LOADING */}
          {loading && (
            <div className="skeleton-wrapper">
              <div className="skeleton-profile"></div>
              <div className="skeleton-hero"></div>
              <div className="skeleton-stats">
                <div className="skeleton-stat"></div>
                <div className="skeleton-stat"></div>
                <div className="skeleton-stat"></div>
                <div className="skeleton-stat"></div>
              </div>
              <div className="skeleton-card"></div>
              <div className="skeleton-card"></div>
              <div className="skeleton-card"></div>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="error-state">
              <span className="error-icon">⚠️</span>
              <h3>Gagal Memuat Data</h3>
              <p>{error}</p>
              <button className="btn-retry" onClick={fetchRiwayat}>
                🔄 Coba Lagi
              </button>
            </div>
          )}

          {/* CONTENT */}
          {!loading && !error && (
            <>
              {/* PROFILE CARD dengan Refresh & Logout Button */}
              {akun && (
                <div className="profil-card">
                  <div className="profil-left">
                    <div className="profil-avatar">
                      {akun.username?.charAt(0).toUpperCase()}
                    </div>
                    <div className="profil-info">
                      <h2>Halo, {akun.username}! 👋</h2>
                      <div className="profil-meta">
                        <span>📧 {akun.email}</span>
                        <span>📱 {akun.no_hp || "Belum diisi"}</span>
                        <span>📅 Bergabung {akun.sejak}</span>
                        <span>🔒 Password: {akun.password}</span>
                      </div>
                      <span className="profil-role-badge">
                        {akun.role === "admin" ? "👑 Admin" : "👤 Peserta"}
                      </span>
                    </div>
                  </div>
                  <div className="profil-actions">
                    <button
                      className="btn-action btn-refresh"
                      onClick={fetchRiwayat}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M1 4v6h6" />
                        <path d="M23 20v-6h-6" />
                        <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
                      </svg>
                      Refresh
                    </button>
                    <button
                      className="btn-action btn-logout"
                      onClick={handleLogout}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                        <path d="M16 17l5-5-5-5" />
                        <path d="M21 12H9" />
                      </svg>
                      Logout
                    </button>
                  </div>
                </div>
              )}

              {/* MATERI PDF - 15 file dari public/pdf, di atas Riwayat Tryout */}
              <div className="materi-section">
                <div className="materi-header">
                  <div>
                    <h2>📚 Materi PDF</h2>
                    <p>
                      Kumpulan 15 materi regulasi & referensi dari folder.
                    </p>
                  </div>
                  <span className="materi-count">
                    📄 {materiPdfList.length} File
                  </span>
                </div>
                <button
                  className="btn-materi-toggle"
                  onClick={() => setShowMateri(!showMateri)}
                >
                  {showMateri ? "🔽 Tutup Materi PDF" : "🔼 Lihat Materi PDF (15 file)"}
                </button>
                {showMateri && (
                  <>
                    <div className="materi-divider"></div>
                    <div className="materi-grid">
                      {materiPdfList.map((m, idx) => (
                        <div className="materi-card" key={idx}>
                          <div className="materi-icon">📕</div>
                          <div className="materi-info">
                            <h4 title={m.judul}>
                              {idx + 1}. {m.judul}
                            </h4>
                            <div className="materi-actions">
                              <button
                                className="btn-materi-view"
                                onClick={() => openPembahasan(m.file, m.judul)}
                              >
                                👁 Lihat
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* PEMBAHASAN TRYOUT LENGKAP - pembahasan1.pdf … pembahasan11.pdf */}
              <div className="materi-section">
                <div className="materi-header">
                  <div>
                    <h2>📘 Pembahasan Tryout LENGKAP</h2>
                    <p>
                      Kumpulan file pembahasan untuk paket tryout LENGKAP.
                    </p>
                  </div>
                  <span className="materi-count">
                    📄 {pembahasanList.length} File
                  </span>
                </div>
                <button
                  className="btn-materi-toggle"
                  onClick={() => setShowPembahasan(!showPembahasan)}
                >
                  {showPembahasan ? "🔽 Tutup Pembahasan Tryout" : "🔼 Lihat Pembahasan Tryout (11 file)"}
                </button>
                {showPembahasan && (
                  <>
                    <div className="materi-divider"></div>
                    <div className="materi-grid">
                      {pembahasanList.map((m, idx) => (
                        <div className="materi-card" key={idx}>
                          <div className="materi-icon">📘</div>
                          <div className="materi-info">
                            <h4 title={m.judul}>
                              {idx + 1}. {m.judul}
                            </h4>
                            <div className="materi-actions">
                              <button
                                className="btn-materi-view"
                                onClick={() => openPembahasan(m.file, m.judul)}
                              >
                                👁 Lihat
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* HERO TITLE - Di bawah profile */}
              <div className="hero-section">
                <h1 className="hero-title">
                  Riwayat Tryout <span>Saya</span>
                </h1>
                <p className="hero-subtitle">
                  Lihat seluruh hasil tryout yang telah Anda kerjakan beserta
                  detail nilai setiap kategori.
                </p>
                <div className="hero-divider"></div>
              </div>

              {/* STATISTICS */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-number blue">{totalTryouts}</div>
                  <div className="stat-label">Total Tryout</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number red">{lowestScore}</div>
                  <div className="stat-label">Skor Terendah</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number green">{highestScore}</div>
                  <div className="stat-label">Skor Tertinggi</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number purple">{totalDuration}</div>
                  <div className="stat-label">Total Durasi (menit)</div>
                </div>
              </div>

              {/* EMPTY STATE */}
              {riwayat.length === 0 && (
                <div className="empty-state">
                  <span className="empty-icon">📝</span>
                  <h3>Belum Ada Riwayat Tryout</h3>
                  <p>
                    Kerjakan tryout pertamamu untuk melihat hasil dan
                    perkembangan belajarmu.
                  </p>
                  <button
                    className="btn-primary"
                    onClick={() => (window.location.href = "/tryout")}
                  >
                    🚀 Mulai Tryout
                  </button>
                </div>
              )}

              {/* TRYOUT LIST */}
              {riwayat.map((item) => {
                const pembahasan = getPembahasan(item.jenis_tryout);
                const isOpen = expandedId === item.id;
                const scoreColor = getScoreColor(
                  item.total_nilai,
                  item.jenis_tryout,
                );
                const scoreLabel = getScoreLabel(
                  item.total_nilai,
                  item.jenis_tryout,
                );
                const lulusRiwayat = isLulus(
                  item.jenis_tryout,
                  item.total_nilai,
                );

                return (
                  <div className="tryout-card" key={item.id}>
                    <div
                      className="tryout-header"
                      onClick={() => toggleExpand(item.id)}
                    >
                      <div className="tryout-left">
                        <div className="tryout-icon">📋</div>
                        <div className="tryout-info">
                          <h3>{item.jenis_tryout}</h3>
                          <div className="tryout-meta">
                            <span>📅 {item.tanggal}</span>
                            <span>⏱ {item.durasi} menit</span>
                            <span
                              className={`status-badge ${lulusRiwayat ? "lulus" : "tidak"}`}
                            >
                              {lulusRiwayat ? "✅ Lulus" : "❌ Tidak Lulus"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="tryout-right">
                        <span className="tryout-duration">
                          {item.durasi} mnt
                        </span>
                        <div style={{ textAlign: "center" }}>
                          <span
                            className="score-pill"
                            style={{ background: scoreColor }}
                          >
                            {item.total_nilai}
                          </span>
                          <div className="score-label-small">{scoreLabel}</div>
                        </div>
                        <button
                          className={`chevron-btn ${isOpen ? "open" : ""}`}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          >
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {isOpen && (
                      <div className="tryout-detail">
                        <div className="detail-table-wrapper">
                          <table className="detail-table">
                            <thead>
                              <tr>
                                <th>Kategori</th>
                                <th>Benar</th>
                                <th>Salah</th>
                                <th>Terjawab</th>
                                <th>Nilai</th>
                                <th>Pembahasan</th>
                              </tr>
                            </thead>
                            <tbody>
                              {item.detail.map((d, idx) => {
                                const icons = {
                                  TWK: "",
                                  TIU: "",
                                  TKP: "",
                                  BASARNAS: "",
                                };
                                return (
                                  <tr key={idx}>
                                    <td>
                                      <div className="category-cell">
                                        <span>{icons[d.kategori] || "📚"}</span>
                                        {d.kategori}
                                      </div>
                                    </td>
                                    <td>{d.benar ?? "-"}</td>
                                    <td>{d.salah ?? "-"}</td>
                                    <td>{d.terjawab ?? "-"}</td>
                                    <td className="nilai-cell">{d.nilai}</td>
                                    <td>
                                      <div className="pdf-actions">
                                        {!pembahasan ? (
                                          <>
                                            <button
                                              className="btn-disabled"
                                              disabled
                                            >
                                              <i className="fa fa-ban"></i>
                                              Pembahasan belum tersedia
                                            </button>
                                          </>
                                        ) : isReleased(
                                            pembahasan.releaseDate,
                                          ) ? (
                                          <>
                                            <button
                                              className="btn-view-pdf"
                                              onClick={() =>
                                                openPembahasan(
                                                  pembahasan.file,
                                                  item.jenis_tryout,
                                                )
                                              }
                                            >
                                              <i className="fa fa-file-pdf-o"></i>
                                              Lihat
                                            </button>
                                          </>
                                        ) : (
                                          <>
                                            <p className="release-info">
                                              Pembahasan dibuka
                                              <br />
                                              {new Date(
                                                pembahasan.releaseDate,
                                              ).toLocaleDateString("id-ID", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                              })}
                                            </p>
                                          </>
                                        )}
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>

      {/* PDF VIEWER MODAL - render canvas per halaman + watermark.
          Tanpa text layer (tidak bisa blok/copy teks), tanpa tombol unduh. */}
      {viewerFile && (
        <div className="pdf-viewer-overlay" onClick={closeViewer}>
          <div
            ref={viewerBoxRef}
            className={`pdf-viewer-box ${isFullscreen ? "fullscreen" : ""}`}
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
          >
            <div className="pdf-viewer-header">
              <span className="pdf-viewer-title">📕 {viewerTitle}</span>
              <button
                className={`pdf-viewer-fullscreen ${isFullscreen ? "active" : ""}`}
                onClick={toggleViewerFullscreen}
                title={isFullscreen ? "Keluar fullscreen" : "Mode fullscreen"}
              >
                {isFullscreen ? "⤡ Keluar Fullscreen" : "⛶ Fullscreen"}
              </button>
              <button className="pdf-viewer-close" onClick={closeViewer}>
                ✕ Tutup
              </button>
            </div>
            <div className="pdf-viewer-controls">
              <span className="pdf-viewer-pageinfo">
                {viewerNumPages
                  ? `${viewerNumPages} halaman — scroll ke bawah`
                  : "Memuat…"}
              </span>
              <span className="pdf-viewer-zoomwrap">
                <button
                  className="pdf-viewer-btn"
                  onClick={() =>
                    setViewerScale((s) => Math.max(0.5, +(s - 0.2).toFixed(2)))
                  }
                >
                  −
                </button>
                <span className="pdf-viewer-pageinfo">
                  {Math.round(viewerScale * 100)}%
                </span>
                <button
                  className="pdf-viewer-btn"
                  onClick={() =>
                    setViewerScale((s) => Math.min(2, +(s + 0.2).toFixed(2)))
                  }
                >
                  +
                </button>
              </span>
            </div>
            <div
              className="pdf-viewer-frame-wrap"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              onCopy={(e) => e.preventDefault()}
            >
              {viewerError ? (
                <div className="pdf-viewer-status pdf-viewer-error">
                  ⚠️ {viewerError}
                </div>
              ) : (
                <Document
                  file={encodeURI(viewerFile)}
                  onLoadSuccess={onViewerDocLoad}
                  onLoadError={onViewerDocError}
                  loading={
                    <div className="pdf-viewer-status">⏳ Memuat dokumen…</div>
                  }
                >
                  {Array.from(
                    new Array(viewerNumPages || 0),
                    (_, i) => (
                      <div className="pdf-page-wrap pdf-page-gap" key={i}>
                        <Page
                          pageNumber={i + 1}
                          scale={viewerScale}
                          renderTextLayer={false}
                          renderAnnotationLayer={false}
                        />
                        <div
                          className="pdf-watermark"
                          aria-hidden="true"
                          onContextMenu={(e) => e.preventDefault()}
                        >
                          {Array.from({ length: 8 }).map((_, j) => (
                            <span key={j}>
                              {akun?.username || "peserta"} •{" "}
                              {akun?.username || "peserta"} •
                            </span>
                          ))}
                        </div>
                      </div>
                    ),
                  )}
                </Document>
              )}
            </div>
            <div className="pdf-viewer-footer">
              Dokumen hanya untuk dibaca di sini • Tanpa tombol unduh & tidak
              bisa copy teks • Berwatermark akunmu • Gunakan ⛶ Fullscreen untuk
              tampilan penuh • Tekan Esc untuk menutup
            </div>
          </div>
        </div>
      )}

      {/* LOGOUT CONFIRMATION MODAL */}
      {showLogoutConfirm && (
        <div
          className="modal-overlay"
          onClick={() => setShowLogoutConfirm(false)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <span className="modal-icon">🚪</span>
            <h3 className="modal-title">Konfirmasi Logout</h3>
            <p className="modal-subtitle">
              Apakah Anda yakin ingin keluar dari akun? Anda perlu login kembali
              untuk mengakses dashboard.
            </p>
            <div className="modal-actions">
              <button
                className="modal-btn modal-btn-cancel"
                onClick={() => setShowLogoutConfirm(false)}
              >
                Batal
              </button>
              <button
                className="modal-btn modal-btn-logout"
                onClick={confirmLogout}
              >
                Ya, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
