/**
 * script.js — Penjadwalan Digital
 *
 * Fitur:
 *  - CRUD (Create, Read, Update, Delete) untuk task
 *  - Toggle status: Active ↔ Completed
 *  - Filter: All / Active / Completed (tanpa reload)
 *  - Persistensi data via localStorage
 *  - Statistik ringkas (total, aktif, selesai)
 */

"use strict";

/* ============================================================
   1. STATE & CONSTANTS
   ============================================================ */

/** @type {Array<{id:string, title:string, date:string, completed:boolean}>} */
let tasks = [];

/** Filter yang sedang aktif: 'all' | 'active' | 'completed' */
let currentFilter = "all";

/** ID task yang sedang diedit (null jika tidak ada) */
let editingId = null;

const STORAGE_KEY = "penjadwalan_tasks";

/* ============================================================
   2. DOM REFERENCES
   ============================================================ */

const taskForm    = document.getElementById("taskForm");
const taskTitle   = document.getElementById("taskTitle");
const taskDate    = document.getElementById("taskDate");
const formError   = document.getElementById("formError");

const taskList    = document.getElementById("taskList");
const emptyState  = document.getElementById("emptyState");
const emptyMsg    = document.getElementById("emptyMsg");

const editModal   = document.getElementById("editModal");
const editTitleEl = document.getElementById("editTitle");
const editDateEl  = document.getElementById("editDate");
const editError   = document.getElementById("editError");
const saveEditBtn = document.getElementById("saveEdit");
const cancelEdit  = document.getElementById("cancelEdit");

const filterBtns  = document.querySelectorAll(".filter-btn");

/* ============================================================
   3. UTILITY FUNCTIONS
   ============================================================ */

/**
 * Membuat ID unik sederhana berbasis timestamp + random.
 * @returns {string}
 */
function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Memformat tanggal ISO (YYYY-MM-DD) menjadi format lokal Indonesia.
 * @param {string} isoDate
 * @returns {string}
 */
function formatDate(isoDate) {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-");
  const months = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  return `${parseInt(d)} ${months[parseInt(m) - 1]} ${y}`;
}

/**
 * Menampilkan pesan error pada elemen yang ditentukan.
 * @param {HTMLElement} el - Elemen paragraf error
 * @param {string} msg - Pesan error
 */
function showError(el, msg) {
  el.textContent = msg;
  el.classList.remove("hidden");
}

/**
 * Menyembunyikan pesan error.
 * @param {HTMLElement} el
 */
function hideError(el) {
  el.textContent = "";
  el.classList.add("hidden");
}

/* ============================================================
   4. STORAGE FUNCTIONS
   ============================================================ */

/** Menyimpan array tasks ke localStorage. */
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/** Memuat tasks dari localStorage ke variabel tasks. */
function loadTasks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    tasks = stored ? JSON.parse(stored) : [];
  } catch {
    tasks = [];
  }
}

/* ============================================================
   5. RENDER FUNCTIONS
   ============================================================ */

/**
 * Memfilter tasks berdasarkan currentFilter.
 * @returns {Array} tasks yang sesuai filter
 */
function getFilteredTasks() {
  if (currentFilter === "active")    return tasks.filter(t => !t.completed);
  if (currentFilter === "completed") return tasks.filter(t => t.completed);
  return tasks;
}

/**
 * Merender seluruh daftar tugas ke DOM.
 * Dipanggil setiap kali data berubah.
 */
function render() {
  const filtered = getFilteredTasks();
  taskList.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    emptyMsg.textContent =
      currentFilter === "active"    ? "Tidak ada tugas aktif." :
      currentFilter === "completed" ? "Belum ada tugas yang selesai." :
      "Belum ada tugas. Yuk tambahkan!";
  } else {
    emptyState.classList.add("hidden");
    filtered.forEach(task => {
      taskList.appendChild(createTaskElement(task));
    });
  }

  updateStats();
}

/**
 * Membuat elemen <li> untuk satu task.
 * @param {{id:string, title:string, date:string, completed:boolean}} task
 * @returns {HTMLLIElement}
 */
function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task-item bg-white rounded-2xl shadow-card border border-gray-100 px-4 py-3.5 flex items-start gap-3 group hover:border-blue-200 transition";
  li.dataset.id = task.id;

  li.innerHTML = `
    <!-- Checkbox toggle completed -->
    <input
      type="checkbox"
      class="task-checkbox mt-0.5"
      aria-label="Tandai selesai: ${escapeHtml(task.title)}"
      ${task.completed ? "checked" : ""}
    />

    <!-- Task info -->
    <div class="flex-1 min-w-0">
      <p class="text-sm font-medium leading-snug break-words
                ${task.completed ? "line-through text-gray-400" : "text-gray-800"}">
        ${escapeHtml(task.title)}
      </p>
      ${task.date ? `
        <span class="inline-flex items-center gap-1 text-xs text-gray-400 mt-1">
          <!-- Calendar mini icon -->
          <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          ${formatDate(task.date)}
        </span>` : ""}
    </div>

    <!-- Status badge -->
    <span class="flex-shrink-0 text-xs font-medium px-2.5 py-0.5 rounded-full
                 ${task.completed
                   ? "bg-green-50 text-green-700 border border-green-200"
                   : "bg-brand-orange-lt text-orange-600 border border-orange-200"}">
      ${task.completed ? "Selesai" : "Aktif"}
    </span>

    <!-- Action buttons (visible on hover) -->
    <div class="flex-shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      <!-- Edit button -->
      <button
        data-action="edit"
        aria-label="Edit tugas"
        class="p-1.5 rounded-lg text-gray-400 hover:text-brand-blue hover:bg-brand-blue-lt transition"
      >
        <svg class="w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
        </svg>
      </button>
      <!-- Delete button -->
      <button
        data-action="delete"
        aria-label="Hapus tugas"
        class="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition"
      >
        <svg class="w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
          <path d="M10 11v6"/><path d="M14 11v6"/>
          <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
        </svg>
      </button>
    </div>
  `;

  return li;
}

/**
 * Sanitasi string agar aman ditampilkan di innerHTML.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Memperbarui jumlah tugas pada masing-masing tab filter.
 * Menggunakan data dari array tasks yang sudah tersedia.
 */
function updateStats() {
  const total     = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active    = total - completed;

  // Tulis langsung ke <span> di dalam tombol filter
  document.getElementById("statTotal").textContent  = `(${total})`;
  document.getElementById("statActive").textContent = `(${active})`;
  document.getElementById("statDone").textContent   = `(${completed})`;
}

/* ============================================================
   6. CRUD OPERATIONS
   ============================================================ */

/**
 * Menambahkan task baru dari form.
 */
function addTask() {
  const title = taskTitle.value.trim();
  const date  = taskDate.value;

  if (!title) {
    showError(formError, "Nama tugas tidak boleh kosong.");
    taskTitle.focus();
    return;
  }
  hideError(formError);

  /** @type {{id:string, title:string, date:string, completed:boolean}} */
  const newTask = {
    id:        generateId(),
    title,
    date,
    completed: false,
  };

  tasks.unshift(newTask); // Tambah di awal agar terlihat paling atas
  saveTasks();
  render();

  // Reset form
  taskTitle.value = "";
  taskDate.value  = "";
  taskTitle.focus();
}

/**
 * Menghapus task berdasarkan ID.
 * @param {string} id
 */
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

/**
 * Mengubah status completed task.
 * @param {string} id
 */
function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    render();
  }
}

/**
 * Membuka modal edit dan mengisi nilai saat ini.
 * @param {string} id
 */
function openEditModal(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  editingId         = id;
  editTitleEl.value = task.title;
  editDateEl.value  = task.date;
  hideError(editError);

  editModal.classList.remove("hidden");
  editTitleEl.focus();
}

/** Menutup modal edit tanpa menyimpan. */
function closeEditModal() {
  editModal.classList.add("hidden");
  editingId = null;
}

/**
 * Menyimpan perubahan dari modal edit.
 */
function saveEdit() {
  const newTitle = editTitleEl.value.trim();
  const newDate  = editDateEl.value;

  if (!newTitle) {
    showError(editError, "Nama tugas tidak boleh kosong.");
    editTitleEl.focus();
    return;
  }
  hideError(editError);

  const task = tasks.find(t => t.id === editingId);
  if (task) {
    task.title = newTitle;
    task.date  = newDate;
    saveTasks();
    render();
  }

  closeEditModal();
}

/* ============================================================
   7. FILTER
   ============================================================ */

/**
 * Mengganti filter aktif dan merender ulang.
 * @param {string} filter - 'all' | 'active' | 'completed'
 */
function setFilter(filter) {
  currentFilter = filter;

  // Update tampilan tombol filter
  filterBtns.forEach(btn => {
    btn.classList.toggle("active-filter", btn.dataset.filter === filter);
  });

  render();
}

/* ============================================================
   8. EVENT LISTENERS
   ============================================================ */

// Submit form → tambah task
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask();
});

// Hapus pesan error saat user mulai mengetik
taskTitle.addEventListener("input", () => hideError(formError));

// Delegasi event pada daftar task (checkbox, edit, delete)
taskList.addEventListener("click", (e) => {
  const li = e.target.closest("li[data-id]");
  if (!li) return;

  const id = li.dataset.id;

  // Klik checkbox → toggle
  if (e.target.classList.contains("task-checkbox")) {
    toggleTask(id);
    return;
  }

  // Klik tombol edit/delete via data-action
  const action = e.target.dataset.action;
  if (action === "edit")   { openEditModal(id); return; }
  if (action === "delete") { deleteTask(id);    return; }
});

// Filter tabs
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

// Modal: simpan
saveEditBtn.addEventListener("click", saveEdit);

// Modal: batal
cancelEdit.addEventListener("click", closeEditModal);

// Modal: tutup saat klik overlay (luar box)
editModal.addEventListener("click", (e) => {
  if (e.target === editModal) closeEditModal();
});

// Modal: tutup dengan Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !editModal.classList.contains("hidden")) {
    closeEditModal();
  }
});

// Modal edit: Enter untuk simpan
editTitleEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") saveEdit();
});

/* ============================================================
   9. INIT
   ============================================================ */

/** Inisialisasi aplikasi saat DOM siap. */
function init() {
  loadTasks();
  render();
}

init();
