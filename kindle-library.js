
(function(){
  "use strict";
  const BOOKS = [{"id": "book-1", "title": "Le Village des mille blocs", "category": "Minecraft", "file": "livres/collection-01.txt", "collection": "Minecraft"}, {"id": "book-2", "title": "Le Creeper qui avait peur du noir", "category": "Minecraft · Humour", "file": "livres/collection-02.txt", "collection": "Minecraft"}, {"id": "book-3", "title": "La Forteresse sous la lave", "category": "Minecraft", "file": "livres/collection-03.txt", "collection": "Minecraft"}, {"id": "book-4", "title": "Le Dernier Survivant du ciel", "category": "Aventure de compétition", "file": "livres/collection-04.txt", "collection": "Aventure de compétition"}, {"id": "book-5", "title": "Le Lama qui voulait devenir roi", "category": "Humour", "file": "livres/collection-05.txt", "collection": "Humour"}, {"id": "book-6", "title": "Le Mystère de l'île pixelisée", "category": "Aventure", "file": "livres/collection-06.txt", "collection": "Aventure"}, {"id": "book-7", "title": "L'École des inventeurs fous", "category": "Humour · Science-fiction", "file": "livres/collection-07.txt", "collection": "Humour"}, {"id": "book-8", "title": "Le Royaume des dragons bleus", "category": "Fantastique", "file": "livres/collection-08.txt", "collection": "Fantastique"}, {"id": "book-9", "title": "La Mission du coffre disparu", "category": "Aventure · Mystère", "file": "livres/collection-09.txt", "collection": "Aventure"}, {"id": "book-10", "title": "Le Voyageur des mondes oubliés", "category": "Fantastique · Aventure", "file": "livres/collection-10.txt", "collection": "Fantastique"}];
  const KEY = "planetGeekKindleLibraryV1";
  const root = document.getElementById("library-collections");
  if (!root) return;
  const search = document.getElementById("library-search");
  const count = document.getElementById("library-count");
  const empty = document.getElementById("library-empty");
  const note = document.getElementById("library-save-note");
  let activeFilter = "all";
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (_) { state = {}; }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      note.textContent = "Sauvegarde automatique effectuée sur cet appareil.";
    } catch (_) {
      note.textContent = "Le navigateur ne permet pas la sauvegarde locale. Garde cette page ouverte pour cette session.";
    }
    updateCount();
  }
  function updateCount() {
    const installed = BOOKS.filter(b => state[b.id] && state[b.id].installed).length;
    count.textContent = installed + " / " + BOOKS.length + " installés";
  }
  function esc(value) {
    return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  function render() {
    const q = search.value.trim().toLocaleLowerCase("fr");
    const groups = new Map();
    BOOKS.forEach(book => {
      const st = state[book.id] || {};
      const matchesText = (book.title + " " + book.category + " " + book.collection).toLocaleLowerCase("fr").includes(q);
      const matchesFilter = activeFilter === "all" ||
        (activeFilter === "installed" && !!st.installed) ||
        (activeFilter === "todo" && !st.installed) ||
        (activeFilter === "read" && !!st.read);
      if (!matchesText || !matchesFilter) return;
      if (!groups.has(book.collection)) groups.set(book.collection, []);
      groups.get(book.collection).push(book);
    });
    root.innerHTML = "";
    groups.forEach((books, collection) => {
      const section = document.createElement("section");
      section.className = "library-collection";
      const grid = document.createElement("div");
      grid.className = "library-book-grid";
      books.forEach(book => {
        const st = state[book.id] || {};
        const card = document.createElement("article");
        card.className = "library-book";
        card.innerHTML = `
          <h4>${esc(book.title)}</h4>
          <p>${esc(book.category)} · Histoire originale</p>
          <div class="library-checks">
            <label><input type="checkbox" data-book="${book.id}" data-kind="installed" ${st.installed ? "checked" : ""}> Déjà installé</label>
            <label><input type="checkbox" data-book="${book.id}" data-kind="read" ${st.read ? "checked" : ""}> Déjà lu</label>
          </div>
          <div class="library-formats" aria-label="Télécharger ${esc(book.title)}">
            <a class="library-download" href="${book.file.replace(/\.txt$/i,'.epub')}" download>EPUB</a>
            <a class="library-download" href="${book.file.replace(/\.txt$/i,'.pdf')}" download>PDF</a>
            <a class="library-download" href="${book.file}" download>TXT</a>
            <a class="library-download library-azw3" href="azw3-aide.html">AZW3 · guide</a>
          </div>
          <p class="library-download-count">${Number(st.downloads||0)} téléchargement(s) depuis cet appareil</p>`;
        grid.appendChild(card);
      });
      const heading = document.createElement("h3");
      heading.textContent = collection + " · " + books.length + (books.length > 1 ? " livres" : " livre");
      section.appendChild(heading);
      section.appendChild(grid);
      root.appendChild(section);
    });
    empty.hidden = root.children.length !== 0;
    updateCount();
  }
  root.addEventListener("click", event => {
    const link = event.target.closest('a.library-download');
    if (!link || link.classList.contains('library-azw3')) return;
    const card = link.closest('.library-book');
    const title = card && card.querySelector('h4') && card.querySelector('h4').textContent;
    const book = BOOKS.find(item => item.title === title);
    if (!book) return;
    state[book.id] = state[book.id] || {};
    state[book.id].downloads = Number(state[book.id].downloads || 0) + 1;
    save();
  });
  root.addEventListener("change", event => {
    const input = event.target;
    if (!input.matches('input[type="checkbox"][data-book]')) return;
    const id = input.dataset.book;
    state[id] = state[id] || {};
    state[id][input.dataset.kind] = input.checked;
    save();
    render();
  });
  search.addEventListener("input", render);
  document.querySelectorAll(".library-filter").forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      document.querySelectorAll(".library-filter").forEach(b => {
        const active = b === button;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      render();
    });
  });
  render();
})();
