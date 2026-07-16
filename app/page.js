"use client";

import React, { useState, useEffect, useRef } from 'react';

// Konfigurasi Playlist Video Referensi yang telah ditarik metadatanya
const PLAYLIST = [
  {
    id: "3k4I4RthTUM",
    title: "BioEnable MOSIP Biometric Registration & Immigration Kit: Seamless Identity Enrollment",
    channel: "BioEnable",
    duration: "2:40",
    date: "2025-09-26",
    views: "428",
    category: "MOSIP Compliant",
    description: "Sistem pendaftaran biometrik portabel premium yang sepenuhnya sesuai dengan kerangka kerja MOSIP (Modular Open Source Identity Platform). Dirancang untuk proyek identitas sipil skala besar, kontrol perbatasan, dan manajemen imigrasi dengan integrasi perangkat keras kelas militer.",
    specs: [
      "Laptop Tangguh dengan Keyboard Nirkabel",
      "Printer Termal Instan untuk Resi",
      "Pemindai Dokumen & Kode QR Kecepatan Tinggi",
      "Dual Iris Scanner Bersertifikasi",
      "Slap Fingerprint Scanner (10 Sidik Jari)",
      "Kamera Wajah HD & Layar Kedua untuk Registran",
      "Signature Pad Digital"
    ],
    timestamps: [
      { time: "00:00:15", label: "Pengenalan Kit Registrasi MOSIP" },
      { time: "00:00:35", label: "Integrasi Komponen & Portabilitas" },
      { time: "00:01:13", label: "Demo Alur Registrasi Biometrik" },
      { time: "00:01:40", label: "Pengenalan Kit Imigrasi Khusus Perbatasan" },
      { time: "00:02:15", label: "Opsi Kustomisasi Perangkat Tambahan" }
    ]
  },
  {
    id: "guvrE61z6z0",
    title: "Mantra Biometric Registration Kit - Engineered for On-The-Go Enrollment",
    channel: "Mantra Identity Devices and Systems",
    duration: "4:34",
    date: "2025-06-23",
    views: "135",
    category: "Perangkat Keras Terintegrasi",
    description: "Kit registrasi biometrik terintegrasi portabel dari Mantra yang dirancang khusus untuk mobilitas tinggi di area urban, rural, maupun lokasi tanpa infrastruktur listrik (off-grid). Dilengkapi dengan perlindungan koper kokoh dan sistem manajemen daya mandiri.",
    specs: [
      "Laptop Kinerja Tinggi & Layar Tambahan 14 Inci",
      "Modul GPS Terintegrasi untuk Geotagging Otomatis",
      "Pemindai Sidik Jari Morpho Feb 6 (FBI Appendix F Certified)",
      "Dual Iris Scanner MATIS (IP65 Casing)",
      "Kamera Wajah dengan LED Ring Light Adaptif",
      "Signature Pad Presisi Tinggi",
      "Printer Termal Nirkabel (Bluetooth/Battery Operated)",
      "Power Bank Kapasitas Tinggi (7-9 Jam Daya Cadangan)"
    ],
    timestamps: [
      { time: "00:00:15", label: "Desain Rugged Case & Mobilitas Perbatasan" },
      { time: "00:00:47", label: "Spesifikasi Laptop & Layar Kedua Registran" },
      { time: "00:01:12", label: "Demo Pemindai Sidik Jari FBI Certified" },
      { time: "00:01:32", label: "Uji Coba Dual Iris Scanner MATIS" },
      { time: "00:01:42", label: "Kamera Wajah & Kontrol Pencahayaan LED" },
      { time: "00:02:25", label: "Sistem Manajemen Baterai & Printer Nirkabel" }
    ]
  },
  {
    id: "YpmK6glHTxk",
    title: "EKEMP VigoBOX™ MOSIP Compliant Biometric Enrollment Kit",
    channel: "EKEMP Secure Identity",
    duration: "2:23",
    date: "2024-09-04",
    views: "1,458",
    category: "MOSIP Compliant",
    description: "VigoBOX™ adalah solusi mutakhir All-in-One dari EKEMP yang menyederhanakan proses registrasi identitas. Sesuai dengan standar MOSIP, berperingkat IP67 untuk ketahanan water/dust proof, dan menggunakan sensor biometrik bersertifikat FBI untuk menjamin keaslian data sipil.",
    specs: [
      "Koper Pelindung IP67 Waterproof & Dustproof",
      "Kamera Potret Standar ICAO Terintegrasi",
      "Binocular Iris Scanner dengan Ekstraksi Citra Standar ISO",
      "Pemindai 10 Sidik Jari Kelas Lapangan (Mendukung Kulit Kering/Kotor)",
      "Signature Pad Digital Kokoh",
      "Sistem Cetak Resi Thermal Terintegrasi",
      "Sertifikasi Keamanan Data Enkripsi Tingkat Tinggi"
    ],
    timestamps: [
      { time: "00:00:20", label: "Demo Studi Kasus Pendaftaran Pemilih & Sipil" },
      { time: "00:00:42", label: "Pengambilan Foto Standar ICAO" },
      { time: "00:00:55", label: "Pemindaian Binocular Iris ISO Standard" },
      { time: "00:01:06", label: "Akuisisi Sidik Jari dalam Kondisi Ekstrem" },
      { time: "00:01:42", label: "Sertifikasi MOSIP, IP67 & Standar FBI" }
    ]
  },
  {
    id: "2HtQUP603qw",
    title: "Discover the HFSECURITY Bio ID Cube – Portable Biometric Kit",
    channel: "Huifan Technology Co.,Ltd",
    duration: "1:27",
    date: "2025-10-15",
    views: "72",
    category: "Portabel Desain",
    description: "Menampilkan Bio ID Cube dari HFSECURITY, kit biometrik ultra-portabel yang sangat kompak dan modular. Menawarkan kecepatan pemasangan luar biasa di lapangan dengan mekanisme kompartemen otomatis.",
    specs: [
      "Pemindai 10 Sidik Jari Lipat",
      "Signature Pad Digital Terintegrasi",
      "Kamera Pengenalan Wajah dengan Fill Light Terpadu",
      "Pemindai Dokumen Kecepatan Tinggi",
      "10 Port USB untuk Perangkat Eksternal Tambahan",
      "Sistem Catu Daya Internal Independen"
    ],
    timestamps: [
      { time: "00:00:04", label: "Pengenalan Komponen Modular Cube" },
      { time: "00:00:19", label: "Demo Pengambilan Sidik Jari Multi-Jari" },
      { time: "00:00:46", label: "Uji Coba Pemindaian Dokumen Kilat" },
      { time: "00:01:06", label: "Pengenalan Fitur Face Recognition & LED" }
    ]
  },
  {
    id: "UMj5oGdCSOE",
    title: "HFSecurity Biometric Enrollment Kit - Assembly and Testing",
    channel: "Huifan Technology Co.,Ltd",
    duration: "2:57",
    date: "2024-10-24",
    views: "462",
    category: "Perangkat Keras Terintegrasi",
    description: "Panduan teknis perakitan dan pengujian operasional dari HFSecurity Enrollment Kit. Menunjukkan bagaimana setiap bagian modular ditarik keluar menggunakan sistem rel luncur otomatis, siap digunakan dalam waktu kurang dari 3 menit.",
    specs: [
      "Sasis Penerbangan (Aviation Sockets) & Tombol Power Terpusat",
      "Sistem Rel Luncur Komputer & Printer",
      "Pembaca Kartu IC & Pembaca Paspor Pintar",
      "Sistem Kunci Keamanan Ganda",
      "Kamera Wajah & Sensor Iris Terpadu"
    ],
    timestamps: [
      { time: "00:00:10", label: "Prosedur Membuka Koper & Memasang Braket" },
      { time: "00:00:24", label: "Sistem Rel Luncur Komputer & Printer" },
      { time: "00:01:05", label: "Uji Pembaca Paspor & Pembaca Kartu IC" },
      { time: "00:01:28", label: "Operasi Sliding Sensor Sidik Jari" },
      { time: "00:02:10", label: "Selesai Operasi & Pengemasan Kembali" }
    ]
  },
  {
    id: "jBJwiFKETGg",
    title: "Mantra Biometric Registration Kit User Guide",
    channel: "Mantra Identity Devices and Systems",
    duration: "1:55",
    date: "2025-06-23",
    views: "232",
    category: "User Guide",
    description: "Video instruksional ringkas mengenai langkah-demi-langkah penggunaan kit registrasi biometrik Mantra. Sangat berguna untuk pelatihan petugas imigrasi dan pendaftaran perbatasan.",
    specs: [
      "Panduan Hidup/Mati Daya",
      "Penyelarasan Posisi Pendaftaran Sidik Jari",
      "Pemosisian Iris Scanner yang Benar",
      "Panduan Pengambilan Foto dengan Pencahayaan Ring Light",
      "Alur Pencetakan Resi Terintegrasi"
    ],
    timestamps: [
      { time: "00:00:02", label: "Memulai Daya & Setup Awal" },
      { time: "00:00:15", label: "Cara Pengambilan Sidik Jari 4-4-2" },
      { time: "00:00:34", label: "Pemindaian Dual Iris Efektif" },
      { time: "00:00:50", label: "Pengambilan Foto Wajah Komplain ICAO" },
      { time: "00:01:15", label: "Pemindaian Dokumen & Cetak Resi Instan" }
    ]
  },
  {
    id: "fyQvFUTOWek",
    title: "BioEnable Biometric Registration Kit - Lightweight & Waterproof Solutions",
    channel: "BioEnable",
    duration: "1:23",
    date: "2024-03-02",
    views: "1,402",
    category: "Portabel Desain",
    description: "Sistem pendaftaran biometrik dengan koper jinjing ringan bersertifikasi IP67. Dirancang untuk ketahanan terhadap air, benturan, dan debu ekstrim, mendukung pendaftaran luar jaringan secara penuh.",
    specs: [
      "Koper Jinjing dengan Gagang Lipat & Roda Spinner",
      "Proteksi Tahan Air IP67",
      "Baterai Manajemen Mandiri Terintegrasi",
      "Dukungan Pendaftaran Mode Offline Penuh",
      "Kamera LED Terintegrasi & Sensor Sidik Jari Slap"
    ],
    timestamps: [
      { time: "00:00:05", label: "Keunggulan Portabilitas & Roda Spinner" },
      { time: "00:00:27", label: "Sistem Manajemen Baterai untuk Lokasi Terpencil" },
      { time: "00:00:44", label: "Fitur Offline Mode & Sinkronisasi Berkala" },
      { time: "00:01:03", label: "Opsi Kustomisasi Perangkat Tambahan (GPS/Printer)" }
    ]
  },
  {
    id: "t5ih1nbXjYU",
    title: "Aratek Biometric Enrollment Kit - Instant ID Office",
    channel: "Aratek Biometrics",
    duration: "1:50",
    date: "2024-03-06",
    views: "2,972",
    category: "Perangkat Keras Terintegrasi",
    description: "Menghadirkan kantor pendaftaran identitas instan di mana saja dan kapan saja dengan Aratek Biometric Enrollment Kit. Dilengkapi dengan perangkat lunak pendukung komprehensif untuk verifikasi data instan.",
    specs: [
      "Koper Tahan Benturan Standar Militer",
      "Sistem Sensor Sidik Jari FBI Certified",
      "Layar Sentuh Registrasi yang Terintegrasi",
      "Sistem Pengenalan Wajah Berteknologi AI Liveness Detection",
      "Integrasi Kamera Dokumen Ekstra Lebar"
    ],
    timestamps: [
      { time: "00:00:28", label: "Membuka & Menyalakan Sistem Aratek" },
      { time: "00:00:58", label: "Demo Pemindaian Paspor Internasional" },
      { time: "00:01:28", label: "Pengambilan Sidik Jari & Verifikasi Instan" }
    ]
  }
];

// Referensi Web Tambahan untuk diintegrasikan
const WEB_REFERENCES = [
  {
    title: "EKEMP Biometric Identity Registration Process",
    url: "https://www.ekemp.com.cn/post/biometric-identity-registration-process",
    publisher: "EKEMP Secure Identity Solutions",
    summary: "Artikel ini membahas alur kerja pendaftaran identitas biometrik ujung-ke-ujung (End-to-End). Mulai dari pra-pendaftaran, pengambilan data demografis, de-duplikasi sidik jari & iris (ABIS), enkripsi tingkat perangkat keras, hingga penerbitan kartu identitas pintar.",
    keyPoints: [
      "Dekontaminasi Data: Pembersihan kesalahan input manual secara otomatis.",
      "Algoritma De-duplikasi: Membandingkan 1 banding N untuk mencegah identitas ganda.",
      "Standardisasi ICAO & ISO: Menjamin kecocokan data lintas batas negara."
    ]
  },
  {
    title: "Laxton Biometric Registration Kits",
    url: "https://www.laxton.com/biometric-products/biometric-registration-kits",
    publisher: "Laxton Group",
    summary: "Dokumentasi teknologi perangkat keras Laxton yang legendaris dalam menciptakan kit registrasi kokoh (ruggedized). Menyoroti integrasi komponen berkualitas tinggi untuk ketahanan di lingkungan ekstrem seperti gurun dan hutan tropis.",
    keyPoints: [
      "Sistem Pendinginan Aktif: Menjamin laptop tidak mengalami overheat saat bekerja di bawah terik matahari.",
      "Desain Cangkang Keras (Hard-shell): Tahan banting dari ketinggian 1.5 meter.",
      "Kompatibilitas Modular: Kemudahan mengganti modul kamera, iris, atau printer dengan cepat."
    ]
  },
  {
    title: "Neurotechnology MegaMatcher Biometric Registration",
    url: "https://www.neurotechnology.com/megamatcher-biometric-identity-registration-system.html",
    publisher: "Neurotechnology",
    summary: "Sistem Registrasi Identitas MegaMatcher yang menyediakan solusi perangkat lunak tangguh untuk mengelola pengumpulan data biometrik skala besar. Mendukung penangkapan sidik jari, wajah, dan iris secara simultan dengan validasi kualitas data secara waktu-nyata (Real-time Quality Check).",
    keyPoints: [
      "Pemeriksaan Kualitas Waktu-Nyata: Memberi umpan balik instan jika mata registran berkedip atau jari kurang ditekan.",
      "Keamanan Kriptografi: Data langsung dienkripsi menggunakan AES-256 di tingkat sensor sebelum disimpan.",
      "Kesesuaian MOSIP: Kompatibilitas tanpa hambatan dengan platform identitas open-source global."
    ]
  }
];

export default function App() {
  const [activeVideo, setActiveVideo] = useState(PLAYLIST[0]);
  const [activeTab, setActiveTab] = useState('hub'); // 'hub', 'simulator', 'references', 'configurator'
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Semua');

  // Configurator State
  const [config, setConfig] = useState({
    laptop: 'amd', // 'intel' | 'amd'
    fingerprint: 'fbi', // 'fbi' | 'compact'
    iris: 'dual', // 'dual' | 'single'
    passport: 'ocr', // 'ocr' | 'compact'
    battery: 'lifepo4' // 'lifepo4' | 'standard'
  });

  // Simulator State
  const [simStep, setSimStep] = useState(1);
  const [simData, setSimData] = useState({
    fullName: "Budi Santoso",
    passportNo: "X1234567",
    nationality: "Indonesia",
    birthDate: "1992-08-17",
    gender: "Laki-laki",
    faceScore: 0,
    fingerprintCaptured: false,
    irisCaptured: false,
    signatureData: null,
    mosipToken: ""
  });
  const [isScanningFace, setIsScanningFace] = useState(false);
  const [isScanningFingers, setIsScanningFingers] = useState(false);
  const [isScanningIris, setIsScanningIris] = useState(false);
  const [signatureLines, setSignatureLines] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef(null);

  // Filter video berdasarkan pencarian dan kategori
  const filteredPlaylist = PLAYLIST.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          video.channel.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          video.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'Semua' || video.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Kategori unik untuk tab filter
  const categories = ['Semua', ...new Set(PLAYLIST.map(v => v.category))];

  // Hitung Kepatuhan MOSIP, Berat, Harga, Daya Tahan Baterai secara real-time
  const calculateSpecs = () => {
    let weight = 3.0; // Base weight (Rugged chassis & cables)
    let price = 250;  // Base accessories/assembly cost
    let powerDraw = 0;
    let batteryCapacity = 0;
    let compliance = 20; // Base certification level

    // 1. Laptop
    if (config.laptop === 'intel') {
      weight += 2.2;
      price += 1100;
      powerDraw += 45;
    } else {
      weight += 1.8;
      price += 800;
      powerDraw += 25;
    }

    // 2. Fingerprint
    if (config.fingerprint === 'fbi') {
      weight += 1.5;
      price += 1200;
      powerDraw += 5;
      compliance += 30;
    } else {
      weight += 0.8;
      price += 700;
      powerDraw += 2;
    }

    // 3. Iris
    if (config.iris === 'dual') {
      weight += 1.2;
      price += 1100;
      powerDraw += 4;
      compliance += 30;
    } else {
      weight += 0.5;
      price += 500;
      powerDraw += 1;
    }

    // 4. Passport & Travel Doc
    if (config.passport === 'ocr') {
      weight += 2.0;
      price += 1500;
      powerDraw += 10;
      compliance += 10;
    } else {
      weight += 0.4;
      price += 300;
      powerDraw += 2;
    }

    // 5. Casing & Battery
    if (config.battery === 'lifepo4') {
      weight += 4.5;
      price += 1100;
      batteryCapacity = 348; // Wh
      compliance += 10;
    } else {
      weight += 2.5;
      price += 400;
      batteryCapacity = 144; // Wh
    }

    const batteryLife = (batteryCapacity / powerDraw).toFixed(1);

    return {
      weight: weight.toFixed(1),
      price: price.toLocaleString('en-US'),
      batteryLife,
      compliance
    };
  };

  const calculated = calculateSpecs();

  // Fungsi utilitas untuk mengubah format waktu video ke detik (sebagai mock navigasi)
  const handleTimestampClick = (timeStr) => {
    // Di sini kita hanya mengupdate video URL dengan parameter start (dalam detik)
    const parts = timeStr.split(':');
    let seconds = 0;
    if (parts.length === 3) {
      seconds = (+parts[0]) * 3600 + (+parts[1]) * 60 + (+parts[2]);
    } else if (parts.length === 2) {
      seconds = (+parts[0]) * 60 + (+parts[1]);
    }
    
    // Perbarui sumber video iframe agar mulai dari detik tersebut
    const iframe = document.getElementById("main-youtube-player");
    if (iframe) {
      iframe.src = `https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&start=${seconds}`;
      setIsPlaying(true);
    }
  };

  // Logika canvas tanda tangan digital
  const getCanvasCoordinates = (e) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e) => {
    e.preventDefault();
    const coords = getCanvasCoordinates(e);
    setIsDrawing(true);
    setSignatureLines([...signatureLines, [coords]]);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const coords = getCanvasCoordinates(e);
    const newLines = [...signatureLines];
    const currentLine = newLines[newLines.length - 1];
    currentLine.push(coords);
    setSignatureLines(newLines);

    const ctx = canvasRef.current.getContext('2d');
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    ctx.beginPath();
    ctx.moveTo(currentLine[0].x, currentLine[0].y);
    for (let i = 1; i < currentLine.length; i++) {
      ctx.lineTo(currentLine[i].x, currentLine[i].y);
    }
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      setSignatureLines([]);
      setSimData({ ...simData, signatureData: null });
    }
  };

  const saveSignature = () => {
    if (signatureLines.length > 0) {
      setSimData({ ...simData, signatureData: true });
      alert("Tanda tangan berhasil direkam secara digital ke dalam data registran!");
    } else {
      alert("Silakan bubuhkan tanda tangan Anda terlebih dahulu pada bidang canvas.");
    }
  };

  // Simulasi Pengambilan Foto Wajah
  const simulateFaceCapture = () => {
    setIsScanningFace(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      if (progress >= 100) {
        clearInterval(interval);
        setIsScanningFace(false);
        setSimData(prev => ({ ...prev, faceScore: 98 }));
      }
    }, 100);
  };

  // Simulasi Sidik Jari
  const simulateFingerprint = () => {
    setIsScanningFingers(true);
    setTimeout(() => {
      setIsScanningFingers(false);
      setSimData(prev => ({ ...prev, fingerprintCaptured: true }));
    }, 2500);
  };

  // Simulasi Pemindaian Iris
  const simulateIris = () => {
    setIsScanningIris(true);
    setTimeout(() => {
      setIsScanningIris(false);
      setSimData(prev => ({ ...prev, irisCaptured: true }));
    }, 2500);
  };

  // Menghasilkan MOSIP Token
  const generateMosipReceipt = () => {
    const randomUIN = `UIN-${Math.floor(100000000000 + Math.random() * 900000000000)}`;
    setSimData(prev => ({ ...prev, mosipToken: randomUIN }));
    setSimStep(6);
  };

  // Isi data paspor acak
  const fillRandomPassport = () => {
    const names = ["Andi Wijaya", "Siti Rahmawati", "Michael Chen", "Sarah Jenkins", "Prabowo Subianto", "Dewi Lestari"];
    const countries = ["Indonesia", "Malaysia", "Singapura", "Australia", "Tiongkok", "Amerika Serikat"];
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomCountry = countries[Math.floor(Math.random() * countries.length)];
    const randomPassport = letters[Math.floor(Math.random() * 26)] + Math.floor(1000000 + Math.random() * 9000000);
    
    setSimData(prev => ({
      ...prev,
      fullName: randomName,
      passportNo: randomPassport,
      nationality: randomCountry,
      birthDate: `${Math.floor(1970 + Math.random() * 35)}-0${Math.floor(1 + Math.random() * 9)}-${Math.floor(10 + Math.random() * 18)}`
    }));
  };

  // Reset Simulator
  const resetSimulator = () => {
    setSimStep(1);
    setSimData({
      fullName: "Budi Santoso",
      passportNo: "X1234567",
      nationality: "Indonesia",
      birthDate: "1992-08-17",
      gender: "Laki-laki",
      faceScore: 0,
      fingerprintCaptured: false,
      irisCaptured: false,
      signatureData: null,
      mosipToken: ""
    });
    setSignatureLines([]);
    setTimeout(() => {
      if (canvasRef.current) {
        clearSignature();
      }
    }, 200);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-emerald-500 selection:text-slate-900">
      
      {/* GLOW DECORATIONS */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* HEADER UTAMA */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Identitas Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                MOSIP Immigration Kit
              </h1>
              <p className="text-xs text-slate-400 font-medium">Concept Hub &bull; by NUY MajoreIT</p>
            </div>
          </div>

          {/* Navigasi Tab */}
          <nav className="hidden md:flex space-x-1 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('hub')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all flex items-center space-x-2 ${
                activeTab === 'hub'
                  ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>Referensi Video</span>
            </button>
            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all flex items-center space-x-2 ${
                activeTab === 'simulator'
                  ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12a3 3 0 11-6 0 3 3 0 016 0zm0 0c0 1.657 1.007 3 2.25 3s2.25-1.343 2.25-3M13 12a3 3 0 11-6 0 3 3 0 016 0zm0 0c0 1.657 1.007 3 2.25 3s2.25-1.343 2.25-3M21 12a3 3 0 11-6 0 3 3 0 016 0zm0 0c0 1.657-1.007 3-2.25 3S16.5 13.657 16.5 12" />
              </svg>
              <span>Interactive Simulator</span>
            </button>
            <button
              onClick={() => setActiveTab('references')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all flex items-center space-x-2 ${
                activeTab === 'references'
                  ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span>Analisis &amp; Dokumen</span>
            </button>
            <button
              onClick={() => setActiveTab('configurator')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all flex items-center space-x-2 ${
                activeTab === 'configurator'
                  ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="flex items-center space-x-1">
                <span>Konfigurator</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              </span>
            </button>
          </nav>

          {/* Badge Kepatuhan MOSIP */}
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 bg-emerald-950/80 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/30 flex items-center space-x-1 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>MOSIP Compliant Ready</span>
            </span>
          </div>

        </div>
      </header>

      {/* MOBILE TAB NAVIGATION BAR */}
      <div className="md:hidden sticky top-20 z-40 bg-slate-900/90 border-b border-slate-800 flex justify-around py-3 px-2 backdrop-blur-md">
        <button 
          onClick={() => setActiveTab('hub')}
          className={`flex flex-col items-center space-y-1 text-xs font-semibold ${activeTab === 'hub' ? 'text-emerald-400' : 'text-slate-400'}`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span>Video</span>
        </button>
        <button 
          onClick={() => setActiveTab('simulator')}
          className={`flex flex-col items-center space-y-1 text-xs font-semibold ${activeTab === 'simulator' ? 'text-emerald-400' : 'text-slate-400'}`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12a3 3 0 11-6 0 3 3 0 016 0zm0 0c0 1.657 1.007 3 2.25 3s2.25-1.343 2.25-3M13 12a3 3 0 11-6 0 3 3 0 016 0zm0 0c0 1.657 1.007 3 2.25 3s2.25-1.343 2.25-3M21 12a3 3 0 11-6 0 3 3 0 016 0zm0 0c0 1.657-1.007 3-2.25 3S16.5 13.657 16.5 12" />
          </svg>
          <span>Simulator</span>
        </button>
        <button 
          onClick={() => setActiveTab('references')}
          className={`flex flex-col items-center space-y-1 text-xs font-semibold ${activeTab === 'references' ? 'text-emerald-400' : 'text-slate-400'}`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <span>Dokumen</span>
        </button>
        <button 
          onClick={() => setActiveTab('configurator')}
          className={`flex flex-col items-center space-y-1 text-xs font-semibold ${activeTab === 'configurator' ? 'text-emerald-400' : 'text-slate-400'}`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          </svg>
          <span>Config</span>
        </button>
      </div>

      {/* HERO BANNER SECTION */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 py-12 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:justify-between gap-12">
            
            <div className="lg:w-2/3">
              <span className="text-emerald-400 text-xs font-extrabold uppercase tracking-widest px-3 py-1 bg-emerald-950/80 rounded-full border border-emerald-500/20 shadow-sm inline-block mb-4">
                Sistem Imigrasi Portabel Masa Depan
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                MOSIP Compliant <br/>
                <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                  Biometric Immigration Kit
                </span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Eksplorasi konsep perangkat pendaftaran identitas biometrik terintegrasi yang sepenuhnya kompatibel dengan kerangka kerja global <strong className="text-emerald-400">MOSIP (Modular Open Source Identity Platform)</strong>. Solusi tangguh untuk pendaftaran sipil, pemilu, pos pemeriksaan perbatasan, dan imigrasi darurat di mana saja, kapan saja.
              </p>
              
              <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold text-slate-400">
                <div className="flex items-center space-x-1 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                  <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  <span>10-Fingerprint Slap Scanner</span>
                </div>
                <div className="flex items-center space-x-1 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                  <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  <span>Dual Iris Biometric ISO Standard</span>
                </div>
                <div className="flex items-center space-x-1 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                  <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /></svg>
                  <span>ICAO Portrait Photo Capture</span>
                </div>
              </div>
            </div>

            {/* Quick Stats Panel */}
            <div className="lg:w-1/3 mt-8 lg:mt-0 bg-slate-900/50 p-6 rounded-2xl border border-slate-800/80 backdrop-blur-md shadow-xl flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4">Informasi Kit</h4>
                <div className="space-y-3">
                  <div className="flex justify-between text-xs py-1.5 border-b border-slate-800">
                    <span className="text-slate-400">Arsitektur Kepatuhan</span>
                    <span className="text-emerald-400 font-bold">MOSIP L1/L2 Standards</span>
                  </div>
                  <div className="flex justify-between text-xs py-1.5 border-b border-slate-800">
                    <span className="text-slate-400">Total Referensi Video</span>
                    <span className="text-white font-bold">8 Video Demonstrasi</span>
                  </div>
                  <div className="flex justify-between text-xs py-1.5 border-b border-slate-800">
                    <span className="text-slate-400">Sertifikasi Opsional</span>
                    <span className="text-cyan-400 font-bold">FBI Certified, IP67 Waterproof</span>
                  </div>
                  <div className="flex justify-between text-xs py-1.5">
                    <span className="text-slate-400">Pengembang Konsep</span>
                    <span className="text-indigo-400 font-extrabold">NUY MajoreIT</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => { setActiveTab('configurator'); }}
                className="mt-6 w-full py-2.5 px-4 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2"
              >
                <span>Buka Konfigurator Kustom</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* TAB 1: HUB REFERENSI VIDEO & CINEMA PLAYER */}
      {/* ========================================================================= */}
      {activeTab === 'hub' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* AREA UTAMA PLAYER (Kolom Kiri - Lebar 2/3) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* LAYOUT CINEMA PLAYER */}
              <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative group">
                <div className="aspect-video w-full bg-slate-950 relative">
                  <iframe
                    id="main-youtube-player"
                    src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=0&enablejsapi=1`}
                    title={activeVideo.title}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
                
                {/* Informasi Video Aktif */}
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 bg-emerald-950 text-emerald-400 text-xs font-bold rounded-md border border-emerald-500/20">
                      {activeVideo.category}
                    </span>
                    <span className="text-xs text-slate-400">
                      Dipublikasikan: {activeVideo.date}
                    </span>
                    <span className="text-xs text-slate-400">&bull;</span>
                    <span className="text-xs text-slate-400">
                      {activeVideo.views} Penonton
                    </span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                    {activeVideo.title}
                  </h3>
                  
                  <p className="text-sm text-slate-400 font-semibold mt-1">
                    Channel: <span className="text-slate-300">{activeVideo.channel}</span>
                  </p>

                  <p className="mt-4 text-slate-300 text-sm leading-relaxed">
                    {activeVideo.description}
                  </p>
                </div>
              </div>

              {/* TIMESTAMPS NAVIGATION & SPESIFIKASI TEKNIS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Navigasi Waktu (Timestamps) */}
                <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
                    <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span>Lompat ke Topik Kunci</span>
                  </h4>
                  <p className="text-xs text-slate-400 mb-3">Klik tombol waktu di bawah untuk langsung meninjau demonstrasi fitur spesifik dalam video:</p>
                  
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                    {activeVideo.timestamps.map((stamp, i) => (
                      <button
                        key={i}
                        onClick={() => handleTimestampClick(stamp.time)}
                        className="w-full text-left p-2.5 bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800/80 hover:border-emerald-500/30 transition-all flex items-center space-x-3 text-xs group"
                      >
                        <span className="font-mono bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded font-bold group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                          [{stamp.time}]
                        </span>
                        <span className="text-slate-300 font-medium group-hover:text-white transition-colors">{stamp.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Spesifikasi Komponen Kit */}
                <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
                    <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
                    <span>Komponen Terintegrasi</span>
                  </h4>
                  <p className="text-xs text-slate-400 mb-3">Spesifikasi modular dan komponen fisik yang diulas dalam model kit biometrik ini:</p>
                  
                  <ul className="space-y-2">
                    {activeVideo.specs.map((spec, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0"></span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>

            {/* AREA PLAYLIST (Kolom Kanan - Lebar 1/3) */}
            <div className="space-y-6">
              
              {/* Filter & Cari */}
              <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Cari Demonstrasi Kit</h4>
                
                {/* Kolom Pencarian */}
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari kit biometrik, merk, dll..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                  <svg className="w-4 h-4 text-slate-500 absolute right-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>

                {/* Filter Kategori */}
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat, i) => (
                    <button
                      key={i}
                      onClick={() => setCategoryFilter(cat)}
                      className={`text-[10px] px-2.5 py-1 rounded-md font-semibold border transition-all ${
                        categoryFilter === cat 
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400' 
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-900'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Daftar Video Playlist */}
              <div className="bg-slate-900/40 rounded-2xl border border-slate-800/80 overflow-hidden">
                <div className="p-4 bg-slate-900 border-b border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Daftar Putar Referensi ({filteredPlaylist.length})</span>
                  <span className="text-[10px] bg-slate-800 text-slate-300 font-bold px-2 py-0.5 rounded-full">YouTube</span>
                </div>
                
                <div className="divide-y divide-slate-800/60 max-h-[500px] overflow-y-auto">
                  {filteredPlaylist.map((video) => {
                    const isActive = video.id === activeVideo.id;
                    return (
                      <div
                        key={video.id}
                        onClick={() => {
                          setActiveVideo(video);
                          setIsPlaying(false);
                          // Reset player ke awal video
                          const iframe = document.getElementById("main-youtube-player");
                          if (iframe) {
                            iframe.src = `https://www.youtube.com/embed/${video.id}?autoplay=0`;
                          }
                        }}
                        className={`p-3.5 flex space-x-3 cursor-pointer hover:bg-slate-800/40 transition-all ${
                          isActive ? 'bg-gradient-to-r from-emerald-950/40 to-slate-900 border-l-4 border-emerald-500' : ''
                        }`}
                      >
                        {/* Thumbnail simulasi */}
                        <div className="w-24 h-16 rounded-lg bg-slate-950 flex-shrink-0 overflow-hidden relative border border-slate-800 group-hover:border-slate-700">
                          <img 
                            src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`} 
                            alt={video.title} 
                            className="w-full h-full object-cover opacity-80"
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                          <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center">
                            <svg className={`w-6 h-6 ${isActive ? 'text-emerald-400' : 'text-white/80'}`} fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <span className="absolute bottom-1 right-1 text-[9px] bg-slate-950/80 px-1 py-0.2 rounded font-mono text-white">
                            {video.duration}
                          </span>
                        </div>

                        {/* Detail Ringkas */}
                        <div className="flex-grow min-w-0 flex flex-col justify-between">
                          <h5 className={`text-xs font-bold leading-snug line-clamp-2 ${isActive ? 'text-emerald-400' : 'text-slate-200'}`}>
                            {video.title}
                          </h5>
                          <div className="flex items-center justify-between mt-1 text-[9px] text-slate-400">
                            <span className="truncate max-w-[120px] font-semibold">{video.channel}</span>
                            <span className="flex-shrink-0 text-slate-500">{video.views} views</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {filteredPlaylist.length === 0 && (
                    <div className="p-8 text-center text-slate-500">
                      Tidak ada video yang cocok dengan pencarian Anda.
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>

        </main>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: INTERACTIVE BIOMETRIC SIMULATOR */}
      {/* ========================================================================= */}
      {activeTab === 'simulator' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
            
            {/* Header Simulator */}
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 bg-emerald-950 text-emerald-400 text-[10px] font-black rounded uppercase tracking-wider border border-emerald-500/20">
                  Simulasi Sandbox
                </span>
                <h3 className="text-xl font-extrabold text-white mt-1">Immigration Biometric Kit - Software Control Terminal</h3>
                <p className="text-xs text-slate-400">Mensimulasikan UI perangkat lunak pendaftaran imigrasi portabel berbasis standar MOSIP.</p>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={resetSimulator}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-300 rounded-lg border border-slate-800 transition-colors flex items-center space-x-1.5"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 12H16" /></svg>
                  <span>Reset Simulasi</span>
                </button>
              </div>
            </div>

            {/* Bilah Alur Langkah Simulator */}
            <div className="bg-slate-950/40 px-6 py-4 border-b border-slate-800 flex justify-between overflow-x-auto gap-4">
              {[
                { step: 1, label: "OCR Paspor" },
                { step: 2, label: "Foto Wajah" },
                { step: 3, label: "Sidik Jari 4-4-2" },
                { step: 4, label: "Dual Iris" },
                { step: 5, label: "Tanda Tangan" },
                { step: 6, label: "Kepatuhan MOSIP" }
              ].map((s) => (
                <div 
                  key={s.step} 
                  className={`flex items-center space-x-2 text-xs font-bold flex-shrink-0 transition-colors ${
                    simStep === s.step 
                      ? 'text-emerald-400' 
                      : simStep > s.step ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center border text-[10px] ${
                    simStep === s.step 
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/20' 
                      : simStep > s.step ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-transparent border-slate-800'
                  }`}>
                    {s.step}
                  </span>
                  <span>{s.label}</span>
                  {s.step < 6 && <span className="text-slate-800 font-normal">&mdash;&mdash;</span>}
                </div>
              ))}
            </div>

            {/* Area Kerja Simulator Utama */}
            <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* KOLOM OPERASI (Lebar 2/3) */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* LANGKAH 1: DATA PASPOR (OCR) */}
                {simStep === 1 && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-base font-bold text-white flex items-center space-x-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                          <span>Langkah 1: Pemindaian Dokumen Paspor (Modul OCR)</span>
                        </h4>
                        <button 
                          onClick={fillRandomPassport}
                          className="px-3 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/30 transition-all flex items-center space-x-1"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                          <span>Simulasikan OCR Otomatis</span>
                        </button>
                      </div>
                      
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Perangkat imigrasi dilengkapi dengan pemindai dokumen berkemampuan OCR untuk memotong foto paspor, mengekstrak data identitas terenkripsi, dan mengisi formulir registrasi secara langsung.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div>
                          <label className="block text-xs font-bold text-slate-400 mb-1">Nama Lengkap (Sesuai Paspor)</label>
                          <input 
                            type="text" 
                            value={simData.fullName}
                            onChange={(e) => setSimData({ ...simData, fullName: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-lg px-3.5 py-2 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-400 mb-1">Nomor Paspor / Dokumen Perjalanan</label>
                          <input 
                            type="text" 
                            value={simData.passportNo}
                            onChange={(e) => setSimData({ ...simData, passportNo: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-lg px-3.5 py-2 text-sm text-white font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-400 mb-1">Kebangsaan</label>
                          <input 
                            type="text" 
                            value={simData.nationality}
                            onChange={(e) => setSimData({ ...simData, nationality: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-lg px-3.5 py-2 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-400 mb-1">Tanggal Lahir</label>
                          <input 
                            type="date" 
                            value={simData.birthDate}
                            onChange={(e) => setSimData({ ...simData, birthDate: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-lg px-3.5 py-2 text-sm text-white"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <button 
                        onClick={() => setSimStep(2)}
                        disabled={!simData.fullName || !simData.passportNo}
                        className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-emerald-500/20 disabled:opacity-50 disabled:pointer-events-none flex items-center space-x-1"
                      >
                        <span>Lanjut ke Foto Wajah</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                      </button>
                    </div>
                  </div>
                )}

                {/* LANGKAH 2: FOTO WAJAH (ICAO COMPLIANCE) */}
                {simStep === 2 && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 space-y-4">
                      <h4 className="text-base font-bold text-white flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span>Langkah 2: Pengambilan Foto Standar ICAO (Face Capture)</span>
                      </h4>
                      <p className="text-xs text-slate-400">
                        Kamera kit mengabadikan wajah registran untuk menghasilkan potret standar ICAO dengan validasi AI (liveness detection, pencahayaan, posisi mata, dan latar belakang).
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        
                        {/* Area Pemindaian Mock */}
                        <div className="aspect-square rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden group">
                          {isScanningFace ? (
                            <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center">
                              {/* Laser scanning bar */}
                              <div className="w-full h-1 bg-emerald-500 absolute top-0 shadow-lg shadow-emerald-500/50 animate-scanLaser"></div>
                              
                              {/* Mock Camera Grid overlay */}
                              <div className="absolute inset-4 border border-dashed border-emerald-500/30 rounded-full flex items-center justify-center">
                                <div className="w-20 h-20 border border-emerald-500/40 rounded-full animate-ping"></div>
                              </div>

                              <svg className="w-12 h-12 text-emerald-400 animate-pulse mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                              <span className="text-xs text-emerald-400 font-mono font-bold tracking-widest animate-pulse">MEMINDAI WAJAH AI...</span>
                            </div>
                          ) : simData.faceScore > 0 ? (
                            <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center p-4">
                              <div className="w-32 h-32 rounded-full border-4 border-emerald-500/80 p-1 bg-slate-950 flex items-center justify-center overflow-hidden">
                                <svg className="w-20 h-20 text-emerald-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                              </div>
                              <span className="mt-4 text-xs font-bold text-emerald-400 flex items-center space-x-1">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                <span>Kesesuaian ICAO: {simData.faceScore}% OK</span>
                              </span>
                            </div>
                          ) : (
                            <div className="text-center p-6 space-y-4">
                              <svg className="w-16 h-16 text-slate-700 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                              <button 
                                onClick={simulateFaceCapture}
                                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-200 border border-slate-800 rounded-xl transition-all"
                              >
                                Aktifkan Kamera &amp; Ambil Foto
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Indikator Aturan ICAO */}
                        <div className="space-y-3">
                          <span className="text-xs font-bold text-slate-300">Pemeriksaan Aturan Potret ICAO:</span>
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center space-x-2 text-emerald-400">
                              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                              <span>Wajah Menghadap ke Depan Tegak</span>
                            </div>
                            <div className="flex items-center space-x-2 text-emerald-400">
                              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                              <span>Kedua Mata Terbuka &amp; Terlihat Jelas</span>
                            </div>
                            <div className="flex items-center space-x-2 text-emerald-400">
                              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                              <span>Pencahayaan Netral &amp; Tidak Ada Bayangan</span>
                            </div>
                            <div className="flex items-center space-x-2 text-emerald-400">
                              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                              <span>Latar Belakang Polos</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <button 
                        onClick={() => setSimStep(1)}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold rounded-xl text-sm border border-slate-800 transition-colors"
                      >
                        Kembali
                      </button>
                      <button 
                        onClick={() => setSimStep(3)}
                        disabled={simData.faceScore === 0}
                        className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-emerald-500/20 disabled:opacity-50 disabled:pointer-events-none flex items-center space-x-1"
                      >
                        <span>Lanjut ke Sidik Jari</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                      </button>
                    </div>
                  </div>
                )}

                {/* LANGKAH 3: SIDIK JARI 4-4-2 (SLAP SCANNER) */}
                {simStep === 3 && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 space-y-4">
                      <h4 className="text-base font-bold text-white flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span>Langkah 3: Pemindaian 10 Sidik Jari (Sistem Slap 4-4-2)</span>
                      </h4>
                      <p className="text-xs text-slate-400">
                        Menggunakan pemindai sidik jari slap (misalnya Morpho/Mantra 4-4-2) untuk merekam 4 jari kiri, 4 jari kanan, dan 2 ibu jari secara bergantian.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        
                        {/* Scanner Interaktif */}
                        <div className="aspect-video rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden p-6 text-center">
                          {isScanningFingers ? (
                            <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center">
                              {/* Glowing Scan Wave */}
                              <div className="w-full h-1 bg-cyan-400 absolute top-0 shadow-lg shadow-cyan-400/50 animate-scanLaser"></div>
                              <svg className="w-16 h-16 text-cyan-400 animate-pulse mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                              </svg>
                              <span className="text-xs text-cyan-400 font-mono font-bold tracking-widest animate-pulse">MENGIKUTI PEMINDAIAN SIDIK JARI...</span>
                            </div>
                          ) : simData.fingerprintCaptured ? (
                            <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center">
                              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                              </div>
                              <span className="text-xs font-bold text-emerald-400">Akuisisi 10 Sidik Jari Selesai</span>
                              <span className="text-[10px] text-slate-400 font-mono mt-1">FBI Appendix F &amp; ISO 19794-2 Passed</span>
                            </div>
                          ) : (
                            <div>
                              <svg className="w-16 h-16 text-slate-700 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                              </svg>
                              <button 
                                onClick={simulateFingerprint}
                                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-200 border border-slate-800 rounded-xl transition-all"
                              >
                                Mulai Pindai 4-4-2 Slap
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Indikator Aturan Sidik Jari */}
                        <div className="space-y-3">
                          <span className="text-xs font-bold text-slate-300">Status Sensor Sidik Jari:</span>
                          <div className="space-y-2 text-xs">
                            <div className="flex justify-between py-1 border-b border-slate-800/80">
                              <span className="text-slate-400">4 Jari Kiri</span>
                              <span className={simData.fingerprintCaptured ? "text-emerald-400 font-bold" : "text-slate-600 font-bold"}>
                                {simData.fingerprintCaptured ? "Captured (NFIQ 1)" : "Pending"}
                              </span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-slate-800/80">
                              <span className="text-slate-400">4 Jari Kanan</span>
                              <span className={simData.fingerprintCaptured ? "text-emerald-400 font-bold" : "text-slate-600 font-bold"}>
                                {simData.fingerprintCaptured ? "Captured (NFIQ 1)" : "Pending"}
                              </span>
                            </div>
                            <div className="flex justify-between py-1">
                              <span className="text-slate-400">2 Ibu Jari</span>
                              <span className={simData.fingerprintCaptured ? "text-emerald-400 font-bold" : "text-slate-600 font-bold"}>
                                {simData.fingerprintCaptured ? "Captured (NFIQ 1)" : "Pending"}
                              </span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <button 
                        onClick={() => setSimStep(2)}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold rounded-xl text-sm border border-slate-800 transition-colors"
                      >
                        Kembali
                      </button>
                      <button 
                        onClick={() => setSimStep(4)}
                        disabled={!simData.fingerprintCaptured}
                        className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-emerald-500/20 disabled:opacity-50 disabled:pointer-events-none flex items-center space-x-1"
                      >
                        <span>Lanjut ke Pemindaian Iris</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                      </button>
                    </div>
                  </div>
                )}

                {/* LANGKAH 4: DUAL IRIS SCANNER */}
                {simStep === 4 && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 space-y-4">
                      <h4 className="text-base font-bold text-white flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span>Langkah 4: Akuisisi Citra Iris Mata Ganda (Dual Iris Scanner)</span>
                      </h4>
                      <p className="text-xs text-slate-400">
                        Iris scanner binocular mengambil detail struktur mikro iris mata kanan dan kiri secara mandiri dengan perlindungan keamanan cahaya inframerah.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        
                        {/* Scanner Interaktif */}
                        <div className="aspect-video rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden text-center">
                          {isScanningIris ? (
                            <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center p-6">
                              {/* Laser horizontal & vertikal */}
                              <div className="absolute inset-x-0 h-0.5 bg-emerald-400 animate-scanLaser"></div>
                              
                              <div className="flex space-x-6">
                                <div className="w-16 h-10 border border-dashed border-emerald-500/50 rounded-full flex items-center justify-center">
                                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 animate-ping"></div>
                                </div>
                                <div className="w-16 h-10 border border-dashed border-emerald-500/50 rounded-full flex items-center justify-center">
                                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 animate-ping"></div>
                                </div>
                              </div>
                              <span className="text-xs text-emerald-400 font-mono font-bold tracking-widest animate-pulse mt-4">MEMINDAI DETAIL IRIS...</span>
                            </div>
                          ) : simData.irisCaptured ? (
                            <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center">
                              <div className="flex space-x-6 mb-3">
                                <div className="w-16 h-10 bg-slate-950 rounded-full border border-emerald-500/50 flex items-center justify-center text-[10px] text-emerald-400 font-mono font-bold">KIRI OK</div>
                                <div className="w-16 h-10 bg-slate-950 rounded-full border border-emerald-500/50 flex items-center justify-center text-[10px] text-emerald-400 font-mono font-bold">KANAN OK</div>
                              </div>
                              <span className="text-xs font-bold text-emerald-400">ISO/IEC 19794-6 Iris Compliant</span>
                            </div>
                          ) : (
                            <div>
                              <svg className="w-16 h-16 text-slate-700 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                              <button 
                                onClick={simulateIris}
                                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-200 border border-slate-800 rounded-xl transition-all"
                              >
                                Mulai Deteksi Iris
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Detail Spesifikasi Iris */}
                        <div className="space-y-3 text-xs text-slate-300">
                          <span className="font-bold text-white">Status Penangkapan Sensor:</span>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between py-1 border-b border-slate-800">
                              <span>Kontras Iris</span>
                              <span className={simData.irisCaptured ? "text-emerald-400 font-bold" : "text-slate-600"}>
                                {simData.irisCaptured ? "Sangat Baik" : "Menunggu"}
                              </span>
                            </div>
                            <div className="flex items-center justify-between py-1 border-b border-slate-800">
                              <span>Skor Kualitas (Kiri/Kanan)</span>
                              <span className={simData.irisCaptured ? "text-emerald-400 font-bold" : "text-slate-600"}>
                                {simData.irisCaptured ? "96% / 97%" : "Menunggu"}
                              </span>
                            </div>
                            <div className="flex items-center justify-between py-1">
                              <span>Infrared Safety Class</span>
                              <span className="text-cyan-400 font-mono">Class 1 LED (Safe)</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <button 
                        onClick={() => setSimStep(3)}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold rounded-xl text-sm border border-slate-800 transition-colors"
                      >
                        Kembali
                      </button>
                      <button 
                        onClick={() => setSimStep(5)}
                        disabled={!simData.irisCaptured}
                        className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-emerald-500/20 disabled:opacity-50 disabled:pointer-events-none flex items-center space-x-1"
                      >
                        <span>Lanjut ke Tanda Tangan</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                      </button>
                    </div>
                  </div>
                )}

                {/* LANGKAH 5: TANDA TANGAN DIGITAL PADA CANVAS AKTIF */}
                {simStep === 5 && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 space-y-4">
                      <h4 className="text-base font-bold text-white flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span>Langkah 5: Tanda Tangan Digital (Signature Pad)</span>
                      </h4>
                      <p className="text-xs text-slate-400">
                        Silakan gunakan kursor mouse Anda atau sentuh area kotak abu-abu di bawah ini untuk membubuhkan tanda tangan registran. Tanda tangan ini akan direkam secara vektor.
                      </p>

                      <div className="space-y-3">
                        
                        {/* BIDANG TANDA TANGAN CANVAS AKTIF */}
                        <div className="relative bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-inner">
                          <canvas
                            ref={canvasRef}
                            width={500}
                            height={200}
                            onMouseDown={startDrawing}
                            onMouseMove={draw}
                            onMouseUp={stopDrawing}
                            onMouseLeave={stopDrawing}
                            onTouchStart={startDrawing}
                            onTouchMove={draw}
                            onTouchEnd={stopDrawing}
                            className="w-full h-48 block cursor-crosshair bg-slate-950/40"
                          ></canvas>
                          
                          {signatureLines.length === 0 && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-slate-600 text-xs select-none">
                              Tulis Tanda Tangan Anda di Sini
                            </div>
                          )}
                        </div>

                        <div className="flex space-x-2">
                          <button 
                            onClick={clearSignature}
                            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-400 rounded-lg transition-colors"
                          >
                            Hapus Coretan
                          </button>
                          <button 
                            onClick={saveSignature}
                            className="px-3.5 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-xs font-bold rounded-lg transition-all"
                          >
                            Simpan &amp; Kunci Tanda Tangan
                          </button>
                        </div>

                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <button 
                        onClick={() => setSimStep(4)}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold rounded-xl text-sm border border-slate-800 transition-colors"
                      >
                        Kembali
                      </button>
                      <button 
                        onClick={generateMosipReceipt}
                        disabled={!simData.signatureData}
                        className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-emerald-500/20 disabled:opacity-50 disabled:pointer-events-none flex items-center space-x-1"
                      >
                        <span>Selesaikan &amp; Hubungkan MOSIP</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                      </button>
                    </div>
                  </div>
                )}

                {/* LANGKAH 6: MOSIP LEDGER COMPLIANCE & RECEIPT GENERATION */}
                {simStep === 6 && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 space-y-6">
                      
                      <div className="text-center space-y-2">
                        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.9c.747-.547 1.543-.9 2.41-1.02a13.916 13.916 0 001.07-4.363.5.5 0 01.996 0 13.916 13.916 0 001.07 4.363c.867.12 1.663.473 2.41 1.02.327.24.482.653.382 1.054a15.111 15.111 0 01-1.071 3.23a15.39 15.39 0 01-3.666 5.15a.5.5 0 01-.656 0a15.39 15.39 0 01-3.666-5.15a15.111 15.111 0 01-1.071-3.23a.5.5 0 01.382-1.054zm7.502 1.05a1 1 0 00-1.414-1.414l-2.25 2.25a1 1 0 000 1.414l2.25 2.25a1 1 0 001.414-1.414L8.414 8l1.254-1.25a1 1 0 000-1.414z" clipRule="evenodd" /></svg>
                        </div>
                        <h4 className="text-lg font-black text-white">Data Registrasi Berhasil Diunggah!</h4>
                        <p className="text-xs text-emerald-400 font-semibold uppercase tracking-wider">MOSIP Core Identity Registry Synced</p>
                      </div>

                      {/* Mock Tanda Terima / Thermal Receipt Print */}
                      <div className="bg-white text-slate-900 p-6 rounded-2xl max-w-sm mx-auto font-mono text-xs space-y-4 shadow-xl border-t-8 border-emerald-500">
                        <div className="text-center border-b border-dashed border-slate-300 pb-3">
                          <span className="font-extrabold text-sm tracking-wider">NUY MAJOREIT IMIGRASI</span>
                          <p className="text-[10px] text-slate-500 mt-1">MOSIP Biometric Kit v2.5</p>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between">
                            <span>NAMA:</span>
                            <span className="font-bold truncate max-w-[180px]">{simData.fullName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>PASPOR:</span>
                            <span className="font-bold">{simData.passportNo}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>NEGARA:</span>
                            <span className="font-bold">{simData.nationality}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>TANGGAL LAHIR:</span>
                            <span className="font-bold">{simData.birthDate}</span>
                          </div>
                          <div className="flex justify-between border-t border-dashed border-slate-300 pt-1.5">
                            <span className="font-bold text-emerald-600">MOSIP UIN:</span>
                            <span className="font-bold text-emerald-600">{simData.mosipToken}</span>
                          </div>
                        </div>

                        {/* QR Code Simulasi */}
                        <div className="flex flex-col items-center justify-center pt-3 border-t border-dashed border-slate-300">
                          {/* SVG QR Code */}
                          <svg className="w-24 h-24 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm14-2h4v4h-4V2zm0 6h4v4h-4V8zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14 2h4v4h-4v-4zm-4-4h4v4h-4v-4zm0 6h4v4h-4v-4zM12 2h4v4h-4V2zm0 6h4v4h-4V8zm0 6h4v4h-4v-4z" />
                          </svg>
                          <span className="text-[9px] text-slate-400 mt-2">Dienkripsi - AES-256 L2</span>
                        </div>
                      </div>

                    </div>

                    <div className="flex justify-center pt-4">
                      <button 
                        onClick={resetSimulator}
                        className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold rounded-xl text-sm border border-slate-800 transition-all flex items-center space-x-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 12H16" /></svg>
                        <span>Daftarkan Registran Baru</span>
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* DASHBOARD STATUS DATA LIVE (Kolom Kanan - Lebar 1/3) */}
              <div className="space-y-6">
                
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span>Status Penangkapan Enkripsi L2</span>
                  </h4>

                  <div className="space-y-3.5 pt-2">
                    {/* Status Demografis */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">1. Data Demografis OCR</span>
                      <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                        simData.fullName && simData.passportNo 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-slate-900 text-slate-500'
                      }`}>
                        {simData.fullName && simData.passportNo ? 'LENGKAP' : 'BELUM'}
                      </span>
                    </div>

                    {/* Status Wajah */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">2. Citra Wajah (ICAO)</span>
                      <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                        simData.faceScore > 0 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-slate-900 text-slate-500'
                      }`}>
                        {simData.faceScore > 0 ? `${simData.faceScore}% OK` : 'BELUM'}
                      </span>
                    </div>

                    {/* Status Sidik Jari */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">3. Slap Sidik Jari 4-4-2</span>
                      <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                        simData.fingerprintCaptured 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-slate-900 text-slate-500'
                      }`}>
                        {simData.fingerprintCaptured ? 'LENGKAP' : 'BELUM'}
                      </span>
                    </div>

                    {/* Status Iris */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">4. Pemindaian Iris Ganda</span>
                      <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                        simData.irisCaptured 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-slate-900 text-slate-500'
                      }`}>
                        {simData.irisCaptured ? 'LENGKAP' : 'BELUM'}
                      </span>
                    </div>

                    {/* Status Tanda Tangan */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">5. Tanda Tangan Digital</span>
                      <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                        simData.signatureData 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-slate-900 text-slate-500'
                      }`}>
                        {simData.signatureData ? 'TEREKAM' : 'BELUM'}
                      </span>
                    </div>
                  </div>

                  {/* Kualitas data agregat */}
                  <div className="pt-4 border-t border-slate-800">
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-400">Skor Kualitas Data Registrasi</span>
                      <span className="font-bold text-emerald-400">
                        {Math.floor(
                          ( (simData.fullName ? 20 : 0) + 
                            (simData.faceScore > 0 ? 20 : 0) + 
                            (simData.fingerprintCaptured ? 20 : 0) + 
                            (simData.irisCaptured ? 20 : 0) + 
                            (simData.signatureData ? 20 : 0) ) 
                        )}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-emerald-500 h-full transition-all duration-300" 
                        style={{
                          width: `${( (simData.fullName ? 20 : 0) + 
                            (simData.faceScore > 0 ? 20 : 0) + 
                            (simData.fingerprintCaptured ? 20 : 0) + 
                            (simData.irisCaptured ? 20 : 0) + 
                            (simData.signatureData ? 20 : 0) )}%`
                        }}
                      ></div>
                    </div>
                  </div>

                </div>

                {/* INFO PEMRORESAN HARDWARE */}
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-xs space-y-3">
                  <span className="font-bold text-slate-300 uppercase tracking-widest block">Metrik Sistem Kit</span>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Status Daya Baterai:</span>
                      <span className="text-emerald-400 font-bold">94% (Mengisi Daya)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Konektivitas GPS:</span>
                      <span className="text-cyan-400 font-mono font-bold">TERKUNCI (-6.214, 106.845)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Mode Sinkronisasi:</span>
                      <span className="text-white">Realtime Secure TLS 1.3</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Suhu Perangkat Keras:</span>
                      <span className="text-slate-300">38.4 &deg;C</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </main>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: REFERENSI WEB & ANALISIS TEKNIS */}
      {/* ========================================================================= */}
      {activeTab === 'references' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          
          {/* ARSITEKTUR KONSEPTUAL PLATFORM MOSIP */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 space-y-6">
            <h3 className="text-2xl font-extrabold text-white">Arsitektur Kepatuhan MOSIP</h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
              MOSIP (Modular Open Source Identity Platform) menyediakan fondasi untuk membangun sistem identitas digital nasional yang aman dan berdaulat. Agar kit biometrik portabel ini mematuhi standar MOSIP, integrasi harus mencakup beberapa lapisan penting:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-3">
                <span className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold text-xs">L1</span>
                <h4 className="text-sm font-bold text-white">L1 Enkripsi di Perangkat (Sensor Secure)</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Data biometrik yang diambil dienkripsi langsung di tingkat perangkat keras sensor (on-device encryption) sebelum dikirimkan ke komputer operator, mencegah pencurian data di tingkat bus USB.
                </p>
              </div>

              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-3">
                <span className="w-8 h-8 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center font-bold text-xs">L2</span>
                <h4 className="text-sm font-bold text-white">L2 Tanda Tangan &amp; Keamanan Kriptografi</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Perangkat lunak penangkapan melampirkan metadata sertifikat digital (stempel lokasi GPS, tanda waktu tersertifikasi NTP, dan ID kit fisik) untuk memastikan keaslian pendaftaran data biometrik.
                </p>
              </div>

              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-3">
                <span className="w-8 h-8 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center font-bold text-xs">SDK</span>
                <h4 className="text-sm font-bold text-white">Integrasi MOSIP MDR &amp; SDK</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Semua perangkat biometrik (sidik jari, kamera, iris) harus menggunakan driver kepatuhan MOSIP Device Provider (MDR) yang terdaftar, memastikan pertukaran data standar ISO/IEC yang aman.
                </p>
              </div>

            </div>
          </div>

          {/* INTEGRASI DOKUMEN REFERENSI INDUSTRI */}
          <div className="space-y-6">
            <h3 className="text-2xl font-extrabold text-white">Rekomendasi Integrasi &amp; Solusi Industri</h3>
            <p className="text-sm text-slate-400">Analisis materi teknis yang dirujuk dari penyedia identifikasi sipil global terkemuka:</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {WEB_REFERENCES.map((ref, idx) => (
                <div key={idx} className="bg-slate-900 p-6 rounded-2xl border border-slate-800/80 hover:border-slate-700/80 transition-all flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="text-[10px] bg-slate-950 px-2 py-1 border border-slate-800 text-slate-400 font-bold rounded-md block w-fit">
                      {ref.publisher}
                    </span>
                    <h4 className="text-sm font-black text-white">{ref.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{ref.summary}</p>
                    
                    <div className="space-y-2 pt-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Metodologi Utama:</span>
                      {ref.keyPoints.map((point, kIdx) => (
                        <div key={kIdx} className="flex items-start space-x-2 text-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0"></span>
                          <span className="text-slate-300">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-xs font-bold text-slate-200 rounded-lg transition-colors inline-block"
                  >
                    Kunjungi Sumber Referensi
                  </a>
                </div>
              ))}
            </div>
          </div>

        </main>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: INTERACTIVE CONFIGURATOR */}
      {/* ========================================================================= */}
      {activeTab === 'configurator' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* COLUMN LEFT: HARDWARE CONFIGURATOR SELECTION */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-6">
                <div>
                  <h3 className="text-xl font-black text-white">Rancang Immigration Kit Anda</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Sesuaikan spesifikasi hardware kit imigrasi Anda di bawah untuk mendapatkan estimasi kepatuhan MOSIP, berat, dan masa aktif baterai kustom.
                  </p>
                </div>

                {/* SECTION 1: COMPPUTER UNIT */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">UNIT PEMROSES KOMPUTER (LAPTOP)</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setConfig({ ...config, laptop: 'intel' })}
                      className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        config.laptop === 'intel'
                          ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5'
                          : 'bg-slate-950 border-slate-850 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-sm font-extrabold text-white">Intel i7 Embedded Gen-13</span>
                      <span className="text-xs text-slate-400 mt-1">Performa Tinggi, Multi-tasking Lancar</span>
                    </button>
                    <button
                      onClick={() => setConfig({ ...config, laptop: 'amd' })}
                      className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        config.laptop === 'amd'
                          ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5'
                          : 'bg-slate-950 border-slate-850 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-sm font-extrabold text-white">AMD Ryzen Embedded Eco</span>
                      <span className="text-xs text-slate-400 mt-1">Konsumsi Daya Hemat, Lebih Ringan</span>
                    </button>
                  </div>
                </div>

                {/* SECTION 2: FINGERPRINT SCANNER */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">PEMINDAI JARI (FINGERPRINT)</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setConfig({ ...config, fingerprint: 'fbi' })}
                      className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        config.fingerprint === 'fbi'
                          ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5'
                          : 'bg-slate-950 border-slate-850 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-sm font-extrabold text-white">FBI Appendix F Slap Scanner (4-4-2)</span>
                      <span className="text-xs text-slate-400 mt-1">Kualitas 500 ppi, Wajib untuk MOSIP</span>
                    </button>
                    <button
                      onClick={() => setConfig({ ...config, fingerprint: 'compact' })}
                      className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        config.fingerprint === 'compact'
                          ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5'
                          : 'bg-slate-950 border-slate-850 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-sm font-extrabold text-white">Compact Slap Scanner (10-Finger)</span>
                      <span className="text-xs text-slate-400 mt-1">Lebih Ringan, Portabel &amp; Hemat Energi</span>
                    </button>
                  </div>
                </div>

                {/* SECTION 3: IRIS SCANNER */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">PEMINDAI IRIS (IRIS SCANNER)</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setConfig({ ...config, iris: 'dual' })}
                      className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        config.iris === 'dual'
                          ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5'
                          : 'bg-slate-950 border-slate-850 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-sm font-extrabold text-white">Dual Iris Scanner Binokular</span>
                      <span className="text-xs text-slate-400 mt-1">Sertifikasi Eye Safety, Presisi Tinggi</span>
                    </button>
                    <button
                      onClick={() => setConfig({ ...config, iris: 'single' })}
                      className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        config.iris === 'single'
                          ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5'
                          : 'bg-slate-950 border-slate-850 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-sm font-extrabold text-white">Single Monocular Iris Sensor</span>
                      <span className="text-xs text-slate-400 mt-1">Solusi Ekonomis, Lebih Kecil</span>
                    </button>
                  </div>
                </div>

                {/* SECTION 4: PASSPORT READER */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">PEMINDAI PASPOR &amp; TRAVEL DOC</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setConfig({ ...config, passport: 'ocr' })}
                      className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        config.passport === 'ocr'
                          ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5'
                          : 'bg-slate-950 border-slate-850 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-sm font-extrabold text-white">Full Page Dedicated OCR Passport Reader</span>
                      <span className="text-xs text-slate-400 mt-1">Ekstraksi Dokumen Instan + UV/IR Security</span>
                    </button>
                    <button
                      onClick={() => setConfig({ ...config, passport: 'compact' })}
                      className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        config.passport === 'compact'
                          ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5'
                          : 'bg-slate-950 border-slate-850 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-sm font-extrabold text-white">Compact Swipe MRZ Reader</span>
                      <span className="text-xs text-slate-400 mt-1">Hanya membaca MRZ, Ringkas &amp; Murah</span>
                    </button>
                  </div>
                </div>

                {/* SECTION 5: CASING & BATTERY */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">SISTEM CASING &amp; BATERAI</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setConfig({ ...config, battery: 'lifepo4' })}
                      className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        config.battery === 'lifepo4'
                          ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5'
                          : 'bg-slate-950 border-slate-850 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-sm font-extrabold text-white">Li-FePO4 Smart BMS 24000mAh</span>
                      <span className="text-xs text-slate-400 mt-1">Siklus Hidup Panjang, Tahan Suhu Ekstrem</span>
                    </button>
                    <button
                      onClick={() => setConfig({ ...config, battery: 'standard' })}
                      className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        config.battery === 'standard'
                          ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5'
                          : 'bg-slate-950 border-slate-850 hover:border-slate-700'
                      }`}
                    >
                      <span className="text-sm font-extrabold text-white">Standard Lithium 12000mAh</span>
                      <span className="text-xs text-slate-400 mt-1">Cukup untuk Pemakaian 3-4 Jam Lapangan</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* COLUMN RIGHT: REAL-TIME CALCULATION & NOTES */}
            <div className="space-y-6">
              
              {/* STATUS CARD */}
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-6 shadow-2xl">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">HASIL KALKULASI DESAIN KIT ANDA</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  {/* Estimasi Berat */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Estimasi Berat Kit</span>
                    <span className="text-2xl font-black text-white tracking-tight mt-1 inline-block">{calculated.weight} <span className="text-xs font-bold text-slate-400">kg</span></span>
                    <span className="text-[9px] text-slate-500 block mt-1">Termasuk koper &amp; aksesoris</span>
                  </div>

                  {/* Daya Tahan Baterai */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Daya Tahan Baterai</span>
                    <span className="text-2xl font-black text-emerald-400 tracking-tight mt-1 inline-block">{calculated.batteryLife} <span className="text-xs font-bold text-slate-400">Jam</span></span>
                    <span className="text-[9px] text-slate-500 block mt-1">Dalam operasional konstan</span>
                  </div>
                </div>

                {/* Progress Kepatuhan MOSIP */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 space-y-2">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-bold text-slate-500 uppercase tracking-wider">Tingkat Kepatuhan MOSIP</span>
                    <span className={`font-bold px-2 py-0.5 rounded text-[9px] ${
                      calculated.compliance === 100 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                        : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                    }`}>
                      {calculated.compliance}% {calculated.compliance === 100 ? 'Compliant' : 'Partially Compliant'}
                    </span>
                  </div>
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full transition-all duration-300"
                      style={{ width: `${calculated.compliance}%` }}
                    ></div>
                  </div>
                  <span className="text-[9px] text-slate-500 block">Sertifikasi L1 Secure Biometric Interface sangat dipengaruhi pilihan pemindai sidik jari &amp; iris mata.</span>
                </div>

                {/* Estimasi Harga */}
                <div className="pt-4 border-t border-slate-800 flex justify-between items-end">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">ESTIMASI HARGA KIT (USD)</span>
                    <span className="text-2xl font-black text-white tracking-tight">${calculated.price}</span>
                  </div>
                  <span className="text-[9px] text-slate-500 text-right max-w-[150px] leading-snug">*Estimasi harga per-unit berdasarkan kuantitas proyek identitas sipil.</span>
                </div>
              </div>

              {/* ENGINEERING NOTES */}
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4">
                <div className="flex items-center space-x-2 text-indigo-400">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <h5 className="text-xs font-extrabold uppercase tracking-wider">NUY MajoreIT Engineering Notes</h5>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Untuk imigrasi perbatasan darat terpencil (off-grid), kami menyarankan Anda memilih kombinasi <strong className="text-white">AMD Ryzen Embedded Eco</strong> dan baterai <strong className="text-white">Li-FePO4 Smart BMS 24000mAh</strong> untuk memaksimalkan masa operasional hingga di atas 7 jam tanpa kehilangan kemampuan pengenalan multi-biometrik.
                </p>
                <div className="bg-slate-950/50 p-3.5 rounded-xl border border-slate-850/80 space-y-2 text-[11px] text-slate-400 leading-snug">
                  <span className="font-bold text-slate-300 block text-xs">Evaluasi Desain Saat Ini:</span>
                  {config.fingerprint !== 'fbi' && <span className="block text-amber-500">• Pemindai jari kompak belum mendukung standar audit pendaftaran sipil MOSIP.</span>}
                  {config.iris !== 'dual' && <span className="block text-amber-500">• Gunakan Dual Iris binokular untuk verifikasi bebas sentuh tingkat militer.</span>}
                  {config.laptop === 'intel' && <span className="block text-cyan-400">• Intel i7 memberikan akselerasi de-duplikasi lokal yang optimal.</span>}
                  {config.fingerprint === 'fbi' && config.iris === 'dual' && <span className="block text-emerald-400">• Konfigurasi biometrik L1/L2 Anda sepenuhnya memenuhi kepatuhan standar MOSIP!</span>}
                </div>
              </div>

            </div>

          </div>
        </main>
      )}

      {/* ========================================================================= */}
      {/* FOOTER */}
      {/* ========================================================================= */}
      <footer className="border-t border-slate-900/80 bg-slate-950 py-12 mt-12 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="space-y-2 text-center md:text-left">
              <span className="text-sm font-black text-white">MOSIP Biometric Immigration Kit Concept</span>
              <p className="text-slate-500">Dikembangkan secara eksklusif sebagai purwarupa konseptual platform integrasi identitas imigrasi.</p>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-slate-500">Konsep &amp; Desain:</span>
              <span className="px-3 py-1 bg-slate-900 rounded-lg border border-slate-800 text-slate-200 font-bold">
                by. NUY MajoreIT
              </span>
            </div>

          </div>

          <div className="pt-8 mt-8 border-t border-slate-900/40 text-center text-slate-600">
            &copy; 2026 NUY MajoreIT - MOSIP Biometric Enrollment Hub. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}