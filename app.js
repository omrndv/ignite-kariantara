// Kariantara — Pemetaan Kompetensi & Kesiapan Karier
import { renderMascotSVG, initMascotEyeTracking } from './mascot.js';

const state = {
  view: 'beranda',
  // Filters
  notifFilter: 'Semua',
  skillFilter: 'Semua',
  selectedMappingId: 'm4',
  selectedXaiIdx: 0,
  karaAnswer: null,
  berandaSimPowerBI: false,
  karaDrawerOpen: false,
  karaHistory: [],
  karaCanvasMode: 'skor', // 'skor' | 'koreksi' | 'lowongan' | 'verif'
  karaScope: 'Semua',
  karaCanvasSim: { powerbi: false, abtesting: false, mlvalid: false },
  karaSelectedAlt: 'Supervised Machine Learning Fundamentals',
  jobTab: 'cari', // 'cari' | 'lamaran'
  jobFilter: 'Semua',
  inputMode: 'manual',
  rawExperience:
    'Saya biasa mengolah data penjualan pakai Python, bikin query SQL dasar, visualisasi dashboard penjualan, dan paham dasar machine learning.',
  analyzing: false,
  analyzeStep: 0,
  notifications: [
    { id: 'n1', cat: 'Lowongan', title: 'Lowongan Baru 78% Cocok', desc: 'Junior Data Analyst Intern di PT Nusantara Digital selaras dengan profil SKKNI-mu.', time: '12 mnt lalu', unread: true, nav: 'lowongan' },
    { id: 'n2', cat: 'Belajar', title: 'Pengingat Sesi Belajar Mikro', desc: 'Waktunya lanjut modul Power BI: DAX & Visualisasi KPI (20 mnt).', time: '1 jam lalu', unread: true, nav: 'skillgap' },
    { id: 'n3', cat: 'Lamaran', title: 'Status Lamaran Diperbarui', desc: 'Lamaran Data & Analytics Trainee masuk tahap Review Berkas.', time: 'Kemarin', unread: false, nav: 'lowongan' },
    { id: 'n4', cat: 'Belajar', title: 'Skor Kesiapan Kerja Naik +6%', desc: 'Verifikasi proyek Analisis Data Penjualan Ritel menaikkan skor ke 72%.', time: '2 hari lalu', unread: false, nav: 'portofolio' },
  ],
  mappings: [
    {
      id: 'm1',
      code: 'SKKNI-DA-01',
      phrase: 'visualisasi dashboard penjualan',
      quote: '"visualisasi dashboard penjualan"',
      short: 'BI & Data Viz',
      standard: 'Business Intelligence & Data Visualization',
      taxonomy: 'SKKNI',
      level: 'Menengah',
      confidence: 96,
      reason: 'Frasa "visualisasi dashboard" sangat spesifik dan langsung cocok dengan unit kompetensi pelaporan BI pada SKKNI.',
      status: 'high',
      color: '#2563EA',
      alternatives: [
        'Business Intelligence & Data Visualization',
        'Interactive Dashboard & KPI Reporting',
        'Data Storytelling for Business',
      ],
    },
    {
      id: 'm2',
      code: 'SKKNI-DB-04',
      phrase: 'bikin query SQL dasar',
      quote: '"bikin query SQL dasar"',
      short: 'SQL Querying',
      standard: 'SQL Querying & Relational Database',
      taxonomy: 'SKKNI',
      level: 'Menengah',
      confidence: 94,
      reason: 'Menyebut teknologi eksplisit (SQL) dan aktivitas teknis (query) yang selaras dengan standar basis data relasional.',
      status: 'high',
      color: '#1E3993',
      alternatives: [
        'SQL Querying & Relational Database',
        'Database Management & Normalization',
        'ETL & Data Extraction',
      ],
    },
    {
      id: 'm3',
      code: 'ESCO-PY-12',
      phrase: 'mengolah data penjualan pakai Python',
      quote: '"mengolah data penjualan pakai Python"',
      short: 'Python EDA',
      standard: 'Python Data Wrangling & EDA',
      taxonomy: 'ESCO',
      level: 'Menengah',
      confidence: 92,
      reason: 'Kombinasi "mengolah data penjualan" + "Python" memiliki kemiripan makna tinggi (0.92) dengan Data Wrangling & EDA.',
      status: 'high',
      color: '#15803D',
      alternatives: [
        'Python Data Wrangling & EDA',
        'Statistical Analysis with Python',
        'Automated Data Cleaning',
      ],
    },
    {
      id: 'm4',
      code: 'ESCO-ML-07',
      phrase: 'paham dasar machine learning',
      quote: '"paham dasar machine learning"',
      short: 'Machine Learning',
      standard: 'Supervised Machine Learning Fundamentals',
      taxonomy: 'ESCO',
      level: 'Dasar',
      confidence: 74,
      reason: 'Frasa "paham dasar" bersifat umum tanpa nama algoritma/proyek spesifik, sehingga AI menandainya untuk kamu tinjau atau koreksi.',
      status: 'review',
      color: '#FDB800',
      alternatives: [
        'Supervised Machine Learning Fundamentals',
        'Data Preprocessing & Feature Engineering',
        'Exploratory Data Analysis (EDA)',
      ],
    },
  ],
  selectedJobId: 'job1',
  whatIfActive: { powerbi: false, abtesting: false },
  jobs: [
    {
      id: 'job1',
      code: 'ND',
      recommended: true,
      type: 'Magang',
      workMode: 'Hybrid',
      title: 'Junior Data Analyst Intern',
      company: 'PT Nusantara Digital',
      location: 'Jakarta (Hybrid)',
      salary: 'Rp 2,5 jt/bln',
      portal: 'Glints',
      baseMatch: 78,
      saved: true,
      applied: false,
      mentor: 'Lead Data Analyst',
      stages: 'Tes Teknis → Interview HR → Interview User',
      breakdown: { skkni: 75, sbert: 84, pow: 70 },
      matchedSkills: ['Python', 'SQL', 'BI & Dashboard'],
      gaps: [
        { key: 'powerbi', name: 'Power BI (DAX & KPI)', boost: 8, hours: 12 },
        { key: 'abtesting', name: 'A/B Testing & Experimentation', boost: 5, hours: 8 },
      ],
      xaiPairs: [
        { user: '"Visualisasi dashboard penjualan"', req: '"Menyusun BI & Reporting KPI bisnis"', sim: 91, note: 'Konteks tugas & output setara meski istilah berbeda.' },
        { user: '"Mengolah data penjualan pakai Python & SQL"', req: '"Data wrangling Python & SQL querying"', sim: 94, note: 'Selaras langsung dengan standar SKKNI & ESCO.' },
      ],
    },
    {
      id: 'job2',
      code: 'KN',
      recommended: true,
      type: 'Entry-Level',
      workMode: 'Hybrid',
      title: 'Business Operations & Reporting',
      company: 'PT Kreasi Niaga',
      location: 'Bandung (Hybrid)',
      salary: 'Rp 3,5 jt/bln',
      portal: 'Kalibrr',
      baseMatch: 75,
      saved: false,
      applied: false,
      mentor: 'Operations Manager',
      stages: 'Screening CV → Studi Kasus → Interview User',
      breakdown: { skkni: 72, sbert: 80, pow: 70 },
      matchedSkills: ['Data Analysis', 'Python', 'Dashboard'],
      gaps: [{ key: 'powerbi', name: 'Power BI / Tableau KPI', boost: 9, hours: 12 }],
      xaiPairs: [
        { user: '"Visualisasi dashboard penjualan"', req: '"Membuat laporan operasional mingguan"', sim: 88, note: 'Kemampuan visualisasi relevan dengan pelaporan bisnis.' },
      ],
    },
    {
      id: 'job3',
      code: 'SA',
      recommended: true,
      type: 'Magang',
      workMode: 'Remote',
      title: 'Data & Analytics Trainee',
      company: 'PT Solusi Awan',
      location: 'Remote',
      salary: 'Rp 2,8 jt/bln',
      portal: 'LinkedIn',
      baseMatch: 71,
      saved: false,
      applied: true,
      mentor: 'Senior BI Engineer',
      stages: 'Tes SQL → Interview User',
      breakdown: { skkni: 70, sbert: 76, pow: 65 },
      matchedSkills: ['SQL', 'Python'],
      gaps: [{ key: 'powerbi', name: 'Power BI (DAX & KPI)', boost: 10, hours: 12 }],
      xaiPairs: [
        { user: '"Bikin query SQL dasar"', req: '"Query data relasional & agregasi laporan"', sim: 90, note: 'Kompetensi SQL dasar sudah memenuhi syarat awal.' },
      ],
    },
    {
      id: 'job4',
      code: 'BD',
      recommended: false,
      type: 'Magang',
      workMode: 'Hybrid',
      title: 'Product Analyst Intern',
      company: 'PT Bank Digital Nusantara',
      location: 'Jakarta (Hybrid)',
      salary: 'Rp 3,0 jt/bln',
      portal: 'LinkedIn',
      baseMatch: 66,
      saved: false,
      applied: false,
      mentor: 'Lead Product Analyst',
      stages: 'Tes Logika → Studi Kasus → Interview HR',
      breakdown: { skkni: 65, sbert: 70, pow: 62 },
      matchedSkills: ['SQL', 'BI & Dashboard'],
      gaps: [{ key: 'abtesting', name: 'A/B Testing & Experimentation', boost: 11, hours: 8 }],
      xaiPairs: [
        { user: '"Visualisasi dashboard penjualan"', req: '"Monitoring metrik retensi & funnel produk"', sim: 82, note: 'Dasar metrik dashboard dapat dikembangkan ke analitik produk.' },
      ],
    },
    {
      id: 'job5',
      code: 'TK',
      recommended: false,
      type: 'Entry-Level',
      workMode: 'Remote',
      title: 'Junior BI Developer',
      company: 'Tekno Karya Mandiri',
      location: 'Remote',
      salary: 'Rp 4,5 jt/bln',
      portal: 'Glints',
      baseMatch: 64,
      saved: false,
      applied: false,
      mentor: 'Head of Data',
      stages: 'Tes SQL & BI → Interview Teknis',
      breakdown: { skkni: 62, sbert: 68, pow: 60 },
      matchedSkills: ['SQL', 'BI & Dashboard'],
      gaps: [{ key: 'powerbi', name: 'Power BI (DAX & KPI)', boost: 14, hours: 12 }],
      xaiPairs: [
        { user: '"Bikin query SQL dasar"', req: '"Membangun query data warehouse & dashboard"', sim: 84, note: 'SQL sudah kuat, perlu pendalaman DAX di Power BI.' },
      ],
    },
    {
      id: 'job6',
      code: 'MK',
      recommended: false,
      type: 'Magang',
      workMode: 'Hybrid',
      title: 'UI/UX & Research Intern',
      company: 'Studio Media Kreatif',
      location: 'Yogyakarta (Hybrid)',
      salary: 'Rp 2,0 jt/bln',
      portal: 'Kalibrr',
      baseMatch: 52,
      saved: false,
      applied: false,
      mentor: 'Product Designer',
      stages: 'Review Portofolio → Interview User',
      breakdown: { skkni: 50, sbert: 55, pow: 50 },
      matchedSkills: ['Data Storytelling'],
      gaps: [{ key: 'abtesting', name: 'Usability & A/B Testing', boost: 12, hours: 8 }],
      xaiPairs: [
        { user: '"Visualisasi dashboard penjualan"', req: '"Menyajikan insight riset pengguna"', sim: 74, note: 'Kemampuan presentasi data mendukung riset UX.' },
      ],
    },
  ],
  selectedSkillKey: 'powerbi',
  schedulePrefs: {
    days: ['Sen', 'Sel', 'Rab', 'Jum'],
    duration: '20 mnt',
  },
  skillDetails: [
    {
      key: 'powerbi',
      name: 'Power BI (DAX & Visualisasi KPI)',
      taxonomy: 'SKKNI: Business Intelligence & Visualization',
      mine: 40,
      target: 80,
      gap: true,
      priority: 'Tinggi',
      demand: '14/18 lowongan',
      hours: '±12 jam',
      impactBoost: '+8%',
      impactText: 'Menutup gap Power BI menaikkan kecocokan Junior Data Analyst Intern dari 78% → 86%.',
      subSkills: [
        { name: 'Data Cleaning', done: true },
        { name: 'DAX Dasar (SUMX, CALCULATE)', done: false },
        { name: 'Star Schema & Relasi Tabel', done: false },
        { name: 'Slicer & KPI Dashboard', done: false },
      ],
      resource: { title: 'Microsoft Learn: Become a Power BI Analyst', meta: 'Gratis • Modul Interaktif • 4 jam' },
      miniProject: {
        title: 'Dashboard Penjualan Ritel Interaktif',
        desc: 'Bangun laporan analitik interaktif dari 12.000 baris transaksi ritel untuk menjawab kebutuhan posisi Data Analyst.',
        dataset: 'retail_transactions_2026.csv (840 KB)',
        steps: [
          { id: 'ms1', text: 'Pembersihan data duplikat & query agregasi SQL', done: true },
          { id: 'ms2', text: 'Visualisasi tren penjualan & 4 KPI utama di Power BI (DAX)', done: false },
          { id: 'ms3', text: 'Tulis 3 ringkasan insight bisnis terukur (margin & retensi)', done: false },
        ],
      },
    },
    {
      key: 'abtesting',
      name: 'A/B Testing & Experimentation',
      taxonomy: 'ESCO: Data-Driven Experimentation',
      mine: 35,
      target: 70,
      gap: true,
      priority: 'Sedang',
      demand: '9/18 lowongan',
      hours: '±8 jam',
      impactBoost: '+5%',
      impactText: 'Menutup gap A/B Testing menaikkan kecocokan Product Analyst Intern hingga +11%.',
      subSkills: [
        { name: 'Statistika Deskriptif', done: true },
        { name: 'Perumusan Hipotesis', done: false },
        { name: 'Uji Signifikansi (p-value)', done: false },
        { name: 'Analisis Funnel Konversi', done: false },
      ],
      resource: { title: 'Google Digital Garage: Experimentation Fundamentals', meta: 'Gratis • Video & Kuis • 3 jam' },
      miniProject: {
        title: 'Evaluasi A/B Testing Halaman Checkout',
        desc: 'Analisis hasil eksperimen 2 varian tombol CTA pada 5.000 sesi pengguna untuk mengukur kenaikan konversi.',
        dataset: 'ab_checkout_sessions.csv (320 KB)',
        steps: [
          { id: 'ab1', text: 'Hitung conversion rate grup kontrol vs eksperimen', done: false },
          { id: 'ab2', text: 'Uji signifikansi statistik (z-test / p-value) dengan Python', done: false },
          { id: 'ab3', text: 'Susun rekomendasi keputusan produk berbasis data', done: false },
        ],
      },
    },
    {
      key: 'python',
      name: 'Python Data Wrangling & EDA',
      taxonomy: 'ESCO: Data Processing with Python',
      mine: 85,
      target: 80,
      gap: false,
      priority: 'Terpenuhi',
      demand: '16/18 lowongan',
      hours: 'Sudah tercapai',
      impactBoost: '✓ Siap',
      impactText: 'Penguasaan Python-mu sudah melampaui standar industri untuk posisi magang & entry-level.',
      subSkills: [
        { name: 'Pandas & NumPy', done: true },
        { name: 'Data Cleaning & Imputasi', done: true },
        { name: 'Exploratory Data Analysis', done: true },
        { name: 'Visualisasi Matplotlib/Seaborn', done: true },
      ],
      resource: { title: 'Kaggle Learn: Intermediate Pandas', meta: 'Gratis • Opsional Pengayaan • 2 jam' },
      miniProject: {
        title: 'Otomatisasi Pembersihan Data Transaksi',
        desc: 'Proyek ini sudah terverifikasi di Portofoliomu (Analisis Data Penjualan Ritel).',
        dataset: 'retail_transactions_2026.csv (840 KB)',
        steps: [
          { id: 'py1', text: 'Identifikasi 14% duplikasi & nilai kosong', done: true },
          { id: 'py2', text: 'Buat pipeline cleaning dengan Pandas', done: true },
          { id: 'py3', text: 'Dokumentasikan hasil ke GitHub & Portofolio', done: true },
        ],
      },
    },
    {
      key: 'sql',
      name: 'SQL Querying & Relational Database',
      taxonomy: 'SKKNI: Database Query & Aggregation',
      mine: 80,
      target: 80,
      gap: false,
      priority: 'Terpenuhi',
      demand: '17/18 lowongan',
      hours: 'Sudah tercapai',
      impactBoost: '✓ Siap',
      impactText: 'Kompetensi SQL-mu sudah memenuhi 100% syarat dasar seleksi teknis Data Analyst.',
      subSkills: [
        { name: 'SELECT, JOIN & GROUP BY', done: true },
        { name: 'CTE & Subquery', done: true },
        { name: 'Window Functions Dasar', done: true },
        { name: 'Agregasi KPI Bisnis', done: true },
      ],
      resource: { title: 'SQLBolt: Interactive SQL Exercises', meta: 'Gratis • Latihan Cepat • 2 jam' },
      miniProject: {
        title: 'Query KPI Retensi Pelanggan Bulanan',
        desc: 'Susun query agregasi cohort bulanan untuk mengukur retensi pelanggan.',
        dataset: 'cohort_orders_2026.sql (110 KB)',
        steps: [
          { id: 'sq1', text: 'Rancang CTE untuk mengelompokkan tanggal transaksi pertama', done: true },
          { id: 'sq2', text: 'Hitung retensi bulan ke-1 hingga ke-6', done: true },
          { id: 'sq3', text: 'Ekspor hasil agregasi ke tabel ringkasan', done: true },
        ],
      },
    },
  ],
  microSessions: [
    { id: 's1', day: 'Sen', title: 'Dasar Dashboard Power BI', duration: '20 mnt', done: true, points: ['Memahami struktur Canvas, Fields, dan Visualizations di Power BI Desktop.', 'Menghubungkan file CSV transaksi ritel dengan Power Query Editor.', 'Memastikan tipe data tanggal dan mata uang sudah bersih sebelum visualisasi.'] },
    { id: 's2', day: 'Sel', title: 'Latihan SQL Window Function', duration: '25 mnt', done: true, points: ['Menggunakan ROW_NUMBER() dan RANK() untuk mencari produk terlaris per kategori.', 'Menghitung running total penjualan bulanan dengan SUM() OVER(ORDER BY).', 'Membandingkan performa penjualan bulan ini vs bulan lalu dengan LAG().'] },
    { id: 's3', day: 'Rab (Hari Ini)', title: 'DAX & Visualisasi KPI Penjualan', duration: '20 mnt', done: false, points: ['Gunakan Measure (bukan Calculated Column) untuk agregasi KPI dinamis agar hemat memori.', 'Gunakan fungsi SUMX dan CALCULATE untuk menghitung total margin & pertumbuhan MoM.', 'Hubungkan tabel transaksi ke Date Table agar filter slicer bulanan bekerja konsisten.'] },
    { id: 's4', day: 'Jum', title: 'Mini-Proyek Dashboard Ritel (Proof-of-Work)', duration: '45 mnt', done: false, points: ['Unduh dataset sampel retail_transactions_2026.csv (12.000 baris).', 'Terapkan 4 kartu KPI utama + grafik tren bulanan + slicer kategori produk.', 'Unggah hasilnya ke GitHub lalu rapikan deskripsinya dengan STAR AI ke Portofolio!'] },
  ],
  cvDrafts: [
    {
      id: 'd1',
      title: 'Sistem Kasir Multi-Outlet Laravel',
      source: 'Terdeteksi di CV_Afief_Amar_2026.pdf',
      rawNote: 'Membuat aplikasi kasir multi-outlet pakai Laravel dan MySQL untuk proyek tim agar pencatatan stok tidak bentrok.',
    },
    {
      id: 'd2',
      title: 'Portal Event Komunitas INFENTRA',
      source: 'Terdeteksi di CV_Afief_Amar_2026.pdf',
      rawNote: 'Mengelola pendaftaran 450 peserta event komunitas dan membuat rekap kehadiran otomatis menggunakan SQL dan Google Sheets.',
    },
  ],
  portfolioForm: {
    title: 'Dashboard Monitoring Penjualan UMKM',
    link: 'github.com/afiefamarpurnomo/umkm-sales-bi',
    rawNote:
      'Proyek analisis data: bersihin data transaksi ritel 12 ribu baris pakai python & SQL lalu bikin dashboard KPI biar rekap mingguan jauh lebih cepat.',
    starGenerated: false,
    star: {
      konteks:
        'Data transaksi mentah UMKM memiliki 14% duplikasi dan belum terpetakan per kategori produk sehingga rekap memakan waktu lama.',
      peran:
        'Membersihkan 12.000 baris transaksi menggunakan Python & SQL lalu merancang dashboard interaktif 4 KPI utama.',
      hasil:
        'Memangkas waktu rekap laporan mingguan hingga 65% dan mengidentifikasi 3 kategori produk dengan margin tertinggi.',
    },
  },
  projects: [
    {
      id: 'p1',
      title: 'Analisis Data Penjualan Ritel',
      meta: 'Proyek Mandiri • Okt 2026',
      link: 'github.com/afiefamarpurnomo/retail-bi',
      verified: true,
      verifyLog: ['Domain bukti valid (GitHub Repo)', 'Struktur STAR lengkap dengan angka dampak (65%)', '3 kompetensi cocok SKKNI'],
      impact: 'Membersihkan 12.000 baris transaksi & memangkas waktu rekap mingguan hingga 65%.',
      skills: ['Python', 'SQL', 'BI & Dashboard'],
    },
    {
      id: 'p2',
      title: 'Portal Manajemen Event Komunitas',
      meta: 'Proyek Komunitas • Agu 2026',
      link: 'github.com/afiefamarpurnomo/event-portal',
      verified: true,
      verifyLog: ['Domain bukti valid (GitHub Repo)', 'Struktur STAR lengkap dengan angka dampak (450+)', '2 kompetensi cocok SKKNI'],
      impact: 'Mengelola pendaftaran 450+ peserta dan otomatisasi rekap kehadiran berbasis SQL.',
      skills: ['SQL', 'Data Cleaning'],
    },
  ],
  settings: {
    fullName: 'Afief Amar Purnomo',
    email: 'afief.amar@gmail.com',
    university: 'Jakarta',
    major: 'Data & Analytics',
    semester: 'Entry-Level (1–2 Thn)',
    gpa: 'Siap Kerja / Hybrid',
    targetRole: 'Junior Data Analyst Intern',
    industry: 'Teknologi, Data & Digital',
    jobTypes: ['Magang', 'Entry-Level'],
    workModes: ['Hybrid', 'Remote'],
    cities: 'Jakarta, Bandung, Yogyakarta',
    weeklyReminder: true,
    jobAlert: true,
    publicPortfolio: true,
    showAiConfidence: true,
    dualIndicators: true,
    textScale: 'Normal',
  },
};

function getScoreBreakdown() {
  const editedBonus = state.mappings.some((m) => m.status === 'edited') ? 2 : 0;
  const skkni = Math.min(50, 45 + editedBonus);
  const pow = Math.min(35, 16 + state.projects.length * 2);
  const doneSessions = state.microSessions.filter((s) => s.done).length;
  const misi = Math.min(15, 3 + doneSessions * 2);
  return { skkni, pow, misi, total: skkni + pow + misi };
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
}

function closeTopbarDropdowns() {
  document.getElementById('notif-dropdown')?.classList.remove('open');
  document.getElementById('profile-dropdown')?.classList.remove('open');
  document.getElementById('btn-notif')?.setAttribute('aria-expanded', 'false');
  document.getElementById('btn-profile-menu')?.setAttribute('aria-expanded', 'false');
}

function navigate(view) {
  closeTopbarDropdowns();
  state.view = view;
  document.querySelectorAll('.nav-item[data-view]').forEach((btn) => {
    const active = btn.dataset.view === view;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  render();
}

function updateGlobalIndicators() {
  const reviewCount = state.mappings.filter((m) => m.status === 'review').length;
  const pill = document.getElementById('nav-review-pill');
  if (reviewCount > 0) {
    pill.textContent = String(reviewCount);
    pill.style.display = 'inline-flex';
  } else {
    pill.style.display = 'none';
  }

  const unreadCount = state.notifications.filter((n) => n.unread).length;
  const dot = document.getElementById('notif-unread-dot');
  if (dot) dot.style.display = unreadCount > 0 ? 'block' : 'none';
}

function renderNotifDropdown() {
  const panel = document.getElementById('notif-dropdown');
  if (!panel) return;
  const filtered =
    state.notifFilter === 'Semua'
      ? state.notifications
      : state.notifications.filter((n) => n.cat === state.notifFilter);

  panel.innerHTML = `
    <div class="row-between">
      <strong style="font-size:14px; color:var(--brand-900);">Notifikasi</strong>
      <button type="button" class="btn btn-soft btn-sm" id="btn-read-all-notif">Tandai semua dibaca</button>
    </div>
    <div class="row-wrap">
      ${['Semua', 'Lowongan', 'Belajar', 'Lamaran']
        .map(
          (cat) => `<button type="button" class="chip-btn ${state.notifFilter === cat ? 'selected' : ''}" data-notif-cat="${cat}" style="padding:4px 10px; font-size:11px;">${cat}</button>`
        )
        .join('')}
    </div>
    <div class="stack-xs" style="max-height:360px; overflow:auto; padding-bottom:4px;">
      ${filtered
        .map(
          (n) => `
        <button type="button" class="notif-item ${n.unread ? 'unread' : ''}" data-click-notif="${n.id}">
          <div class="row-between">
            <span style="font-size:12.5px; font-weight:700; color:var(--brand-900);">${n.title}</span>
            <span style="font-size:10.5px; color:var(--text-muted);">${n.time}</span>
          </div>
          <p style="font-size:11.5px; color:var(--text-secondary); margin-top:3px; line-height:1.4;">${n.desc}</p>
        </button>
      `
        )
        .join('')}
    </div>
  `;

  panel.querySelector('#btn-read-all-notif')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.notifications.forEach((n) => (n.unread = false));
    updateGlobalIndicators();
    renderNotifDropdown();
    showToast('✓ Semua notifikasi ditandai sudah dibaca.');
  });

  panel.querySelectorAll('[data-notif-cat]').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.notifFilter = btn.dataset.notifCat;
      renderNotifDropdown();
    })
  );

  panel.querySelectorAll('[data-click-notif]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const n = state.notifications.find((item) => item.id === btn.dataset.clickNotif);
      if (n) {
        n.unread = false;
        updateGlobalIndicators();
        navigate(n.nav);
      }
    })
  );
}

function renderGaugeSVG(percent) {
  const r = 74;
  const cx = 92;
  const circum = Math.PI * r;
  const filled = (percent / 100) * circum;
  return `
    <svg viewBox="0 0 184 102" width="100%" style="max-width:196px; display:block; margin:4px auto 0;">
      <path d="M 18 88 A 74 74 0 0 1 166 88" fill="none" stroke="#ECEEF2" stroke-width="15" stroke-linecap="round" />
      <path d="M 18 88 A 74 74 0 0 1 166 88" fill="none" stroke="#1E3993" stroke-width="15" stroke-linecap="round"
            stroke-dasharray="${filled.toFixed(1)} ${circum.toFixed(1)}" />
      <text x="${cx}" y="76" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="26" font-weight="800" fill="#0B1F5C">${percent}%</text>
      <text x="${cx}" y="94" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="10.5" font-weight="600" fill="#64748B">Siap magang &amp; kerja</text>
    </svg>
  `;
}

// ================= VIEW 1: BERANDA (BENTO CLEAN) =================
function renderBeranda() {
  const { skkni, pow, misi, total } = getScoreBreakdown();
  const simActive = state.berandaSimPowerBI;
  const displayTotal = simActive ? Math.min(98, total + 8) : total;
  const doneSessions = state.microSessions.filter((s) => s.done).length;
  const pbiPct = simActive ? 80 : doneSessions >= 3 ? 62 : 40;
  const topJobs = state.jobs.filter((j) => j.recommended);
  const days = [
    { d: 'Sen', a: 28, b: 18, c: 12, active: false },
    { d: 'Sel', a: 36, b: 22, c: 16, active: false },
    { d: 'Rab', a: 54, b: 30, c: 22, active: true },
    { d: 'Kam', a: 32, b: 20, c: 12, active: false },
    { d: 'Jum', a: 42, b: 24, c: 18, active: false },
    { d: 'Sab', a: 24, b: 14, c: 10, active: false },
    { d: 'Min', a: 30, b: 18, c: 12, active: false },
  ];

  return `
    <div class="stack-md">
      <div class="row-between" style="flex-wrap:wrap;">
        <div>
          <h2 style="font-size:20px; color:var(--brand-900);">Beranda</h2>
          <p class="card-sub">Halo, Afief! Pantau kesiapan karier, pemetaan SKKNI, dan rekomendasi lowonganmu hari ini.</p>
        </div>
        <span class="badge badge-brand">Target: ${state.settings.targetRole}</span>
      </div>

      ${
        simActive
          ? `
        <div class="sim-active-banner" role="status">
          <span><strong>✦ Mode Pratinjau Simulasi AI Aktif:</strong> Jika target <strong>Power BI (DAX &amp; KPI)</strong> mencapai 80%, skor kesiapan naik <strong>${total}% → ${displayTotal}% (+8%)</strong>.</span>
          <button type="button" class="btn btn-outline btn-sm" id="btn-reset-beranda-sim">Reset Pratinjau</button>
        </div>
      `
          : ''
      }

      <div class="bento-shell">
      <div class="bento-main">
        <!-- ROW 1: Split Overview Card -->
        <section class="card overview-split">
          <div class="stack-sm">
            <div class="row-between">
              <div>
                <div class="kpi-xl">${displayTotal}%${simActive ? `<span class="kpi-sim-delta">+8% simulasi</span>` : ''}</div>
                <div class="card-sub">Kesiapan karier • Target: ${state.settings.targetRole}</div>
              </div>
              <div class="row-wrap" style="font-size:11.5px; color:var(--text-secondary);">
                <span style="display:inline-flex;align-items:center;gap:5px;"><i style="width:8px;height:8px;border-radius:3px;background:#2563EA;display:inline-block;"></i>SKKNI</span>
                <span style="display:inline-flex;align-items:center;gap:5px;"><i style="width:8px;height:8px;border-radius:3px;background:#93C5FD;display:inline-block;"></i>Portofolio</span>
                <span style="display:inline-flex;align-items:center;gap:5px;"><i style="width:8px;height:8px;border-radius:3px;background:#FDB800;display:inline-block;"></i>Belajar</span>
              </div>
            </div>

            <div class="chart-area" aria-label="Progres Mingguan">
              ${days
                .map(
                  (item) => `
                <div class="bar-col ${item.active ? 'active' : ''}">
                  <div class="bar-stack">
                    <div class="bar-seg s-misi" style="height:${item.c}px;"></div>
                    <div class="bar-seg s-pow" style="height:${item.b}px;"></div>
                    <div class="bar-seg s-skkni" style="height:${item.a}px;"></div>
                  </div>
                  <span class="bar-day">${item.d}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="overview-metrics">
            <div class="metric-item">
              <span class="card-sub">Kompetensi SKKNI</span>
              <span class="kpi-lg">${skkni}<span style="font-size:14px;color:var(--text-muted);">/50</span></span>
              <span class="trend-up">↗ ${state.mappings.length} standar terpetakan</span>
            </div>
            <div class="metric-item">
              <span class="card-sub">Bukti Karya</span>
              <span class="kpi-lg">${pow}<span style="font-size:14px;color:var(--text-muted);">/35</span></span>
              <span class="trend-up">↗ ${state.projects.length} proyek terverifikasi</span>
            </div>
            <div class="metric-item">
              <span class="card-sub">Misi Belajar</span>
              <span class="kpi-lg">${misi}<span style="font-size:14px;color:var(--text-muted);">/15</span></span>
              <span class="trend-up">↗ ${doneSessions} sesi selesai minggu ini</span>
            </div>
          </div>
        </section>

        <!-- ROW 2: Two Equal-Width Strip Cards -->
        <div class="bento-row-2">
          <section class="card stack-sm">
            <div class="row-between">
              <div>
                <div class="card-label">Target Skill Gap Utama</div>
                <div class="card-sub">Power BI (DAX &amp; Visualisasi KPI)</div>
              </div>
              <button type="button" class="btn btn-soft btn-sm" data-nav="skillgap">Atur</button>
            </div>
            <div class="hatched-track"><div class="hatched-fill" style="width:${pbiPct}%;"></div></div>
            <div class="row-between" style="font-size:12px;">
              <strong>${pbiPct}% dikuasai</strong>
              <span class="card-sub">Target industri 80% (±12 jam)</span>
            </div>
          </section>

          <section class="card" style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
            <div class="stack-xs">
              <div class="row-between" style="gap:8px;">
                <div class="card-label">Saran Cepat dari Kara</div>
                <span class="badge badge-brand" style="font-size:10.5px;">Explainable AI</span>
              </div>
              <p class="card-sub" style="line-height:1.45;">
                Tutup gap <strong>Power BI</strong> untuk menaikkan kesiapanmu <strong>${total}% → ${Math.min(98, total + 8)}%</strong> dan kecocokan lowongan utama ke <strong>86%</strong>.
              </p>
              <div class="row-wrap" style="margin-top:4px;">
                <button type="button" class="btn ${simActive ? 'btn-accent' : 'btn-primary'} btn-sm" id="btn-toggle-beranda-sim">
                  ${simActive ? '✓ Pratinjau Aktif (Reset)' : '✦ Pratinjau Dampak (+8%)'}
                </button>
                <button type="button" class="btn btn-soft btn-sm" data-open-job-modal="job1">Detail What-If →</button>
              </div>
            </div>
            <div style="flex-shrink:0;">
              ${renderMascotSVG({ size: 82, mood: simActive ? 'celebrate' : 'happy', idPrefix: 'tip-kara' })}
            </div>
          </section>
        </div>

        <!-- ROW 3: Three Equal-Width Bento Cards -->
        <div class="bento-row-3">
          <section class="card stack-sm">
            <div class="row-between">
              <div>
                <div class="card-label">Pemetaan SKKNI</div>
                <div class="card-sub">Klik item untuk koreksi</div>
              </div>
              <button type="button" class="btn btn-soft btn-sm" data-nav="pemetaan">Kelola</button>
            </div>
            <div class="kpi-lg">${state.mappings.length} Skill</div>
            <div class="seg-strip">
              ${state.mappings.map((m) => `<div style="flex:1; background:${m.color};"></div>`).join('')}
            </div>
            <div class="stack-xs" style="margin-top:4px;">
              ${state.mappings
                .map(
                  (m) => `
                <div class="row-between" style="font-size:12px; cursor:pointer;" data-edit-mapping="${m.id}">
                  <span style="display:inline-flex;align-items:center;gap:6px;font-weight:600;">
                    <i style="width:7px;height:7px;border-radius:2px;background:${m.color};display:inline-block;"></i>
                    ${m.short}
                  </span>
                  <span style="font-weight:700; color:${m.status === 'review' ? 'var(--warning-fg)' : 'var(--brand-900)'};">
                    ${m.status === 'edited' ? '✓ Diedit' : `${m.confidence}%`}
                  </span>
                </div>
              `
                )
                .join('')}
            </div>
          </section>

          <section class="card stack-sm">
            <div class="row-between">
              <div>
                <div class="card-label">Kesehatan Profil</div>
                <div class="card-sub">Status saat ini</div>
              </div>
              <span class="badge badge-success">${simActive ? '✦ Simulasi +8%' : '↗ +6%'}</span>
            </div>
            ${renderGaugeSVG(displayTotal)}
            <p class="card-sub" style="text-align:center; font-size:11px;">
              Berdasarkan standar SKKNI, bukti proyek, dan progres belajar mikro.
            </p>
          </section>

          <section class="card stack-sm">
            <div class="row-between">
              <div class="card-label">Target Belajar</div>
              <button type="button" class="btn btn-soft btn-sm" data-nav="skillgap">+ Jadwal</button>
            </div>
            <div class="stack-sm" style="margin-top:4px;">
              ${[
                { name: 'Power BI (DAX)', pct: pbiPct, target: '80%', color: '#1E3993', eta: 'Dampak +8%' },
                { name: 'A/B Testing', pct: 35, target: '70%', color: '#FDB800', eta: 'Dampak +5%' },
                { name: 'Mini-Proyek Ritel', pct: doneSessions >= 4 ? 100 : 50, target: '100%', color: '#15803D', eta: 'Proof-of-Work' },
              ]
                .map(
                  (g) => `
                <div class="stack-xs">
                  <div class="row-between" style="font-size:12px;">
                    <strong>${g.name}</strong>
                    <span class="card-sub">${g.pct}% / ${g.target}</span>
                  </div>
                  <div class="bar-track"><div class="bar-fill" style="width:${g.pct}%; background:${g.color};"></div></div>
                  <div style="font-size:10.5px; color:var(--text-muted);">${g.eta}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </section>
        </div>
      </div>

      <!-- RIGHT COLUMN -->
      <aside class="bento-side">
        <section class="card stack-md">
          <div class="row-between">
            <div>
              <div class="card-label">Kartu Bukti Karya</div>
              <div class="card-sub">Siap dibagikan ke rekruter</div>
            </div>
            <button type="button" class="btn btn-accent btn-sm" id="btn-beranda-add-proj">+ Proyek</button>
          </div>

          <div class="pow-card-visual">
            <div class="row-between">
              <span style="font-size:11px; font-weight:700; letter-spacing:0.06em; opacity:0.9;">KARIANTARA VERIFIED</span>
              <span class="badge badge-accent">${state.projects.length} Proyek</span>
            </div>
            <div>
              <div style="font-size:17px; font-weight:800;">Afief Amar Purnomo</div>
              <div style="font-size:11.5px; opacity:0.88; margin-top:2px;">Python • SQL • BI &amp; Dashboard</div>
            </div>
            <div class="row-between" style="font-size:11px; opacity:0.9;">
              <span>CV_Afief_Amar_2026.pdf</span>
              <span>SKKNI • 2026</span>
            </div>
          </div>

          <div class="quick-actions-grid">
            <button type="button" class="qa-tile" data-open-add-proj="true"><span>✨</span>STAR AI</button>
            <button type="button" class="qa-tile" data-open-qr="p1"><span>⊞</span>Kartu QR</button>
            <button type="button" class="qa-tile" data-open-pemetaan-modal="true"><span>↑</span>CV / Skill</button>
            <button type="button" class="qa-tile" data-open-job-modal="job1"><span>⚡</span>What-If</button>
          </div>
        </section>

        <section class="card stack-sm">
          <div class="row-between">
            <div>
              <div class="card-label">Top Lowongan Semantik</div>
              <div class="card-sub">Rekomendasi tertinggi</div>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-nav="lowongan">Semua</button>
          </div>

          <div class="stack-xs">
            ${topJobs
              .map(
                (j) => `
              <div class="list-row" data-open-job-modal="${j.id}">
                <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                  <div class="list-ico">${j.code}</div>
                  <div style="min-width:0;">
                    <div style="font-size:12.5px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${j.title}</div>
                    <div style="font-size:11px; color:var(--text-secondary);">${j.company} • ${j.portal}</div>
                  </div>
                </div>
                <div style="text-align:right; flex-shrink:0;">
                  <div style="font-size:13px; font-weight:800; color:var(--brand-700);">${j.baseMatch}%</div>
                  <div style="font-size:10.5px; color:var(--success-fg); font-weight:600;">Cocok</div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      </aside>
    </div>
    </div>
  `;
}

// Real Smart Verifier for Portfolio Proof-of-Work (rejects empty/invalid links!)
function verifyPortfolioInput(link, rawNote, starGenerated) {
  const cleanLink = (link || '').trim();
  const validHostRe = /(github\.com\/[^\s]+\/[^\s]+|figma\.com\/[^\s]+|drive\.google\.com\/[^\s]+|behance\.net\/[^\s]+|kaggle\.com\/[^\s]+|notion\.site\/[^\s]+)/i;
  const linkValid = validHostRe.test(cleanLink);
  const hasMetric = /\d+/.test(rawNote || '') || starGenerated;
  const textLower = (rawNote || '').toLowerCase();
  const detectedSkills = [];
  if (textLower.includes('python')) detectedSkills.push('Python');
  if (textLower.includes('sql') || textLower.includes('mysql')) detectedSkills.push('SQL');
  if (textLower.includes('dashboard') || textLower.includes('kpi') || textLower.includes('power bi')) detectedSkills.push('BI & Dashboard');
  if (textLower.includes('laravel') || textLower.includes('web')) detectedSkills.push('Web Development');
  if (!detectedSkills.length) detectedSkills.push('Data Analysis');

  const allPass = linkValid && hasMetric;
  return {
    linkValid,
    linkMsg: linkValid
      ? `Tautan bukti publik valid (${cleanLink})`
      : cleanLink
      ? `Tautan "${cleanLink}" belum mengarah ke repositori/dokumen bukti publik (GitHub, Figma, Drive, Kaggle)`
      : 'Tautan bukti masih kosong — proyek tanpa tautan bukti tidak bisa mendapat lencana Terverifikasi',
    starValid: hasMetric,
    starMsg: hasMetric
      ? starGenerated
        ? 'Struktur bukti STAR lengkap (Konteks, Peran, Hasil Terukur)'
        : 'Mengandung angka/metrik dampak terukur'
      : 'Belum ada angka dampak terukur — klik "Bantu Rapikan ke Format STAR" atau tambahkan metrik hasil',
    detectedSkills,
    allPass,
  };
}

// ================= VIEW 2: DASHBOARD PEMETAAN SKILL (BUKAN FORM!) =================
function renderPemetaan() {
  const { skkni } = getScoreBreakdown();
  const reviewCount = state.mappings.filter((m) => m.status === 'review').length;
  const activeMap = state.mappings.find((m) => m.id === state.selectedMappingId) || state.mappings[0];
  const filtered = state.mappings.filter((m) => {
    if (state.skillFilter === 'SKKNI') return m.taxonomy === 'SKKNI';
    if (state.skillFilter === 'ESCO') return m.taxonomy === 'ESCO';
    if (state.skillFilter === 'Perlu Ditinjau') return m.status === 'review';
    return true;
  });

  const hlSpan = (id, text) => {
    const m = state.mappings.find((x) => x.id === id);
    if (!m) return text;
    const cls = m.status === 'review' ? 'hl-review' : m.status === 'edited' ? 'hl-edited' : 'hl-high';
    const act = activeMap && activeMap.id === id ? 'active-hl' : '';
    return `<button type="button" class="phrase-hl ${cls} ${act}" data-hl-map="${id}" title="Klik untuk lihat alasan pemetaan AI">${text}</button>`;
  };

  return `
    <div class="stack-md">
      <!-- Dashboard Header + CTA Modal -->
      <div class="row-between" style="flex-wrap:wrap;">
        <div>
          <h2 style="font-size:20px; color:var(--brand-900);">Pemetaan Skill</h2>
          <p class="card-sub">Jembatan transparan dari bahasa pengalaman sehari-hari ke standar SKKNI &amp; ESCO (Human-in-the-Loop).</p>
        </div>
        <button type="button" class="btn btn-primary" data-open-pemetaan-modal="true">+ Perbarui Pengalaman / Upload CV</button>
      </div>

      <!-- Bento 3-Column Overview -->
      <div class="bento-row-3">
        <section class="card stack-xs">
          <div class="row-between">
            <span class="card-sub">Skor Kompetensi SKKNI</span>
            <span class="badge badge-brand">${state.mappings.length} Standar</span>
          </div>
          <div class="kpi-lg">${skkni}<span style="font-size:14px; color:var(--text-muted);">/50 poin</span></div>
          <div class="bar-track" style="margin-top:4px;"><div class="bar-fill" style="width:${(skkni / 50) * 100}%; background:var(--brand-600);"></div></div>
        </section>

        <section class="card stack-xs">
          <div class="row-between">
            <span class="card-sub">Sumber Data Aktif</span>
            <span class="badge badge-success">✓ Tersinkron</span>
          </div>
          <div style="font-size:15px; font-weight:800; color:var(--brand-900); margin-top:2px;">CV_Afief_Amar_2026.pdf</div>
          <div class="card-sub">+ input bahasa santai terpetakan</div>
        </section>

        <section class="card stack-xs">
          <div class="row-between">
            <span class="card-sub">Status Validasi Pengguna</span>
            ${reviewCount > 0 ? `<span class="badge badge-warning">${reviewCount} Perlu Ditinjau</span>` : `<span class="badge badge-success">✓ Semua Valid</span>`}
          </div>
          <div class="kpi-lg">${state.mappings.length - reviewCount}/${state.mappings.length}</div>
          <div class="card-sub">Klik frasa di bawah untuk melihat alasan keyakinan AI</div>
        </section>
      </div>

      <!-- SMART INTERFACE #1: Live Interactive Semantic Highlight Bridge -->
      ${
        activeMap
          ? `
        <section class="card stack-md">
          <div class="row-between" style="flex-wrap:wrap;">
            <div>
              <div class="card-label">Jembatan Semantik Interaktif (Bahasa Santai → Standar Industri)</div>
              <div class="card-sub">Klik frasa berwarna pada kalimat pengalamanmu untuk melihat alasan pemetaan &amp; tingkat keyakinan AI.</div>
            </div>
            <span class="badge badge-brand">Klik frasa untuk inspeksi</span>
          </div>

          <div class="grid-2">
            <div class="semantic-canvas">
              "Saya biasa ${hlSpan('m3', 'mengolah data penjualan pakai Python')}, ${hlSpan('m2', 'bikin query SQL dasar')}, ${hlSpan('m1', 'visualisasi dashboard penjualan')}, dan ${hlSpan('m4', 'paham dasar machine learning')}."
            </div>

            <div class="item-card ${activeMap.status === 'review' ? 'review' : 'card-brand-tint'} stack-xs">
              <div class="row-between">
                <span class="badge badge-navy">${activeMap.code} • ${activeMap.taxonomy}</span>
                <span class="badge ${activeMap.status === 'review' ? 'badge-warning' : activeMap.status === 'edited' ? 'badge-brand' : 'badge-success'}">
                  ${activeMap.status === 'edited' ? '✓ Disesuaikan Pengguna' : `Keyakinan AI: ${activeMap.confidence}%`}
                </span>
              </div>
              <div style="font-size:15px; font-weight:800; color:var(--brand-900); margin-top:2px;">→ ${activeMap.standard}</div>
              <p style="font-size:12.5px; color:var(--text-primary); line-height:1.5;">
                <strong>Kenapa ${activeMap.confidence}%?</strong> ${activeMap.reason}
              </p>
              <div class="row-between" style="margin-top:4px;">
                <span class="card-sub">Level saat ini: <strong>${activeMap.level}</strong></span>
                <button type="button" class="btn ${activeMap.status === 'review' ? 'btn-accent' : 'btn-primary'} btn-sm" data-edit-mapping="${activeMap.id}">
                  ${activeMap.status === 'review' ? 'Tinjau & Koreksi Sekarang →' : 'Ubah / Sesuaikan'}
                </button>
              </div>
            </div>
          </div>
        </section>
      `
          : ''
      }

      <!-- Filter Bar + Grid Kartu Kompetensi -->
      <section class="card stack-md">
        <div class="row-between" style="flex-wrap:wrap;">
          <div class="card-label">Peta Kompetensi Terpetakan (${filtered.length})</div>
          <div class="row-wrap">
            ${['Semua', 'SKKNI', 'ESCO', 'Perlu Ditinjau']
              .map((f) => `<button type="button" class="chip-btn ${state.skillFilter === f ? 'selected' : ''}" data-skill-filter="${f}">${f}</button>`)
              .join('')}
          </div>
        </div>

        <div class="grid-2-equal">
          ${filtered
            .map((m) => {
              const badgeHtml =
                m.status === 'review'
                  ? `<span class="badge badge-warning">Perlu Ditinjau • ${m.confidence}%</span>`
                  : m.status === 'edited'
                  ? `<span class="badge badge-brand">✓ Disesuaikan Pengguna</span>`
                  : `<span class="badge badge-success">✓ Kecocokan Tinggi • ${m.confidence}%</span>`;
              const isAct = activeMap && activeMap.id === m.id;
              return `
                <div class="item-card ${m.status === 'review' ? 'review' : ''} ${isAct ? 'card-accent-border' : ''} stack-sm" data-hl-map="${m.id}" style="cursor:pointer;">
                  <div class="row-between">
                    <span class="badge badge-neutral">${m.code} • ${m.taxonomy}</span>
                    ${badgeHtml}
                  </div>
                  <div>
                    <div style="font-size:15px; font-weight:800; color:var(--brand-900);">${m.standard}</div>
                    <div class="card-sub" style="margin-top:3px;">Sumber pengalaman: <strong>${m.quote}</strong></div>
                  </div>
                  <div>
                    <div class="row-between" style="font-size:11.5px; margin-bottom:4px;">
                      <span class="card-sub">Tingkat keyakinan pemetaan</span>
                      <strong>${m.confidence}%</strong>
                    </div>
                    <div class="bar-track"><div class="bar-fill" style="width:${m.confidence}%; background:${m.color};"></div></div>
                  </div>
                  <div class="row-between" style="padding-top:4px;">
                    <span class="badge badge-brand">Level ${m.level}</span>
                    <button type="button" class="btn ${m.status === 'review' ? 'btn-accent' : 'btn-soft'} btn-sm" data-edit-mapping="${m.id}">
                      ${m.status === 'review' ? 'Tinjau & Koreksi →' : 'Ubah Standar'}
                    </button>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </section>
    </div>
  `;
}

// ================= VIEW 3: DASHBOARD LOWONGAN (EKSPLORASI + KOLOM REKOMENDASI) =================
function renderLowongan() {
  const recommendedJobs = state.jobs.filter((j) => j.recommended);
  const appliedJobs = state.jobs.filter((j) => j.applied);
  const allFiltered = state.jobs.filter((j) => {
    if (state.jobFilter === 'Magang') return j.type === 'Magang';
    if (state.jobFilter === 'Entry-Level') return j.type === 'Entry-Level';
    if (state.jobFilter === 'Remote') return j.workMode === 'Remote';
    if (state.jobFilter === 'Disimpan') return j.saved;
    return true;
  });

  return `
    <div class="stack-md">
      <!-- Dashboard Header & Tabs -->
      <div class="row-between" style="flex-wrap:wrap;">
        <div>
          <h2 style="font-size:20px; color:var(--brand-900);">Lowongan</h2>
          <p class="card-sub">Jelajahi seluruh lowongan magang &amp; entry-level, lengkap dengan rekomendasi khusus berbasis SKKNI.</p>
        </div>
        <div class="seg-tabs" role="tablist">
          <button class="seg-tab ${state.jobTab === 'cari' ? 'active' : ''}" data-job-tab="cari">Cari Lowongan (${state.jobs.length})</button>
          <button class="seg-tab ${state.jobTab === 'lamaran' ? 'active' : ''}" data-job-tab="lamaran">Lamaran Saya (${appliedJobs.length})</button>
        </div>
      </div>

      ${
        state.jobTab === 'lamaran'
          ? `
        <section class="card stack-md">
          <div class="card-label">Application Tracker (${appliedJobs.length} Lamaran Tercatat)</div>
          <div class="grid-2-equal">
            ${appliedJobs
              .map(
                (j) => `
              <div class="item-card stack-sm">
                <div class="row-between">
                  <span class="badge badge-brand">Via ${j.portal}</span>
                  <span class="badge badge-success">✓ Dalam Review Berkas</span>
                </div>
                <div>
                  <div style="font-size:15px; font-weight:800; color:var(--brand-900);">${j.title}</div>
                  <div class="card-sub">${j.company} • ${j.location} • ${j.salary}</div>
                </div>
                <div class="card-sub"><strong>Tahapan:</strong> ${j.stages}</div>
                <div class="row-between">
                  <span class="badge badge-brand">Kecocokan awal ${j.baseMatch}%</span>
                  <button type="button" class="btn btn-soft btn-sm" data-open-job-modal="${j.id}">Lihat Detail →</button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `
          : `
        <div class="jobs-dashboard-grid">
          <!-- ZONA KIRI: Semua Lowongan Pekerjaan + Filter -->
          <section class="card stack-md">
            <div class="row-between" style="flex-wrap:wrap;">
              <div class="card-label">Jelajahi Semua Lowongan (${allFiltered.length})</div>
              <div class="row-wrap">
                ${['Semua', 'Magang', 'Entry-Level', 'Remote', 'Disimpan']
                  .map((f) => `<button type="button" class="chip-btn ${state.jobFilter === f ? 'selected' : ''}" data-job-filter="${f}">${f}</button>`)
                  .join('')}
              </div>
            </div>

            <div class="stack-sm">
              ${allFiltered
                .map(
                  (j) => `
                <div class="item-card stack-sm">
                  <div class="row-between" style="align-items:flex-start;">
                    <div style="display:flex; gap:12px; align-items:center;">
                      <div class="list-ico" style="width:40px; height:40px; font-size:13px;">${j.code}</div>
                      <div>
                        <div style="font-size:15px; font-weight:800; color:var(--brand-900);">${j.title}</div>
                        <div class="card-sub">${j.company} • ${j.location} • <strong>${j.salary}</strong></div>
                      </div>
                    </div>
                    <div class="row-wrap">
                      <span class="badge ${j.baseMatch >= 70 ? 'badge-success' : 'badge-neutral'}">${j.baseMatch}% Cocok</span>
                      <span class="badge badge-neutral">${j.portal}</span>
                    </div>
                  </div>

                  <div class="ai-reason-strip">
                    <span><strong>Alasan AI:</strong> ${j.xaiPairs[0].note}</span>
                    <span style="font-weight:700; color:var(--brand-700);">Gap utama: ${j.gaps[0].name.split(' (')[0]} (+${j.gaps[0].boost}%)</span>
                  </div>

                  <div class="row-wrap">
                    <span class="badge badge-brand">${j.type}</span>
                    ${j.matchedSkills.map((sk) => `<span class="badge badge-brand">✓ ${sk}</span>`).join('')}
                    ${j.gaps.map((g) => `<span class="badge badge-warning">${g.name.split(' (')[0]} (+${g.boost}%)</span>`).join('')}
                  </div>

                  <div class="row-between" style="padding-top:4px;">
                    <button type="button" class="btn ${j.saved ? 'btn-soft' : 'btn-outline'} btn-sm" data-toggle-save-job="${j.id}">
                      ${j.saved ? 'Tersimpan' : 'Simpan'}
                    </button>
                    <div class="row-wrap">
                      <button type="button" class="btn btn-soft btn-sm" data-open-job-modal="${j.id}">Detail &amp; Simulasi</button>
                      <button type="button" class="btn ${j.applied ? 'btn-soft' : 'btn-primary'} btn-sm" ${j.applied ? 'style="background:var(--success-bg);color:var(--success-fg);"' : ''} data-open-lamar-id="${j.id}">
                        ${j.applied ? 'Dilamar ✓' : `Lamar ↗`}
                      </button>
                    </div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </section>

          <!-- ZONA KANAN: Kolom Khusus Rekomendasi Untukmu -->
          <aside class="card card-brand-tint stack-md" style="position:sticky; top:20px;">
            <div class="row-between">
              <div>
                <div class="card-label" style="color:var(--brand-900);">Rekomendasi Untukmu</div>
                <div class="card-sub">Kecocokan tertinggi dengan profil SKKNI-mu</div>
              </div>
              <span class="badge badge-accent">Top ${recommendedJobs.length}</span>
            </div>

            <div class="stack-sm">
              ${recommendedJobs
                .map(
                  (j, idx) => `
                <div class="item-card stack-xs">
                  <div class="row-between">
                    <span class="badge badge-navy">Rank #${idx + 1}</span>
                    <span class="badge badge-success">✓ ${j.baseMatch}% Cocok</span>
                  </div>
                  <div style="font-size:14px; font-weight:800; color:var(--brand-900); margin-top:2px;">${j.title}</div>
                  <div class="card-sub">${j.company} • ${j.salary}</div>
                  <div style="font-size:11.5px; color:var(--brand-700); background:var(--brand-50); padding:7px 9px; border-radius:8px; margin-top:4px;">
                    ${j.xaiPairs[0].note}
                  </div>
                  <button type="button" class="btn btn-primary btn-sm btn-full" style="margin-top:6px;" data-open-job-modal="${j.id}">
                    Buka Simulasi What-If (+${j.gaps[0].boost}%)
                  </button>
                </div>
              `
                )
                .join('')}
            </div>
          </aside>
        </div>
      `
      }
    </div>
  `;
}

// ================= VIEW 4: DASHBOARD SKILL GAP & BELAJAR MIKRO =================
function renderSkillGap() {
  const { total } = getScoreBreakdown();
  const doneCount = state.microSessions.filter((s) => s.done).length;
  const skills = state.skillDetails.map((s) =>
    s.key === 'powerbi' ? { ...s, mine: doneCount >= 3 ? 62 : 40 } : s
  );
  const selected = skills.find((s) => s.key === state.selectedSkillKey) || skills[0];
  const fulfilledCount = skills.filter((s) => !s.gap).length;
  const mpDone = selected.miniProject.steps.filter((st) => st.done).length;

  return `
    <div class="stack-md">
      <!-- Header -->
      <div class="row-between" style="flex-wrap:wrap;">
        <div>
          <h2 style="font-size:20px; color:var(--brand-900);">Skill Gap &amp; Belajar Mikro</h2>
          <p class="card-sub">Klik skill untuk melihat detail sub-kompetensi SKKNI, materi gratis, dan panduan mini-proyek bukti karya.</p>
        </div>
        <div class="row-wrap">
          <button type="button" class="btn btn-outline btn-sm" id="btn-open-schedule">⚙ Atur Jadwal Belajar (${state.schedulePrefs.days.length} hari/mgg)</button>
          <button type="button" class="btn btn-primary btn-sm" data-open-miniproject="${selected.key}">Buka Panduan Mini-Proyek →</button>
        </div>
      </div>

      <!-- 4-Column KPI Summary -->
      <div class="bento-row-4">
        <section class="card stack-xs">
          <span class="card-sub">Skill Terpenuhi</span>
          <div class="kpi-lg">${fulfilledCount}<span style="font-size:14px; color:var(--text-muted);">/${skills.length}</span></div>
          <span class="trend-up">✓ Python &amp; SQL siap kerja</span>
        </section>
        <section class="card stack-xs">
          <span class="card-sub">Prioritas Tertinggi</span>
          <div class="kpi-lg" style="color:var(--warning-fg);">Power BI</div>
          <span class="card-sub">Dicari 14/18 lowongan (+8%)</span>
        </section>
        <section class="card stack-xs">
          <span class="card-sub">Estimasi Tutup Gap</span>
          <div class="kpi-lg">±12 Jam</div>
          <span class="card-sub">${state.schedulePrefs.duration}/sesi • 2 minggu</span>
        </section>
        <section class="card stack-xs">
          <span class="card-sub">Proyeksi Skor Baru</span>
          <div class="kpi-lg" style="color:var(--success-fg);">${total}% → ${Math.min(99, total + 8)}%</div>
          <span class="card-sub">Setelah gap Power BI ditutup</span>
        </section>
      </div>

      <!-- Main 2-Zone Bento Dashboard -->
      <div class="jobs-dashboard-grid">
        <!-- LEFT ZONE: Interactive Skill Map + Live Selected Skill Detail -->
        <div class="stack-md">
          <section class="card stack-md">
            <div class="row-between">
              <div>
                <div class="card-label">Peta Skill: Kamu vs Standar Industri</div>
                <div class="card-sub">Klik salah satu skill untuk melihat rincian sub-kompetensi &amp; materinya</div>
              </div>
              <span class="badge badge-brand">Target: Data Analyst</span>
            </div>

            <div class="stack-xs">
              ${skills
                .map((s) => {
                  const isSel = s.key === selected.key;
                  return `
                    <div class="item-card ${isSel ? 'card-accent-border' : ''}" style="cursor:pointer; background:${isSel ? 'var(--brand-50)' : '#FFFFFF'}; padding:13px 15px;" data-select-skill="${s.key}">
                      <div class="row-between" style="margin-bottom:6px;">
                        <div class="row-wrap">
                          <strong style="font-size:13.5px; color:var(--brand-900);">${s.name}</strong>
                          <span class="badge ${s.priority === 'Tinggi' ? 'badge-accent' : s.priority === 'Sedang' ? 'badge-warning' : 'badge-success'}">${s.priority}</span>
                        </div>
                        <span style="font-size:12px; font-weight:700; color:${s.gap ? 'var(--warning-fg)' : 'var(--success-fg)'};">
                          Kamu ${s.mine}% / Target ${s.target}%
                        </span>
                      </div>
                      <div class="bar-track" style="height:8px;">
                        <div class="bar-fill" style="width:${s.mine}%; background:${s.gap ? '#FDB800' : '#1E3993'};"></div>
                      </div>
                      <div class="row-between" style="margin-top:6px; font-size:11.5px; color:var(--text-secondary);">
                        <span>${s.demand} • ${s.hours}</span>
                        <span style="font-weight:700; color:var(--brand-700);">${isSel ? 'Sedang dilihat ●' : 'Lihat detail →'}</span>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </section>

          <!-- Live Detail Sub-Kompetensi SKKNI -->
          <section class="card stack-md">
            <div class="row-between" style="align-items:flex-start;">
              <div>
                <span class="badge badge-neutral" style="margin-bottom:4px;">${selected.taxonomy}</span>
                <h3 style="font-size:17px; color:var(--brand-900);">${selected.name}</h3>
              </div>
              <span class="badge ${selected.gap ? 'badge-accent' : 'badge-success'}">Dampak ${selected.impactBoost}</span>
            </div>

            <div style="padding:12px 14px; border-radius:12px; background:var(--brand-50); border:1px solid var(--brand-100); font-size:12.5px; color:var(--brand-900);" class="row-between">
              <span><strong>Dampak langsung:</strong> ${selected.impactText}</span>
              ${selected.gap ? `<button type="button" class="btn btn-soft btn-sm" data-open-job-modal="job1">Simulasi What-If ⚡</button>` : ''}
            </div>

            <div class="stack-xs">
              <div class="card-label">Sub-Kompetensi Industri</div>
              <div class="row-wrap">
                ${selected.subSkills
                  .map(
                    (sub) => `<span class="badge ${sub.done ? 'badge-brand' : 'badge-warning'}" style="padding:5px 11px; font-size:11.5px;">${sub.done ? '✓' : '⚠'} ${sub.name}</span>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="grid-2-equal">
              <div class="item-card stack-xs" style="padding:13px;">
                <span class="badge badge-brand" style="width:fit-content;">Materi Belajar Gratis</span>
                <div style="font-size:13px; font-weight:700; color:var(--brand-900);">${selected.resource.title}</div>
                <div class="card-sub">${selected.resource.meta}</div>
                <button type="button" class="btn btn-soft btn-sm" style="width:fit-content; margin-top:4px;" id="btn-open-resource">Buka Materi ↗</button>
              </div>

              <div class="item-card stack-xs" style="padding:13px; background:var(--accent-100); border-color:var(--accent-500);">
                <span class="badge badge-accent" style="width:fit-content;">Mini-Proyek Proof-of-Work</span>
                <div style="font-size:13px; font-weight:700; color:var(--brand-900);">${selected.miniProject.title}</div>
                <div class="card-sub">${mpDone}/${selected.miniProject.steps.length} langkah selesai • ${selected.miniProject.dataset}</div>
                <button type="button" class="btn btn-primary btn-sm" style="width:fit-content; margin-top:4px;" data-open-miniproject="${selected.key}">Buka Panduan →</button>
              </div>
            </div>
          </section>
        </div>

        <!-- RIGHT ZONE: Jadwal Belajar Mikro Mingguan -->
        <aside class="stack-md">
          <section class="card stack-md">
            <div class="row-between">
              <div>
                <div class="card-label">Jadwal Belajar Mikro</div>
                <div class="card-sub">Aktif: ${state.schedulePrefs.days.join(', ')} • ${state.schedulePrefs.duration}/sesi</div>
              </div>
              <span class="badge badge-brand">${doneCount}/${state.microSessions.length} Selesai</span>
            </div>

            <div class="stack-xs">
              ${state.microSessions
                .map(
                  (s) => `
                <div class="session-row ${s.done ? 'done' : ''}" style="cursor:pointer;" data-open-session="${s.id}">
                  <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                    <span class="check-box" data-quick-toggle-session="${s.id}" title="Tandai selesai">${s.done ? '✓' : ''}</span>
                    <div style="min-width:0;">
                      <div style="font-size:13px; font-weight:700; color:var(--brand-900);">${s.day}: ${s.title}</div>
                      <div class="card-sub">${s.duration} • Klik untuk lihat ringkasan materi</div>
                    </div>
                  </div>
                  <span class="badge ${s.done ? 'badge-success' : 'badge-brand'}">${s.done ? 'Selesai' : 'Buka'}</span>
                </div>
              `
                )
                .join('')}
            </div>

            <button type="button" class="btn btn-outline btn-sm btn-full" id="btn-open-schedule-side">⚙ Ubah Hari &amp; Durasi Belajar</button>
          </section>

          <section class="card card-brand-tint stack-sm">
            <div class="row-between">
              <div class="card-label" style="color:var(--brand-900);">Ubah Belajar Jadi Bukti Karya</div>
              <span class="badge badge-accent">Proof-of-Work</span>
            </div>
            <p class="card-sub" style="color:var(--text-primary);">
              Setiap mini-proyek yang kamu selesaikan otomatis bisa dirapikan ke format STAR dan menambah skor <strong>Bukti Karya</strong> di profilmu.
            </p>
            <button type="button" class="btn btn-primary btn-sm btn-full" data-open-miniproject="${selected.key}">
              Mulai Mini-Proyek ${selected.name.split(' (')[0]} →
            </button>
          </section>
        </aside>
      </div>
    </div>
  `;
}

// ================= VIEW 5: DASHBOARD PORTOFOLIO (BUKAN FORM!) =================
function renderPortofolio() {
  const uniqueSkills = [...new Set(state.projects.flatMap((p) => p.skills))];
  return `
    <div class="stack-md">
      <!-- Header + CTA Modal -->
      <div class="row-between" style="flex-wrap:wrap;">
        <div>
          <h2 style="font-size:20px; color:var(--brand-900);">Portofolio (Proof-of-Work)</h2>
          <p class="card-sub">Kelola seluruh bukti karya terverifikasi, draf otomatis dari CV, dan kartu QR rekruter.</p>
        </div>
        <button type="button" class="btn btn-primary" data-open-add-proj="true">+ Tambah Proyek (STAR AI)</button>
      </div>

      <!-- KPI 4-Column Row -->
      <div class="bento-row-4">
        <section class="card stack-xs">
          <span class="card-sub">Proyek Terverifikasi</span>
          <div class="kpi-lg">${state.projects.length}</div>
          <span class="trend-up">✓ Tautan publik aktif</span>
        </section>
        <section class="card stack-xs">
          <span class="card-sub">Skill Terbukti SKKNI</span>
          <div class="kpi-lg">${uniqueSkills.length}</div>
          <span class="card-sub">${uniqueSkills.slice(0, 3).join(', ')}</span>
        </section>
        <section class="card stack-xs">
          <span class="card-sub">Draf dari CV</span>
          <div class="kpi-lg">${state.cvDrafts.length}</div>
          <span class="card-sub">Siap dilengkapi ke STAR</span>
        </section>
        <section class="card stack-xs">
          <span class="card-sub">Kartu QR Portofolio</span>
          <div class="kpi-lg" style="color:var(--success-fg);">Aktif</div>
          <span class="card-sub">Siap tempel di CV/LinkedIn</span>
        </section>
      </div>

      <div class="jobs-dashboard-grid">
        <!-- Left: Galeri Proyek Terverifikasi -->
        <section class="card stack-md">
          <div class="row-between">
            <div class="card-label">Galeri Bukti Karya Terverifikasi (${state.projects.length})</div>
            <span class="badge badge-success">Standar STAR &amp; SKKNI</span>
          </div>

          <div class="stack-sm">
            ${state.projects
              .map(
                (p) => `
              <div class="item-card stack-sm">
                <div class="row-between" style="align-items:flex-start;">
                  <div>
                    <div style="font-size:15.5px; font-weight:800; color:var(--brand-900);">${p.title}</div>
                    <div class="card-sub">${p.meta} • <span style="color:var(--brand-600);">${p.link || 'Belum ada tautan publik'}</span></div>
                  </div>
                  ${
                    p.verified !== false
                      ? `<span class="badge badge-success" title="${(p.verifyLog || []).join(' • ')}">✓ Tautan &amp; Struktur Terverifikasi</span>`
                      : `<span class="badge badge-warning">⚠ Draf — Belum Terverifikasi</span>`
                  }
                </div>
                <p style="font-size:12.5px; color:var(--text-primary); background:var(--bg-canvas); padding:10px 12px; border-radius:10px;">
                  <strong>Hasil terukur:</strong> ${p.impact}
                </p>
                <div class="row-between" style="flex-wrap:wrap;">
                  <div class="row-wrap">
                    ${p.skills.map((sk) => `<span class="badge badge-brand">✓ ${sk}</span>`).join('')}
                  </div>
                  <button type="button" class="btn btn-soft btn-sm" data-open-qr="${p.id}">Bagikan Kartu QR ↗</button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>

        <!-- Right: Kartu Bukti Karya + Draf Otomatis dari CV -->
        <aside class="stack-md">
          <section class="card stack-sm">
            <div class="card-label">Kartu Portofolio Siap Kirim</div>
            <div class="pow-card-visual">
              <div class="row-between">
                <span style="font-size:11px; font-weight:700; opacity:0.9;">KARIANTARA VERIFIED</span>
                <span class="badge badge-accent">${state.projects.length} Proyek</span>
              </div>
              <div>
                <div style="font-size:16px; font-weight:800;">Afief Amar Purnomo</div>
                <div style="font-size:11.5px; opacity:0.9;">${uniqueSkills.join(' • ')}</div>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm btn-full" data-open-qr="p1">Buka &amp; Salin Kartu QR</button>
          </section>

          <section class="card stack-sm">
            <div>
              <div class="card-label">Draf Otomatis dari CV (${state.cvDrafts.length})</div>
              <div class="card-sub">Terdeteksi di CV tetapi belum dilengkapi tautan bukti</div>
            </div>
            <div class="stack-xs">
              ${state.cvDrafts
                .map(
                  (d) => `
                <div class="item-card stack-xs" style="padding:12px;">
                  <div style="font-size:13px; font-weight:700; color:var(--brand-900);">${d.title}</div>
                  <div class="card-sub">${d.source}</div>
                  <button type="button" class="btn btn-accent btn-sm" style="width:fit-content; margin-top:4px;" data-complete-draft="${d.id}">
                    ✨ Lengkapi dengan STAR AI →
                  </button>
                </div>
              `
                )
                .join('')}
            </div>
          </section>
        </aside>
      </div>
    </div>
  `;
}

// ================= VIEW 6: HALAMAN PENGATURAN (FULL PAGE) =================
function renderSettings() {
  const s = state.settings;
  return `
    <div class="stack-md">
      <div class="row-between" style="flex-wrap:wrap;">
        <div>
          <h2 style="font-size:20px; color:var(--brand-900);">Pengaturan</h2>
          <p class="card-sub">Kelola profil kandidat, preferensi karier, sumber CV, aksesibilitas, dan notifikasi.</p>
        </div>
        <div class="row-wrap">
          <button type="button" class="btn btn-outline btn-sm" data-nav="beranda">Kembali ke Beranda</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-save-settings-page">Simpan Perubahan ✓</button>
        </div>
      </div>

      <div class="jobs-dashboard-grid">
        <!-- Kolom Kiri: Profil Kandidat, Preferensi Karier, Notifikasi -->
        <div class="stack-md">
          <!-- 1. Profil & Latar Belakang -->
          <section class="card stack-md">
            <div class="row-between">
              <div>
                <div class="card-label">Profil &amp; Latar Belakang</div>
                <div class="card-sub">Informasi ini tampil di Kartu Bukti Karya dan ringkasan profilmu.</div>
              </div>
              <span class="badge badge-brand">Kandidat Aktif</span>
            </div>

            <div class="grid-2-equal">
              <div>
                <label class="field-label" for="sp-name">Nama Lengkap</label>
                <input id="sp-name" class="input" value="${s.fullName}" />
              </div>
              <div>
                <label class="field-label" for="sp-email">Email</label>
                <input id="sp-email" class="input" value="${s.email}" />
              </div>
              <div>
                <label class="field-label" for="sp-univ">Domisili</label>
                <input id="sp-univ" class="input" value="${s.university}" />
              </div>
              <div>
                <label class="field-label" for="sp-major">Bidang Keahlian</label>
                <input id="sp-major" class="input" value="${s.major}" />
              </div>
              <div>
                <label class="field-label" for="sp-sem">Tingkat Pengalaman</label>
                <input id="sp-sem" class="input" value="${s.semester}" />
              </div>
              <div>
                <label class="field-label" for="sp-gpa">Ketersediaan</label>
                <input id="sp-gpa" class="input" value="${s.gpa}" />
              </div>
            </div>
          </section>

          <!-- 2. Preferensi Target Karier & Lokasi -->
          <section class="card stack-md">
            <div>
              <div class="card-label">Preferensi Target Karier &amp; Lokasi</div>
              <div class="card-sub">Memengaruhi rekomendasi lowongan dan prioritas skill gap di Beranda.</div>
            </div>

            <div class="grid-2-equal">
              <div>
                <label class="field-label" for="sp-role">Target Posisi Utama</label>
                <input id="sp-role" class="input" value="${s.targetRole}" />
              </div>
              <div>
                <label class="field-label" for="sp-ind">Rumpun Industri (SKKNI)</label>
                <input id="sp-ind" class="input" value="${s.industry}" />
              </div>
            </div>

            <div>
              <div class="field-label">Jenis Posisi yang Dicari</div>
              <div class="row-wrap">
                ${['Magang', 'Entry-Level', 'Part-Time', 'Freelance']
                  .map((jt) => `<button type="button" class="chip-btn ${s.jobTypes.includes(jt) ? 'selected' : ''}" data-set-jobtype="${jt}">${jt}</button>`)
                  .join('')}
              </div>
            </div>

            <div class="grid-2-equal">
              <div>
                <div class="field-label">Sistem Kerja</div>
                <div class="row-wrap">
                  ${['Hybrid', 'Remote', 'On-Site']
                    .map((wm) => `<button type="button" class="chip-btn ${s.workModes.includes(wm) ? 'selected' : ''}" data-set-workmode="${wm}">${wm}</button>`)
                    .join('')}
                </div>
              </div>
              <div>
                <label class="field-label" for="sp-cities">Lokasi Prioritas</label>
                <input id="sp-cities" class="input" value="${s.cities}" />
              </div>
            </div>
          </section>

          <!-- 3. Notifikasi & Kendali AI -->
          <section class="card stack-sm">
            <div>
              <div class="card-label">Notifikasi &amp; Kendali Transparansi AI</div>
              <div class="card-sub">Atur bagaimana Kariantara mengirim pengingat dan menampilkan hasil analisis.</div>
            </div>

            ${[
              ['weeklyReminder', 'Pengingat Sesi Belajar Mikro', 'Kirim notifikasi 20 menit sebelum jadwal belajar di sela kesibukanmu.'],
              ['jobAlert', 'Notifikasi Lowongan Baru (≥ 75% Cocok)', 'Beri tahu segera saat ada lowongan baru yang selaras dengan SKKNI-mu.'],
              ['publicPortfolio', 'Izinkan Perekrut Melihat Kartu Proof-of-Work', 'Tautan QR portofoliomu dapat diakses publik oleh HRD & perekrut.'],
              ['showAiConfidence', 'Tampilkan Skor Keyakinan AI (Human-in-the-Loop)', 'Selalu tampilkan persentase keyakinan dan tombol koreksi pada hasil pemetaan.'],
            ]
              .map(
                ([key, title, desc]) => `
              <button type="button" class="session-row ${s[key] ? 'done' : ''}" data-toggle-setting="${key}">
                <div style="display:flex; align-items:center; gap:10px;">
                  <span class="check-box">${s[key] ? '✓' : ''}</span>
                  <div>
                    <div style="font-size:13px; font-weight:700;">${title}</div>
                    <div class="card-sub">${desc}</div>
                  </div>
                </div>
                <span class="badge ${s[key] ? 'badge-success' : 'badge-neutral'}">${s[key] ? 'Aktif' : 'Nonaktif'}</span>
              </button>
            `
              )
              .join('')}
          </section>
        </div>

        <!-- Kolom Kanan: Dokumen CV, Aksesibilitas, Keamanan -->
        <aside class="stack-md">
          <section class="card stack-sm">
            <div class="row-between">
              <div class="card-label">Dokumen CV &amp; Riwayat</div>
              <span class="badge badge-success">✓ Aktif</span>
            </div>
            <div class="item-card stack-xs" style="padding:12px; background:var(--brand-50); border-color:var(--brand-100);">
              <div style="font-size:13px; font-weight:700; color:var(--brand-900);">CV_Afief_Amar_2026.pdf</div>
              <div class="card-sub">Diunggah 24 Nov 2026 • 420 KB • 4 SKKNI terdeteksi</div>
            </div>
            <div class="item-card stack-xs" style="padding:12px;">
              <div style="font-size:12.5px; font-weight:600; color:var(--text-secondary);">CV_Afief_Sem5_2025.pdf</div>
              <div class="card-sub">Arsip • 18 Agu 2025</div>
            </div>
            <button type="button" class="btn btn-soft btn-sm btn-full" data-open-pemetaan-modal="true">↑ Perbarui CV / Pengalaman</button>
          </section>

          <section class="card stack-sm">
            <div>
              <div class="card-label">Aksesibilitas &amp; Tampilan</div>
              <div class="card-sub">Pastikan informasi status selalu mudah dibaca.</div>
            </div>
            <button type="button" class="session-row ${s.dualIndicators ? 'done' : ''}" data-toggle-setting="dualIndicators">
              <div style="display:flex; align-items:center; gap:10px;">
                <span class="check-box">${s.dualIndicators ? '✓' : ''}</span>
                <div>
                  <div style="font-size:12.5px; font-weight:700;">Indikator Status Ganda</div>
                  <div class="card-sub">Kombinasi warna + ikon + teks</div>
                </div>
              </div>
            </button>
            <div>
              <div class="field-label">Ukuran Teks</div>
              <div class="row-wrap">
                ${['Normal', 'Besar']
                  .map((sz) => `<button type="button" class="chip-btn ${s.textScale === sz ? 'selected' : ''}" data-set-textscale="${sz}">${sz}</button>`)
                  .join('')}
              </div>
            </div>
          </section>

          <section class="card stack-sm">
            <div class="card-label">Keamanan &amp; Sesi</div>
            <button type="button" class="btn btn-outline btn-sm btn-full" id="btn-change-pw">Ubah Kata Sandi</button>
            <button type="button" class="btn btn-danger btn-sm btn-full" id="btn-settings-logout">Keluar dari Akun (Logout)</button>
          </section>
        </aside>
      </div>
    </div>
  `;
}

// ================= NATIVE MODALS =================
function openPemetaanInputModal() {
  const dialog = document.getElementById('modal-pemetaan-input');
  const body = document.getElementById('modal-pemetaan-body');

  const draw = () => {
    body.innerHTML = `
      <div class="row-between">
        <div class="seg-tabs">
          <button type="button" class="seg-tab ${state.inputMode === 'manual' ? 'active' : ''}" data-m-mode="manual">Bahasa Santai</button>
          <button type="button" class="seg-tab ${state.inputMode === 'cv' ? 'active' : ''}" data-m-mode="cv">Upload CV (PDF)</button>
        </div>
        <span class="badge badge-brand">SKKNI &amp; ESCO</span>
      </div>

      ${
        state.inputMode === 'manual'
          ? `
        <div>
          <label class="field-label" for="m-exp-text">Ceritakan proyek, pengalaman kerja, atau aktivitasmu</label>
          <textarea id="m-exp-text" class="textarea">${state.rawExperience}</textarea>
        </div>
        <div class="row-wrap">
          <button type="button" class="chip-btn" data-m-phrase="pernah membuat laporan keuangan organisasi di Excel">+ Laporan Excel</button>
          <button type="button" class="chip-btn" data-m-phrase="terbiasa kolaborasi tim proyek pakai Git & GitHub">+ Git &amp; GitHub</button>
        </div>
      `
          : `
        <div style="padding:24px; border:1.5px dashed var(--brand-600); border-radius:14px; background:var(--brand-50); text-align:center;" class="stack-xs">
          <div style="font-weight:700; color:var(--brand-900);">CV_Afief_Amar_2026.pdf siap dipindai ulang</div>
          <div class="card-sub">PDF • 420 KB • Terdeteksi 4 proyek &amp; 2 organisasi</div>
        </div>
      `
      }

      ${
        state.analyzing
          ? `
        <div class="pipeline-box stack-xs">
          <div style="font-size:11px; font-weight:700; color:#FDB800;">PROSES PEMETAAN SEMANTIK</div>
          <div class="pipe-step ${state.analyzeStep >= 1 ? 'done' : ''}"><span>${state.analyzeStep >= 1 ? '✓' : '⟳'}</span><span>1. Ekstraksi frasa pengalaman dari input</span></div>
          <div class="pipe-step ${state.analyzeStep >= 2 ? 'done' : ''}"><span>${state.analyzeStep >= 2 ? '✓' : '⟳'}</span><span>2. Pencocokan makna dengan Sentence-BERT</span></div>
          <div class="pipe-step ${state.analyzeStep >= 3 ? 'done' : ''}"><span>${state.analyzeStep >= 3 ? '✓' : '⟳'}</span><span>3. Standarisasi SKKNI &amp; ESCO + tingkat keyakinan</span></div>
        </div>
      `
          : ''
      }

      <div class="row-between">
        <button type="button" class="btn btn-outline" data-close-dialog="modal-pemetaan-input">Tutup</button>
        <button type="button" class="btn btn-primary" id="btn-m-run-sbert" ${state.analyzing ? 'disabled' : ''}>
          ${state.analyzing ? 'Memetakan...' : 'Analisis & Petakan Kompetensi'}
        </button>
      </div>
    `;

    body.querySelectorAll('[data-m-mode]').forEach((b) =>
      b.addEventListener('click', () => {
        state.inputMode = b.dataset.mMode;
        draw();
      })
    );
    const ta = body.querySelector('#m-exp-text');
    if (ta) ta.addEventListener('input', (e) => (state.rawExperience = e.target.value));
    body.querySelectorAll('[data-m-phrase]').forEach((b) =>
      b.addEventListener('click', () => {
        if (!state.rawExperience.includes(b.dataset.mPhrase)) {
          state.rawExperience = `${state.rawExperience.trim().replace(/\.$/, '')}, dan ${b.dataset.mPhrase}.`;
          draw();
        }
      })
    );
    body.querySelector('#btn-m-run-sbert')?.addEventListener('click', () => {
      state.analyzing = true;
      state.analyzeStep = 1;
      draw();
      setTimeout(() => { state.analyzeStep = 2; draw(); }, 550);
      setTimeout(() => { state.analyzeStep = 3; draw(); }, 1100);
      setTimeout(() => {
        state.analyzing = false;
        dialog.close();
        showToast('✓ Pemetaan kompetensi SKKNI/ESCO diperbarui!');
        navigate('pemetaan');
      }, 1700);
    });
  };

  draw();
  dialog.showModal();
}

function openJobDetailModal(jobId) {
  state.selectedJobId = jobId;
  state.whatIfActive = { powerbi: false, abtesting: false };
  const dialog = document.getElementById('modal-job-detail');
  const body = document.getElementById('modal-job-body');

  const draw = () => {
    const job = state.jobs.find((j) => j.id === state.selectedJobId) || state.jobs[0];
    const simBoost = job.gaps.reduce((sum, g) => sum + (state.whatIfActive[g.key] ? g.boost : 0), 0);
    const effectiveScore = Math.min(99, job.baseMatch + simBoost);
    const isSim = simBoost > 0;

    body.innerHTML = `
      <div class="grid-2">
        <div class="stack-md">
          <div class="row-between" style="align-items:flex-start;">
            <div>
              <div class="row-wrap" style="margin-bottom:5px;">
                <span class="badge badge-brand">${job.type}</span>
                <span class="badge badge-neutral">Via ${job.portal}</span>
                ${job.applied ? `<span class="badge badge-success">✓ Sudah Dilamar</span>` : ''}
              </div>
              <h3 style="font-size:19px; color:var(--brand-900);">${job.title}</h3>
              <div class="card-sub">${job.company} • ${job.location} • <strong>${job.salary}</strong></div>
            </div>
          </div>

          <div style="padding:14px; border-radius:12px; background:var(--brand-50); border:1px solid var(--brand-100);" class="stack-sm">
            <div class="card-label" style="color:var(--brand-900);">Rincian Kecocokan (${job.baseMatch}%)</div>
            ${[
              ['Skill Inti SKKNI', job.breakdown.skkni, '#1E3993'],
              ['Kemiripan Makna Pengalaman', job.breakdown.sbert, '#15803D'],
              ['Bukti Karya (Proof-of-Work)', job.breakdown.pow, '#FDB800'],
            ]
              .map(
                ([lbl, val, col]) => `
              <div>
                <div class="row-between" style="font-size:12px; margin-bottom:4px;"><span>${lbl}</span><strong>${val}%</strong></div>
                <div class="bar-track"><div class="bar-fill" style="width:${val}%; background:${col};"></div></div>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="stack-xs">
            <div class="card-label">Eksplorasi Bukti Pencocokan Semantik (Klik syarat)</div>
            <div class="stack-xs">
              ${job.xaiPairs
                .map(
                  (p, idx) => `
                <button type="button" class="xai-req-btn ${state.selectedXaiIdx === idx ? 'active' : ''}" data-m-xai="${idx}">
                  <span style="font-size:12.5px; font-weight:700; color:var(--brand-900);">${p.req}</span>
                  <span class="badge badge-success">✓ ${p.sim}%</span>
                </button>
              `
                )
                .join('')}
            </div>
            ${(() => {
              const activePair = job.xaiPairs[state.selectedXaiIdx] || job.xaiPairs[0];
              return `
                <div class="item-card stack-xs" style="padding:12px; background:var(--brand-50); border-color:var(--brand-100);">
                  <div style="font-size:12px;"><strong>Dijawab oleh pengalamanmu:</strong> ${activePair.user}</div>
                  <div style="font-size:12px; color:var(--brand-700);"><strong>Analisis SBERT (${activePair.sim}%):</strong> ${activePair.note}</div>
                </div>
              `;
            })()}
          </div>

          <div class="row-wrap">
            <button type="button" class="btn btn-primary" id="btn-m-lamar">${job.applied ? '✓ Sudah Dilamar' : `Lamar di ${job.portal} ↗`}</button>
            <button type="button" class="btn btn-soft" id="btn-m-tostudy">+ Rencana Belajar</button>
          </div>
        </div>

        <!-- Right: Live What-If Simulator -->
        <div class="card ${isSim ? 'card-accent-border' : ''} stack-md" style="background:var(--bg-canvas);">
          <div class="row-between">
            <div>
              <div class="card-label" style="color:var(--brand-900);">Simulasi What-If</div>
              <div class="card-sub">Centang skill untuk lihat proyeksi skor</div>
            </div>
            ${isSim ? `<button type="button" class="btn btn-outline btn-sm" id="btn-m-reset-sim">Reset</button>` : ''}
          </div>

          <div style="padding:18px; border-radius:14px; background:${isSim ? 'var(--success-bg)' : '#FFFFFF'}; border:1px solid ${isSim ? 'var(--success-fg)' : 'var(--border)'}; text-align:center;">
            <div style="font-size:11px; font-weight:700; color:${isSim ? 'var(--success-fg)' : 'var(--text-secondary)'}; text-transform:uppercase;">
              ${isSim ? 'Proyeksi Simulasi Aktif' : 'Skor Kecocokan Saat Ini'}
            </div>
            <div style="font-size:42px; font-weight:800; color:${isSim ? 'var(--success-fg)' : 'var(--brand-900)'}; line-height:1.1; margin:4px 0;">
              ${effectiveScore}%
            </div>
            <div style="font-size:12px; font-weight:600; color:${isSim ? 'var(--success-fg)' : 'var(--text-secondary)'};">
              ${isSim ? `Naik +${simBoost}% dari ${job.baseMatch}% — masuk Top 15% kandidat!` : 'Aktifkan skill di bawah untuk simulasi.'}
            </div>
          </div>

          <div class="stack-xs">
            ${job.gaps
              .map((g) => {
                const on = !!state.whatIfActive[g.key];
                return `
                  <button type="button" class="whatif-row ${on ? 'active' : ''}" data-m-whatif="${g.key}">
                    <div style="display:flex; align-items:center; gap:10px;">
                      <span class="check-box">${on ? '✓' : ''}</span>
                      <div>
                        <div style="font-size:12.5px; font-weight:700;">${g.name}</div>
                        <div class="card-sub">Estimasi ±${g.hours} jam</div>
                      </div>
                    </div>
                    <span class="badge ${on ? 'badge-success' : 'badge-brand'}">+${g.boost}%</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          <button type="button" class="btn btn-accent btn-full" id="btn-m-plan-gap">
            ${isSim ? 'Buat Rencana Belajar Sekarang →' : 'Lihat Peta Skill Gap →'}
          </button>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-m-whatif]').forEach((b) =>
      b.addEventListener('click', () => {
        state.whatIfActive[b.dataset.mWhatif] = !state.whatIfActive[b.dataset.mWhatif];
        draw();
      })
    );
    body.querySelectorAll('[data-m-xai]').forEach((b) =>
      b.addEventListener('click', () => {
        state.selectedXaiIdx = Number(b.dataset.mXai);
        draw();
      })
    );
    body.querySelector('#btn-m-reset-sim')?.addEventListener('click', () => {
      state.whatIfActive = { powerbi: false, abtesting: false };
      draw();
    });
    body.querySelector('#btn-m-plan-gap')?.addEventListener('click', () => {
      dialog.close();
      navigate('skillgap');
    });
    body.querySelector('#btn-m-tostudy')?.addEventListener('click', () => {
      dialog.close();
      navigate('skillgap');
    });
    body.querySelector('#btn-m-lamar')?.addEventListener('click', () => {
      dialog.close();
      openLamarDialog(job);
    });
  };

  draw();
  dialog.showModal();
}

function openTambahProyekModal(prefillDraft = null) {
  if (prefillDraft) {
    state.portfolioForm.title = prefillDraft.title;
    state.portfolioForm.rawNote = prefillDraft.rawNote;
    state.portfolioForm.starGenerated = false;
  }
  const dialog = document.getElementById('modal-tambah-proyek');
  const body = document.getElementById('modal-proyek-body');

  const draw = () => {
    const pf = state.portfolioForm;
    const check = verifyPortfolioInput(pf.link, pf.rawNote, pf.starGenerated);
    const boxCls = check.allPass ? 'pass' : !check.linkValid ? 'fail' : 'warn';

    body.innerHTML = `
      <div class="stack-sm">
        <div>
          <label class="field-label" for="mp-title">Judul Proyek</label>
          <input id="mp-title" class="input" value="${pf.title}" />
        </div>
        <div>
          <label class="field-label" for="mp-link">Tautan Bukti Publik (GitHub / Drive / Figma / Kaggle)</label>
          <input id="mp-link" class="input" value="${pf.link}" placeholder="Contoh: github.com/username/nama-repo" />
        </div>
        <div>
          <label class="field-label" for="mp-raw">Cerita Singkat Proyek (Bahasa Bebas)</label>
          <textarea id="mp-raw" class="textarea" style="min-height:74px;">${pf.rawNote}</textarea>
        </div>
      </div>

      <button type="button" class="btn btn-soft btn-full" id="btn-mp-star">✨ Bantu Rapikan ke Format STAR Standar Industri</button>

      ${
        pf.starGenerated
          ? `
        <div class="star-diff">
          <div class="star-before">
            <div style="font-size:10.5px; font-weight:800; margin-bottom:4px;">SEBELUM</div>
            "${pf.rawNote}"
          </div>
          <div class="star-after stack-xs">
            <div style="font-size:10.5px; font-weight:800; color:var(--brand-700);">SESUDAH (FORMAT STAR)</div>
            <div><strong>Konteks:</strong> ${pf.star.konteks}</div>
            <div><strong>Peran:</strong> ${pf.star.peran}</div>
            <div><strong>Hasil:</strong> ${pf.star.hasil}</div>
          </div>
        </div>
      `
          : ''
      }

      <!-- LIVE TRANSPARENT AI VERIFIER (Checks empty/invalid links in real time!) -->
      <div class="verify-box ${boxCls}">
        <div class="row-between">
          <strong style="color:${check.allPass ? 'var(--success-fg)' : !check.linkValid ? 'var(--error-fg)' : 'var(--warning-fg)'};">
            ${check.allPass ? '🛡 Lolos Verifikasi Transparan AI' : !check.linkValid ? '✕ Verifikasi Tautan Gagal (Coba isi link GitHub/Figma/Drive)' : '⚠ Hampir Lolos Verifikasi'}
          </strong>
          <span class="badge ${check.allPass ? 'badge-success' : 'badge-warning'}">${check.allPass ? 'Siap Terverifikasi' : 'Status: Draf'}</span>
        </div>
        <div class="verify-line"><span>${check.linkValid ? '✓' : '✕'}</span><span>${check.linkMsg}</span></div>
        <div class="verify-line"><span>${check.starValid ? '✓' : '⚠'}</span><span>${check.starMsg}</span></div>
        <div class="verify-line"><span>✓</span><span>Kompetensi SKKNI terdeteksi: <strong>${check.detectedSkills.join(', ')}</strong></span></div>
      </div>

      <div class="row-between">
        <button type="button" class="btn btn-outline" data-close-dialog="modal-tambah-proyek">Batal</button>
        <button type="button" class="btn ${check.allPass ? 'btn-primary' : 'btn-accent'}" id="btn-mp-save">
          ${check.allPass ? 'Verifikasi & Simpan ke Portofolio ✓' : 'Simpan Sebagai Draf (Belum Terverifikasi)'}
        </button>
      </div>
    `;

    body.querySelector('#mp-title')?.addEventListener('input', (e) => (state.portfolioForm.title = e.target.value));
    body.querySelector('#mp-link')?.addEventListener('input', (e) => {
      state.portfolioForm.link = e.target.value;
      // Live update verifier box without losing focus
      const liveCheck = verifyPortfolioInput(state.portfolioForm.link, state.portfolioForm.rawNote, state.portfolioForm.starGenerated);
      const vb = body.querySelector('.verify-box');
      const sb = body.querySelector('#btn-mp-save');
      if (vb) {
        vb.className = `verify-box ${liveCheck.allPass ? 'pass' : !liveCheck.linkValid ? 'fail' : 'warn'}`;
        vb.innerHTML = `
          <div class="row-between">
            <strong style="color:${liveCheck.allPass ? 'var(--success-fg)' : !liveCheck.linkValid ? 'var(--error-fg)' : 'var(--warning-fg)'};">
              ${liveCheck.allPass ? '🛡 Lolos Verifikasi Transparan AI' : !liveCheck.linkValid ? '✕ Verifikasi Tautan Gagal (Link kosong / bukan domain bukti)' : '⚠ Hampir Lolos Verifikasi'}
            </strong>
            <span class="badge ${liveCheck.allPass ? 'badge-success' : 'badge-warning'}">${liveCheck.allPass ? 'Siap Terverifikasi' : 'Status: Draf'}</span>
          </div>
          <div class="verify-line"><span>${liveCheck.linkValid ? '✓' : '✕'}</span><span>${liveCheck.linkMsg}</span></div>
          <div class="verify-line"><span>${liveCheck.starValid ? '✓' : '⚠'}</span><span>${liveCheck.starMsg}</span></div>
          <div class="verify-line"><span>✓</span><span>Kompetensi SKKNI terdeteksi: <strong>${liveCheck.detectedSkills.join(', ')}</strong></span></div>
        `;
      }
      if (sb) {
        sb.className = `btn ${liveCheck.allPass ? 'btn-primary' : 'btn-accent'}`;
        sb.textContent = liveCheck.allPass ? 'Verifikasi & Simpan ke Portofolio ✓' : 'Simpan Sebagai Draf (Belum Terverifikasi)';
      }
    });
    body.querySelector('#mp-raw')?.addEventListener('input', (e) => (state.portfolioForm.rawNote = e.target.value));
    body.querySelector('#btn-mp-star')?.addEventListener('click', () => {
      state.portfolioForm.starGenerated = true;
      draw();
    });
    body.querySelector('#btn-mp-save')?.addEventListener('click', () => {
      const finalCheck = verifyPortfolioInput(state.portfolioForm.link, state.portfolioForm.rawNote, state.portfolioForm.starGenerated);
      state.projects.unshift({
        id: 'p' + (state.projects.length + 1),
        title: state.portfolioForm.title || 'Proyek Baru',
        meta: 'Bukti Karya • Des 2026',
        link: state.portfolioForm.link.trim(),
        verified: finalCheck.allPass,
        verifyLog: [finalCheck.linkMsg, finalCheck.starMsg],
        impact: state.portfolioForm.starGenerated ? state.portfolioForm.star.hasil : state.portfolioForm.rawNote,
        skills: finalCheck.detectedSkills,
      });
      if (prefillDraft) state.cvDrafts = state.cvDrafts.filter((d) => d.id !== prefillDraft.id);
      state.portfolioForm.starGenerated = false;
      dialog.close();
      showToast(
        finalCheck.allPass
          ? '✓ Proyek terverifikasi AI & ditambahkan ke Portofolio!'
          : '⚠ Proyek disimpan sebagai Draf (lengkapi tautan bukti agar terverifikasi).'
      );
      navigate('portofolio');
    });
  };

  draw();
  dialog.showModal();
}

function openKoreksiDialog(mappingId) {
  const m = state.mappings.find((item) => item.id === mappingId);
  if (!m) return;
  const dialog = document.getElementById('modal-koreksi');
  const body = document.getElementById('modal-koreksi-body');

  body.innerHTML = `
    <div style="padding:12px 14px; border-radius:10px; background:var(--bg-canvas); border:1px solid var(--border);">
      <div class="card-sub">Kalimat aslimu:</div>
      <div style="font-size:14px; font-weight:700; margin-top:2px;">${m.quote}</div>
    </div>
    <div class="stack-xs">
      <div class="field-label" style="margin:0;">Pilih standar SKKNI / ESCO yang paling tepat:</div>
      ${m.alternatives
        .map(
          (alt, i) => `
        <label class="radio-option">
          <input type="radio" name="kor-std" value="${alt}" ${alt === m.standard ? 'checked' : ''} style="margin-top:3px;" />
          <div>
            <div style="font-size:13px; font-weight:700;">${alt}</div>
            <div class="card-sub">${i === 0 ? `Rekomendasi Utama (${m.confidence}%)` : `Alternatif ${m.taxonomy}`}</div>
          </div>
        </label>
      `
        )
        .join('')}
    </div>
    <div>
      <div class="field-label">Level penguasaanmu:</div>
      <div class="row-wrap">
        ${['Dasar', 'Menengah', 'Mahir']
          .map(
            (lvl) => `<label class="chip-btn ${m.level === lvl ? 'selected' : ''}"><input type="radio" name="kor-lvl" value="${lvl}" ${m.level === lvl ? 'checked' : ''} style="display:none;" />${lvl}</label>`
          )
          .join('')}
      </div>
    </div>
    <div class="row-between" style="padding-top:6px;">
      <button type="button" class="btn btn-danger btn-sm" id="btn-delete-mapping">Hapus</button>
      <div class="row-wrap">
        <button type="button" class="btn btn-outline btn-sm" data-close-dialog="modal-koreksi">Batal</button>
        <button type="button" class="btn btn-primary btn-sm" id="btn-save-mapping" autofocus>Simpan Koreksi ✓</button>
      </div>
    </div>
  `;

  body.querySelectorAll('input[name="kor-lvl"]').forEach((inp) => {
    inp.addEventListener('change', () => {
      body.querySelectorAll('input[name="kor-lvl"]').forEach((r) => r.parentElement.classList.toggle('selected', r.checked));
    });
  });

  body.querySelector('#btn-save-mapping').onclick = () => {
    m.standard = body.querySelector('input[name="kor-std"]:checked')?.value || m.standard;
    m.level = body.querySelector('input[name="kor-lvl"]:checked')?.value || m.level;
    m.status = 'edited';
    dialog.close();
    showToast('✓ Koreksi kompetensi disimpan.');
    render();
  };

  body.querySelector('#btn-delete-mapping').onclick = () => {
    state.mappings = state.mappings.filter((item) => item.id !== mappingId);
    dialog.close();
    showToast('Kompetensi dihapus dari profil.');
    render();
  };

  dialog.showModal();
}

function openLamarDialog(job) {
  const dialog = document.getElementById('modal-lamar');
  const body = document.getElementById('modal-lamar-body');
  body.innerHTML = `
    <div class="item-card stack-xs">
      <div class="row-between">
        <span class="badge badge-navy">${job.portal}</span>
        <span class="badge badge-success">✓ Tautan Resmi</span>
      </div>
      <div style="font-weight:700; font-size:15px; color:var(--brand-900);">${job.title} — ${job.company}</div>
      <div class="card-sub">Lampiran: CV_Afief_Amar_2026.pdf + ${state.projects.length} Bukti Karya</div>
    </div>
    <div class="row-between">
      <button type="button" class="btn btn-outline btn-sm" data-close-dialog="modal-lamar">Simpan Dulu</button>
      <button type="button" class="btn btn-primary btn-sm" id="btn-confirm-apply" autofocus>Catat Sudah Dilamar ✓</button>
    </div>
  `;
  body.querySelector('#btn-confirm-apply').onclick = () => {
    job.applied = true;
    dialog.close();
    showToast(`✓ Lamaran ${job.title} tercatat di Lamaran Saya!`);
    render();
  };
  dialog.showModal();
}

function openQrDialog(projectId) {
  const p = state.projects.find((item) => item.id === projectId);
  if (!p) return;
  const dialog = document.getElementById('modal-qr');
  const body = document.getElementById('modal-qr-body');
  const shareUrl = `kariantara.id/karya/afief/${p.id}`;
  body.innerHTML = `
    <div class="pow-card-visual">
      <div class="row-between" style="align-items:center;">
        <div class="stack-xs">
          <span style="font-size:10px; font-weight:700; opacity:0.85;">KARIANTARA VERIFIED PROOF-OF-WORK</span>
          <div style="font-size:16px; font-weight:800;">${p.title}</div>
          <div style="font-size:12px; opacity:0.9;">Afief Amar • ${p.skills.join(' • ')}</div>
        </div>
        <div style="width:64px; height:64px; background:#fff; border-radius:10px; display:grid; place-items:center; color:#0B1F5C; font-size:10px; font-weight:800; text-align:center;">QR<br/>CODE</div>
      </div>
    </div>
    <div class="row-between" style="padding:10px 12px; border-radius:10px; background:var(--bg-canvas); border:1px solid var(--border);">
      <code style="font-size:12.5px; color:var(--brand-700);">${shareUrl}</code>
      <button type="button" class="btn btn-primary btn-sm" id="btn-copy-qr" autofocus>Salin Tautan</button>
    </div>
  `;
  body.querySelector('#btn-copy-qr').onclick = () => {
    navigator.clipboard?.writeText(`https://${shareUrl}`).catch(() => {});
    dialog.close();
    showToast('✓ Tautan kartu bukti karya disalin.');
  };
  dialog.showModal();
}

function openMiniProjectModal(skillKey) {
  const skill = state.skillDetails.find((s) => s.key === skillKey) || state.skillDetails[0];
  const dialog = document.getElementById('modal-miniproject');
  const body = document.getElementById('modal-mp-body');

  const draw = () => {
    const mp = skill.miniProject;
    const doneCnt = mp.steps.filter((st) => st.done).length;
    body.innerHTML = `
      <div class="item-card stack-xs" style="background:var(--brand-50); border-color:var(--brand-100);">
        <div class="row-between">
          <span class="badge badge-brand">Tutup Gap: ${skill.name.split(' (')[0]}</span>
          <span class="badge badge-success">${doneCnt}/${mp.steps.length} Langkah Selesai</span>
        </div>
        <h3 style="font-size:17px; color:var(--brand-900); margin-top:4px;">${mp.title}</h3>
        <p class="card-sub" style="color:var(--text-primary);">${mp.desc}</p>
        <div class="row-between" style="margin-top:8px; padding:10px 12px; border-radius:10px; background:#FFFFFF; border:1px solid var(--border);">
          <div>
            <div style="font-size:12.5px; font-weight:700; color:var(--brand-900);">📄 ${mp.dataset}</div>
            <div class="card-sub">Dataset sampel siap pakai untuk latihan &amp; portofolio</div>
          </div>
          <button type="button" class="btn btn-soft btn-sm" id="btn-dl-dataset">Unduh ↓</button>
        </div>
      </div>

      <div class="stack-xs">
        <div class="card-label">3 Langkah Pengerjaan (Klik untuk menandai selesai)</div>
        ${mp.steps
          .map(
            (st, idx) => `
          <button type="button" class="session-row ${st.done ? 'done' : ''}" data-mp-step="${st.id}">
            <div style="display:flex; align-items:center; gap:10px;">
              <span class="check-box">${st.done ? '✓' : ''}</span>
              <span style="font-size:13px; font-weight:600;">${idx + 1}. ${st.text}</span>
            </div>
            <span class="badge ${st.done ? 'badge-success' : 'badge-neutral'}">${st.done ? 'Selesai' : 'Kerjakan'}</span>
          </button>
        `
          )
          .join('')}
      </div>

      <div class="row-between">
        <button type="button" class="btn btn-outline" data-close-dialog="modal-miniproject">Tutup</button>
        <button type="button" class="btn btn-accent" id="btn-claim-mp">✨ Klaim &amp; Unggah ke Portofolio (STAR AI) →</button>
      </div>
    `;

    body.querySelector('#btn-dl-dataset')?.addEventListener('click', () => showToast(`↓ Mengunduh ${mp.dataset}...`));
    body.querySelectorAll('[data-mp-step]').forEach((b) =>
      b.addEventListener('click', () => {
        const st = mp.steps.find((item) => item.id === b.dataset.mpStep);
        if (st) { st.done = !st.done; draw(); render(); }
      })
    );
    body.querySelector('#btn-claim-mp')?.addEventListener('click', () => {
      dialog.close();
      openTambahProyekModal({
        id: 'mp-claim',
        title: mp.title,
        rawNote: `${mp.desc} Menggunakan dataset ${mp.dataset}.`,
      });
    });
  };

  draw();
  dialog.showModal();
}

function openSessionModal(sessionId) {
  const s = state.microSessions.find((item) => item.id === sessionId);
  if (!s) return;
  const dialog = document.getElementById('modal-session');
  const body = document.getElementById('modal-sess-body');

  body.innerHTML = `
    <div class="row-between">
      <span class="badge badge-brand">${s.day} • ${s.duration}</span>
      <span class="badge ${s.done ? 'badge-success' : 'badge-warning'}">${s.done ? '✓ Selesai' : 'Belum Selesai'}</span>
    </div>
    <h3 style="font-size:17px; color:var(--brand-900);">${s.title}</h3>
    <div class="item-card stack-xs" style="background:var(--brand-50); border-color:var(--brand-100);">
      <div class="card-label" style="color:var(--brand-900);">Ringkasan Poin Kunci</div>
      ${s.points.map((pt, i) => `<div style="font-size:12.5px; color:var(--text-primary);"><strong>${i + 1}.</strong> ${pt}</div>`).join('')}
    </div>
    <div class="row-between">
      <button type="button" class="btn btn-outline" data-close-dialog="modal-session">Tutup</button>
      <button type="button" class="btn btn-primary" id="btn-sess-done" autofocus>
        ${s.done ? 'Tandai Belum Selesai' : 'Tandai Selesai (+2 Poin Kesiapan) ✓'}
      </button>
    </div>
  `;

  body.querySelector('#btn-sess-done').onclick = () => {
    s.done = !s.done;
    dialog.close();
    showToast(s.done ? `✓ Sesi "${s.title}" selesai! Skor kesiapan kerja naik.` : 'Status sesi diperbarui.');
    render();
  };
  dialog.showModal();
}

function openScheduleModal() {
  const dialog = document.getElementById('modal-schedule');
  const body = document.getElementById('modal-sch-body');

  const draw = () => {
    body.innerHTML = `
      <div>
        <div class="field-label">Pilih Hari Belajar Aktif (Mingguan)</div>
        <div class="row-wrap">
          ${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
            .map((d) => `<button type="button" class="chip-btn ${state.schedulePrefs.days.includes(d) ? 'selected' : ''}" data-sch-day="${d}">${d}</button>`)
            .join('')}
        </div>
      </div>
      <div>
        <div class="field-label">Durasi per Sesi Mikro</div>
        <div class="row-wrap">
          ${['20 mnt', '30 mnt', '45 mnt']
            .map((dur) => `<button type="button" class="chip-btn ${state.schedulePrefs.duration === dur ? 'selected' : ''}" data-sch-dur="${dur}">${dur}</button>`)
            .join('')}
        </div>
      </div>
      <div style="padding:12px 14px; border-radius:12px; background:var(--brand-50); border:1px solid var(--brand-100); font-size:12.5px; color:var(--brand-900);">
        <strong>Estimasi otomatis:</strong> ${state.schedulePrefs.days.length} sesi/minggu × ${state.schedulePrefs.duration} → Gap Power BI tertutup dalam ~2 minggu.
      </div>
      <div class="row-between">
        <button type="button" class="btn btn-outline" data-close-dialog="modal-schedule">Batal</button>
        <button type="button" class="btn btn-primary" id="btn-save-sch" autofocus>Simpan Jadwal ✓</button>
      </div>
    `;
    body.querySelectorAll('[data-sch-day]').forEach((b) =>
      b.addEventListener('click', () => {
        const d = b.dataset.schDay;
        if (state.schedulePrefs.days.includes(d)) state.schedulePrefs.days = state.schedulePrefs.days.filter((x) => x !== d);
        else state.schedulePrefs.days.push(d);
        draw();
      })
    );
    body.querySelectorAll('[data-sch-dur]').forEach((b) =>
      b.addEventListener('click', () => {
        state.schedulePrefs.duration = b.dataset.schDur;
        draw();
      })
    );
    body.querySelector('#btn-save-sch')?.addEventListener('click', () => {
      dialog.close();
      showToast(`✓ Jadwal belajar mikro diperbarui (${state.schedulePrefs.days.length} hari/minggu).`);
      render();
    });
  };

  draw();
  dialog.showModal();
}

function openSettingsDialog() {
  closeTopbarDropdowns();
  const dialog = document.getElementById('modal-settings');
  const body = document.getElementById('modal-settings-body');
  body.innerHTML = `
    <div class="stack-sm">
      <div>
        <label class="field-label" for="set-role">Target Posisi Utama</label>
        <input id="set-role" class="input" value="${state.settings.targetRole}" />
      </div>
      <div>
        <label class="field-label" for="set-mode">Preferensi Lokasi Kerja</label>
        <input id="set-mode" class="input" value="${state.settings.workMode}" />
      </div>
      <label class="radio-option">
        <input type="checkbox" id="set-rem" ${state.settings.weeklyReminder ? 'checked' : ''} style="margin-top:3px;" />
        <div>
          <div style="font-size:13px; font-weight:700;">Pengingat Sesi Belajar Mikro</div>
          <div class="card-sub">Kirim notifikasi 20 menit sebelum jadwal belajar di sela kesibukanmu.</div>
        </div>
      </label>
    </div>
    <div class="row-between">
      <button type="button" class="btn btn-outline" data-close-dialog="modal-settings">Batal</button>
      <button type="button" class="btn btn-primary" id="btn-save-settings" autofocus>Simpan Pengaturan</button>
    </div>
  `;
  body.querySelector('#btn-save-settings').onclick = () => {
    state.settings.targetRole = body.querySelector('#set-role').value || state.settings.targetRole;
    state.settings.workMode = body.querySelector('#set-mode').value || state.settings.workMode;
    state.settings.weeklyReminder = body.querySelector('#set-rem').checked;
    dialog.close();
    showToast('✓ Pengaturan akun & preferensi karier disimpan.');
    render();
  };
  dialog.showModal();
}

// ================= KARA COPILOT DRAWER & SMART COMMAND BAR =================
const VIEW_LABELS = {
  beranda: 'Beranda',
  pemetaan: 'Pemetaan Skill',
  lowongan: 'Lowongan',
  skillgap: 'Skill Gap',
  portofolio: 'Portofolio',
  settings: 'Pengaturan',
};

function getContextPrompts() {
  const { total } = getScoreBreakdown();
  if (state.view === 'pemetaan') {
    return [
      'Kenapa Machine Learning cuma 74%?',
      'Cara kerja SBERT memetakan CV',
      'Koreksi skill yang perlu ditinjau',
    ];
  }
  if (state.view === 'lowongan') {
    return [
      'Lowongan terbaik tanpa Power BI',
      'Simulasikan What-If ke 86%',
      'Kenapa PT Nusantara Digital 78%?',
    ];
  }
  if (state.view === 'skillgap') {
    return [
      'Skill mana paling cepat naikkan skor?',
      'Jadwalkan sesi Power BI minggu ini',
      'Buka panduan mini-proyek ritel',
    ];
  }
  if (state.view === 'portofolio') {
    return [
      'Bagaimana AI memverifikasi link karya?',
      'Ubah catatan proyek jadi format STAR',
      'Cek draf proyek dari CV',
    ];
  }
  return [
    `Kenapa skor kesiapan saya ${total}%?`,
    'Simulasikan dampak tutup gap Power BI',
    'Lowongan terbaik tanpa Power BI',
  ];
}

function buildKaraResponse(rawQuery) {
  const q = (rawQuery || '').toLowerCase();
  const { total, skkni, pow, misi } = getScoreBreakdown();

  if (q.includes('74') || q.includes('machine') || q.includes('koreksi') || q.includes('tinjau')) {
    return {
      trace: [
        '1. Memeriksa frasa "paham dasar machine learning" di CV',
        '2. Cosine similarity SBERT ke ESCO-ML-07 = 0.74 (ambang tinjau < 0.80)',
        '3. Menyiapkan opsi koreksi Human-in-the-Loop',
      ],
      text: 'Frasa "paham dasar machine learning" bersifat umum tanpa nama algoritma atau proyek spesifik, sehingga keyakinannya 74% dan ditandai kuning agar kamu bisa mengoreksi atau mengonfirmasinya sendiri.',
      card: {
        title: 'ESCO-ML-07 • Perlu Ditinjau',
        metric: '74% Keyakinan',
        detail: 'Alternatif: Data Preprocessing & Feature Engineering atau Supervised ML Fundamentals.',
      },
      actions: [
        { label: '✎ Buka Modal Koreksi ML', kind: 'koreksi', target: 'm4' },
        { label: 'Lihat Jembatan Semantik', kind: 'nav', target: 'pemetaan' },
      ],
      source: 'Sumber: ESCO + SBERT · Kontrol penuh di pengguna',
    };
  }

  if (q.includes('tanpa power bi') || q.includes('alternatif') || (q.includes('lowongan') && q.includes('tanpa'))) {
    return {
      trace: [
        '1. Memfilter 6 lowongan aktif berdasarkan profil SKKNI-mu',
        '2. Mengeliminasi lowongan dengan gap wajib Power BI',
        '3. Menemukan 1 kecocokan terbaik berbasis SQL & BI Dasar',
      ],
      text: 'Jika belum menguasai Power BI, peluang terdekatmu ada di Product Analyst Intern (PT Bank Digital Nusantara) yang lebih menekankan SQL & dashboard produk, dengan gap utama di A/B Testing (+11%).',
      card: {
        title: 'Product Analyst Intern • PT Bank Digital Nusantara',
        metric: '66% → 77% (+11%)',
        detail: 'Cocok: SQL & BI Dashboard · Gap: A/B Testing (8 jam belajar mikro).',
      },
      actions: [
        { label: 'Buka Detail & What-If ⚡', kind: 'job', target: 'job4' },
        { label: 'Lihat Semua Lowongan', kind: 'nav', target: 'lowongan' },
      ],
      source: 'Sumber: Semantic Job Matching · 6 lowongan terindeks',
    };
  }

  if (q.includes('simulasi') || q.includes('power bi') || q.includes('86') || q.includes('dampak') || q.includes('cepat')) {
    return {
      trace: [
        '1. Membandingkan bobot 4 skill gap pada 3 lowongan teratas',
        '2. Power BI (DAX & KPI) muncul di 3/3 rekomendasi utama',
        '3. Menghitung proyeksi kenaikan skor (+8% kesiapan & +8% match)',
      ],
      text: 'Menutup gap Power BI (estimasi ±12 jam belajar mikro) adalah langkah berdampak tertinggi: skor kesiapanmu naik ke ' + Math.min(98, total + 8) + '% dan kecocokan Junior Data Analyst Intern melonjak dari 78% → 86%.',
      card: {
        title: 'Simulasi Dampak: Power BI (DAX & KPI)',
        metric: `${total}% → ${Math.min(98, total + 8)}% (+8%)`,
        detail: 'Berlaku langsung pada Beranda & 3 lowongan rekomendasi teratas.',
      },
      actions: [
        { label: state.berandaSimPowerBI ? 'Reset Pratinjau Beranda' : '✦ Aktifkan Pratinjau di Beranda', kind: 'sim' },
        { label: 'Buka What-If Lowongan ⚡', kind: 'job', target: 'job1' },
      ],
      source: 'Sumber: What-If Simulator · SKKNI-DA-02',
    };
  }

  if (q.includes('verif') || q.includes('star') || q.includes('portofolio') || q.includes('link') || q.includes('draf')) {
    return {
      trace: [
        '1. Memeriksa aturan Anti-Empty-Link Verifier',
        '2. Validasi domain bukti (GitHub/Figma/Drive/Kaggle) + metrik STAR',
        '3. Menemukan 2 draf otomatis dari CV_Afief_Amar_2026.pdf',
      ],
      text: 'Kariantara menolak tautan kosong/tidak valid sebagai "Draf — Belum Terverifikasi". Proyek mendapat lencana Terverifikasi hanya jika tautan bukti valid dan struktur STAR mencantumkan angka dampak terukur.',
      card: {
        title: 'Status Proof-of-Work Saat Ini',
        metric: `${state.projects.length} Terverifikasi • ${state.cvDrafts.length} Draf CV`,
        detail: 'Coba uji link kosong vs link GitHub langsung di modal STAR AI.',
      },
      actions: [
        { label: '✨ Buka STAR AI & Verifier', kind: 'addproj' },
        { label: 'Buka Portofolio', kind: 'nav', target: 'portofolio' },
      ],
      source: 'Sumber: Proof-of-Work Verifier · Format STAR',
    };
  }

  if (q.includes('sbert') || q.includes('semantik') || q.includes('nusantara') || q.includes('78')) {
    return {
      trace: [
        '1. Menyandikan kalimat pengalaman CV dengan Sentence-BERT',
        '2. Menghitung cosine similarity terhadap standar SKKNI & ESCO',
        '3. Menghasilkan pasangan bukti transparan (91% & 94%)',
      ],
      text: 'Sentence-BERT mencocokkan makna kontekstual, bukan sekadar kata kunci persis. Frasa "visualisasi dashboard penjualan" cocok 91% dengan syarat "Menyusun BI & Reporting KPI bisnis" di PT Nusantara Digital.',
      card: {
        title: 'Pasangan Semantik Tertinggi',
        metric: '94% & 91% Cosine Match',
        detail: 'Python & SQL (94%) · BI & Dashboard (91%) · Gap: Power BI (−8%).',
      },
      actions: [
        { label: 'Inspeksi XAI Lowongan ⚡', kind: 'job', target: 'job1' },
        { label: 'Buka Jembatan Semantik', kind: 'nav', target: 'pemetaan' },
      ],
      source: 'Sumber: Sentence-BERT + SKKNI/ESCO',
    };
  }

  if (q.includes('jadwal') || q.includes('mini-proyek') || q.includes('mini proyek')) {
    return {
      trace: [
        '1. Mengecek jadwal belajar mikro minggu ini',
        '2. Sesi tersisa: DAX & Visualisasi KPI (20 mnt) + Mini-Proyek Ritel (45 mnt)',
      ],
      text: 'Kamu sudah menyelesaikan 2 sesi minggu ini. Lanjutkan sesi 20 menit hari ini atau kerjakan Mini-Proyek Dashboard Ritel agar bisa langsung diklaim menjadi bukti karya terverifikasi.',
      card: {
        title: 'Rekomendasi Sesi Berikutnya',
        metric: '20 mnt • Sesi Mikro',
        detail: 'DAX & Visualisasi KPI Penjualan → Mini-Proyek retail_transactions_2026.csv.',
      },
      actions: [
        { label: 'Buka Mini-Proyek Ritel', kind: 'miniproj', target: 'powerbi' },
        { label: 'Atur Jadwal Belajar', kind: 'schedule' },
      ],
      source: 'Sumber: Micro-Learning Planner',
    };
  }

  return {
    trace: [
      `1. Membaca konteks aktif: ${VIEW_LABELS[state.view] || 'Beranda'}`,
      `2. Menghitung 3 pilar: SKKNI (${skkni}/50), Karya (${pow}/35), Misi (${misi}/15)`,
      '3. Menyusun langkah paling berdampak untuk Afief',
    ],
    text: `Skor kesiapan kerjamu saat ini ${total}% — dihitung transparan dari kompetensi SKKNI (${skkni}/50), bukti karya terverifikasi (${pow}/35), dan misi belajar mikro (${misi}/15). Langkah tercepat menaikkan skor adalah menutup gap Power BI (+8%).`,
    card: {
      title: 'Rincian Transparan Skor Kesiapan',
      metric: `${total}% Total`,
      detail: `SKKNI ${skkni}/50 · Bukti Karya ${pow}/35 · Misi Belajar ${misi}/15.`,
    },
    actions: [
      { label: state.berandaSimPowerBI ? 'Reset Pratinjau Beranda' : '✦ Pratinjau Naik ke ' + Math.min(98, total + 8) + '%', kind: 'sim' },
      { label: 'Tinjau 1 Skill Kuning (74%)', kind: 'koreksi', target: 'm4' },
    ],
    source: 'Sumber: Glass-Box Readiness Formula · Dapat diaudit',
  };
}

function executeKaraAction(action) {
  if (!action) return;
  if (action.kind === 'nav') {
    closeKaraDrawer();
    navigate(action.target);
  } else if (action.kind === 'sim') {
    state.berandaSimPowerBI = !state.berandaSimPowerBI;
    closeKaraDrawer();
    if (state.view !== 'beranda') navigate('beranda');
    else render();
    showToast(state.berandaSimPowerBI ? '✦ Pratinjau simulasi AI aktif (+8% Power BI).' : 'Pratinjau simulasi direset.');
  } else if (action.kind === 'job') {
    closeKaraDrawer();
    openJobDetailModal(action.target);
  } else if (action.kind === 'koreksi') {
    closeKaraDrawer();
    openKoreksiDialog(action.target);
  } else if (action.kind === 'addproj') {
    closeKaraDrawer();
    openTambahProyekModal();
  } else if (action.kind === 'miniproj') {
    closeKaraDrawer();
    openMiniProjectModal(action.target || 'powerbi');
  } else if (action.kind === 'schedule') {
    closeKaraDrawer();
    openScheduleModal();
  }
}

function detectCanvasMode(rawQuery) {
  const q = (rawQuery || '').toLowerCase();
  if (q.includes('74') || q.includes('machine') || q.includes('koreksi') || q.includes('tinjau')) return 'koreksi';
  if (q.includes('tanpa power bi') || q.includes('alternatif') || (q.includes('lowongan') && q.includes('tanpa')) || q.includes('nusantara')) return 'lowongan';
  if (q.includes('verif') || q.includes('star') || q.includes('portofolio') || q.includes('link') || q.includes('draf')) return 'verif';
  return 'skor';
}

function renderKaraCanvasContent() {
  const { total, skkni, pow, misi } = getScoreBreakdown();
  const mode = state.karaCanvasMode || 'skor';

  if (mode === 'koreksi') {
    const ml = state.mappings.find((m) => m.id === 'm4') || state.mappings[0];
    return `
      <div class="row-between" style="flex-wrap:wrap;">
        <div>
          <span class="badge ${ml.status === 'edited' ? 'badge-brand' : 'badge-warning'}">${ml.status === 'edited' ? '✓ Sudah Disesuaikan Pengguna' : '⚠ Perlu Ditinjau • Cosine 0.74'}</span>
          <h3 style="font-size:17px; color:var(--brand-900); margin-top:6px;">Inspektor Bukti Semantik (${ml.code})</h3>
        </div>
        <button type="button" class="btn btn-soft btn-sm" data-nav="pemetaan">Buka Pemetaan Skill →</button>
      </div>

      <div class="semantic-canvas" style="font-size:13.5px;">
        "Saya biasa mengolah data penjualan pakai Python, bikin query SQL dasar, visualisasi dashboard penjualan, dan <span class="hl-phrase active" style="cursor:default;">${ml.phrase}</span>."
      </div>

      <div class="kara-gen-box">
        <div class="row-between">
          <strong style="font-size:12.5px; color:var(--brand-900);">Kenapa AI menandai kuning (74%)?</strong>
          <span class="badge badge-neutral">Ambang valid &ge; 80%</span>
        </div>
        <p style="font-size:12.5px; color:var(--text-secondary); line-height:1.5;">${ml.reason}</p>
      </div>

      <div class="stack-xs">
        <div style="font-size:12px; font-weight:700; color:var(--brand-900);">Pilih standar ESCO yang paling akurat (Human-in-the-Loop):</div>
        ${ml.alternatives
          .map(
            (alt) => `
          <label class="radio-option">
            <input type="radio" name="kara-canvas-alt" value="${alt}" ${state.karaSelectedAlt === alt ? 'checked' : ''} style="margin-top:2px;" />
            <div>
              <div style="font-size:13px; font-weight:700; color:var(--brand-900);">${alt}</div>
              <div style="font-size:11.5px; color:var(--text-secondary);">Sinkron otomatis ke Pemetaan Skill &amp; Skor Kesiapan (+2%)</div>
            </div>
          </label>
        `
          )
          .join('')}
      </div>

      <div class="row-between" style="margin-top:4px; flex-wrap:wrap;">
        <span style="font-size:11.5px; color:var(--text-muted); font-weight:600;">Sinkron langsung ke Pemetaan Skill</span>
        <button type="button" class="btn btn-primary btn-sm" id="btn-kara-apply-ml">✓ Simpan Koreksi Standar</button>
      </div>
    `;
  }

  if (mode === 'lowongan') {
    const altJob = state.jobs.find((j) => j.id === 'job4') || state.jobs[0];
    const topJob = state.jobs.find((j) => j.id === 'job1') || state.jobs[0];
    return `
      <div class="row-between" style="flex-wrap:wrap;">
        <div>
          <span class="badge badge-brand">✦ Perbandingan Semantik Lowongan</span>
          <h3 style="font-size:17px; color:var(--brand-900); margin-top:6px;">Peluang Tanpa Power BI vs Target Utama</h3>
        </div>
        <button type="button" class="btn btn-soft btn-sm" data-nav="lowongan">Buka Semua Lowongan →</button>
      </div>

      <div class="grid-2-equal">
        <div class="item-card card-brand-tint stack-sm">
          <div class="row-between">
            <span class="badge badge-navy">Alternatif Terbaik</span>
            <span class="badge badge-success">${altJob.baseMatch}% → ${altJob.baseMatch + altJob.gaps[0].boost}%</span>
          </div>
          <div>
            <div style="font-size:14.5px; font-weight:800; color:var(--brand-900);">${altJob.title}</div>
            <div class="card-sub">${altJob.company} • ${altJob.salary}</div>
          </div>
          <div class="row-wrap">
            ${altJob.matchedSkills.map((s) => `<span class="badge badge-brand">✓ ${s}</span>`).join('')}
            <span class="badge badge-warning">Gap: ${altJob.gaps[0].name.split(' (')[0]}</span>
          </div>
          <p style="font-size:12px; color:var(--text-secondary); line-height:1.45;">Tidak mensyaratkan Power BI; fokus pada SQL &amp; analitik funnel produk.</p>
          <button type="button" class="btn btn-primary btn-sm btn-full" data-open-job-modal="${altJob.id}">Buka What-If (+${altJob.gaps[0].boost}%) ⚡</button>
        </div>

        <div class="item-card stack-sm">
          <div class="row-between">
            <span class="badge badge-neutral">Target Utama #1</span>
            <span class="badge badge-success">${topJob.baseMatch}% → ${topJob.baseMatch + topJob.gaps[0].boost}%</span>
          </div>
          <div>
            <div style="font-size:14.5px; font-weight:800; color:var(--brand-900);">${topJob.title}</div>
            <div class="card-sub">${topJob.company} • ${topJob.salary}</div>
          </div>
          <div class="row-wrap">
            ${topJob.matchedSkills.map((s) => `<span class="badge badge-brand">✓ ${s}</span>`).join('')}
            <span class="badge badge-warning">Gap: Power BI</span>
          </div>
          <p style="font-size:12px; color:var(--text-secondary); line-height:1.45;">Skor awal tertinggi (78%), naik ke 86% setelah menutup gap Power BI (±12 jam).</p>
          <button type="button" class="btn btn-soft btn-sm btn-full" data-open-job-modal="${topJob.id}">Buka What-If (+${topJob.gaps[0].boost}%) ⚡</button>
        </div>
      </div>
    `;
  }

  if (mode === 'verif') {
    return `
      <div class="row-between" style="flex-wrap:wrap;">
        <div>
          <span class="badge badge-success">✓ Anti-Empty-Link Guardrail</span>
          <h3 style="font-size:17px; color:var(--brand-900); margin-top:6px;">Audit Verifikasi Proof-of-Work (STAR)</h3>
        </div>
        <button type="button" class="btn btn-soft btn-sm" data-nav="portofolio">Buka Portofolio →</button>
      </div>

      <div class="stack-xs">
        <div class="kara-gen-box">
          <div class="row-between"><strong style="font-size:13px; color:var(--brand-900);">1. Validasi Domain Bukti Publik</strong><span class="badge badge-success">Wajib</span></div>
          <div style="font-size:12px; color:var(--text-secondary);">Hanya tautan publik valid (GitHub, Figma, Google Drive, Kaggle, Notion) yang lolos. Tautan kosong/tidak valid otomatis ditolak sebagai <strong>Draf — Belum Terverifikasi</strong>.</div>
        </div>
        <div class="kara-gen-box">
          <div class="row-between"><strong style="font-size:13px; color:var(--brand-900);">2. Struktur STAR &amp; Metrik Terukur</strong><span class="badge badge-success">Wajib</span></div>
          <div style="font-size:12px; color:var(--text-secondary);">Catatan santai proyek diubah ke format Konteks–Peran–Hasil dengan angka dampak terukur (contoh: 12.000 baris, hemat waktu 65%).</div>
        </div>
        <div class="kara-gen-box">
          <div class="row-between"><strong style="font-size:13px; color:var(--brand-900);">3. Status Portofolio Afief Saat Ini</strong><span class="badge badge-brand">${state.projects.length} Valid • ${state.cvDrafts.length} Draf</span></div>
          <div style="font-size:12px; color:var(--text-secondary);">Masih ada ${state.cvDrafts.length} proyek terdeteksi dari CV_Afief_Amar_2026.pdf yang bisa langsung dilengkapi tautannya.</div>
        </div>
      </div>

      <div class="row-between" style="flex-wrap:wrap;">
        <span style="font-size:11.5px; color:var(--text-muted); font-weight:600;">Coba tes link kosong vs link GitHub langsung</span>
        <button type="button" class="btn btn-primary btn-sm" data-open-add-proj="true">✨ Buka Modal STAR AI &amp; Verifier</button>
      </div>
    `;
  }

  // Default: 'skor' — Live Readiness Auditor & Interactive What-If Simulator
  const boostPbi = state.karaCanvasSim.powerbi ? 8 : 0;
  const boostAb = state.karaCanvasSim.abtesting ? 5 : 0;
  const boostMl = state.karaCanvasSim.mlvalid ? 2 : 0;
  const totalBoost = boostPbi + boostAb + boostMl;
  const projected = Math.min(98, total + totalBoost);

  return `
    <div class="row-between" style="flex-wrap:wrap;">
      <div>
        <span class="badge badge-brand">✦ Glass-Box Readiness Auditor</span>
        <h3 style="font-size:17px; color:var(--brand-900); margin-top:6px;">Simulasi Kesiapan Karier Interaktif</h3>
      </div>
      <span class="badge ${totalBoost > 0 ? 'badge-success' : 'badge-neutral'}">
        ${totalBoost > 0 ? `Proyeksi: ${total}% → ${projected}% (+${totalBoost}%)` : `Skor Aktual: ${total}%`}
      </span>
    </div>

    <div class="grid-2" style="align-items:center;">
      <div class="kara-gen-box" style="align-items:center; text-align:center; padding:14px;">
        ${renderGaugeSVG(projected)}
        <div style="font-size:11.5px; color:var(--text-secondary); margin-top:4px;">
          SKKNI <strong>${skkni}/50</strong> · Karya <strong>${pow}/35</strong> · Misi <strong>${misi}/15</strong>
        </div>
      </div>

      <div class="stack-xs">
        <div style="font-size:12px; font-weight:700; color:var(--brand-900);">Aktifkan skenario What-If untuk menguji dampaknya:</div>
        <label class="kara-sim-toggle ${state.karaCanvasSim.powerbi ? 'on' : ''}">
          <div style="display:flex; align-items:center; gap:9px;">
            <input type="checkbox" data-kara-sim="powerbi" ${state.karaCanvasSim.powerbi ? 'checked' : ''} />
            <div>
              <div style="font-size:13px; font-weight:700; color:var(--brand-900);">Tutup Gap Power BI (DAX)</div>
              <div style="font-size:11px; color:var(--text-secondary);">±12 jam • Dipakai 3/3 lowongan utama</div>
            </div>
          </div>
          <span class="badge badge-success">+8%</span>
        </label>

        <label class="kara-sim-toggle ${state.karaCanvasSim.abtesting ? 'on' : ''}">
          <div style="display:flex; align-items:center; gap:9px;">
            <input type="checkbox" data-kara-sim="abtesting" ${state.karaCanvasSim.abtesting ? 'checked' : ''} />
            <div>
              <div style="font-size:13px; font-weight:700; color:var(--brand-900);">Pelajari A/B Testing Dasar</div>
              <div style="font-size:11px; color:var(--text-secondary);">±8 jam • Kunci Product Analyst Intern</div>
            </div>
          </div>
          <span class="badge badge-brand">+5%</span>
        </label>

        <label class="kara-sim-toggle ${state.karaCanvasSim.mlvalid ? 'on' : ''}">
          <div style="display:flex; align-items:center; gap:9px;">
            <input type="checkbox" data-kara-sim="mlvalid" ${state.karaCanvasSim.mlvalid ? 'checked' : ''} />
            <div>
              <div style="font-size:13px; font-weight:700; color:var(--brand-900);">Validasi Skill Kuning ML (74%)</div>
              <div style="font-size:11px; color:var(--text-secondary);">1 menit • Koreksi Human-in-the-Loop</div>
            </div>
          </div>
          <span class="badge badge-accent">+2%</span>
        </label>
      </div>
    </div>

    <div class="row-between" style="flex-wrap:wrap; padding-top:4px; border-top:1px solid var(--border);">
      <span style="font-size:11.5px; color:var(--text-muted); font-weight:600;">Sinkron 1-klik ke Beranda &amp; Lowongan</span>
      <div class="row-wrap">
        <button type="button" class="btn btn-soft btn-sm" data-open-job-modal="job1">Detail What-If Lowongan</button>
        <button type="button" class="btn btn-primary btn-sm" id="btn-kara-sync-beranda">✦ Terapkan Pratinjau ke Beranda</button>
      </div>
    </div>
  `;
}

function renderKaraPage() {
  const { total } = getScoreBreakdown();
  if (!state.karaHistory.length) {
    state.karaHistory.push({
      role: 'ai',
      canvas: 'skor',
      payload: buildKaraResponse('skor'),
    });
  }

  const canvasTabs = [
    { key: 'skor', label: 'Skor & Simulasi' },
    { key: 'koreksi', label: 'Koreksi 74%' },
    { key: 'lowongan', label: 'Lowongan' },
    { key: 'verif', label: 'STAR Verifier' },
  ];

  const scopePrompts = {
    Semua: [`Kenapa skor kesiapan saya ${total}%?`, 'Lowongan terbaik tanpa Power BI', 'Kenapa Machine Learning cuma 74%?'],
    SKKNI: ['Kenapa Machine Learning cuma 74%?', 'Cara kerja SBERT memetakan CV'],
    Lowongan: ['Lowongan terbaik tanpa Power BI', 'Simulasikan dampak tutup gap Power BI'],
    Portofolio: ['Bagaimana AI memverifikasi link karya?', 'Cek draf proyek dari CV'],
  };
  const chips = scopePrompts[state.karaScope] || scopePrompts.Semua;

  return `
    <div class="stack-md">
      <div class="row-between" style="flex-wrap:wrap;">
        <div>
          <h2 style="font-size:20px; color:var(--brand-900);">Kara Copilot</h2>
          <p class="card-sub">Ruang kerja AI dua panel — tanya di kiri, simulasi &amp; audit bukti secara langsung di Kanvas kanan.</p>
        </div>
        <div class="row-wrap">
          <span class="badge badge-brand">✦ Split AI Workspace</span>
          <button type="button" class="btn btn-soft btn-sm" id="btn-kara-page-reset">Reset Sesi</button>
        </div>
      </div>

      <div class="kara-page-grid">
        <!-- LEFT PANEL: Clean Conversational Thread -->
        <section class="card kara-chat-shell">
          <div class="kara-chat-shell-head">
            <div style="display:flex; align-items:center; gap:9px;">
              ${renderMascotSVG({ size: 34, mood: state.berandaSimPowerBI ? 'celebrate' : 'happy', idPrefix: 'page-kara' })}
              <div>
                <div style="font-size:13.5px; font-weight:800; color:var(--brand-900);">Percakapan Kara</div>
                <div style="font-size:11px; color:var(--text-secondary);">Explainable AI • Terhubung CV &amp; SKKNI</div>
              </div>
            </div>
            <span class="badge badge-success">✓ Aktif</span>
          </div>

          <div id="kara-page-messages" class="kara-page-messages" aria-live="polite">
            ${state.karaHistory
              .map((item, idx) => {
                if (item.role === 'user') {
                  return `<div class="kara-msg user"><div class="kara-bubble-user">${item.text}</div></div>`;
                }
                const p = item.payload;
                const targetCanvas = item.canvas || 'skor';
                const canvasLabel = canvasTabs.find((t) => t.key === targetCanvas)?.label || 'Kanvas';
                return `
                  <div class="kara-msg ai">
                    <div class="kara-card-ai">
                      <details class="kara-trace-details">
                        <summary><span>✦ ${p.trace.length} langkah penalaran AI</span><span>▾</span></summary>
                        <div class="kara-trace-list">
                          ${p.trace.map((st) => `<div>${st}</div>`).join('')}
                        </div>
                      </details>
                      <p style="font-size:13px; color:var(--text-primary); line-height:1.55;">${p.text}</p>
                      <button type="button" class="kara-canvas-link" data-kara-set-canvas="${targetCanvas}">
                        <span>→ Ditampilkan di Kanvas: ${canvasLabel}</span>
                      </button>
                      <div class="kara-source-foot">
                        <span>${p.source}</span>
                        <span>✓ Explainable</span>
                      </div>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="kara-page-foot">
            <div class="kara-scope-row">
              <span style="font-size:11px; font-weight:700; color:var(--text-muted);">Fokus:</span>
              ${['Semua', 'SKKNI', 'Lowongan', 'Portofolio']
                .map((sc) => `<button type="button" class="kara-scope-pill ${state.karaScope === sc ? 'active' : ''}" data-kara-scope="${sc}">${sc}</button>`)
                .join('')}
            </div>
            <div class="kara-prompt-chips">
              ${chips.map((pr) => `<button type="button" class="kara-chip" data-kara-chip="${pr}">${pr}</button>`).join('')}
            </div>
            <form id="kara-page-form" class="kara-input-row">
              <input id="kara-page-input" type="text" class="kara-chat-input" placeholder="Tanya skor, lowongan tanpa Power BI, koreksi 74%..." autocomplete="off" />
              <button type="submit" class="btn btn-primary btn-sm" style="padding:9px 15px;">Kirim</button>
            </form>
          </div>
        </section>

        <!-- RIGHT PANEL: Live Interactive AI Canvas (Single-Focus) -->
        <section class="card kara-canvas-shell" aria-label="Kanvas Analisis Kara">
          <div class="kara-canvas-head">
            <div>
              <div class="card-label" style="color:var(--brand-900);">Kanvas Analisis Kara</div>
              <div class="card-sub">Pratinjau &amp; simulasi langsung yang berubah mengikuti percakapan</div>
            </div>
            <span class="badge badge-neutral" style="font-size:11px;">CV_Afief_Amar_2026.pdf</span>
          </div>

          <div class="kara-canvas-tabs" role="tablist">
            ${canvasTabs
              .map(
                (t) =>
                  `<button type="button" class="chip-btn ${state.karaCanvasMode === t.key ? 'selected' : ''}" data-kara-set-canvas="${t.key}" style="padding:5px 11px; font-size:11.5px;">${t.label}</button>`
              )
              .join('')}
          </div>

          <div class="kara-canvas-body">
            ${renderKaraCanvasContent()}
          </div>
        </section>
      </div>
    </div>
  `;
}

function sendKaraPrompt(text) {
  const clean = (text || '').trim();
  if (!clean) return;
  const mode = detectCanvasMode(clean);
  state.karaCanvasMode = mode;
  if (clean.toLowerCase().includes('power bi') || clean.toLowerCase().includes('simulasi')) {
    state.karaCanvasSim.powerbi = true;
  }
  state.karaHistory.push({ role: 'user', text: clean });
  state.karaHistory.push({ role: 'ai', canvas: mode, payload: buildKaraResponse(clean) });
  if (state.view !== 'kara') navigate('kara');
  else render();
}

function openKaraDrawer(initialPrompt) {
  if (initialPrompt) {
    const mode = detectCanvasMode(initialPrompt);
    state.karaCanvasMode = mode;
    state.karaHistory.push({ role: 'user', text: initialPrompt.trim() });
    state.karaHistory.push({ role: 'ai', canvas: mode, payload: buildKaraResponse(initialPrompt) });
  }
  navigate('kara');
}

function closeKaraDrawer() {
  state.karaDrawerOpen = false;
}

function renderCommandPalette(query = '') {
  const body = document.getElementById('cmd-body');
  if (!body) return;
  const q = query.trim();
  const aiResp = q ? buildKaraResponse(q) : null;
  const quickCommands = [
    { label: 'Kenapa skor kesiapan saya 72%?', sub: 'Tanya Kara Copilot • Rincian 3 pilar SKKNI', action: () => { document.getElementById('modal-cmd')?.close(); openKaraDrawer('Kenapa skor kesiapan saya 72%?'); } },
    { label: 'Simulasikan dampak tutup gap Power BI (+8%)', sub: 'Aksi Langsung • Pratinjau gauge di Beranda', action: () => { document.getElementById('modal-cmd')?.close(); executeKaraAction({ kind: 'sim' }); } },
    { label: 'Cari lowongan terbaik tanpa Power BI', sub: 'Semantic Match • Product Analyst Intern (66% → 77%)', action: () => { document.getElementById('modal-cmd')?.close(); openJobDetailModal('job4'); } },
    { label: 'Koreksi skill Machine Learning (74%)', sub: 'Human-in-the-Loop • ESCO-ML-07', action: () => { document.getElementById('modal-cmd')?.close(); openKoreksiDialog('m4'); } },
    { label: 'Uji Verifikasi Portofolio (STAR AI)', sub: 'Proof-of-Work • Anti-Empty-Link Verifier', action: () => { document.getElementById('modal-cmd')?.close(); openTambahProyekModal(); } },
  ];

  body.innerHTML = `
    ${
      aiResp
        ? `
      <div class="cmd-ai-answer">
        <div class="row-between">
          <span class="badge badge-brand">✦ Jawaban Cepat Kara</span>
          <span style="font-size:11px; color:var(--text-muted); font-weight:600;">${aiResp.source}</span>
        </div>
        <p style="font-size:13px; color:var(--text-primary); line-height:1.5;">${aiResp.text}</p>
        <div class="row-wrap">
          ${aiResp.actions
            .map((act, i) => `<button type="button" class="btn ${i === 0 ? 'btn-primary' : 'btn-soft'} btn-sm" data-cmd-ai-act="${i}">${act.label}</button>`)
            .join('')}
          <button type="button" class="btn btn-outline btn-sm" id="btn-cmd-continue-kara">Lanjut di Kara Copilot →</button>
        </div>
      </div>
    `
        : ''
    }
    <div style="font-size:11px; font-weight:700; color:var(--text-muted); letter-spacing:0.04em; text-transform:uppercase;">Perintah &amp; Pertanyaan Cerdas</div>
    <div class="stack-xs">
      ${quickCommands
        .map(
          (c, idx) => `
        <button type="button" class="cmd-item" data-cmd-quick="${idx}">
          <div>
            <div style="font-size:13px; font-weight:700; color:var(--brand-900);">${c.label}</div>
            <div style="font-size:11.5px; color:var(--text-secondary); margin-top:2px;">${c.sub}</div>
          </div>
          <span style="font-size:12px; color:var(--brand-600); font-weight:700;">↵</span>
        </button>
      `
        )
        .join('')}
    </div>
  `;

  if (aiResp) {
    body.querySelectorAll('[data-cmd-ai-act]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const act = aiResp.actions[Number(btn.dataset.cmdAiAct)];
        document.getElementById('modal-cmd')?.close();
        executeKaraAction(act);
      })
    );
    body.querySelector('#btn-cmd-continue-kara')?.addEventListener('click', () => {
      document.getElementById('modal-cmd')?.close();
      openKaraDrawer(q);
    });
  }

  body.querySelectorAll('[data-cmd-quick]').forEach((btn) =>
    btn.addEventListener('click', () => {
      quickCommands[Number(btn.dataset.cmdQuick)]?.action();
    })
  );
}

function openCommandBar(initialQuery = '') {
  closeTopbarDropdowns();
  const dialog = document.getElementById('modal-cmd');
  const input = document.getElementById('cmd-input');
  if (!dialog || !input) return;
  input.value = initialQuery;
  renderCommandPalette(initialQuery);
  if (!dialog.open) dialog.showModal();
  setTimeout(() => input.focus(), 30);
}

function updateKaraCompanion() {
  // Kara Copilot is now a dedicated full-page view in the sidebar
}

function render() {
  updateGlobalIndicators();
  const root = document.getElementById('view-root');
  if (state.view === 'beranda') root.innerHTML = renderBeranda();
  else if (state.view === 'pemetaan') root.innerHTML = renderPemetaan();
  else if (state.view === 'lowongan') root.innerHTML = renderLowongan();
  else if (state.view === 'skillgap') root.innerHTML = renderSkillGap();
  else if (state.view === 'portofolio') root.innerHTML = renderPortofolio();
  else if (state.view === 'kara') root.innerHTML = renderKaraPage();
  else if (state.view === 'settings') root.innerHTML = renderSettings();

  root.querySelectorAll('[data-nav]').forEach((el) => el.addEventListener('click', () => navigate(el.dataset.nav)));
  root.querySelectorAll('[data-hl-map]').forEach((el) =>
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-edit-mapping]')) return;
      state.selectedMappingId = el.dataset.hlMap;
      render();
    })
  );
  root.querySelectorAll('[data-edit-mapping]').forEach((el) => el.addEventListener('click', () => openKoreksiDialog(el.dataset.editMapping)));
  root.querySelectorAll('[data-open-pemetaan-modal]').forEach((el) => el.addEventListener('click', () => openPemetaanInputModal()));
  root.querySelectorAll('[data-open-job-modal]').forEach((el) => el.addEventListener('click', () => openJobDetailModal(el.dataset.openJobModal)));
  root.querySelectorAll('[data-open-add-proj]').forEach((el) => el.addEventListener('click', () => openTambahProyekModal()));
  root.querySelector('#btn-beranda-add-proj')?.addEventListener('click', () => openTambahProyekModal());
  root.querySelector('#btn-toggle-beranda-sim')?.addEventListener('click', () => {
    state.berandaSimPowerBI = !state.berandaSimPowerBI;
    showToast(state.berandaSimPowerBI ? '✦ Pratinjau simulasi AI aktif: kesiapan naik +8%!' : 'Pratinjau simulasi AI direset.');
    render();
  });
  root.querySelector('#btn-reset-beranda-sim')?.addEventListener('click', () => {
    state.berandaSimPowerBI = false;
    showToast('Pratinjau simulasi AI direset.');
    render();
  });
  root.querySelectorAll('[data-open-qr]').forEach((el) => el.addEventListener('click', () => openQrDialog(el.dataset.openQr)));

  root.querySelectorAll('[data-skill-filter]').forEach((el) =>
    el.addEventListener('click', () => {
      state.skillFilter = el.dataset.skillFilter;
      render();
    })
  );
  root.querySelectorAll('[data-job-tab]').forEach((el) =>
    el.addEventListener('click', () => {
      state.jobTab = el.dataset.jobTab;
      render();
    })
  );
  root.querySelectorAll('[data-job-filter]').forEach((el) =>
    el.addEventListener('click', () => {
      state.jobFilter = el.dataset.jobFilter;
      render();
    })
  );
  root.querySelectorAll('[data-toggle-save-job]').forEach((el) =>
    el.addEventListener('click', () => {
      const j = state.jobs.find((item) => item.id === el.dataset.toggleSaveJob);
      if (j) { j.saved = !j.saved; showToast(j.saved ? `★ ${j.title} disimpan.` : 'Dihapus dari daftar simpan.'); render(); }
    })
  );
  root.querySelectorAll('[data-open-lamar-id]').forEach((el) =>
    el.addEventListener('click', () => {
      const j = state.jobs.find((item) => item.id === el.dataset.openLamarId);
      if (j) openLamarDialog(j);
    })
  );
  root.querySelectorAll('[data-select-skill]').forEach((el) =>
    el.addEventListener('click', () => {
      state.selectedSkillKey = el.dataset.selectSkill;
      render();
    })
  );
  root.querySelectorAll('[data-open-miniproject]').forEach((el) =>
    el.addEventListener('click', () => openMiniProjectModal(el.dataset.openMiniproject))
  );
  root.querySelectorAll('[data-open-session]').forEach((el) =>
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-quick-toggle-session]')) return;
      openSessionModal(el.dataset.openSession);
    })
  );
  root.querySelectorAll('[data-quick-toggle-session]').forEach((el) =>
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const s = state.microSessions.find((item) => item.id === el.dataset.quickToggleSession);
      if (s) { s.done = !s.done; showToast(s.done ? `✓ "${s.title}" selesai!` : 'Sesi dibatalkan.'); render(); }
    })
  );
  root.querySelector('#btn-open-schedule')?.addEventListener('click', () => openScheduleModal());
  root.querySelector('#btn-open-schedule-side')?.addEventListener('click', () => openScheduleModal());
  root.querySelector('#btn-open-resource')?.addEventListener('click', () => showToast('Membuka modul belajar gratis di tab baru...'));
  root.querySelectorAll('[data-complete-draft]').forEach((el) =>
    el.addEventListener('click', () => {
      const d = state.cvDrafts.find((item) => item.id === el.dataset.completeDraft);
      if (d) openTambahProyekModal(d);
    })
  );

  // Kara Copilot Page interactions
  root.querySelectorAll('[data-kara-set-canvas]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.karaCanvasMode = btn.dataset.karaSetCanvas;
      render();
    })
  );
  root.querySelectorAll('[data-kara-scope]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.karaScope = btn.dataset.karaScope;
      render();
    })
  );
  root.querySelectorAll('[data-kara-sim]').forEach((chk) =>
    chk.addEventListener('change', () => {
      state.karaCanvasSim[chk.dataset.karaSim] = chk.checked;
      render();
    })
  );
  root.querySelector('#btn-kara-sync-beranda')?.addEventListener('click', () => {
    state.berandaSimPowerBI = true;
    state.karaCanvasSim.powerbi = true;
    showToast('✦ Pratinjau simulasi diterapkan ke Beranda (+8%)!');
    navigate('beranda');
  });
  root.querySelectorAll('input[name="kara-canvas-alt"]').forEach((rad) =>
    rad.addEventListener('change', () => {
      state.karaSelectedAlt = rad.value;
    })
  );
  root.querySelector('#btn-kara-apply-ml')?.addEventListener('click', () => {
    const ml = state.mappings.find((m) => m.id === 'm4');
    if (ml) {
      ml.standard = state.karaSelectedAlt || ml.standard;
      ml.status = 'edited';
      ml.confidence = 100;
      showToast(`✓ Standar ESCO diperbarui ke "${ml.standard}" (+2% SKKNI)!`);
      render();
    }
  });
  root.querySelectorAll('[data-kara-chip]').forEach((btn) =>
    btn.addEventListener('click', () => sendKaraPrompt(btn.dataset.karaChip))
  );
  root.querySelector('#btn-kara-page-reset')?.addEventListener('click', () => {
    state.karaHistory = [];
    state.karaCanvasMode = 'skor';
    state.karaCanvasSim = { powerbi: false, abtesting: false, mlvalid: false };
    showToast('Sesi Kara Copilot direset.');
    render();
  });
  root.querySelector('#kara-page-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = root.querySelector('#kara-page-input');
    if (inp && inp.value.trim()) {
      sendKaraPrompt(inp.value);
    }
  });
  const karaMsgs = root.querySelector('#kara-page-messages');
  if (karaMsgs) karaMsgs.scrollTop = karaMsgs.scrollHeight;

  // Settings page interactions
  root.querySelectorAll('[data-toggle-setting]').forEach((el) =>
    el.addEventListener('click', () => {
      const k = el.dataset.toggleSetting;
      state.settings[k] = !state.settings[k];
      render();
    })
  );
  root.querySelectorAll('[data-set-jobtype]').forEach((el) =>
    el.addEventListener('click', () => {
      const jt = el.dataset.setJobtype;
      if (state.settings.jobTypes.includes(jt)) {
        state.settings.jobTypes = state.settings.jobTypes.filter((x) => x !== jt);
      } else {
        state.settings.jobTypes.push(jt);
      }
      render();
    })
  );
  root.querySelectorAll('[data-set-workmode]').forEach((el) =>
    el.addEventListener('click', () => {
      const wm = el.dataset.setWorkmode;
      if (state.settings.workModes.includes(wm)) {
        state.settings.workModes = state.settings.workModes.filter((x) => x !== wm);
      } else {
        state.settings.workModes.push(wm);
      }
      render();
    })
  );
  root.querySelectorAll('[data-set-textscale]').forEach((el) =>
    el.addEventListener('click', () => {
      state.settings.textScale = el.dataset.setTextscale;
      document.documentElement.style.fontSize = state.settings.textScale === 'Besar' ? '110%' : '100%';
      render();
    })
  );
  root.querySelector('#btn-save-settings-page')?.addEventListener('click', () => {
    state.settings.fullName = root.querySelector('#sp-name')?.value || state.settings.fullName;
    state.settings.email = root.querySelector('#sp-email')?.value || state.settings.email;
    state.settings.university = root.querySelector('#sp-univ')?.value || state.settings.university;
    state.settings.major = root.querySelector('#sp-major')?.value || state.settings.major;
    state.settings.semester = root.querySelector('#sp-sem')?.value || state.settings.semester;
    state.settings.gpa = root.querySelector('#sp-gpa')?.value || state.settings.gpa;
    state.settings.targetRole = root.querySelector('#sp-role')?.value || state.settings.targetRole;
    state.settings.industry = root.querySelector('#sp-ind')?.value || state.settings.industry;
    state.settings.cities = root.querySelector('#sp-cities')?.value || state.settings.cities;
    showToast('✓ Semua pengaturan profil & preferensi karier tersimpan!');
    render();
  });
  root.querySelector('#btn-change-pw')?.addEventListener('click', () => showToast('Tautan ubah kata sandi dikirim ke emailmu.'));
  root.querySelector('#btn-settings-logout')?.addEventListener('click', () => document.getElementById('modal-logout')?.showModal());
}

// Global Sidebar & Topbar Wiring
document.querySelectorAll('.nav-item[data-view]').forEach((btn) => btn.addEventListener('click', () => navigate(btn.dataset.view)));
document.getElementById('btn-open-logout')?.addEventListener('click', () => {
  closeTopbarDropdowns();
  document.getElementById('modal-logout')?.showModal();
});
document.getElementById('btn-confirm-logout')?.addEventListener('click', () => {
  document.getElementById('modal-logout')?.close();
  window.location.href = 'index.html';
});
document.getElementById('btn-quick-add')?.addEventListener('click', () => openTambahProyekModal());

// Topbar Notification Popover Toggle
document.getElementById('btn-notif')?.addEventListener('click', (e) => {
  e.stopPropagation();
  const panel = document.getElementById('notif-dropdown');
  const prof = document.getElementById('profile-dropdown');
  prof?.classList.remove('open');
  document.getElementById('btn-profile-menu')?.setAttribute('aria-expanded', 'false');
  renderNotifDropdown();
  const open = panel.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', String(open));
});

// Topbar Profile Dropdown Toggle
document.getElementById('btn-profile-menu')?.addEventListener('click', (e) => {
  e.stopPropagation();
  const prof = document.getElementById('profile-dropdown');
  const notif = document.getElementById('notif-dropdown');
  notif?.classList.remove('open');
  document.getElementById('btn-notif')?.setAttribute('aria-expanded', 'false');
  const open = prof.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('[data-profile-action]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const act = btn.dataset.profileAction;
    closeTopbarDropdowns();
    if (act === 'logout') document.getElementById('modal-logout')?.showModal();
    else navigate(act);
  })
);

// Close dropdowns on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown-anchor')) closeTopbarDropdowns();
  const closeId = e.target?.dataset?.closeDialog;
  if (closeId) document.getElementById(closeId)?.close();
});

// Global Smart Command Bar (⌘K)
const globalSearchEl = document.getElementById('global-search');
globalSearchEl?.addEventListener('focus', () => {
  openCommandBar(globalSearchEl.value);
  globalSearchEl.blur();
});
document.getElementById('btn-open-cmd')?.addEventListener('click', () => openCommandBar(''));
document.getElementById('cmd-input')?.addEventListener('input', (e) => renderCommandPalette(e.target.value));
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCommandBar('');
  }
  if (e.key === 'Escape' && state.karaDrawerOpen) closeKaraDrawer();
});

// Light-dismiss fallback for <dialog closedby="any">
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e, dialog); });
    dialog.addEventListener('pointerup', (e) => { if (pressedOutside && isOutside(e, dialog)) dialog.close(); });
  });
}

// Kara Copilot Side Drawer Wiring
document.getElementById('btn-kara-fab')?.addEventListener('click', () => {
  if (state.karaDrawerOpen) closeKaraDrawer();
  else openKaraDrawer();
});
document.getElementById('btn-topbar-kara')?.addEventListener('click', () => {
  if (state.karaDrawerOpen) closeKaraDrawer();
  else openKaraDrawer();
});
document.getElementById('btn-close-kara')?.addEventListener('click', () => closeKaraDrawer());
document.getElementById('kara-backdrop')?.addEventListener('click', () => closeKaraDrawer());
document.getElementById('btn-kara-reset')?.addEventListener('click', () => {
  state.karaHistory = [];
  renderKaraDrawer();
  showToast('Percakapan Kara Copilot direset.');
});
document.getElementById('kara-chat-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const inp = document.getElementById('kara-chat-input');
  if (inp && inp.value.trim()) {
    sendKaraPrompt(inp.value);
    inp.value = '';
  }
});

initMascotEyeTracking();
render();
