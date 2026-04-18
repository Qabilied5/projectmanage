function renderCards(list) {
  const container = document.getElementById("projectGrid");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = `
          <div class="empty-state">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <h3>No results found</h3>
            <p>// Try a different search term</p>
          </div>`;
    document.getElementById("countLabel").textContent = "0 repositories";
    document.getElementById("statTotal").textContent = "0";
    return;
  }

  document.getElementById("countLabel").textContent =
    `${list.length} repositor${list.length === 1 ? "y" : "ies"}`;
  document.getElementById("statTotal").textContent = list.length;

  list.forEach((project, i) => {
    const card = document.createElement("div");
    card.className = "grid-values";
    card.style.animationDelay = `${i * 0.07}s`;

    /* Preview */
    let previewHTML = "";
    const clickableAttr = project.url ? `onclick="openPreviewPopup('${project.url}')" style="cursor:pointer;"` : "";
    if (project.url) {
      previewHTML = `
            <div class="card-chrome">
              <div class="chrome-dots">
                <div class="chrome-dot r"></div>
                <div class="chrome-dot y"></div>
                <div class="chrome-dot g"></div>
              </div>
              <div class="chrome-url">${project.url}</div>
            </div>
            <div class="preview-box" ${clickableAttr}>
              <div class="preview-overlay"><span>Click to Preview</span></div>
              <iframe src="${project.url}" scrolling="no" loading="lazy"></iframe>
            </div>`;
    } else if (project.previewImage) {
      previewHTML = `
            <div class="card-chrome">
              <div class="chrome-dots">
                <div class="chrome-dot r"></div>
                <div class="chrome-dot y"></div>
                <div class="chrome-dot g"></div>
              </div>
              <div class="chrome-url">preview image</div>
            </div>
            <div class="preview-box">
              <img class="preview-img" src="${project.previewImage}" alt="${project.title}" loading="lazy" />
            </div>`;
    } else {
      previewHTML = `
            <div class="card-chrome">
              <div class="chrome-dots">
                <div class="chrome-dot r"></div>
                <div class="chrome-dot y"></div>
                <div class="chrome-dot g"></div>
              </div>
              <div class="chrome-url">no preview</div>
            </div>
            <div class="preview-box">
              <div class="preview-placeholder">
                <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                <span>// No preview available</span>
              </div>
            </div>`;
    }

    // Logika label lang
    let langLabel = "";
    if (project.lang === "js") {
      langLabel = `<div class="dot js"></div><span>JavaScript</span>`;
    } else if (project.lang === "css") {
      langLabel = `<div class="dot css" style="background:#264de4"></div><span>CSS</span>`;
    } else if (project.lang === "html-css-js") {
      langLabel = `<div class="dot mixed" style="background:#f7df1e"></div><span>HTML, JS, CSS</span>`;
    } else if (project.lang === "html-css") {
      langLabel = `<div class="dot mixed" style="background:#f7df1e"></div><span>HTML, CSS</span>`;
    } else {
      langLabel = `<div class="dot html"></div><span>HTML</span>`;
    }

    card.innerHTML = `
          ${previewHTML}
          <div class="card-info">
            <div class="card-meta-top">
              <h3 class="card-title">${project.title}</h3>
              <div class="lang-dot">${langLabel}</div>
            </div>
            <div class="card-actions">
              <button class="btn-view" onclick="openModal('${project.id}')">
                <svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                View Source
              </button>
              ${
                project.url
                  ? `
              <a class="btn-icon" href="${project.url}" target="_blank" rel="noopener" title="Open link">
                <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>`
                  : ""
              }
            </div>
          </div>`;

    container.appendChild(card);
  });
}

/* ── MODAL ──────────────────────────────────────── */
function openModal(targetId) {
  const modal = document.getElementById("codeModal");
  const viewer = document.getElementById("codeViewer");
  const project = codeList.find((p) => p.id === targetId);
  if (!project) return;

  const code = project.content.trim();
  viewer.textContent = code;

  viewer.className = "";
  if (project.lang === "css") {
    viewer.classList.add("language-css");
  } else if (project.lang === "js") {
    viewer.classList.add("language-javascript");
  } else {
    viewer.classList.add("language-html");
  }

  const langBadge = document.querySelector(".modal-lang-badge");
  if (project.lang === "mixed") {
    langBadge.textContent = "HTML, JS, CSS";
  } else {
    langBadge.textContent = project.lang.toUpperCase();
  }

  document.getElementById("modalTitle").textContent = project.title;

  const ext =
    project.lang === "js" ? ".js" : project.lang === "css" ? ".css" : ".html";
  document.getElementById("modalTabName").textContent =
    project.title.toLowerCase().replace(/\s+/g, "-") + ext;

  modal.classList.add("open");
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("codeModal");
  modal.style.display = "none";
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("btnCopy").addEventListener("click", function () {
  const code = document.getElementById("codeViewer").textContent;
  navigator.clipboard.writeText(code).then(() => {
    const btn = document.getElementById("btnCopy");
    btn.textContent = "Copied!";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy`;
      btn.classList.remove("copied");
    }, 2000);
  });
});

document.getElementById("searchInput").addEventListener("input", applyFilters);

let activeFilter = "all";

document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    document
      .querySelectorAll("[data-filter]")
      .forEach((b) => b.classList.remove("active"));
    document
      .querySelectorAll(`[data-filter="${activeFilter}"]`)
      .forEach((b) => b.classList.add("active"));
    applyFilters();
  });
});

function applyFilters() {
  const q = document.getElementById("searchInput").value.toLowerCase().trim();
  let filtered = codeList;

  if (activeFilter !== "all") {
    filtered = filtered.filter((p) => {
      return p.lang.toLowerCase().includes(activeFilter.toLowerCase());
    });
  }
  if (q) {
    filtered = filtered.filter((p) => p.title.toLowerCase().includes(q));
  }
  renderCards(filtered);
}

document.getElementById("btnGrid").addEventListener("click", () => {
  document.getElementById("projectGrid").classList.remove("list-view");
  document.getElementById("btnGrid").classList.add("active");
  document.getElementById("btnList").classList.remove("active");
});

document.getElementById("btnList").addEventListener("click", () => {
  document.getElementById("projectGrid").classList.add("list-view");
  document.getElementById("btnList").classList.add("active");
  document.getElementById("btnGrid").classList.remove("active");
});

document.getElementById("codeModal").addEventListener("click", function (e) {
  if (e.target === this) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

function openPreviewPopup(url) {
  if (!url) return;
  
  const popup = document.getElementById("previewPopup");
  const iframe = document.getElementById("popupIframe");
  const loader = document.getElementById("popupLoader");

  loader.style.display = "flex";
  iframe.src = url;

  iframe.onload = () => {
    loader.style.display = "none";
  };

  popup.classList.add("open");
  popup.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closePreviewPopup() {
  const popup = document.getElementById("previewPopup");
  const iframe = document.getElementById("popupIframe");
  
  popup.style.display = "none";
  popup.classList.remove("open");
  iframe.src = "";
  document.body.style.overflow = "";
}

window.onload = () => renderCards(codeList);
