# Design System Specification: CyberAge Editorial-Tech Dark (Vanilla Stack)

> **Role:** Senior UI/UX & Design Systems Architect
>
> **Target Stack:** Pure Vanilla HTML5, CSS3 (Custom Properties, Grid, Flexbox), & Vanilla JavaScript (ES6+ IntersectionObserver) — **Tanpa Framework CSS/JS apapun**.
>
> **Reference:** CyberAge Technology & Digital Agency Portfolio
>
> **Aesthetic Direction:** High-Contrast Editorial-Tech Dark Mode — memadukan tipografi *sharp-serif* klasik berkarakter editorial dengan latar belakang *obsidian dark*, aksen *vermilion crimson* yang agresif, serta geometri sudut diagonal (*leaf-cut radius*) yang futuristik.

---

## 1. Design Principles & Visual Identity

1. **Editorial Meets Futurism:** Kontras tajam antara judul ber-serif tinggi (*high-contrast serif*) bergaya majalah modern dengan elemen teknologi seperti *3D wireframe mesh*, gradien atmosferik, dan struktur *bento grid*.
2. **Obsidian Depth Hierarchy:** Menggunakan hitam pekat (`#050505`) sebagai kanvas utama agar kartu konten berwarna *charcoal* (`#1A1A1A`) dan aksen merah-oranye (`#E63917`) tampil menonjol tanpa memerlukan bayangan (*drop shadow*) yang berat.
3. **Asymmetric Organic Geometry:** Menghindari sudut kotak yang kaku maupun kapsul yang terlalu bulat dengan menerapkan **diagonal leaf-cut border radius** (kombinasi sudut tajam `0px` dan sudut melengkung besar `32px–40px` secara berseberangan).
4. **Kinetic Rhythm:** Pemanfaatan *oversized marquee typography* berbasis CSS `@keyframes`, tata letak kartu bertingkat (*stepped/staggered height*), dan tata letak split-screen asimetris untuk menciptakan aliran visual yang dinamis saat di-*scroll*.

---

## 2. Color System (Design Tokens)

### 2.1 Background & Surface Colors

| Token Name | Hex Code | RGB | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#050505` | `rgb(5, 5, 5)` | Latar belakang utama halaman (`<body>`) |
| `--bg-surface-1` | `#121212` | `rgb(18, 18, 18)` | Latar belakang section sekunder & kartu pricing |
| `--bg-surface-2` | `#1A1A1A` | `rgb(26, 26, 26)` | Kartu standar (*Bento Cards, Service Cards, Inputs*) |
| `--bg-surface-3` | `#242424` | `rgb(36, 36, 36)` | Kartu interaktif / state `:hover` pada surface |
| `--bg-glass` | `rgba(18, 18, 18, 0.75)` | `rgba(18, 18, 18, 0.75)` | Sticky `<header>` dengan `backdrop-filter: blur(12px)` |

### 2.2 Brand & Accent Colors

| Token Name | Hex Code | RGB | Usage |
| :--- | :--- | :--- | :--- |
| `--accent-primary` | `#E63917` | `rgb(230, 57, 23)` | Tombol CTA utama, `<span class="text-accent">` pada judul, ikon garis, badge *"Best Value"*, teks `AGE` pada logo |
| `--accent-primary-hover` | `#FF4B26` | `rgb(255, 75, 38)` | State `:hover` pada tombol CTA utama & tautan aktif |
| `--accent-glow-red` | `rgba(230, 57, 23, 0.35)` | `rgba(230, 57, 23, 0.35)` | Cahaya atmosferik (*ambient glow*) pada elemen visual Hero |
| `--accent-glow-purple` | `rgba(74, 20, 92, 0.45)` | `rgba(74, 20, 92, 0.45)` | Gradien latar belakang sekunder pada Hero Section |

### 2.3 Text & Border Colors

| Token Name | Hex Code | Contrast / Usage |
| :--- | :--- | :--- |
| `--text-primary` | `#FFFFFF` | Judul utama, angka statistik, nama tim/klien, teks tombol utama |
| `--text-secondary` | `#A3A3A3` | Paragraf deskripsi, sub-teks kartu, label sekunder |
| `--text-muted` | `#666666` | `::placeholder` input, metadata tanggal blog, copyright footer |
| `--border-subtle` | `#262626` | Garis pemisah tipis (`<hr>`), border kartu harga, border input |
| `--border-strong` | `#3D3D3D` | Border tombol sekunder (`.btn-outline`) dan state `:focus` input |

### 2.4 Signature Gradients

```css
/* Hero Ambient Mesh Gradient */
.hero-ambient-bg {
  background: radial-gradient(
    circle at 75% 50%,
    rgba(230, 57, 23, 0.28) 0%,
    rgba(68, 18, 89, 0.32) 45%,
    #050505 85%
  );
}

/* Dark Card Overlay Fade */
.card-overlay-fade {
  background: linear-gradient(
    180deg,
    rgba(26, 26, 26, 0.95) 0%,
    rgba(18, 18, 18, 1) 100%
  );
}
```

---

## 3. Typography System

### 3.1 Google Fonts Import & Families

Wajib memuat font melalui `<link>` standar di `<head>` HTML:
* **Display & Headings (`--font-display`):** `'Cinzel'`, `'Cormorant Garamond'`, Georgia, serif (`weight: 400, 500, 600`). Selalu gunakan `text-transform: uppercase`.
* **Body, UI & Numerals (`--font-sans`):** `'Plus Jakarta Sans'`, `'Inter'`, -apple-system, sans-serif (`weight: 400, 500, 600, 700`).

### 3.2 Responsive Type Scale (`clamp()` Ready)

Gunakan fungsi CSS `clamp()` agar tipografi beradaptasi mulus tanpa media query berlebihan:

| Role | Font Family | CSS `clamp()` Size | Weight | Line Height | Letter Spacing | Casing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Mega Wordmark (Footer)** | `--font-display` | `clamp(3rem, 10vw, 8.75rem)` | `500` | `0.95` | `0.04em` | `UPPERCASE` |
| **Hero Display (`h1`)** | `--font-display` | `clamp(2.25rem, 5vw, 4rem)` | `500` | `1.10` | `0.02em` | `UPPERCASE` |
| **Marquee Ticker** | `--font-display` | `clamp(2.5rem, 6vw, 4.5rem)` | `400` | `1.05` | `0.03em` | `UPPERCASE` |
| **Section Title (`h2`)** | `--font-display` | `clamp(1.875rem, 4vw, 3rem)` | `500` | `1.15` | `0.02em` | `UPPERCASE` |
| **Card Title (`h3`)** | `--font-display` | `clamp(1.125rem, 2vw, 1.375rem)` | `500` | `1.30` | `0.03em` | `UPPERCASE` |
| **Stat Counter Number** | `--font-sans` | `clamp(2.5rem, 4.5vw, 3.5rem)` | `600` | `1.00` | `-0.02em` | `UPPERCASE` |
| **Pricing Figure** | `--font-sans` | `clamp(2.25rem, 3.5vw, 3rem)` | `700` | `1.10` | `-0.02em` | Normal |
| **Eyebrow / Kicker** | `--font-sans` | `0.75rem` (`12px`) | `500` | `1.40` | `0.15em` | `UPPERCASE` |
| **Body Copy** | `--font-sans` | `0.9375rem` (`15px`) | `400` | `1.65` | `0.00em` | Sentence case |
| **Navigation & Button** | `--font-sans` | `0.875rem` (`14px`) | `500` | `1.00` | `0.02em` | Title / Sentence |

> **Aturan Highlight Teks:** Dalam setiap `<h1>` dan `<h2>`, bungkus 1–2 kata kunci dengan `<span class="text-accent">` (`color: var(--accent-primary)`) untuk menciptakan titik fokus visual (contoh: `SCULPTING DIGITAL <span class="text-accent">DOMINANCE</span> TOGETHER`).

---

## 4. Layout, Grid & Responsive Breakpoints

### 4.1 Container & Base Grid

```css
.container {
  width: 100%;
  max-width: var(--container-max); /* 1320px */
  margin-inline: auto;
  padding-inline: clamp(1.25rem, 4vw, 2.5rem);
}

.section {
  padding-block: clamp(4rem, 8vw, 7rem);
}
```

### 4.2 Responsive Breakpoints (Mobile-First)

* **Mobile Default (`< 768px`):** Semua multi-column grid jatuh menjadi `grid-template-columns: 1fr;`. Efek *vertical stagger* pada kartu tim dan *sticky* pada split-layout dinonaktifkan (`position: static`).
* **Tablet (`@media (min-width: 768px)`):** Grid 4 kolom berubah menjadi `repeat(2, 1fr)`.
* **Desktop (`@media (min-width: 1024px)`):** Mengaktifkan penuh 12-column grid, sticky split-screen, stepped staircase cards, dan staggered portrait cards.

### 4.3 Signature Shape & Border Radius Tokens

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

## 5. Core UI Components (Pure HTML & CSS Spec)

### 5.1 Navigation Header (`<header class="navbar">`)

* **Layout:** `display: flex; align-items: center; justify-content: space-between; height: 80px; position: sticky; top: 0; z-index: 50;` dengan `background: var(--bg-glass); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-subtle);`.
* **Brand Logo:** `CYBER` (`#FFFFFF`) + `<span class="text-accent">AGE</span>` (`#E63917`) menggunakan `--font-display`.
* **Nav Menu:** `<ul class="nav-links">` dengan `display: flex; gap: 2rem; list-style: none;`. Pada mobile (`< 1024px`), disembunyikan dan diganti dengan tombol hamburger yang men-toggle class `.is-open` via Vanilla JS.
* **Actions:** Tombol ikon profil sirkular (`40px × 40px`, `border-radius: 50%`) + tombol CTA `.btn-primary`.

### 5.2 Buttons (`.btn-primary` & `.btn-outline`)

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.625rem;
  padding: 0.75rem 1.5rem;
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 300ms cubic-bezier(0.22, 1, 0.36, 1);
}

.btn-primary {
  background-color: var(--accent-primary);
  color: var(--text-primary);
  border: 1px solid var(--accent-primary);
}

.btn-primary:hover {
  background-color: var(--accent-primary-hover);
  border-color: var(--accent-primary-hover);
}

.btn-primary .btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: var(--radius-full);
  border: 1px solid rgba(255, 255, 255, 0.6);
  transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
}

.btn-primary:hover .btn-icon {
  transform: translateX(3px);
}

.btn-outline {
  background-color: var(--bg-surface-1);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
}

.btn-outline:hover {
  background-color: var(--bg-surface-2);
  border-color: var(--accent-primary);
}
```

### 5.3 Service Cards (Sticky Split Layout)

* **Desktop Grid:** `display: grid; grid-template-columns: 4fr 8fr; gap: 2rem; align-items: start;`.
* **Left Column:** `position: sticky; top: 120px;` berisi eyebrow, `<h2>`, deskripsi singkat, dan tombol `.btn-outline`.
* **Right Column:** Sub-grid `display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem;`.
* **Card Anatomy (`.service-card`):**
  * `background: var(--bg-surface-2); border-radius: var(--radius-card); padding: 2.5rem 2rem; text-align: center; border: 1px solid transparent; transition: border-color 300ms ease, background-color 300ms ease;`
  * Hover: `background-color: var(--bg-surface-3); border-color: var(--border-strong);`
  * Ikon SVG inline berukuran `44px × 44px`, `stroke: var(--accent-primary)`, `stroke-width: 1.5`.

### 5.4 Stepped Impact Counters ("Our Impact in Numbers")

* **Marquee Ticker:** Menggunakan dua `<div>` identik di dalam wrapper `overflow: hidden; white-space: nowrap;` yang digerakkan dengan CSS `@keyframes marquee`.
* **Staircase Grid (Desktop):** `display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; align-items: end;`.
  * `.stat-card:nth-child(1)` (`+70K`): `min-height: 220px;`
  * `.stat-card:nth-child(2)` (`+500`): `min-height: 260px;`
  * `.stat-card:nth-child(3)` (`+10K`): `min-height: 300px;`
  * `.stat-card:nth-child(4)` (`+25`): `min-height: 250px;`
* **Card Internal Layout:** `display: flex; flex-direction: column; justify-content: space-between; background: var(--bg-surface-2); border-radius: var(--radius-card); padding: 2rem;`.

### 5.5 Pricing Cards

* **Grid:** `display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; align-items: stretch;`.
* **Standard Card (`.pricing-card`):** `background: var(--bg-surface-1); border: 1px solid var(--border-subtle); border-radius: var(--radius-card); padding: 2.5rem 2rem; position: relative;`.
* **Featured Card (`.pricing-card.is-featured`):**
  * `background: #181818; border-color: var(--border-strong);`
  * Badge `.pricing-badge`: `position: absolute; top: -14px; left: 50%; transform: translateX(-50%); background: var(--accent-primary); color: #FFFFFF; font-size: 0.75rem; font-weight: 600; padding: 0.25rem 0.75rem; border-radius: 4px;`.

### 5.6 Portfolio / Team Portrait Cards

* **Grid (Desktop):** `display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem;`.
* **Vertical Stagger Effect:**
  ```css
  @media (min-width: 1024px) {
    .portrait-card:nth-child(even) {
      transform: translateY(2rem);
    }
  }
  ```
* **Image Frame:** `aspect-ratio: 3 / 4; border-radius: var(--radius-leaf-right); overflow: hidden; margin-bottom: 1rem;` dengan `img { width: 100%; height: 100%; object-fit: cover; transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1); }` dan `.portrait-card:hover img { transform: scale(1.04); }`.

### 5.7 Form Inputs & Contact Module

* **Input & Textarea:** `width: 100%; background: var(--bg-surface-2); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 0.875rem 1rem; color: var(--text-primary); font-family: var(--font-sans); font-size: 0.9375rem; outline: none; transition: border-color 250ms ease;`.
* **Focus State:** `input:focus, textarea:focus { border-color: var(--accent-primary); }`.

---

## 6. Motion & Vanilla JS Interaction Guidelines

Seluruh interaktivitas wajib menggunakan **Vanilla JavaScript (ES6+)** tanpa library eksternal:

1. **Infinite Marquee (`@keyframes`):**
   ```css
   @keyframes marquee {
     0% { transform: translateX(0%); }
     100% { transform: translateX(-50%); }
   }
   .marquee-track {
     display: flex;
     width: max-content;
     animation: marquee 25s linear infinite;
   }
   .marquee-track:hover {
     animation-play-state: paused;
   }
   ```

2. **Scroll Reveal (`IntersectionObserver`):**
   * Tambahkan class `.reveal` pada elemen target (`opacity: 0; transform: translateY(24px); transition: opacity 600ms ease, transform 600ms cubic-bezier(0.22, 1, 0.36, 1);`).
   * Saat elemen memasuki viewport (`threshold: 0.15`), tambahkan class `.is-visible` (`opacity: 1; transform: translateY(0);`).

3. **Animated Stat Counters:**
   * Gunakan `IntersectionObserver` + `requestAnimationFrame` untuk menganimasikan angka statistik (`+70K`, `+500`, `+10K`, `+25`) dari `0` ke nilai target yang disimpan pada atribut `data-target` saat section terlihat di layar.

---

## 7. Ready-to-Use Base CSS (`styles.css` Foundation)

Gunakan blok CSS ini sebagai fondasi utama di bagian paling atas file `styles.css`:

```css
:root {
  /* Colors - Surfaces */
  --bg-canvas: #050505;
  --bg-surface-1: #121212;
  --bg-surface-2: #1A1A1A;
  --bg-surface-3: #242424;
  --bg-glass: rgba(18, 18, 18, 0.75);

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
  --radius-top-right-cut: 0px 48px 0px 0px;
  --radius-full: 9999px;

  /* Layout & Spacing */
  --container-max: 1320px;
  --grid-gap: 1.5rem;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  font-family: var(--font-sans);
}

body {
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  line-height: 1.65;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

.text-accent {
  color: var(--accent-primary);
}
```