# Design System Specification: CyberAge Editorial-Tech Dark

> **Role:** Senior UI/UX & Design Systems Architect  
> **Reference:** CyberAge Technology & Digital Agency Portfolio  
> **Aesthetic Direction:** High-Contrast Editorial-Tech Dark Mode — memadukan tipografi *sharp-serif* klasik berkarakter editorial dengan latar belakang *obsidian dark*, aksen *vermilion crimson* yang agresif, serta geometri sudut diagonal (*leaf-cut radius*) yang futuristik.

---

## 1. Design Principles & Visual Identity

1. **Editorial Meets Futurism:** Kontras tajam antara judul ber-serif tinggi (*high-contrast serif*) bergaya majalah modern dengan elemen teknologi seperti *3D wireframe mesh*, gradien atmosferik, dan struktur *bento grid*.
2. **Obsidian Depth Hierarchy:** Menggunakan hitam pekat (`#050505`) sebagai kanvas utama agar kartu konten berwarna *charcoal* (`#1A1A1A`) dan aksen merah-oranye (`#E63917`) tampil menonjol tanpa memerlukan bayangan (*drop shadow*) yang berat.
3. **Asymmetric Organic Geometry:** Menghindari sudut kotak yang kaku maupun kapsul yang terlalu bulat dengan menerapkan **diagonal leaf-cut border radius** (kombinasi sudut tajam `0px` dan sudut melengkung besar `32px–40px` secara berseberangan).
4. **Kinetic Rhythm:** Pemanfaatan *oversized marquee typography*, tata letak kartu bertingkat (*stepped/staggered height*), dan tata letak split-screen asimetris untuk menciptakan aliran visual yang dinamis saat di-*scroll*.

---

## 2. Color System (Design Tokens)

### 2.1 Background & Surface Colors
| Token Name | Hex Code | RGB | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#050505` | `rgb(5, 5, 5)` | Latar belakang utama halaman (*Primary Page Background*) |
| `--bg-surface-1` | `#121212` | `rgb(18, 18, 18)` | Latar belakang section sekunder & input form |
| `--bg-surface-2` | `#1A1A1A` | `rgb(26, 26, 26)` | Kartu standar (*Bento Cards, Service Cards, Pricing Cards*) |
| `--bg-surface-3` | `#242424` | `rgb(36, 36, 36)` | Kartu interaktif / state *hover* pada surface |
| `--bg-glass` | `rgba(18, 18, 18, 0.75)` | `rgba(18, 18, 18, 0.75)` | Sticky navigation bar dengan `backdrop-filter: blur(12px)` |

### 2.2 Brand & Accent Colors
| Token Name | Hex Code | RGB | Usage |
| :--- | :--- | :--- | :--- |
| `--accent-primary` | `#E63917` | `rgb(230, 57, 23)` | Tombol CTA utama, highlight kata pada judul, ikon garis, badge *"Best Value"*, teks `AGE` pada logo |
| `--accent-primary-hover` | `#FF4B26` | `rgb(255, 75, 38)` | State *hover* pada tombol CTA utama & tautan aktif |
| `--accent-glow-red` | `rgba(230, 57, 23, 0.35)` | `rgba(230, 57, 23, 0.35)` | Cahaya atmosferik (*ambient glow*) pada elemen 3D Hero |
| `--accent-glow-purple` | `rgba(74, 20, 92, 0.45)` | `rgba(74, 20, 92, 0.45)` | Gradien latar belakang sekunder pada Hero Section |

### 2.3 Text & Border Colors
| Token Name | Hex Code | Contrast / Usage |
| :--- | :--- | :--- |
| `--text-primary` | `#FFFFFF` | Judul utama, angka statistik, nama tim/klien, teks tombol utama |
| `--text-secondary` | `#A3A3A3` | Paragraf deskripsi, sub-teks kartu, label sekunder |
| `--text-muted` | `#666666` | Placeholder input, metadata tanggal blog, copyright footer |
| `--border-subtle` | `#262626` | Garis pemisah tipis (*divider*), border kartu harga, border input |
| `--border-strong` | `#3D3D3D` | Border tombol sekunder (*ghost button*) dan state fokus input |

### 2.4 Signature Gradients
* **Hero Ambient Mesh Gradient:**
  ```css
  background: radial-gradient(circle at 75% 50%, rgba(230, 57, 23, 0.28) 0%, rgba(68, 18, 89, 0.32) 45%, #050505 85%);
  ```
* **Dark Card Overlay Fade:**
  ```css
  background: linear-gradient(180deg, rgba(26, 26, 26, 0.95) 0%, rgba(18, 18, 18, 1) 100%);
  ```

---

## 3. Typography System

### 3.1 Font Families
* **Display & Headings (`--font-display`):** `'Cinzel'`, `'Cormorant Garamond'`, atau `'Playfair Display'`, serif.
  * *Karakteristik:* Serif berujung tajam (*wedge/triangular serifs*), proporsi huruf kapital yang megah, selalu menggunakan `text-transform: uppercase`.
* **Body, UI & Numerals (`--font-sans`):** `'Plus Jakarta Sans'`, `'Inter'`, atau `'DM Sans'`, sans-serif.
  * *Karakteristik:* Geometris bersih, keterbacaan tinggi pada ukuran kecil, dan angka tabular yang tegas untuk harga serta metrik statistik.

### 3.2 Type Scale & Hierarchy

| Role | Font Family | Size (Desktop / Mobile) | Weight | Line Height | Letter Spacing | Casing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Mega Wordmark (Footer)** | `--font-display` | `140px` / `48px` | `500` (Medium) | `0.95` | `0.04em` | `UPPERCASE` |
| **Hero Display (H1)** | `--font-display` | `64px` / `36px` | `500` (Medium) | `1.10` | `0.02em` | `UPPERCASE` |
| **Marquee Ticker** | `--font-display` | `72px` / `40px` | `400` (Regular) | `1.05` | `0.03em` | `UPPERCASE` |
| **Section Title (H2)** | `--font-display` | `48px` / `30px` | `500` (Medium) | `1.15` | `0.02em` | `UPPERCASE` |
| **Card Title (H3)** | `--font-display` | `22px` / `18px` | `500` (Medium) | `1.30` | `0.03em` | `UPPERCASE` |
| **Stat Counter Number** | `--font-sans` | `56px` / `40px` | `600` (SemiBold) | `1.00` | `-0.02em` | `UPPERCASE` |
| **Pricing Figure** | `--font-sans` | `48px` / `36px` | `700` (Bold) | `1.10` | `-0.02em` | Normal |
| **Eyebrow / Kicker** | `--font-sans` | `12px` / `11px` | `500` (Medium) | `1.40` | `0.15em` | `UPPERCASE` |
| **Body Copy** | `--font-sans` | `15px` / `14px` | `400` (Regular) | `1.65` | `0.00em` | Sentence case |
| **Navigation & Button** | `--font-sans` | `14px` / `14px` | `500` (Medium) | `1.00` | `0.02em` | Title / Sentence |

> **Aturan Highlight Teks:** Dalam setiap judul besar (`H1` dan `H2`), 1 hingga 2 kata kunci utama wajib diberi warna `--accent-primary` (`#E63917`) untuk menciptakan titik fokus visual (contoh: *"SCULPTING DIGITAL **DOMINANCE** TOGETHER"* atau *"YOUR DIGITAL PARTNER FOR BUSINESS **GROWTH**"*).

---

## 4. Layout, Grid & Spacing System

### 4.1 Container & Grid Structure
* **Max Container Width:** `1320px` (dengan padding horizontal `40px` pada desktop dan `20px` pada mobile).
* **Base Grid:** `12-Column CSS Grid` dengan `gap: 24px` (komponen rapat) hingga `gap: 32px` (antar kartu utama).
* **Section Vertical Rhythm:** Padding vertikal `112px` (`7rem`) pada desktop dan `64px` (`4rem`) pada mobile di setiap section.

### 4.2 Signature Shape & Border Radius Tokens
Identitas paling khas dari referensi desain ini adalah penggunaan sudut membulat asimetris:

```css
/* Sudut Standar Komponen Kecil (Tombol, Input, Badge) */
--radius-sm: 6px;

/* Sudut Kartu Bento & Pricing Standar */
--radius-card: 16px;

/* Sudut Khas "Leaf-Cut" (Diagonal Asimetris untuk Bento, Foto Tim, & Showcase) */
--radius-leaf-right: 0px 36px 0px 36px;
--radius-leaf-left: 36px 0px 36px 0px;
--radius-top-right-cut: 0px 48px 0px 0px;

/* Sudut Lingkaran Penuh (Avatar Testimoni, Ikon Panah Tombol) */
--radius-full: 9999px;
```

---

## 5. Core UI Components Specification

### 5.1 Navigation Header
* **Struktur:** Flexbox 3-bagian (`justify-content: space-between`, tinggi `80px`, posisi `sticky top: 0`, z-index `50`).
* **Kiri (Brand):** Ikon geometris tajam + Wordmark `CYBER` (`#FFFFFF`) + `AGE` (`#E63917`).
* **Tengah (Menu Links):** Horizontal list (`gap: 32px`). Link aktif berwarna `#E63917`, link non-aktif `#FFFFFF` dengan transisi ke `#E63917` saat *hover*.
* **Kanan (Actions):**
  1. Tombol ikon profil sirkular (`40px x 40px`, background `#1A1A1A`, border `1px solid #262626`).
  2. Tombol CTA `Contact` (`#E63917` fill, `border-radius: 6px`, padding `10px 20px`, dilengkapi ikon lingkaran kecil dengan panah kanan).

### 5.2 Buttons
* **Primary Button (`.btn-primary`):**
  * Background: `#E63917` | Text: `#FFFFFF` | Radius: `6px` | Padding: `12px 24px`
  * Elemen internal: Teks label + ikon panah kanan di dalam lingkaran transparan putih (`18px x 18px`, `border: 1px solid rgba(255,255,255,0.6)`).
  * Hover: Background `#FF4B26`, ikon panah bergeser `translateX(3px)`.
* **Secondary / Outline Button (`.btn-outline`):**
  * Background: `#121212` | Text: `#FFFFFF` | Border: `1px solid #333333` | Radius: `6px` | Padding: `12px 24px`
  * Hover: Border `#E63917`, background `#1A1A1A`.

### 5.3 Service Cards (Sticky Split Layout)
* **Layout:** Grid 12 kolom (`4 kolom` kiri bersifat `position: sticky; top: 120px` berisi judul & tombol *All Services*; `8 kolom` kanan berisi grid `2x2` kartu layanan).
* **Anatomi Kartu:**
  * Background: `#1A1A1A`, `border-radius: 16px`, `padding: 40px 32px`, `text-align: center`.
  * **Ikon:** Ukuran `44px x 44px` bergaya *thin stroke* (`1.5px`) berwarna `#E63917` di bagian atas tengah.
  * **Judul:** `--font-display`, `20px`, `UPPERCASE`, `#FFFFFF`, margin atas `24px`.
  * **Deskripsi:** `--font-sans`, `14px`, `#A3A3A3`, margin atas `12px`.

### 5.4 Stepped Impact Counters ("Our Impact in Numbers")
* **Header:** Marquee teks berjalan horizontal berukuran `72px` (`OUR IMPACT IN NUMBERS`) dengan selang-seling warna `#FFFFFF` dan `#E63917`.
* **Layout Kartu:** 4 kolom sejajar bawah (`align-items: flex-end`) dengan tinggi kartu bertingkat (*staircase effect*):
  * Kolom 1 (`+70K` - Completed Projects): `min-height: 220px`
  * Kolom 2 (`+500` - Experts Team): `min-height: 260px`
  * Kolom 3 (`+10K` - Clients Served): `min-height: 300px`
  * Kolom 4 (`+25` - Years of Experience): `min-height: 250px`
* **Styling:** Background `#1A1A1A`, `border-radius: 16px 16px 0 0` atau `16px`, angka rata kiri atas (`56px`, `#FFFFFF`), label rata kiri bawah (`13px`, `UPPERCASE`, `#FFFFFF` dengan sub-keterangan `#A3A3A3`).

### 5.5 Pricing Cards
* **Layout:** 3 kolom sejajar (`STARTER`, `BUSINESS`, `ENTERPRISE`), `gap: 24px`.
* **Card Styling:** Background `#121212`, `border: 1px solid #262626`, `border-radius: 16px`, `padding: 40px 32px`.
* **Featured Card (`BUSINESS`):**
  * Memiliki floating pill badge di tengah atas (`top: -14px`): Background `#E63917`, teks `"Best Value"` (`12px`, `#FFFFFF`, `border-radius: 4px`, `padding: 4px 12px`).
  * Border sedikit lebih terang (`1px solid #3D3D3D`) dengan background `#181818`.
* **Checklist Item:** Menggunakan ikon centang garis berwarna `#E63917` dengan teks fitur rata tengah/kiri berwarna `#D4D4D4` dan garis pemisah horizontal tipis (`1px solid #1F1F1F`).

### 5.6 Portfolio / Team Portrait Cards
* **Struktur:** 4 kolom grid (`gap: 24px`) dengan efek *vertical stagger* (kolom ke-1 dan ke-3 sedikit lebih tinggi/rendah `32px` dari kolom ke-2 dan ke-4).
* **Image Container:** Rasio aspek `3:4`, menggunakan `--radius-leaf-right` (`0px 36px 0px 36px`), `overflow: hidden`.
* **Caption:** Nama (`--font-display`, `18px`, `UPPERCASE`), Jabatan (`13px`, `#A3A3A3`), dan baris ikon sosial media minimalis (`16px`, `#FFFFFF`).

### 5.7 Form Inputs & Contact Module
* **Input Field Styling:**
  * Background: `#1A1A1A`
  * Border: `1px solid #262626` (Focus: `1px solid #E63917`)
  * Border Radius: `6px`
  * Padding: `14px 16px`
  * Text Color: `#FFFFFF` | Placeholder: `#737373`
* **Submit Button:** Full-width (`width: 100%`), background `#E63917`, teks `#FFFFFF`, tinggi `48px`, `border-radius: 6px`.

---

## 6. Motion & Interaction Guidelines

* **Transitions:** Gunakan kurva akselerasi halus `cubic-bezier(0.22, 1, 0.36, 1)` dengan durasi `300ms` untuk hover tombol dan kartu.
* **Image Hover:** Foto pada kartu portofolio/tim melakukan skala halus `transform: scale(1.04)` selama `500ms` di dalam kontainer `overflow: hidden`.
* **Marquee Animation:** Animasi translasi linear tanpa jeda (`animation: marquee 25s linear infinite`) pada teks ticker *Our Impact In Numbers*.
* **Scroll Reveal:** Elemen teks dan kartu muncul secara bertahap dari bawah ke atas (`translateY(24px)` ke `translateY(0)`, `opacity: 0` ke `1`) dengan jeda *stagger* `100ms` antar kartu.

---

## 7. CSS Variables Ready-to-Use (`tokens.css`)

```css
:root {
  /* Colors - Surfaces */
  --bg-canvas: #050505;
  --bg-surface-1: #121212;
  --bg-surface-2: #1A1A1A;
  --bg-surface-3: #242424;

  /* Colors - Accents */
  --accent-primary: #E63917;
  --accent-primary-hover: #FF4B26;
  --accent-glow-red: rgba(230, 57, 23, 0.35);
  --accent-glow-purple: rgba(74, 20, 92, 0.45);

  /* Colors - Typography & Borders */
  --text-primary: #FFFFFF;
  --text-secondary: #A3A3A3;
  --text-muted: #666666;
  --border-subtle: #262626;
  --border-strong: #3D3D3D;

  /* Typography */
  --font-display: 'Cinzel', 'Cormorant Garamond', Georgia, serif;
  --font-sans: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif;

  /* Border Radii */
  --radius-sm: 6px;
  --radius-card: 16px;
  --radius-leaf-right: 0px 36px 0px 36px;
  --radius-leaf-left: 36px 0px 36px 0px;
  --radius-full: 9999px;

  /* Layout & Spacing */
  --container-max: 1320px;
  --section-py: 7rem;
  --grid-gap: 1.5rem;
}
```