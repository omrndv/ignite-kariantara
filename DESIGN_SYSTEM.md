# Kariantara — Design System & UI/UX Guidelines (IGNITE 2026)

Dokumen ini adalah *single source of truth* untuk seluruh desain antarmuka web **Kariantara**.

## 1. Identitas & Aturan Penamaan
* **Nama Produk:** **Kariantara** *(jangan pernah menulis "2.0" atau angka versi di mana pun)*.
* **Tagline:** *Dari Potensi ke Profesi*.
* **Prinsip Utama:** *Smart Interface for Intelligent Systems* — antarmuka bersih, *dashboard-first*, manusiawi, dan **bebas *AI slop*** (tidak memajang badge status engine/model AI secara permanen di sidebar atau header).

## 2. Tipografi
* **Font Utama:** `Plus Jakarta Sans` (Google Fonts: 400, 500, 600, 700, 800).
* **Angka & KPI:** Wajib mengaktifkan `font-variant-numeric: tabular-nums` agar seluruh angka persentase, skor, dan tabel sejajar rapi.
* **Hierarki:**
  * KPI Utama: `34px` / `800` / tracking `-0.03em`
  * Heading Halaman: `20px` / `800`
  * Judul Kartu: `14–16px` / `700`
  * Body & Tabel: `13px` / `400–600`
  * Label & Badge: `11–12px` / `600–700`

## 3. Palet Warna Resmi Kariantara
| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `--brand-900` | `#0B1F5C` | Gradasi Primary CTA, heading brand gelap, teks aktif |
| `--brand-700` | `#1E3993` | Primary CTA utama, active nav indicator, aksen tombol sekunder |
| `--brand-600` | `#2563EA` | Grafik aktif, fokus input, tautan utama, progress bar |
| `--brand-100` | `#E7EEFF` | Latar tombol sekunder, active nav pill, chip skill SKKNI |
| `--brand-50` | `#F5F8FF` | Highlight panel halus, hover state |
| `--accent-500` | `#FDB800` | Aksen kuning Kariantara, sorotan prioritas & CTA sekunder |
| `--accent-100` | `#FEF4D1` | Latar kartu perhatian / item perlu ditinjau |
| `--bg-canvas` | `#F5F7F8` | Latar kanvas utama (gaya Bento Clean) |
| `--bg-surface` | `#FFFFFF` | Permukaan kartu, sidebar, dan modal |
| `--border` | `#ECEEF2` | Garis *hairline* pemisah kartu & sidebar |
| `--text-primary` | `#0F172A` | Teks utama (charcoal slate) |
| `--text-secondary` | `#64748B` | Subjudul & metadata |
| `--success-fg` / `bg` | `#15803D` / `#DCFCE7` | Skor naik, kecocokan tinggi, verifikasi tautan & struktur |
| `--warning-fg` / `bg` | `#B45309` / `#FEF3C7` | Skill gap, item perlu ditinjau (*Human-in-the-Loop*) |
| `--error-fg` / `bg` | `#B91C1C` / `#FEE2E2` | Aksi hapus, logout, error koneksi |

> **Aturan Tombol:** Tombol CTA utama **wajib** memakai **Biru Royal Kariantara** (`linear-gradient(135deg, #1E3993, #0B1F5C)` atau `#1E3993`) atau **Yellow 500** (`#FDB800` teks `#0F172A`) untuk aksi sorotan—**bukan hitam pekat**.

## 4. Arsitektur Layout (Modular Bento Clean)
* **Shell:** Sidebar kiri putih (`236px`) + Topbar pencarian cepat, Notifikasi (popover), Profile (dropdown), dan tombol aksi cepat.
* **Sidebar Bawah:** Grup `SETTINGS` berisi **Settings** (ikon gear) dan **Logout** (ikon pintu keluar).
* **Dashboard-First:** Halaman `Beranda`, `Pemetaan Skill`, `Lowongan`, `Skill Gap`, dan `Portofolio` **wajib** tampil sebagai dashboard informatif terlebih dahulu. Form input (`Tambah Proyek + STAR AI`, `Input Pengalaman / Upload CV`) dibuka melalui modal native `<dialog closedby="any">` saat tombol aksi diklik.
* **Maskot 3D Kara:** Hadir secara proporsional di kartu *Saran Cepat* dan tombol *floating* `Tanya Kara` di pojok kanan bawah.
