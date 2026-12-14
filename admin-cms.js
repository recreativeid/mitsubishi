/* ==========================================================================
   MITSUBISHI HABIB PEKANBARU — VISUAL LIVE-EDIT ADMIN PORTAL (CMS)
   Akses rahasia via URL: #admin atau ?admin
   Default Login: admin / admin123 (dapat diganti di Pengaturan Akun)
   ========================================================================== */
(function () {
  const KEYS = {
    AUTH: 'mitsu_admin_creds_v1',
    SESSION: 'mitsu_admin_session_v1',
    EDITS: 'mitsu_cms_edits_v1',
    CLIENT_CUSTOM: 'mitsu_cms_clients_v1'
  };

  let isAdminActive = false;
  let selectedEl = null;
  let selectedEditId = null;
  const blobUrlCache = {};

  // ==================== INDEXEDDB FOR LARGE VIDEO BLOBS ====================
  function openMediaDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open('MitsuAdminMediaDB', 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('videos')) db.createObjectStore('videos');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveVideoBlob(key, blob) {
    const db = await openMediaDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('videos', 'readwrite');
      tx.objectStore('videos').put(blob, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function getVideoBlobUrl(key) {
    if (blobUrlCache[key]) return blobUrlCache[key];
    const db = await openMediaDB();
    return new Promise((resolve) => {
      const tx = db.transaction('videos', 'readonly');
      const req = tx.objectStore('videos').get(key);
      req.onsuccess = () => {
        if (req.result) {
          blobUrlCache[key] = URL.createObjectURL(req.result);
          resolve(blobUrlCache[key]);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  }

  async function deleteVideoBlob(key) {
    const db = await openMediaDB();
    return new Promise((resolve) => {
      const tx = db.transaction('videos', 'readwrite');
      tx.objectStore('videos').delete(key);
      tx.oncomplete = () => resolve(true);
    });
  }

  async function clearAllVideoBlobs() {
    const db = await openMediaDB();
    return new Promise((resolve) => {
      const tx = db.transaction('videos', 'readwrite');
      tx.objectStore('videos').clear();
      tx.oncomplete = () => resolve(true);
    });
  }

  function getCreds() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEYS.AUTH));
      if (saved && saved.username && saved.password) return saved;
    } catch {}
    return { username: 'admin', password: 'admin123' };
  }

  function saveCreds(username, password) {
    localStorage.setItem(KEYS.AUTH, JSON.stringify({ username, password }));
  }

  function getEdits() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.EDITS)) || {};
    } catch {
      return {};
    }
  }

  function saveEdits(edits) {
    try {
      localStorage.setItem(KEYS.EDITS, JSON.stringify(edits));
      return true;
    } catch (e) {
      alert('Penyimpanan browser penuh. Gunakan gambar berukuran lebih kecil atau klik Export Backup.');
      return false;
    }
  }

  // Assign deterministic edit IDs to all editable texts & images in <main> and <footer>
  function tagEditableElements() {
    const roots = [document.querySelector('main'), document.querySelector('footer')].filter(Boolean);
    let idx = 0;
    const selector = 'h1, h2, h3, h4, p, li, a, img, video';
    roots.forEach(root => {
      root.querySelectorAll(selector).forEach(el => {
        if (el.closest('#admin-ui-root')) return;
        if (el.tagName === 'A' && el.querySelector('img, svg')) {
          const span = el.querySelector('span');
          if (span && !span.dataset.cmsId) {
            span.dataset.cmsId = `cms-el-${idx++}`;
            span.dataset.cmsType = 'text';
          }
          return;
        }
        if (el.tagName === 'IMG') {
          if (!el.dataset.cmsId) {
            el.dataset.cmsId = `cms-img-${idx++}`;
            el.dataset.cmsType = 'image';
          }
          return;
        }
        if (el.tagName === 'VIDEO') {
          if (!el.dataset.cmsId && !el.dataset.cmsCustom) {
            el.dataset.cmsId = `cms-vid-${idx++}`;
            el.dataset.cmsType = 'video';
          }
          return;
        }
        // Skip containers that hold complex nested block elements
        if (el.querySelector('img, video, iframe, table, form, input, select, div')) return;
        if (!el.textContent.trim()) return;
        if (!el.dataset.cmsId) {
          el.dataset.cmsId = `cms-el-${idx++}`;
          el.dataset.cmsType = el.tagName === 'A' ? 'link' : 'text';
        }
      });
    });
  }

  // Apply saved edits (text, links, images, videos, deleted items, added client media)
  async function applySavedEdits() {
    tagEditableElements();
    const edits = getEdits();
    for (const id of Object.keys(edits)) {
      const el = document.querySelector(`[data-cms-id="${id}"]`);
      if (!el) continue;
      const entry = edits[id];
      if (entry.deleted) {
        const card = el.closest('.bento-card, .bento-soft');
        if ((el.tagName === 'IMG' || el.tagName === 'VIDEO') && card && card.querySelectorAll('img, video').length === 1 && !card.querySelector('h2, h3, form')) {
          card.style.display = 'none';
        } else {
          el.style.display = 'none';
        }
        continue;
      }
      if (entry.type === 'image' && entry.src) {
        el.src = entry.src;
        if (entry.alt !== undefined) el.alt = entry.alt;
      } else if (entry.type === 'video') {
        if (entry.idbKey) {
          const url = await getVideoBlobUrl(entry.idbKey);
          if (url) el.src = url;
        } else if (entry.src) {
          el.src = entry.src;
        }
      } else if (entry.text !== undefined) {
        el.textContent = entry.text;
        if (entry.href !== undefined && el.tagName === 'A') el.href = entry.href;
      }
    }
    await renderCustomClientMedia();
  }

  function getCustomClients() {
    try {
      const d = JSON.parse(localStorage.getItem(KEYS.CLIENT_CUSTOM)) || {};
      return { photos: d.photos || [], posters: d.posters || [], videos: d.videos || [] };
    } catch {
      return { photos: [], posters: [], videos: [] };
    }
  }

  function saveCustomClients(data) {
    try {
      localStorage.setItem(KEYS.CLIENT_CUSTOM, JSON.stringify(data));
      return true;
    } catch {
      alert('Penyimpanan browser penuh. Hapus beberapa gambar lama terlebih dahulu.');
      return false;
    }
  }

  async function renderCustomClientMedia() {
    const data = getCustomClients();
    document.querySelectorAll('.cms-custom-media').forEach(n => n.remove());

    const videoGrid = document.getElementById('client-video-grid');
    if (videoGrid && data.videos.length) {
      for (let i = 0; i < data.videos.length; i++) {
        const item = data.videos[i];
        const src = item.idbKey ? await getVideoBlobUrl(item.idbKey) : item.src;
        if (!src) continue;
        const wrap = document.createElement('div');
        wrap.className = 'cms-custom-media bento-card rounded-2xl p-2 overflow-hidden relative';
        wrap.innerHTML = `<video src="${src}" controls playsinline preload="metadata" class="w-full h-auto rounded-xl block bg-black" data-cms-custom="videos" data-cms-custom-idx="${i}"></video>`;
        videoGrid.prepend(wrap);
      }
    }

    const photoGrid = document.getElementById('client-photo-grid');
    if (photoGrid && data.photos.length) {
      data.photos.forEach((item, i) => {
        const wrap = document.createElement('div');
        wrap.className = 'cms-custom-media bento-card rounded-2xl p-2 cursor-pointer overflow-hidden relative';
        wrap.innerHTML = `<img src="${item.src}" alt="${item.caption || 'Dokumentasi Client'}" class="w-full h-auto rounded-xl block" data-cms-custom="photos" data-cms-custom-idx="${i}" />`;
        wrap.onclick = () => { if (!isAdminActive && typeof openLightbox === 'function') openLightbox(item.src); };
        photoGrid.prepend(wrap);
      });
    }

    const posterGrid = document.getElementById('client-poster-grid');
    if (posterGrid && data.posters.length) {
      data.posters.forEach((item, i) => {
        const wrap = document.createElement('div');
        wrap.className = 'cms-custom-media bento-card rounded-2xl p-2.5 cursor-pointer overflow-hidden relative';
        wrap.innerHTML = `<img src="${item.src}" alt="${item.caption || 'Poster Promo'}" class="w-full h-auto rounded-xl block" data-cms-custom="posters" data-cms-custom-idx="${i}" />`;
        wrap.onclick = () => { if (!isAdminActive && typeof openLightbox === 'function') openLightbox(item.src); };
        posterGrid.prepend(wrap);
      });
    }
  }

  // Compress uploaded image via Canvas so localStorage stays lightweight
  function compressImageFile(file, maxDim = 1200, quality = 0.8) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = e => {
        const img = new Image();
        img.onload = () => {
          let w = img.width, h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
            else { w = Math.round(w * (maxDim / h)); h = maxDim; }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // ==================== INJECT ADMIN UI (LOGIN, TOP BAR, RIGHT SIDEBAR, ACCOUNT MODAL) ====================
  function injectAdminStylesAndDOM() {
    const style = document.createElement('style');
    style.textContent = `
      body.admin-edit-mode [data-cms-id]:hover,
      body.admin-edit-mode [data-cms-custom]:hover {
        outline: 2px dashed #111827 !important;
        outline-offset: 3px;
        cursor: pointer !important;
        border-radius: 8px;
      }
      body.admin-edit-mode .cms-selected-ring {
        outline: 2.5px solid #10B981 !important;
        outline-offset: 3px;
        border-radius: 8px;
      }
      body.admin-edit-mode header { top: 48px !important; transition: right 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
      body.admin-edit-mode main { padding-top: 8.5rem !important; }
      body.admin-edit-mode main,
      body.admin-edit-mode footer {
        transition: margin-right 0.35s cubic-bezier(0.22, 1, 0.36, 1), max-width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }
      @media (min-width: 640px) {
        body.admin-edit-mode.admin-sidebar-open header {
          right: 24rem !important;
        }
        body.admin-edit-mode.admin-sidebar-open main,
        body.admin-edit-mode.admin-sidebar-open footer {
          margin-right: 24rem !important;
          max-width: calc(100% - 24rem) !important;
        }
      }
    `;
    document.head.appendChild(style);

    const root = document.createElement('div');
    root.id = 'admin-ui-root';
    root.innerHTML = `
      <!-- 1. HIDDEN LOGIN OVERLAY (Hanya muncul di #admin / ?admin) -->
      <div id="admin-login-modal" class="hidden fixed inset-0 z-[120] bg-[#F3F4F6]/95 backdrop-blur-xl flex items-center justify-center p-4">
        <div class="w-full max-w-md bg-white rounded-3xl p-7 sm:p-9 border border-black/10 shadow-2xl space-y-6">
          <div class="flex items-center justify-between">
            <img src="assets/logo-mitsubishi-horizontal.png" alt="Mitsubishi" class="h-9 w-auto" />
            <button onclick="window.MitsuAdmin.closeLogin()" class="text-xs text-muted hover:text-ink px-3 py-1.5 rounded-full bg-soft">Tutup ✕</button>
          </div>
          <div>
            <p class="text-[11px] uppercase tracking-[0.14em] text-muted font-semibold">PORTAL ADMIN</p>
            <h2 class="text-2xl font-semibold text-ink mt-1">Masuk Mode Editor</h2>
            <p class="text-xs text-muted mt-1">Kelola teks, gambar, dan konten langsung dari tampilan website.</p>
          </div>
          <form id="admin-login-form" class="space-y-4">
            <div>
              <label class="block text-xs font-medium text-ink mb-1.5">Username</label>
              <input id="adm-user" type="text" required autocomplete="off" placeholder="Masukkan username" class="w-full px-4 py-3 rounded-xl bg-soft border border-black/10 text-sm focus:outline-none focus:border-ink" />
            </div>
            <div>
              <label class="block text-xs font-medium text-ink mb-1.5">Password</label>
              <input id="adm-pass" type="password" required autocomplete="off" placeholder="Masukkan password" class="w-full px-4 py-3 rounded-xl bg-soft border border-black/10 text-sm focus:outline-none focus:border-ink" />
            </div>
            <p id="adm-login-err" class="hidden text-xs text-red-600 font-medium"></p>
            <button type="submit" class="w-full bg-[#111111] hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium py-3.5 rounded-full transition-colors">
              MASUK PORTAL ADMIN
            </button>
          </form>
        </div>
      </div>

      <!-- 2. ADMIN TOP CONTROL BAR (Saat Login Aktif) -->
      <div id="admin-topbar" class="hidden fixed top-0 inset-x-0 z-[80] h-12 bg-[#111111] text-white px-3 sm:px-6 flex items-center justify-between gap-2 text-xs shadow-md">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
          <span class="font-semibold truncate">Portal Admin · Klik teks, gambar, atau video untuk edit</span>
        </div>
        <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button onclick="window.MitsuAdmin.openAddMedia()" class="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-full text-[11px] font-medium">+ Tambah Media</button>
          <button onclick="window.MitsuAdmin.openAccountModal()" class="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-full text-[11px] font-medium">Akun</button>
          <button onclick="window.MitsuAdmin.resetAll()" class="hidden sm:inline-block bg-white/10 hover:bg-red-600/80 text-white px-3 py-1.5 rounded-full text-[11px] font-medium">Reset</button>
          <button onclick="window.MitsuAdmin.logout()" class="bg-white text-ink hover:bg-zinc-200 px-3 py-1.5 rounded-full text-[11px] font-semibold">Keluar</button>
        </div>
      </div>

      <!-- 3. RIGHT SIDEBAR INSPECTOR (Hanya aktif di Mode Admin) -->
      <aside id="admin-sidebar" class="hidden fixed top-12 right-0 bottom-0 z-[95] w-full sm:w-96 bg-white border-l border-black/10 shadow-2xl transform translate-x-full transition-transform duration-300 flex flex-col">
        <div class="p-4 sm:p-5 border-b border-black/5 flex items-center justify-between bg-soft">
          <div>
            <p class="text-[10px] uppercase tracking-[0.14em] text-muted font-semibold">LIVE EDITOR</p>
            <h3 id="sidebar-title" class="text-sm font-semibold text-ink">Edit Elemen</h3>
          </div>
          <button onclick="window.MitsuAdmin.closeSidebar()" class="w-8 h-8 rounded-full bg-white border border-black/10 text-ink flex items-center justify-center text-xs hover:bg-zinc-100">✕</button>
        </div>
        <div id="sidebar-body" class="p-5 overflow-y-auto flex-1 space-y-5 text-xs"></div>
      </aside>

      <!-- 4. MODAL PENGATURAN AKUN (Ganti Username & Password) -->
      <div id="admin-account-modal" class="hidden fixed inset-0 z-[125] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 border border-black/10 shadow-2xl space-y-5">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-[10px] uppercase tracking-widest text-muted font-semibold">PENGATURAN AKUN</p>
              <h3 class="text-lg font-semibold text-ink">Ubah Username & Password</h3>
            </div>
            <button onclick="document.getElementById('admin-account-modal').classList.add('hidden')" class="w-8 h-8 rounded-full bg-soft text-ink text-xs">✕</button>
          </div>
          <form id="admin-account-form" class="space-y-3.5 text-xs">
            <div>
              <label class="block font-medium text-ink mb-1">Username Baru</label>
              <input id="acc-new-user" type="text" required class="w-full px-3.5 py-2.5 rounded-xl bg-soft border border-black/10 text-sm" />
            </div>
            <div>
              <label class="block font-medium text-ink mb-1">Password Lama</label>
              <input id="acc-old-pass" type="password" required class="w-full px-3.5 py-2.5 rounded-xl bg-soft border border-black/10 text-sm" />
            </div>
            <div>
              <label class="block font-medium text-ink mb-1">Password Baru</label>
              <input id="acc-new-pass" type="password" required minlength="4" class="w-full px-3.5 py-2.5 rounded-xl bg-soft border border-black/10 text-sm" />
            </div>
            <p id="acc-msg" class="hidden text-xs font-medium"></p>
            <button type="submit" class="w-full bg-[#111111] hover:bg-zinc-800 text-white font-medium py-3 rounded-full">Simpan Pengaturan Akun</button>
          </form>
        </div>
      </div>

      <!-- 5. TOAST NOTIFICATION -->
      <div id="admin-toast" class="hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[130] bg-[#111111] text-white text-xs font-medium px-5 py-2.5 rounded-full shadow-lg"></div>
    `;
    document.body.appendChild(root);

    // Login Form Handler
    document.getElementById('admin-login-form').addEventListener('submit', e => {
      e.preventDefault();
      const u = document.getElementById('adm-user').value.trim();
      const p = document.getElementById('adm-pass').value;
      const creds = getCreds();
      const err = document.getElementById('adm-login-err');
      if (u === creds.username && p === creds.password) {
        err.classList.add('hidden');
        sessionStorage.setItem(KEYS.SESSION, '1');
        document.getElementById('admin-login-modal').classList.add('hidden');
        enableAdminMode();
        if (window.location.hash === '#admin') window.location.hash = '#beranda';
        showToast('Berhasil masuk Portal Admin. Klik teks atau gambar untuk mengedit.');
      } else {
        err.textContent = 'Username atau password salah.';
        err.classList.remove('hidden');
      }
    });

    // Account Settings Handler
    document.getElementById('admin-account-form').addEventListener('submit', e => {
      e.preventDefault();
      const creds = getCreds();
      const newUser = document.getElementById('acc-new-user').value.trim();
      const oldPass = document.getElementById('acc-old-pass').value;
      const newPass = document.getElementById('acc-new-pass').value;
      const msg = document.getElementById('acc-msg');
      if (oldPass !== creds.password) {
        msg.textContent = 'Password lama tidak sesuai.';
        msg.className = 'text-xs font-medium text-red-600';
        return;
      }
      saveCreds(newUser, newPass);
      msg.textContent = 'Username & password berhasil diperbarui!';
      msg.className = 'text-xs font-medium text-emerald-600';
      setTimeout(() => document.getElementById('admin-account-modal').classList.add('hidden'), 1100);
    });
  }

  function showToast(text) {
    const t = document.getElementById('admin-toast');
    t.textContent = text;
    t.classList.remove('hidden');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 2800);
  }

  function enableAdminMode() {
    isAdminActive = true;
    document.body.classList.add('admin-edit-mode');
    document.getElementById('admin-topbar').classList.remove('hidden');
    document.getElementById('admin-sidebar').classList.remove('hidden');
    tagEditableElements();
  }

  function disableAdminMode() {
    isAdminActive = false;
    document.body.classList.remove('admin-edit-mode');
    document.getElementById('admin-topbar').classList.add('hidden');
    closeSidebar();
    document.getElementById('admin-sidebar').classList.add('hidden');
  }

  function closeSidebar() {
    document.getElementById('admin-sidebar').classList.add('translate-x-full');
    document.body.classList.remove('admin-sidebar-open');
    if (selectedEl) selectedEl.classList.remove('cms-selected-ring');
    selectedEl = null;
    selectedEditId = null;
  }

  function openSidebarForElement(el) {
    if (selectedEl) selectedEl.classList.remove('cms-selected-ring');
    selectedEl = el;
    el.classList.add('cms-selected-ring');

    const sidebar = document.getElementById('admin-sidebar');
    const title = document.getElementById('sidebar-title');
    const body = document.getElementById('sidebar-body');
    sidebar.classList.remove('translate-x-full');
    document.body.classList.add('admin-sidebar-open');

    // Custom added client media (photo / poster / video)?
    if (el.dataset.cmsCustom) {
      const cat = el.dataset.cmsCustom;
      const idx = parseInt(el.dataset.cmsCustomIdx, 10);
      const isVid = cat === 'videos';
      title.textContent = isVid ? 'Edit Video Tambahan' : 'Edit Gambar Tambahan';
      body.innerHTML = `
        <div class="space-y-4">
          <div class="rounded-2xl overflow-hidden border border-black/10 bg-soft p-2">
            ${isVid
              ? `<video id="sb-media-preview" src="${el.src}" controls playsinline class="w-full h-auto rounded-xl block bg-black"></video>`
              : `<img id="sb-media-preview" src="${el.src}" class="w-full h-auto rounded-xl block" />`}
          </div>
          <div>
            <label class="block font-semibold text-ink mb-1.5">${isVid ? 'Upload Video Pengganti (MP4/WebM)' : 'Upload Gambar Pengganti'}</label>
            <input id="sb-file-input" type="file" accept="${isVid ? 'video/*' : 'image/*'}" class="w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#111111] file:text-white file:text-xs file:cursor-pointer" />
          </div>
          <div class="pt-2 flex flex-col gap-2">
            <button id="sb-save-custom" class="w-full bg-[#111111] hover:bg-zinc-800 text-white font-medium py-3 rounded-full">Simpan Perubahan</button>
            <button id="sb-del-custom" class="w-full bg-red-50 hover:bg-red-100 text-red-600 font-medium py-2.5 rounded-full border border-red-200">Hapus ${isVid ? 'Video' : 'Gambar'} Ini</button>
          </div>
        </div>
      `;
      let pendingSrc = el.src;
      let pendingFile = null;
      document.getElementById('sb-file-input').addEventListener('change', async ev => {
        if (ev.target.files[0]) {
          if (isVid) {
            pendingFile = ev.target.files[0];
            pendingSrc = URL.createObjectURL(pendingFile);
            document.getElementById('sb-media-preview').src = pendingSrc;
          } else {
            pendingSrc = await compressImageFile(ev.target.files[0]);
            document.getElementById('sb-media-preview').src = pendingSrc;
          }
        }
      });
      document.getElementById('sb-save-custom').onclick = async () => {
        const data = getCustomClients();
        if (isVid && pendingFile) {
          const idbKey = data[cat][idx].idbKey || `custom-vid-${Date.now()}`;
          await saveVideoBlob(idbKey, pendingFile);
          delete blobUrlCache[idbKey];
          data[cat][idx].idbKey = idbKey;
        } else {
          data[cat][idx].src = pendingSrc;
        }
        if (saveCustomClients(data)) {
          await renderCustomClientMedia();
          closeSidebar();
          showToast(`${isVid ? 'Video' : 'Gambar'} berhasil diperbarui.`);
        }
      };
      document.getElementById('sb-del-custom').onclick = async () => {
        if (!confirm(`Hapus ${isVid ? 'video' : 'gambar'} ini?`)) return;
        const data = getCustomClients();
        if (isVid && data[cat][idx].idbKey) await deleteVideoBlob(data[cat][idx].idbKey);
        data[cat].splice(idx, 1);
        saveCustomClients(data);
        await renderCustomClientMedia();
        closeSidebar();
        showToast(`${isVid ? 'Video' : 'Gambar'} berhasil dihapus.`);
      };
      return;
    }

    selectedEditId = el.dataset.cmsId;
    const type = el.dataset.cmsType;

    if (type === 'image') {
      title.textContent = 'Edit / Ganti Gambar';
      body.innerHTML = `
        <div class="space-y-4">
          <div class="rounded-2xl overflow-hidden border border-black/10 bg-soft p-2">
            <img id="sb-img-preview" src="${el.src}" class="w-full h-auto rounded-xl block" />
          </div>
          <div>
            <label class="block font-semibold text-ink mb-1.5">Upload Gambar Baru (Dari HP / PC)</label>
            <input id="sb-file-input" type="file" accept="image/*" class="w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#111111] file:text-white file:text-xs file:cursor-pointer" />
          </div>
          <div>
            <label class="block font-semibold text-ink mb-1.5">Atau URL Gambar</label>
            <input id="sb-img-url" type="text" value="${el.getAttribute('src') || ''}" class="w-full px-3.5 py-2.5 rounded-xl bg-soft border border-black/10 text-xs" />
          </div>
          <div class="pt-2 flex flex-col gap-2">
            <button id="sb-save-img" class="w-full bg-[#111111] hover:bg-zinc-800 text-white font-medium py-3 rounded-full">Simpan Gambar</button>
            <button id="sb-del-img" class="w-full bg-red-50 hover:bg-red-100 text-red-600 font-medium py-2.5 rounded-full border border-red-200">Hapus Gambar Ini</button>
          </div>
        </div>
      `;
      let pendingSrc = el.getAttribute('src');
      document.getElementById('sb-file-input').addEventListener('change', async ev => {
        if (ev.target.files[0]) {
          pendingSrc = await compressImageFile(ev.target.files[0]);
          document.getElementById('sb-img-preview').src = pendingSrc;
          document.getElementById('sb-img-url').value = '(File terunggah)';
        }
      });
      document.getElementById('sb-img-url').addEventListener('input', ev => {
        if (ev.target.value && ev.target.value !== '(File terunggah)') {
          pendingSrc = ev.target.value.trim();
          document.getElementById('sb-img-preview').src = pendingSrc;
        }
      });
      document.getElementById('sb-save-img').onclick = () => {
        const edits = getEdits();
        edits[selectedEditId] = { type: 'image', src: pendingSrc };
        if (saveEdits(edits)) {
          el.src = pendingSrc;
          closeSidebar();
          showToast('Gambar berhasil diganti.');
        }
      };
      document.getElementById('sb-del-img').onclick = () => {
        if (!confirm('Hapus gambar ini dari tampilan?')) return;
        const edits = getEdits();
        edits[selectedEditId] = { type: 'image', deleted: true };
        saveEdits(edits);
        applySavedEdits();
        closeSidebar();
        showToast('Gambar berhasil dihapus.');
      };
    } else if (type === 'video') {
      title.textContent = 'Edit / Ganti Video';
      body.innerHTML = `
        <div class="space-y-4">
          <div class="rounded-2xl overflow-hidden border border-black/10 bg-soft p-2">
            <video id="sb-vid-preview" src="${el.src}" controls playsinline class="w-full h-auto rounded-xl block bg-black"></video>
          </div>
          <div>
            <label class="block font-semibold text-ink mb-1.5">Upload Video Baru (MP4 / WebM)</label>
            <input id="sb-vid-file" type="file" accept="video/*" class="w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#111111] file:text-white file:text-xs file:cursor-pointer" />
          </div>
          <div>
            <label class="block font-semibold text-ink mb-1.5">Atau URL Video</label>
            <input id="sb-vid-url" type="text" value="${el.getAttribute('src') || ''}" class="w-full px-3.5 py-2.5 rounded-xl bg-soft border border-black/10 text-xs" />
          </div>
          <div class="pt-2 flex flex-col gap-2">
            <button id="sb-save-vid" class="w-full bg-[#111111] hover:bg-zinc-800 text-white font-medium py-3 rounded-full">Simpan Video</button>
            <button id="sb-del-vid" class="w-full bg-red-50 hover:bg-red-100 text-red-600 font-medium py-2.5 rounded-full border border-red-200">Hapus Video Ini</button>
          </div>
        </div>
      `;
      let pendingSrc = el.getAttribute('src');
      let pendingFile = null;
      document.getElementById('sb-vid-file').addEventListener('change', ev => {
        if (ev.target.files[0]) {
          pendingFile = ev.target.files[0];
          pendingSrc = URL.createObjectURL(pendingFile);
          document.getElementById('sb-vid-preview').src = pendingSrc;
          document.getElementById('sb-vid-url').value = `(Video terunggah: ${pendingFile.name})`;
        }
      });
      document.getElementById('sb-vid-url').addEventListener('input', ev => {
        if (ev.target.value && !ev.target.value.startsWith('(Video terunggah:')) {
          pendingFile = null;
          pendingSrc = ev.target.value.trim();
          document.getElementById('sb-vid-preview').src = pendingSrc;
        }
      });
      document.getElementById('sb-save-vid').onclick = async () => {
        const edits = getEdits();
        if (pendingFile) {
          const idbKey = `vid-edit-${selectedEditId}`;
          await saveVideoBlob(idbKey, pendingFile);
          delete blobUrlCache[idbKey];
          const url = await getVideoBlobUrl(idbKey);
          edits[selectedEditId] = { type: 'video', idbKey };
          if (saveEdits(edits)) {
            el.src = url;
            closeSidebar();
            showToast('Video berhasil diganti.');
          }
        } else {
          edits[selectedEditId] = { type: 'video', src: pendingSrc };
          if (saveEdits(edits)) {
            el.src = pendingSrc;
            closeSidebar();
            showToast('Video berhasil diganti.');
          }
        }
      };
      document.getElementById('sb-del-vid').onclick = () => {
        if (!confirm('Hapus video ini dari tampilan?')) return;
        const edits = getEdits();
        edits[selectedEditId] = { type: 'video', deleted: true };
        saveEdits(edits);
        applySavedEdits();
        closeSidebar();
        showToast('Video berhasil dihapus.');
      };
    } else {
      title.textContent = 'Edit Teks Konten';
      const isLink = el.tagName === 'A';
      body.innerHTML = `
        <div class="space-y-4">
          <div>
            <label class="block font-semibold text-ink mb-1.5">Isi Tulisan</label>
            <textarea id="sb-text-val" rows="5" class="w-full px-3.5 py-2.5 rounded-xl bg-soft border border-black/10 text-sm leading-relaxed focus:outline-none focus:border-ink">${el.textContent.trim()}</textarea>
          </div>
          ${isLink ? `
          <div>
            <label class="block font-semibold text-ink mb-1.5">Link Tujuan (URL / WhatsApp)</label>
            <input id="sb-href-val" type="text" value="${el.getAttribute('href') || ''}" class="w-full px-3.5 py-2.5 rounded-xl bg-soft border border-black/10 text-xs" />
          </div>` : ''}
          <div class="pt-2 flex flex-col gap-2">
            <button id="sb-save-text" class="w-full bg-[#111111] hover:bg-zinc-800 text-white font-medium py-3 rounded-full">Simpan Perubahan</button>
            <button id="sb-del-text" class="w-full bg-red-50 hover:bg-red-100 text-red-600 font-medium py-2.5 rounded-full border border-red-200">Sembunyikan Teks Ini</button>
          </div>
        </div>
      `;
      document.getElementById('sb-save-text').onclick = () => {
        const newText = document.getElementById('sb-text-val').value;
        const newHref = isLink ? document.getElementById('sb-href-val').value : undefined;
        const edits = getEdits();
        edits[selectedEditId] = { type: type, text: newText, ...(isLink ? { href: newHref } : {}) };
        if (saveEdits(edits)) {
          el.textContent = newText;
          if (isLink && newHref !== undefined) el.setAttribute('href', newHref);
          closeSidebar();
          showToast('Teks berhasil disimpan.');
        }
      };
      document.getElementById('sb-del-text').onclick = () => {
        if (!confirm('Hapus / sembunyikan teks ini?')) return;
        const edits = getEdits();
        edits[selectedEditId] = { type: type, deleted: true };
        saveEdits(edits);
        el.style.display = 'none';
        closeSidebar();
        showToast('Elemen dihapus.');
      };
    }
  }

  function openAddMediaSidebar() {
    const sidebar = document.getElementById('admin-sidebar');
    document.getElementById('sidebar-title').textContent = 'Tambah Media (Foto / Video)';
    const body = document.getElementById('sidebar-body');
    sidebar.classList.remove('translate-x-full');
    document.body.classList.add('admin-sidebar-open');

    body.innerHTML = `
      <div class="space-y-4">
        <div>
          <label class="block font-semibold text-ink mb-1.5">Pilih Lokasi Penempatan</label>
          <select id="add-media-cat" class="w-full px-3.5 py-2.5 rounded-xl bg-soft border border-black/10 text-xs">
            <option value="photos">Serah Terima — Album Foto Delivery Unit</option>
            <option value="posters">Promo — Poster Informasi & Promo Dealer</option>
            <option value="videos">Serah Terima — Video Unit & Serah Terima</option>
          </select>
        </div>
        <div>
          <label class="block font-semibold text-ink mb-1.5">Upload File (Foto atau Video MP4)</label>
          <input id="add-media-file" type="file" accept="image/*" class="w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#111111] file:text-white file:text-xs file:cursor-pointer" />
        </div>
        <div id="add-media-preview-wrap" class="hidden rounded-2xl overflow-hidden border border-black/10 bg-soft p-2">
          <img id="add-media-preview-img" src="" class="hidden w-full h-auto rounded-xl" />
          <video id="add-media-preview-vid" src="" controls playsinline class="hidden w-full h-auto rounded-xl bg-black"></video>
        </div>
        <button id="add-media-submit" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-full">Tambahkan ke Website</button>
      </div>
    `;

    let uploadedSrc = null;
    let uploadedVideoFile = null;
    const catSelect = document.getElementById('add-media-cat');
    const fileInput = document.getElementById('add-media-file');

    catSelect.addEventListener('change', () => {
      uploadedSrc = null;
      uploadedVideoFile = null;
      fileInput.value = '';
      fileInput.accept = catSelect.value === 'videos' ? 'video/*' : 'image/*';
      document.getElementById('add-media-preview-wrap').classList.add('hidden');
    });

    fileInput.addEventListener('change', async ev => {
      const f = ev.target.files[0];
      if (!f) return;
      const wrap = document.getElementById('add-media-preview-wrap');
      const imgPrev = document.getElementById('add-media-preview-img');
      const vidPrev = document.getElementById('add-media-preview-vid');
      wrap.classList.remove('hidden');

      if (catSelect.value === 'videos') {
        uploadedVideoFile = f;
        vidPrev.src = URL.createObjectURL(f);
        vidPrev.classList.remove('hidden');
        imgPrev.classList.add('hidden');
      } else {
        uploadedSrc = await compressImageFile(f);
        imgPrev.src = uploadedSrc;
        imgPrev.classList.remove('hidden');
        vidPrev.classList.add('hidden');
      }
    });

    document.getElementById('add-media-submit').onclick = async () => {
      const cat = catSelect.value;
      const data = getCustomClients();
      if (cat === 'videos') {
        if (!uploadedVideoFile) { alert('Pilih file video terlebih dahulu.'); return; }
        const idbKey = `custom-vid-${Date.now()}`;
        await saveVideoBlob(idbKey, uploadedVideoFile);
        data.videos.unshift({ idbKey, caption: uploadedVideoFile.name });
      } else {
        if (!uploadedSrc) { alert('Pilih file gambar terlebih dahulu.'); return; }
        data[cat].unshift({ src: uploadedSrc, caption: 'Upload Admin' });
      }
      if (saveCustomClients(data)) {
        await renderCustomClientMedia();
        closeSidebar();
        if (typeof navigateTo === 'function') navigateTo(cat === 'posters' ? 'promo' : 'client-kami');
        showToast(`${cat === 'videos' ? 'Video' : 'Gambar'} baru berhasil ditambahkan!`);
      }
    };
  }

  // Intercept clicks in Admin Edit Mode to open Right Sidebar
  document.addEventListener('click', e => {
    if (!isAdminActive) return;
    if (e.target.closest('#admin-ui-root') || e.target.closest('header')) return;
    const target = e.target.closest('[data-cms-id], [data-cms-custom]');
    if (target) {
      e.preventDefault();
      e.stopPropagation();
      openSidebarForElement(target);
    }
  }, true);

  function checkAdminTrigger() {
    const isAdminUrl = window.location.hash === '#admin' || window.location.search.includes('admin');
    const loggedIn = sessionStorage.getItem(KEYS.SESSION) === '1';
    if (loggedIn) {
      enableAdminMode();
      if (window.location.hash === '#admin') window.location.hash = '#beranda';
    } else if (isAdminUrl) {
      document.getElementById('admin-login-modal').classList.remove('hidden');
    }
  }

  window.MitsuAdmin = {
    closeLogin() {
      document.getElementById('admin-login-modal').classList.add('hidden');
      if (window.location.hash === '#admin') window.location.hash = '#beranda';
    },
    closeSidebar,
    openAddMedia: openAddMediaSidebar,
    openAccountModal() {
      const creds = getCreds();
      document.getElementById('acc-new-user').value = creds.username;
      document.getElementById('acc-old-pass').value = '';
      document.getElementById('acc-new-pass').value = '';
      document.getElementById('acc-msg').className = 'hidden';
      document.getElementById('admin-account-modal').classList.remove('hidden');
    },
    async resetAll() {
      if (!confirm('Reset semua perubahan teks, gambar & video kembali ke bawaan awal?')) return;
      localStorage.removeItem(KEYS.EDITS);
      localStorage.removeItem(KEYS.CLIENT_CUSTOM);
      await clearAllVideoBlobs();
      window.location.reload();
    },
    logout() {
      sessionStorage.removeItem(KEYS.SESSION);
      disableAdminMode();
      showToast('Keluar dari Portal Admin.');
    }
  };

  window.addEventListener('DOMContentLoaded', () => {
    injectAdminStylesAndDOM();
    setTimeout(() => {
      applySavedEdits();
      checkAdminTrigger();
    }, 120);
  });
  window.addEventListener('hashchange', checkAdminTrigger);
})();
