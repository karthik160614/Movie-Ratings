(() => {
  const root = new URL('.', document.currentScript.src);
  const CATALOG = [
    {"id": "demon", "title": "Demon Slayer: Kimetsu no Yaiba - Mugen Train", "genre": "Anime | Action | Dark Fantasy | Supernatural Fantasy | Superhero", "score": "8.2", "page": "componentsAni/demon.html", "poster": "https://m.media-amazon.com/images/M/MV5BNzEzYjhkYTctMWNmZS00MTc5LWI4OWUtZjFkNzNkYTNkMTJlXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg"},
    {"id": "jujutsu", "title": "Jujutsu Kaisen", "genre": "Anime | Psychological Thriller | Japanese | Supernatural Fantasy", "score": "8.5", "page": "componentsAni/jujutsu.html", "poster": "https://m.media-amazon.com/images/M/MV5BMjBlNTExMDAtMWZjZi00MDc5LWFkMjgtZDU0ZWQ5ODk3YWY5XkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg"},
    {"id": "naruto", "title": "Naruto", "genre": "Anime | Adventure | Fantasy | Martial Arts", "score": "8.4", "page": "componentsAni/naruto.html", "poster": "https://m.media-amazon.com/images/M/MV5BZTNjOWI0ZTAtOGY1OS00ZGU0LWEyOWYtMjhkYjdlYmVjMDk2XkEyXkFqcGc@._V1_QL75_UY562_CR1,0,380,562_.jpg"},
    {"id": "patema", "title": "Patema Inverted", "genre": "Anime | Adventure | Comedy | Drama | Fantasy | Romance | Sci-Fi", "score": "7.3", "page": "componentsAni/patema.html", "poster": "https://m.media-amazon.com/images/M/MV5BNjkzN2NlOTAtYTdiYS00Mzk4LWFjNDAtMzIyOTQzNTAyNDM5XkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg"},
    {"id": "ponyo", "title": "Ponyo", "genre": "Anime | Fairy Tale | Sea Adventure | Comedy | Japanese", "score": "7.6", "page": "componentsAni/ponyo.html", "poster": "https://m.media-amazon.com/images/M/MV5BZDkzMzQ5ZmQtOTA3MC00MjhiLTk5M2UtNzk0MjEzZmVjN2UxXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"},
    {"id": "spirited", "title": "Spirited Away", "genre": "Anime | Fairy Tale | Adventure | Family | Supernatural Fantasy", "score": "8.6", "page": "componentsAni/spirited.html", "poster": "https://m.media-amazon.com/images/M/MV5BNTEyNmEwOWUtYzkyOC00ZTQ4LTllZmUtMjk0Y2YwOGUzYjRiXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"},
    {"id": "suzume", "title": "Suzume", "genre": "Anime | Adventure | Fantasy | Drama", "score": "7.6", "page": "componentsAni/suzume.html", "poster": "https://m.media-amazon.com/images/M/MV5BODhkNDhmNzktODFmMC00NDZiLWEzN2UtY2YwYzgzYTVlMWZmXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg"},
    {"id": "tokyo", "title": "Tokyo Godfathers", "genre": "Anime | Adventure | Comedy | Drama", "score": "7.8", "page": "componentsAni/tokyo.html", "poster": "https://m.media-amazon.com/images/M/MV5BNmEzNDcwYzQtMzM0Zi00YWYxLTkzOWEtY2Y0ZTJiNDVjM2NkXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"},
    {"id": "weathering", "title": "Weathering with You", "genre": "Anime | Japanese | Fantasy | Drama", "score": "7.5", "page": "componentsAni/weathering.html", "poster": "https://m.media-amazon.com/images/M/MV5BMmJiYWI4ZjktMzgyZS00MjBiLThmOTYtZWJmOTUzOTFkMTFiXkEyXkFqcGc@._V1_QL75_UY562_CR3,0,380,562_.jpg"},
    {"id": "aquaman", "title": "Aquaman", "genre": "Action | Adventure | Fantasy", "score": "6.8", "page": "componentsM/aquaman.html", "poster": "assests/Aquaman.jpg"},
    {"id": "aquaman2", "title": "Aquaman and The Lost Kingdom", "genre": "Action | Adventure | Fantasy", "score": "5.6", "page": "componentsM/aquaman2.html", "poster": "assests/Aquaman_and_the_Lost_Kingdom.jpg"},
    {"id": "avatar", "title": "Avatar", "genre": "Sci-Fi | Adventure | Action | Fantasy", "score": "7.7", "page": "componentsM/avatar.html", "poster": "assests/Avatar1.jpg"},
    {"id": "avatar2", "title": "Avatar : The Way Of Water", "genre": "Sci-Fi | Adventure | Action | Fantasy", "score": "7.5", "page": "componentsM/avatar2.html", "poster": "assests/Avatar_The_Way_of_Water_poster.jpg"},
    {"id": "avatar3", "title": "Avatar : Fire And Ash", "genre": "Sci-Fi | Adventure | Action | Fantasy", "score": "7.4", "page": "componentsM/avatar3.html", "poster": "assests/Avatar3.jpeg"},
    {"id": "black-panther", "title": "Black Panther", "genre": "Action | Adventure | Fantasy", "score": "7.3", "page": "componentsM/black-panther.html", "poster": "assests/Black_Panther.jpg"},
    {"id": "interstellar", "title": "Interstellar", "genre": "Sci-Fi | Adventure | Action", "score": "8.7", "page": "componentsM/interstellar.html", "poster": "assests/Interstellar.jpg"},
    {"id": "jawan", "title": "Jawan", "genre": "Action | Mystery | Thriller", "score": "6.9", "page": "componentsM/jawan.html", "poster": "assests/Jawan.jpg"},
    {"id": "mahaan", "title": "Mahaan", "genre": "Action | Mystery | Thriller", "score": "7.7", "page": "componentsM/mahaan.html", "poster": "assests/Mahaan.jpg"},
    {"id": "meiyazhagan", "title": "Meiyazhagan", "genre": "Drama", "score": "8.5", "page": "componentsM/meiyazhagan.html", "poster": "assests/Meiyazhagan.jpg"},
    {"id": "oppenheimer", "title": "Oppenheimer", "genre": "Biography | History | Drama", "score": "8.2", "page": "componentsM/oppenheimer.html", "poster": "assests/Oppenheimer.jpg"},
    {"id": "rrr", "title": "RRR", "genre": "Action | Drama", "score": "7.8", "page": "componentsM/rrr.html", "poster": "assests/RRR.jpg"},
    {"id": "shang-chi", "title": "Shang-Chi", "genre": "Action | Adventure | Fantasy", "score": "7.3", "page": "componentsM/shang-chi.html", "poster": "assests/Shang-Chi_and_the_Legend_of_the_Ten_Rings.jpeg"},
    {"id": "chernobyl", "title": "Chernobyl", "genre": "Docudrama | History | Thriller", "score": "9.3", "page": "componentsWS/chernobyl.html", "poster": "https://m.media-amazon.com/images/M/MV5BNzU0OTI4YTQtNGQ1ZS00ZjA4LTg3MTMtZjkyZWNjN2RiZDJmXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"},
    {"id": "farzi", "title": "Farzi", "genre": "Crime | Drama | Thriller", "score": "5.6", "page": "componentsWS/farzi.html", "poster": "https://m.media-amazon.com/images/M/MV5BNDY2OWMxNzgtZGQ4Ny00ODI3LTk3MTAtYjM4N2U4ZGI3ZGY1XkEyXkFqcGc@._V1_QL75_UY562_CR38,0,380,562_.jpg"},
    {"id": "gameOf", "title": "Game of Thrones", "genre": "Drama | Fantasy", "score": "9.2", "page": "componentsWS/gameOf.html", "poster": "https://m.media-amazon.com/images/M/MV5BMTNhMDJmNmYtNDQ5OS00ODdlLWE0ZDAtZTgyYTIwNDY3OTU3XkEyXkFqcGc@._V1_FMjpg_UY719_.jpg"},
    {"id": "knightOf", "title": "A Knight of the Seven Kingdoms", "genre": "Action Epic | Adventure Epic | Fantasy Epic | Psychological Drama", "score": "5.6", "page": "componentsWS/knightOf.html", "poster": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQ5dDUFeA66vLm2H9g6aA7-aQdo-mMPk2Ww8yAxZTqnhLH1liKK"},
    {"id": "moonK", "title": "Moon Knight", "genre": "Action | Superhero | Fantasy | Supernatural Fantasy", "score": "7.3", "page": "componentsWS/moonK.html", "poster": "https://m.media-amazon.com/images/M/MV5BNDAzNmYwZjgtNDc3YS00ZDMyLTk0MjktMTg4MGNmNGU3MjlhXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"},
    {"id": "stranger", "title": "Stranger Things", "genre": "Drama | Sci-Fi | Horror | Mystery | Thriller", "score": "5.6", "page": "componentsWS/stranger.html", "poster": "assests/Stranger_Things.jpg"}
  ];
  const KEY = 'eratings';
  let memory = { ratings: {}, favs: [] };

  const load = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (saved) memory = { ratings: saved.ratings || {}, favs: saved.favs || [] };
    } catch (e) {}
    return memory;
  };

  const save = data => {
    memory = data;
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    refresh();
  };

  const idOf = href => (href || '').split('/').pop().replace('.html', '');
  const find = id => CATALOG.find(item => item.id === id);
  const link = path => /^https?:/.test(path) ? path : new URL(path, root).href;

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  const toggleFav = id => {
    const data = load();
    data.favs = data.favs.includes(id) ? data.favs.filter(f => f !== id) : [...data.favs, id];
    save(data);
  };

  const rate = (id, value) => {
    const data = load();
    if (value) data.ratings[id] = value;
    else delete data.ratings[id];
    save(data);
  };

  const cards = [...document.querySelectorAll('.box')].map(box => {
    const id = idOf(box.querySelector('a').getAttribute('href'));
    const fav = box.querySelector('.fav');
    const badge = el('span', 'my-badge');
    box.append(badge);
    fav.setAttribute('role', 'button');
    fav.tabIndex = 0;
    fav.addEventListener('click', () => toggleFav(id));
    fav.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFav(id);
      }
    });
    return { id, fav, badge };
  });

  const pageId = idOf(location.pathname);
  const info = document.querySelector('.hero-cont');
  let widget = null;

  if (info && find(pageId)) {
    const wrap = el('div', 'my-rating');
    const stars = el('div', 'my-stars');
    const label = el('p', 'my-label');
    const favButton = el('button', 'my-button');
    const clear = el('button', 'my-button', 'Clear rating');
    const trailer = el('a', 'my-button', 'Trailer on YouTube');
    let preview = 0;

    const paint = () => {
      const mine = load().ratings[pageId] || 0;
      const shown = preview || mine;
      [...stars.children].forEach((star, i) => {
        star.classList.toggle('on', i < shown);
        star.setAttribute('aria-pressed', String(i + 1 === mine));
      });
      label.textContent = shown ? `Your rating: ${shown} / 10` : 'Rate this title';
      clear.hidden = !mine;
      const isFav = load().favs.includes(pageId);
      favButton.textContent = isFav ? '★ In My List' : '☆ Add to My List';
    };

    for (let i = 1; i <= 10; i++) {
      const star = el('button', 'my-star', '★');
      star.type = 'button';
      star.setAttribute('aria-label', `Rate ${i} out of 10`);
      star.addEventListener('mouseenter', () => { preview = i; paint(); });
      star.addEventListener('focus', () => { preview = i; paint(); });
      star.addEventListener('blur', () => { preview = 0; paint(); });
      star.addEventListener('click', () => rate(pageId, i));
      stars.append(star);
    }
    stars.addEventListener('mouseleave', () => { preview = 0; paint(); });
    favButton.addEventListener('click', () => toggleFav(pageId));
    clear.addEventListener('click', () => rate(pageId, 0));
    trailer.href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(find(pageId).title + ' official trailer');
    trailer.target = '_blank';
    trailer.rel = 'noopener';

    wrap.append(label, stars, favButton, clear, trailer);
    info.querySelector('.rate').after(wrap);
    widget = paint;
  }

  const kindOf = item => item.page.includes('componentsAni') ? 'Anime' : item.page.includes('componentsWS') ? 'Series' : 'Movies';
  const FILTERS = ['All', 'Movies', 'Series', 'Anime'];
  const RECENT_KEY = 'eratings-recent';

  const loadRecent = () => {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY)) || []; } catch (e) { return []; }
  };
  const saveRecent = query => {
    const q = query.trim();
    if (!q) return;
    const next = [q, ...loadRecent().filter(r => r.toLowerCase() !== q.toLowerCase())].slice(0, 6);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch (e) {}
  };
  const clearRecent = () => {
    try { localStorage.removeItem(RECENT_KEY); } catch (e) {}
  };

  const panel = el('div', 'my-panel');
  const bar = el('div', 'my-bar');
  const glass = el('i', 'fa fa-search');
  const input = el('input', 'my-input');
  const wipe = el('button', 'my-wipe', '\u00d7');
  const chips = el('div', 'my-chips');
  const heading = el('div', 'my-heading');
  const list = el('div', 'my-list');
  const foot = el('div', 'my-foot');
  let mode = null;
  let filter = 'All';
  panel.hidden = true;
  panel.setAttribute('data-lenis-prevent', '');
  glass.setAttribute('aria-hidden', 'true');
  input.type = 'text';
  input.placeholder = 'Search titles or genres';
  input.setAttribute('aria-label', 'Search titles or genres');
  input.autocomplete = 'off';
  input.spellcheck = false;
  wipe.type = 'button';
  wipe.setAttribute('aria-label', 'Clear search');
  wipe.hidden = true;
  foot.append(el('span', '', '\u2191 \u2193 browse'), el('span', '', 'Enter open'), el('span', '', 'Esc close'));
  bar.append(glass, input, wipe);

  const filterButtons = FILTERS.map(name => {
    const button = el('button', 'my-chip', name);
    button.type = 'button';
    button.addEventListener('click', () => {
      filter = name;
      render();
      input.focus();
    });
    chips.append(button);
    return button;
  });

  panel.append(bar, chips, heading, list, foot);
  document.body.append(panel);

  const tokensOf = query => query.toLowerCase().split(/\s+/).filter(Boolean);

  const highlight = (text, tokens) => {
    const frag = document.createDocumentFragment();
    if (!tokens.length) {
      frag.append(text);
      return frag;
    }
    const escaped = tokens.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length);
    const pattern = new RegExp(`(${escaped.join('|')})`, 'ig');
    text.split(pattern).forEach((part, i) => {
      if (i % 2) frag.append(el('mark', '', part));
      else if (part) frag.append(part);
    });
    return frag;
  };

  const relevance = (item, tokens) => {
    const title = item.title.toLowerCase();
    const genre = item.genre.toLowerCase();
    let total = 0;
    for (const token of tokens) {
      if (title.startsWith(token)) total += 4;
      else if (title.split(/[\s:\-]+/).some(word => word.startsWith(token))) total += 3;
      else if (title.includes(token)) total += 2;
      else if (genre.includes(token)) total += 1;
      else return -1;
    }
    return total;
  };

  const row = (item, tokens, query) => {
    const data = load();
    const a = el('a', 'my-row');
    const img = el('img');
    const text = el('div', 'my-text');
    const title = el('strong');
    const genre = el('small');
    const meta = el('small', 'my-meta');
    const mine = data.ratings[item.id];
    a.href = link(item.page);
    a.addEventListener('click', () => saveRecent(query));
    img.src = link(item.poster);
    img.alt = '';
    img.loading = 'lazy';
    title.append(highlight(item.title, tokens));
    genre.append(highlight(item.genre.split('|').map(g => g.trim()).join(' \u00b7 '), tokens));
    meta.append(el('span', 'my-score', `\u2605 ${item.score}`), el('span', 'my-kind', kindOf(item)));
    if (mine) meta.append(el('span', 'my-you', `You ${mine}/10`));
    if (data.favs.includes(item.id)) meta.append(el('span', 'my-saved', 'In My List'));
    text.append(title, genre, meta);
    a.append(img, text);
    return a;
  };

  const render = () => {
    if (!mode) return;
    list.textContent = '';
    heading.textContent = '';
    const searching = mode === 'search';
    bar.hidden = !searching;
    chips.hidden = !searching;
    foot.hidden = !searching;
    wipe.hidden = !searching || !input.value;
    filterButtons.forEach(button => {
      const active = button.textContent === filter;
      button.classList.toggle('on', active);
      button.setAttribute('aria-pressed', String(active));
    });

    if (searching) {
      const query = input.value.trim();
      const tokens = tokensOf(query);
      let items;
      if (tokens.length) {
        items = CATALOG
          .map(item => ({ item, score: relevance(item, tokens) }))
          .filter(r => r.score >= 0 && (filter === 'All' || kindOf(r.item) === filter))
          .sort((a, b) => b.score - a.score || parseFloat(b.item.score) - parseFloat(a.item.score))
          .map(r => r.item);
        heading.append(el('span', '', items.length ? `${items.length} result${items.length === 1 ? '' : 's'}` : 'No results'));
        if (!items.length) {
          const empty = el('div', 'my-empty');
          empty.append(el('strong', '', `Nothing found for \u201c${query}\u201d`), el('small', '', 'Check the spelling, or try a genre like action, drama or fantasy.'));
          list.append(empty);
        }
      } else {
        const recent = loadRecent();
        if (recent.length) {
          const top = el('div', 'my-recent');
          top.append(el('span', 'my-recent-label', 'Recent'));
          recent.forEach(term => {
            const pill = el('button', 'my-pill', term);
            pill.type = 'button';
            pill.addEventListener('click', () => {
              input.value = term;
              render();
              input.focus();
            });
            top.append(pill);
          });
          const forget = el('button', 'my-forget', 'Clear');
          forget.type = 'button';
          forget.addEventListener('click', () => {
            clearRecent();
            render();
            input.focus();
          });
          top.append(forget);
          list.append(top);
        }
        items = CATALOG
          .filter(item => filter === 'All' || kindOf(item) === filter)
          .sort((a, b) => parseFloat(b.score) - parseFloat(a.score))
          .slice(0, 6);
        heading.append(el('span', '', 'Top rated'));
      }
      list.append(...items.map(item => row(item, tokens, query)));
    } else {
      const data = load();
      const items = CATALOG.filter(item => data.favs.includes(item.id) || data.ratings[item.id])
        .sort((a, b) => (data.ratings[b.id] || 0) - (data.ratings[a.id] || 0));
      heading.append(el('span', '', items.length ? `My List \u00b7 ${items.length}` : 'My List'));
      if (!items.length) {
        const empty = el('div', 'my-empty');
        empty.append(el('strong', '', 'Your list is empty'), el('small', '', 'Tap the star on any poster, or rate a title, to build your list.'));
        list.append(empty);
      }
      list.append(...items.map(item => row(item, [], '')));
    }
  };

  const open = next => {
    mode = mode === next ? null : next;
    panel.hidden = !mode;
    input.value = '';
    filter = 'All';
    render();
    if (mode === 'search') input.focus();
  };

  const close = () => {
    mode = null;
    panel.hidden = true;
  };

  const trigger = (selector, name, title) => {
    const icon = document.querySelector(selector);
    if (!icon) return;
    const target = icon.closest('a') || icon;
    target.classList.add('my-trigger');
    target.title = title;
    target.setAttribute('aria-label', title);
    target.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      open(name);
    });
  };

  trigger('.right-h .fa-search', 'search', 'Search');
  trigger('.right-h .fa-bell', 'list', 'My List');
  trigger('.left-h .fa-star', 'list', 'My List');

  input.addEventListener('input', render);
  wipe.addEventListener('click', () => {
    input.value = '';
    render();
    input.focus();
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') list.querySelector('.my-row')?.click();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      list.querySelector('.my-row')?.focus();
    }
  });
  list.addEventListener('keydown', e => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const next = e.key === 'ArrowDown' ? document.activeElement.nextElementSibling : document.activeElement.previousElementSibling;
    if (next?.classList.contains('my-row')) next.focus();
    else if (e.key === 'ArrowUp' && mode === 'search') input.focus();
  });

  document.addEventListener('click', e => { if (!e.composedPath().includes(panel)) close(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '/' && document.querySelector('.right-h .fa-search')) {
      e.preventDefault();
      if (mode !== 'search') open('search');
    }
    if (widget && /^[0-9]$/.test(e.key)) rate(pageId, Number(e.key) || 10);
  });

  function refresh() {
    const data = load();
    cards.forEach(({ id, fav, badge }) => {
      const on = data.favs.includes(id);
      fav.classList.toggle('on', on);
      fav.setAttribute('aria-pressed', String(on));
      fav.setAttribute('aria-label', on ? 'Remove from My List' : 'Add to My List');
      badge.textContent = data.ratings[id] ? `★ ${data.ratings[id]}` : '';
    });
    widget?.();
    render();
  }

  window.addEventListener('storage', refresh);
  window.addEventListener('pageshow', refresh);
  refresh();
})();
