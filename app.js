"use strict";

/* =========================================================
   1. DATA DUMMY AWAL (Untuk Tes Lokal Tahap Foundation)
   ========================================================= */
const FALLBACK_IMAGE_URL = "https://placehold.co/600x400";

const DUMMY_PORTFOLIOS = [
  {
    id: "dummy-1",
    title: "Latihan Layout Web Semantik HTML5 & CSS",
    category: "Proyek Web",
    summary: "Eksperimen membuat halaman profil sederhana menggunakan tag HTML semantik dan CSS Grid.",
    content:
      "Pada proyek latihan ini, saya mencoba mempraktikkan struktur HTML5 semantik seperti header, main, section, article, dan footer. Untuk tata letaknya, saya menggunakan CSS Grid agar kartu konten tersusun rapi dalam 3 kolom di layar desktop dan otomatis menyesuaikan di layar HP.",
    image_url: "https://placehold.co/600x400?text=Proyek+Web+Semantik",
    created_at: "2026-12-10T08:00:00Z",
  },
  {
    id: "dummy-2",
    title: "Catatan Belajar JavaScript Dasar dari YouTube",
    category: "Catatan Belajar",
    summary: "Rangkuman materi variabel, fungsi, array, dan manipulasi DOM untuk pemula.",
    content:
      "Selama belajar JavaScript lewat YouTube, hal paling penting yang saya catat adalah cara memilih elemen HTML dengan document.getElementById, menambahkan event listener, serta memisahkan logika agar tidak error saat elemen tidak ditemukan di halaman lain.",
    image_url: "https://placehold.co/600x400?text=Catatan+JavaScript",
    created_at: "2026-12-12T10:30:00Z",
  },
];

/* =========================================================
   2. KONFIGURASI SUPABASE (Isi saat tahap integrasi)
   ========================================================= */
// TODO: INTEGRASI SUPABASE - Ganti dengan URL dan Anon Key proyek Supabase kamu
const SUPABASE_URL = "https://dfdnumknkrcwasvgwuay.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_hRzIQEKyqcRc5as1fj1-Uw_lu0dXxrk";

const STORAGE_KEYS = {
  PORTFOLIOS: "rama_portfolio_dummy_items_v1",
  ADMIN_SESSION: "rama_portfolio_dummy_session_v1",
};

function isSupabaseConfigured() {
  return (
    typeof window.supabase !== "undefined" &&
    SUPABASE_URL !== "YOUR_SUPABASE_URL" &&
    SUPABASE_ANON_KEY !== "YOUR_SUPABASE_ANON_KEY" &&
    SUPABASE_URL.startsWith("http")
  );
}

const supabaseClient = isSupabaseConfigured()
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

/* =========================================================
   3. HELPER STORAGE DUMMY & GAMBAR
   ========================================================= */
function readDummyPortfolios() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PORTFOLIOS);
    if (!raw) {
      localStorage.setItem(
        STORAGE_KEYS.PORTFOLIOS,
        JSON.stringify(DUMMY_PORTFOLIOS)
      );
      return [...DUMMY_PORTFOLIOS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DUMMY_PORTFOLIOS];
  } catch (error) {
    return [...DUMMY_PORTFOLIOS];
  }
}

function writeDummyPortfolios(items) {
  try {
    localStorage.setItem(STORAGE_KEYS.PORTFOLIOS, JSON.stringify(items));
  } catch (error) {
    // Abaikan jika localStorage tidak tersedia
  }
}

function getSafeImageUrl(url) {
  if (typeof url === "string" && url.trim() !== "") {
    return url.trim();
  }
  return FALLBACK_IMAGE_URL;
}

function applyImageWithFallback(imgElement, rawUrl, altText) {
  imgElement.alt = altText || "Gambar karya portofolio";
  imgElement.src = getSafeImageUrl(rawUrl);

  imgElement.onerror = function handleImageError() {
    imgElement.onerror = null;
    imgElement.src = FALLBACK_IMAGE_URL;
  };
}

/* =========================================================
   4. FUNGSI ASYNC DATA & AUTH (Siap Integrasi Supabase)
   ========================================================= */

// TODO: INTEGRASI SUPABASE - Ambil semua data dari tabel `portfolios`
async function fetchPortfolios() {
  if (supabaseClient) {
    const { data, error } = await supabaseClient
      .from("portfolios")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(error.message);
    }
    return data || [];
  }

  return readDummyPortfolios();
}

// TODO: INTEGRASI SUPABASE - Simpan konten baru ke tabel `portfolios`
async function createPortfolio(payload) {
  if (supabaseClient) {
    const { data, error } = await supabaseClient
      .from("portfolios")
      .insert([payload])
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }
    return data;
  }

  const currentItems = readDummyPortfolios();
  const newItem = {
    id: `dummy-${Date.now()}`,
    title: payload.title,
    category: payload.category,
    summary: payload.summary,
    content: payload.content,
    image_url: payload.image_url || "",
    created_at: new Date().toISOString(),
  };
  const updatedItems = [newItem, ...currentItems];
  writeDummyPortfolios(updatedItems);
  return newItem;
}

// TODO: INTEGRASI SUPABASE - Hapus konten berdasarkan id di tabel `portfolios`
async function deletePortfolio(id) {
  if (supabaseClient) {
    const { error } = await supabaseClient
      .from("portfolios")
      .delete()
      .eq("id", id);

    if (error) {
      throw new Error(error.message);
    }
    return true;
  }

  const currentItems = readDummyPortfolios();
  const filteredItems = currentItems.filter((item) => String(item.id) !== String(id));
  writeDummyPortfolios(filteredItems);
  return true;
}

// TODO: INTEGRASI SUPABASE - Cek sesi login admin dari Supabase Auth
async function getAdminSession() {
  if (supabaseClient) {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) {
      return null;
    }
    return data.session;
  }

  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

// TODO: INTEGRASI SUPABASE - Login menggunakan Email & Password ke Supabase Auth
async function loginAdmin(email, password) {
  if (supabaseClient) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }
    return data.session;
  }

  if (!email.trim() || !password.trim()) {
    throw new Error("Email dan password wajib diisi.");
  }

  const dummySession = {
    user: { email: email.trim() },
    mode: "dummy",
  };

  try {
    sessionStorage.setItem(
      STORAGE_KEYS.ADMIN_SESSION,
      JSON.stringify(dummySession)
    );
  } catch (error) {
    // Abaikan jika sessionStorage dibatasi
  }

  return dummySession;
}

// TODO: INTEGRASI SUPABASE - Logout admin dari Supabase Auth
async function logoutAdmin() {
  if (supabaseClient) {
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
    return true;
  }

  try {
    sessionStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
  } catch (error) {
    // Abaikan jika sessionStorage dibatasi
  }
  return true;
}

/* =========================================================
   5. LOGIKA HALAMAN PUBLIK (index.html)
   ========================================================= */
function openDetailModal(item) {
  const modal = document.getElementById("detail-modal");
  const modalImage = document.getElementById("modal-image");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalContent = document.getElementById("modal-content");

  if (!modal || !modalImage || !modalCategory || !modalTitle || !modalContent) {
    return;
  }

  applyImageWithFallback(modalImage, item.image_url, item.title);
  modalCategory.textContent = item.category || "Umum";
  modalTitle.textContent = item.title || "Tanpa Judul";
  modalContent.textContent = item.content || item.summary || "";

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  if (!modal) {
    return;
  }
  modal.hidden = true;
  document.body.style.overflow = "";
}

function setButtonLabel(buttonEl, labelText) {
  if (!buttonEl) {
    return;
  }
  const labelSpan = buttonEl.querySelector(".btn-label");
  if (labelSpan) {
    labelSpan.textContent = labelText;
  } else {
    buttonEl.textContent = labelText;
  }
}

let revealObserver = null;

function observeRevealItems() {
  const items = document.querySelectorAll(".reveal:not(.is-visible)");
  if (items.length === 0) {
    return;
  }

  if (typeof IntersectionObserver === "undefined") {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
  }

  items.forEach((el) => revealObserver.observe(el));
}

function initMobileNav() {
  const navToggleBtn = document.getElementById("nav-toggle-btn");
  const navLinks = document.getElementById("nav-links");

  if (!navToggleBtn || !navLinks) {
    return;
  }

  navToggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function createPortfolioCard(item, index = 0) {
  const card = document.createElement("article");
  card.className = "card portfolio-card card-overlay-fade reveal";
  card.style.transitionDelay = `${Math.min(index, 5) * 100}ms`;
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");

  const img = document.createElement("img");
  img.className = "portfolio-thumb";
  applyImageWithFallback(img, item.image_url, item.title);

  const body = document.createElement("div");
  body.className = "portfolio-card-body";

  const category = document.createElement("span");
  category.className = "category-badge";
  category.textContent = item.category || "Umum";

  const title = document.createElement("h3");
  title.className = "portfolio-card-title";
  title.textContent = item.title || "Tanpa Judul";

  const summary = document.createElement("p");
  summary.className = "portfolio-card-summary";
  summary.textContent = item.summary || "";

  body.appendChild(category);
  body.appendChild(title);
  body.appendChild(summary);
  card.appendChild(img);
  card.appendChild(body);

  card.addEventListener("click", () => openDetailModal(item));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDetailModal(item);
    }
  });

  return card;
}

function animateCounter(el, targetValue, duration = 1000) {
  if (!el) {
    return;
  }
  const endValue = Math.max(0, Number(targetValue) || 0);
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || endValue === 0) {
    el.textContent = String(endValue);
    return;
  }

  const startTime = performance.now();
  const startValue = Number(el.textContent) || 0;

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startValue + (endValue - startValue) * eased);
    el.textContent = String(current);
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

let statsVisible = false;

function initStatsObserver() {
  const statsGrid = document.getElementById("stats-grid");
  if (!statsGrid) {
    return;
  }

  const triggerAllCounters = () => {
    statsVisible = true;
    const counters = statsGrid.querySelectorAll(".stat-counter");
    counters.forEach((counterEl) => {
      const target = Number(counterEl.getAttribute("data-target")) || 0;
      animateCounter(counterEl, target, 1000);
    });
  };

  if (typeof IntersectionObserver === "undefined") {
    triggerAllCounters();
    return;
  }

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          triggerAllCounters();
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  statsObserver.observe(statsGrid);
}

function updateDynamicPortfolioStats(items) {
  const portfoliosCountEl = document.getElementById("stat-portfolios-count");
  const categoriesCountEl = document.getElementById("stat-categories-count");

  const totalCount = Array.isArray(items) ? items.length : 0;
  const uniqueCategories = new Set(
    (items || [])
      .map((item) => (item.category || "").trim().toLowerCase())
      .filter(Boolean)
  );

  if (portfoliosCountEl) {
    portfoliosCountEl.setAttribute("data-target", String(totalCount));
    if (statsVisible) {
      animateCounter(portfoliosCountEl, totalCount, 950);
    }
  }

  if (categoriesCountEl) {
    categoriesCountEl.setAttribute("data-target", String(uniqueCategories.size));
    if (statsVisible) {
      animateCounter(categoriesCountEl, uniqueCategories.size, 950);
    }
  }
}

async function initPublicPage() {
  const portfolioGrid = document.getElementById("portfolio-grid");
  const portfolioStatus = document.getElementById("portfolio-status");
  const modal = document.getElementById("detail-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  if (!portfolioGrid) {
    return;
  }

  initMobileNav();
  initStatsObserver();

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeDetailModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeDetailModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDetailModal();
    }
  });

  if (portfolioStatus) {
    portfolioStatus.textContent = "Memuat daftar karya...";
  }

  try {
    const items = await fetchPortfolios();
    updateDynamicPortfolioStats(items);
    portfolioGrid.innerHTML = "";

    if (items.length === 0) {
      if (portfolioStatus) {
        portfolioStatus.textContent = "Belum ada karya yang ditambahkan.";
      }
      return;
    }

    if (portfolioStatus) {
      portfolioStatus.textContent = "";
    }

    items.forEach((item, index) => {
      portfolioGrid.appendChild(createPortfolioCard(item, index));
    });
    observeRevealItems();
  } catch (error) {
    if (portfolioStatus) {
      portfolioStatus.textContent = `Gagal memuat karya: ${error.message}`;
    }
  }
}

/* =========================================================
   6. LOGIKA HALAMAN ADMIN CMS (admin.html)
   ========================================================= */
function setFormFeedback(message, isError = false) {
  const feedbackEl = document.getElementById("form-feedback");
  if (!feedbackEl) {
    return;
  }
  feedbackEl.textContent = message;
  feedbackEl.classList.toggle("error-text", isError);
  feedbackEl.hidden = !message;
}

function setLoginError(message) {
  const errorEl = document.getElementById("login-error");
  if (!errorEl) {
    return;
  }
  errorEl.textContent = message;
  errorEl.hidden = !message;
}

async function renderAdminContentList() {
  const listBody = document.getElementById("admin-content-list");
  const listStatus = document.getElementById("admin-list-status");

  if (!listBody) {
    return;
  }

  if (listStatus) {
    listStatus.textContent = "Memuat daftar konten...";
  }

  try {
    const items = await fetchPortfolios();
    listBody.innerHTML = "";

    if (items.length === 0) {
      if (listStatus) {
        listStatus.textContent = "Belum ada konten di database.";
      }
      return;
    }

    if (listStatus) {
      listStatus.textContent = `Total ${items.length} konten tersimpan.`;
    }

    items.forEach((item) => {
      const row = document.createElement("tr");

      const titleCell = document.createElement("td");
      titleCell.textContent = item.title || "-";

      const categoryCell = document.createElement("td");
      categoryCell.textContent = item.category || "-";

      const summaryCell = document.createElement("td");
      summaryCell.textContent = item.summary || "-";

      const actionCell = document.createElement("td");
      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn-danger";
      deleteBtn.textContent = "Hapus";
      deleteBtn.addEventListener("click", async () => {
        deleteBtn.disabled = true;
        deleteBtn.textContent = "Menghapus...";
        try {
          await deletePortfolio(item.id);
          await renderAdminContentList();
        } catch (error) {
          deleteBtn.disabled = false;
          deleteBtn.textContent = "Hapus";
          if (listStatus) {
            listStatus.textContent = `Gagal menghapus konten: ${error.message}`;
          }
        }
      });

      actionCell.appendChild(deleteBtn);
      row.appendChild(titleCell);
      row.appendChild(categoryCell);
      row.appendChild(summaryCell);
      row.appendChild(actionCell);
      listBody.appendChild(row);
    });
  } catch (error) {
    if (listStatus) {
      listStatus.textContent = `Gagal memuat konten: ${error.message}`;
    }
  }
}

async function applyAdminAuthGuard() {
  const loginSection = document.getElementById("login-section");
  const cmsDashboard = document.getElementById("cms-dashboard");
  const adminUserInfo = document.getElementById("admin-user-info");

  if (!loginSection || !cmsDashboard) {
    return;
  }

  const session = await getAdminSession();

  if (session) {
    loginSection.hidden = true;
    cmsDashboard.hidden = false;
    if (adminUserInfo) {
      const email = session.user && session.user.email ? session.user.email : "Admin";
      adminUserInfo.textContent = `Masuk sebagai: ${email}`;
    }
    await renderAdminContentList();
  } else {
    loginSection.hidden = false;
    cmsDashboard.hidden = true;
  }
}

async function initAdminPage() {
  const loginForm = document.getElementById("login-form");
  const logoutBtn = document.getElementById("logout-btn");
  const addContentForm = document.getElementById("add-content-form");

  if (!loginForm && !addContentForm) {
    return;
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      setLoginError("");

      const emailInput = document.getElementById("login-email");
      const passwordInput = document.getElementById("login-password");
      const submitBtn = document.getElementById("login-submit-btn");

      if (!emailInput || !passwordInput) {
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        setButtonLabel(submitBtn, "Memproses...");
      }

      try {
        await loginAdmin(emailInput.value, passwordInput.value);
        loginForm.reset();
        await applyAdminAuthGuard();
      } catch (error) {
        setLoginError(error.message || "Gagal login. Periksa email dan password.");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          setButtonLabel(submitBtn, "Masuk");
        }
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await logoutAdmin();
      await applyAdminAuthGuard();
    });
  }

  if (addContentForm) {
    const imageFileInput = document.getElementById("input-image-file");
    const previewWrap = document.getElementById("image-file-preview-wrap");
    const previewImg = document.getElementById("image-file-preview");
    const previewName = document.getElementById("image-file-name");
    const clearFileBtn = document.getElementById("clear-image-file-btn");
    let selectedImageDataUrl = "";

    const resetSelectedImageFile = () => {
      selectedImageDataUrl = "";
      if (imageFileInput) {
        imageFileInput.value = "";
      }
      if (previewImg) {
        previewImg.src = "";
      }
      if (previewName) {
        previewName.textContent = "";
      }
      if (previewWrap) {
        previewWrap.hidden = true;
      }
    };

    const compressImageFileToDataUrl = (file) =>
      new Promise((resolve, reject) => {
        if (!file.type || !file.type.startsWith("image/")) {
          reject(new Error("Format file harus berupa gambar (JPG, PNG, WEBP, atau GIF)."));
          return;
        }
        if (file.size > 10 * 1024 * 1024) {
          reject(new Error("Ukuran file terlalu besar (maksimal 10 MB)."));
          return;
        }

        const reader = new FileReader();
        reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
        reader.onload = () => {
          const rawDataUrl = typeof reader.result === "string" ? reader.result : "";
          if (file.type === "image/gif") {
            if (file.size > 3 * 1024 * 1024) {
              reject(new Error("Ukuran file GIF maksimal 3 MB."));
              return;
            }
            resolve(rawDataUrl);
            return;
          }

          const img = new Image();
          img.onerror = () => reject(new Error("File gambar tidak valid atau rusak."));
          img.onload = () => {
            const maxDim = 1200;
            let width = img.naturalWidth || img.width;
            let height = img.naturalHeight || img.height;

            if (width > maxDim || height > maxDim) {
              if (width >= height) {
                height = Math.round((height * maxDim) / width);
                width = maxDim;
              } else {
                width = Math.round((width * maxDim) / height);
                height = maxDim;
              }
            }

            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            if (!ctx) {
              resolve(rawDataUrl);
              return;
            }
            ctx.drawImage(img, 0, 0, width, height);

            let compressed = canvas.toDataURL("image/webp", 0.84);
            if (!compressed.startsWith("data:image/webp")) {
              compressed = canvas.toDataURL("image/jpeg", 0.84);
            }
            resolve(compressed);
          };
          img.src = rawDataUrl;
        };
        reader.readAsDataURL(file);
      });

    if (imageFileInput) {
      imageFileInput.addEventListener("change", async () => {
        setFormFeedback("");
        const file = imageFileInput.files && imageFileInput.files[0];
        if (!file) {
          resetSelectedImageFile();
          return;
        }

        try {
          selectedImageDataUrl = await compressImageFileToDataUrl(file);
          if (previewImg) {
            previewImg.src = selectedImageDataUrl;
          }
          if (previewName) {
            previewName.textContent = file.name;
          }
          if (previewWrap) {
            previewWrap.hidden = false;
          }
        } catch (error) {
          resetSelectedImageFile();
          setFormFeedback(error.message, true);
        }
      });
    }

    if (clearFileBtn) {
      clearFileBtn.addEventListener("click", () => {
        resetSelectedImageFile();
      });
    }

    addContentForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      setFormFeedback("");

      const titleInput = document.getElementById("input-title");
      const categoryInput = document.getElementById("input-category");
      const imageUrlInput = document.getElementById("input-image-url");
      const summaryInput = document.getElementById("input-summary");
      const contentInput = document.getElementById("input-content");
      const submitBtn = document.getElementById("add-content-btn");

      if (
        !titleInput ||
        !categoryInput ||
        !imageUrlInput ||
        !summaryInput ||
        !contentInput
      ) {
        return;
      }

      const payload = {
        title: titleInput.value.trim(),
        category: categoryInput.value.trim(),
        image_url: selectedImageDataUrl || imageUrlInput.value.trim(),
        summary: summaryInput.value.trim(),
        content: contentInput.value.trim(),
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        setButtonLabel(submitBtn, "Menyimpan...");
      }

      try {
        await createPortfolio(payload);
        addContentForm.reset();
        resetSelectedImageFile();
        setFormFeedback("Konten berhasil ditambahkan.");
        await renderAdminContentList();
      } catch (error) {
        setFormFeedback(`Gagal menyimpan konten: ${error.message}`, true);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          setButtonLabel(submitBtn, "Simpan Konten");
        }
      }
    });
  }

  await applyAdminAuthGuard();
}

/* =========================================================
   7. INISIALISASI APLIKASI
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof IntersectionObserver !== "undefined") {
    document.documentElement.classList.add("reveal-ready");
    observeRevealItems();
  }

  if (document.getElementById("portfolio-grid")) {
    initPublicPage();
  }

  if (document.getElementById("login-section") && document.getElementById("cms-dashboard")) {
    initAdminPage();
  }
});
