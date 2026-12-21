
(function(){
  "use strict";
  const BOOKS = [{"id": "book-1", "title": "Le Village des 1 000 blocs", "category": "Minecraft", "file": "livres/collection-01.txt", "collection": "Minecraft", "cover": "assets/covers/book-01.jpg", "description": "Une carte secrète révèle un village oublié."}, {"id": "book-2", "title": "Le Creeper qui avait peur du noir", "category": "Minecraft et humour", "file": "livres/collection-02.txt", "collection": "Minecraft", "cover": "assets/covers/book-02.jpg", "description": "Un monstre timide découvre le courage et l’amitié."}, {"id": "book-3", "title": "La Forteresse sous la lave", "category": "Minecraft", "file": "livres/collection-03.txt", "collection": "Minecraft", "cover": "assets/covers/book-03.jpg", "description": "Une expédition doit sauver une forteresse menacée."}, {"id": "book-4", "title": "Le Dernier Survivant du ciel", "category": "Aventure de compétition", "file": "livres/collection-04.txt", "collection": "Aventures", "cover": "assets/covers/book-04.jpg", "description": "Une équipe explore une île mystérieuse dans le ciel."}, {"id": "book-5", "title": "Le Lama qui voulait devenir roi", "category": "Humour", "file": "livres/collection-05.txt", "collection": "Humour", "cover": "assets/covers/book-05.jpg", "description": "Un lama très sûr de lui vise la couronne."}, {"id": "book-6", "title": "Le Mystère de l’île pixelisée", "category": "Mystère et aventure", "file": "livres/collection-06.txt", "collection": "Aventures", "cover": "assets/covers/book-06.jpg", "description": "Une île flottante cache une énigme lumineuse."}, {"id": "book-7", "title": "L’École des inventeurs fous", "category": "Humour et science-fiction", "file": "livres/collection-07.txt", "collection": "Humour", "cover": "assets/covers/book-07.jpg", "description": "Des inventions géniales provoquent des catastrophes hilarantes."}, {"id": "book-8", "title": "Le Royaume des dragons bleus", "category": "Fantastique", "file": "livres/collection-08.txt", "collection": "Fantastique", "cover": "assets/covers/book-08.jpg", "description": "Une légende conduit vers un dragon extraordinaire."}, {"id": "book-9", "title": "La Mission du coffre disparu", "category": "Aventure et mystère", "file": "livres/collection-09.txt", "collection": "Aventures", "cover": "assets/covers/book-09.jpg", "description": "Trois amis suivent une carte au trésor."}, {"id": "book-10", "title": "Le Voyageur des mondes oubliés", "category": "Fantastique et aventure", "file": "livres/collection-10.txt", "collection": "Fantastique", "cover": "assets/covers/book-10.jpg", "description": "Un voyageur traverse des mondes suspendus."}];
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
          <img class="library-cover" src="${esc(book.cover)}" alt="Couverture de ${esc(book.title)}" loading="lazy">
          <h4>${esc(book.title)}</h4>
          <p>${esc(book.description)}<br>${esc(book.category)} · Histoire originale · Format TXT</p>
          <div class="library-checks">
            <label><input type="checkbox" data-book="${book.id}" data-kind="installed" ${st.installed ? "checked" : ""}> Déjà installé</label>
            <label><input type="checkbox" data-book="${book.id}" data-kind="read" ${st.read ? "checked" : ""}> Déjà lu</label>
          </div>
          <a class="library-download" href="${book.file}" download>Télécharger le livre</a>`;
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
