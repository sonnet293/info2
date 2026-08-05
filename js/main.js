/**
 * 게임 룰 가이드 - SPA 라우팅 / 렌더링 로직
 * CHAPTERS 배열(js/content.js)을 기반으로 목차, 본문, 이전/다음 네비게이션을 그립니다.
 */

(function () {
  "use strict";

  const els = {
    toc: document.getElementById("toc"),
    chapter: document.getElementById("chapter"),
    sidebar: document.getElementById("sidebar"),
    sidebarOverlay: document.getElementById("sidebarOverlay"),
    menuBtn: document.getElementById("menuBtn"),
    themeBtn: document.getElementById("themeBtn"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    prevTitle: document.getElementById("prevTitle"),
    nextTitle: document.getElementById("nextTitle"),
  };

  const THEME_KEY = "grg-theme";

  /* ---------- 블록 -> HTML 변환 ---------- */

  function renderBlock(block) {
    switch (block.type) {
      case "heading":
        return `<h2>${block.text}</h2>`;

      case "paragraph":
        return `<p>${block.text}</p>`;

      case "list": {
        const tag = block.ordered ? "ol" : "ul";
        const items = block.items.map((item) => `<li>${item}</li>`).join("");
        return `<${tag}>${items}</${tag}>`;
      }

      case "table": {
        const head = block.headers.map((h) => `<th>${h}</th>`).join("");
        const rows = block.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
          .join("");
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
      }

      case "quote": {
        const cite = block.cite ? `<cite>— ${block.cite}</cite>` : "";
        return `<blockquote><p>${block.text}</p>${cite}</blockquote>`;
      }

      case "note":
        return `<div class="note-box"><span>${block.text}</span></div>`;

      default:
        return "";
    }
  }

  /* ---------- 목차 렌더 ---------- */

  function renderTOC(activeId) {
    els.toc.innerHTML = CHAPTERS.map((chapter, index) => {
      const active = chapter.id === activeId ? "active" : "";
      const num = String(index + 1).padStart(2, "0");
      return `<a class="toc-link ${active}" href="#/${chapter.id}" data-id="${chapter.id}">
        <span class="toc-num">${num}</span><span>${chapter.title}</span>
      </a>`;
    }).join("");
  }

  /* ---------- 챕터 렌더 ---------- */

  function getChapterIndex(id) {
    return CHAPTERS.findIndex((c) => c.id === id);
  }

  function renderChapter(id) {
    let index = getChapterIndex(id);
    if (index === -1) index = 0;
    const chapter = CHAPTERS[index];

    const eyebrow = `${String(index + 1).padStart(2, "0")} / ${String(CHAPTERS.length).padStart(2, "0")}`;
    const body = chapter.blocks.map(renderBlock).join("");

    els.chapter.classList.remove("chapter-enter");
    // 리플로우를 강제해 애니메이션을 재시작합니다.
    void els.chapter.offsetWidth;

    els.chapter.innerHTML = `
      <div class="chapter-eyebrow">${eyebrow}</div>
      <h1 class="chapter-title">${chapter.title}</h1>
      ${body}
    `;
    els.chapter.classList.add("chapter-enter");

    document.title = `${chapter.title} · 게임 룰 가이드`;

    renderTOC(chapter.id);
    updateChapterNav(index);
    closeSidebar();
    els.chapter.parentElement.scrollTo({ top: 0, behavior: "auto" });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function updateChapterNav(index) {
    const prev = CHAPTERS[index - 1];
    const next = CHAPTERS[index + 1];

    els.prevBtn.disabled = !prev;
    els.nextBtn.disabled = !next;
    els.prevTitle.textContent = prev ? prev.title : "";
    els.nextTitle.textContent = next ? next.title : "";

    els.prevBtn.onclick = prev ? () => navigate(prev.id) : null;
    els.nextBtn.onclick = next ? () => navigate(next.id) : null;
  }

  function navigate(id) {
    window.location.hash = `/${id}`;
  }

  /* ---------- 라우팅 ---------- */

  function currentIdFromHash() {
    const hash = window.location.hash.replace(/^#\/?/, "");
    return hash || CHAPTERS[0].id;
  }

  function handleRoute() {
    renderChapter(currentIdFromHash());
  }

  window.addEventListener("hashchange", handleRoute);

  /* ---------- 사이드바 (모바일) ---------- */

  function openSidebar() {
    els.sidebar.classList.add("open");
    els.sidebarOverlay.classList.add("open");
    els.menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    els.sidebar.classList.remove("open");
    els.sidebarOverlay.classList.remove("open");
    els.menuBtn.setAttribute("aria-expanded", "false");
  }

  els.menuBtn.addEventListener("click", () => {
    const isOpen = els.sidebar.classList.contains("open");
    isOpen ? closeSidebar() : openSidebar();
  });

  els.sidebarOverlay.addEventListener("click", closeSidebar);

  els.toc.addEventListener("click", (e) => {
    const link = e.target.closest(".toc-link");
    if (!link) return;
    // 해시 변경은 브라우저 기본 동작에 맡기고, 모바일 사이드바만 닫습니다.
    closeSidebar();
  });

  /* ---------- 다크모드 토글 ---------- */

  function applyTheme(theme) {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
      return;
    }
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    applyTheme(prefersLight ? "light" : "dark");
  }

  els.themeBtn.addEventListener("click", () => {
    const next = document.body.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  /* ---------- 초기화 ---------- */

  initTheme();
  handleRoute();
})();
