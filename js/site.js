/* Lógica del sitio: idioma, tema, portada con maqueta 3D y página de proyecto. El contenido está en data.js. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var S = window.SITE;

  var UI = {
    es: {
      skip: 'Saltar al contenido',
      nSkills: 'Habilidades', nProjects: 'Proyectos', nHobbies: 'Hobbies', nTravel: 'Viajes', nContact: 'Contacto',
      langLabel: 'Idioma',
      themeDark: 'Oscuro', themeLight: 'Claro',
      themeToDark: 'Cambiar a tema oscuro', themeToLight: 'Cambiar a tema claro',
      seeWork: 'Ver proyectos', getInTouch: 'Contacto',
      modelNote: 'Maqueta 3D. Arrástrala para girarla o cambia entre avión y fábrica.',
      modelLabel: 'Elegir maqueta', avion: 'Avión', fabrica: 'Fábrica',
      skillsTitle: 'Habilidades',
      skillsLead: 'Entre la mecánica, el mantenimiento y el software.',
      projectsTitle: 'Proyectos',
      all: 'Todos',
      filterLabel: 'Filtrar proyectos por categoría',
      demoNote: 'Con demo en vivo.',
      cadSmall: 'Biblioteca CAD', cadBig: 'Modelos en GrabCAD',
      hobbiesTitle: 'Hobbies',
      hobbiesLead: 'Fuera del trabajo.',
      soon: 'Próximamente',
      ratingsLabel: 'Calificaciones', stars: 'estrellas', star: 'estrella', ratingTip: '{n} de {s} ({p})',
      hoursLabel: 'Horas jugadas', hoursTip: '{v} en {g}', achievements: 'logros', achTip: '{a} de {b} logros',
      screenHours: '{h} h en las últimas 2 semanas',
      travelTitle: 'Viajes',
      travelLead: 'Países visitados.',
      country: 'país', countries: 'países',
      viewLabel: 'Elegir vista', globe: 'Globo', map: 'Mapa',
      travelNoteGlobe: 'Arrastra el globo para girarlo o elige un país de la lista.',
      travelNoteMap: 'Elige un país de la lista para resaltarlo.',
      mapAlt: 'Países visitados, resaltados en el mapa: ',
      contactTitle: 'Hablemos.',
      contactSub: 'La forma más rápida de contactarme es por LinkedIn. Mis modelos CAD están en GrabCAD.',
      email: 'Correo',
      toTop: 'Volver arriba',
      overview: 'Resumen', points: 'Resultados', features: 'Qué hace', specs: 'Ficha', gallery: 'Galería',
      context: 'Contexto', role: 'Rol', year: 'Año', discipline: 'Disciplina', categories: 'Categorías',
      next: 'Siguiente proyecto', back: 'Todos los proyectos',
      notFound: 'No encontré ese proyecto.'
    },
    en: {
      skip: 'Skip to content',
      nSkills: 'Skills', nProjects: 'Projects', nHobbies: 'Hobbies', nTravel: 'Travel', nContact: 'Contact',
      langLabel: 'Language',
      themeDark: 'Dark', themeLight: 'Light',
      themeToDark: 'Switch to dark theme', themeToLight: 'Switch to light theme',
      seeWork: 'See my work', getInTouch: 'Get in touch',
      modelNote: '3D model. Drag to turn it, or switch between aircraft and factory.',
      modelLabel: 'Choose model', avion: 'Aircraft', fabrica: 'Factory',
      skillsTitle: 'Skills',
      skillsLead: 'Across mechanics, maintenance and software.',
      projectsTitle: 'Projects',
      all: 'All',
      filterLabel: 'Filter projects by category',
      demoNote: 'With a live demo.',
      cadSmall: 'CAD library', cadBig: 'Models on GrabCAD',
      hobbiesTitle: 'Hobbies',
      hobbiesLead: 'Outside of work.',
      soon: 'Coming soon',
      ratingsLabel: 'Ratings', stars: 'stars', star: 'star', ratingTip: '{n} with {s} ({p})',
      hoursLabel: 'Hours played', hoursTip: '{v} in {g}', achievements: 'achievements', achTip: '{a} of {b} achievements',
      screenHours: '{h} h in the last 2 weeks',
      travelTitle: 'Travel',
      travelLead: 'Countries visited.',
      country: 'country', countries: 'countries',
      viewLabel: 'Choose view', globe: 'Globe', map: 'Map',
      travelNoteGlobe: 'Drag the globe to turn it, or pick a country from the list.',
      travelNoteMap: 'Pick a country from the list to highlight it.',
      mapAlt: 'Countries visited, highlighted on the map: ',
      contactTitle: "Let's talk.",
      contactSub: 'The quickest way to reach me is on LinkedIn. My CAD models are on GrabCAD.',
      email: 'Email',
      toTop: 'Back to top',
      overview: 'Overview', points: 'Results', features: 'What it does', specs: 'Specifications', gallery: 'Gallery',
      context: 'Context', role: 'Role', year: 'Year', discipline: 'Discipline', categories: 'Categories',
      next: 'Next project', back: 'All projects',
      notFound: 'That project was not found.'
    }
  };

  // Logos de LinkedIn, YouTube, Steam y Letterboxd: Font Awesome Free (https://fontawesome.com), licencia CC BY 4.0.
  // GrabCAD: icono de línea propio (un cubo). Espadas y pico: Lucide (https://lucide.dev), licencia ISC.
  var BRANDS = {
    linkedin: '<svg viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M416 32L31.9 32C14.3 32 0 46.5 0 64.3L0 447.7C0 465.5 14.3 480 31.9 480L416 480c17.6 0 32-14.5 32-32.3l0-383.4C448 46.5 433.6 32 416 32zM135.4 416l-66.4 0 0-213.8 66.5 0 0 213.8-.1 0zM102.2 96a38.5 38.5 0 1 1 0 77 38.5 38.5 0 1 1 0-77zM384.3 416l-66.4 0 0-104c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9l0 105.8-66.4 0 0-213.8 63.7 0 0 29.2 .9 0c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9l0 117.2z"/></svg>',
    youtube: '<svg viewBox="0 0 576 512" aria-hidden="true"><path fill="currentColor" d="M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zM232.2 337.6l0-162.4 142.7 81.2-142.7 81.2z"/></svg>',
    steam: '<svg viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M504 256c0 137-111.2 248-248.4 248-113.8 0-209.6-76.3-239-180.4l95.2 39.3c6.4 32.1 34.9 56.4 68.9 56.4 39.2 0 71.9-32.4 70.2-73.5l84.5-60.2c52.1 1.3 95.8-40.9 95.8-93.5 0-51.6-42-93.5-93.7-93.5s-93.7 42-93.7 93.5l0 1.2-59.2 85.7c-15.5-.9-30.7 3.4-43.5 12.1L8 236.1C18.2 108.4 125.1 8 255.6 8 392.8 8 504 119 504 256zM163.7 384.3l-30.5-12.6c5.6 11.6 15.3 20.8 27.2 25.8 26.9 11.2 57.8-1.6 69-28.4 5.4-13 5.5-27.3 .1-40.3S214 305.6 201 300.2c-12.9-5.4-26.7-5.2-38.9-.6l31.5 13c19.8 8.2 29.2 30.9 20.9 50.7-8.3 19.9-31 29.2-50.8 21zM337.5 129.8a62.3 62.3 0 1 1 0 124.6 62.3 62.3 0 1 1 0-124.6zm.1 109a46.8 46.8 0 1 0 0-93.6 46.8 46.8 0 1 0 0 93.6z"/></svg>',
    letterboxd: '<svg viewBox="0 0 640 512" aria-hidden="true"><path fill="currentColor" d="M521.3 128C586.9 128 640 181.1 640 246.6S586.9 365.2 521.3 365.2c-42.5 0-79.7-22.3-100.7-55.8 11.4-18.2 18-39.7 18-62.8s-6.6-44.6-18-62.8l.8-1.2c20.8-32.3 56.8-53.9 97.9-54.6l2 0zM320 128c42.5 0 79.7 22.3 100.7 55.8-11.4 18.2-18 39.7-18 62.8s6.6 44.6 18 62.8l-.8 1.2c-20.8 32.3-56.8 53.9-97.9 54.6l-2 0c-42.5 0-79.7-22.3-100.7-55.8 11.4-18.2 18-39.7 18-62.8s-6.6-44.6-18-62.8l.8-1.2c20.8-32.3 56.8-53.9 97.9-54.6l2 0zm-201.3 0c42.5 0 79.7 22.3 100.7 55.8-11.4 18.2-18 39.7-18 62.8s6.6 44.6 18 62.8l-.8 1.2c-20.8 32.3-56.8 53.9-97.9 54.6l-2 0C53.1 365.1 0 312.1 0 246.6S53.1 128 118.7 128z"/></svg>',
    swords: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m13 19 6-6"/><path d="M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5"/><path d="m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/><path d="m5 14 4 4"/><path d="m5 21-2-2"/><path d="M7.5 16.5 4 20"/></svg>',
    pickaxe: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999"/><path d="M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024"/><path d="M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069"/><path d="M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z"/></svg>',
    grabcad: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.8 3.8 7.4v9.2L12 21.2l8.2-4.6V7.4L12 2.8Z"/><path d="M3.8 7.4 12 12l8.2-4.6M12 12v9.2"/></svg>'
  };
  var ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  var ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z"/></svg>';

  /* ---------- idioma y tema ---------- */
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
  var params = new URLSearchParams(location.search);
  var lang = params.get('lang') || get('lang') ||
    ((navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  if (lang !== 'es' && lang !== 'en') lang = 'es';
  var qTheme = params.get('tema');
  if (qTheme === 'claro' || qTheme === 'oscuro') document.documentElement.setAttribute('data-theme', qTheme);
  function theme() { return document.documentElement.getAttribute('data-theme') === 'oscuro' ? 'oscuro' : 'claro'; }

  function t(v) {
    if (v == null) return '';
    if (typeof v === 'string' || typeof v === 'number') return String(v);
    return v[lang] != null ? v[lang] : (v.es != null ? v.es : '');
  }
  function u(k) { return UI[lang][k]; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function safe(fn) { try { fn(); } catch (e) { if (window.console) console.error(e); } }

  function renderThemeToggle() {
    var b = $('#theme-toggle'); if (!b) return;
    var dark = theme() === 'oscuro';
    // muestra el tema al que se cambia
    b.innerHTML = (dark ? ICON_SUN : ICON_MOON) + '<span>' + u(dark ? 'themeLight' : 'themeDark') + '</span>';
    b.setAttribute('aria-label', u(dark ? 'themeToLight' : 'themeToDark'));
  }
  function bindTheme() {
    var b = $('#theme-toggle'); if (!b) return;
    b.addEventListener('click', function () {
      var next = theme() === 'oscuro' ? 'claro' : 'oscuro';
      document.documentElement.setAttribute('data-theme', next); put('tema', next); renderThemeToggle();
    });
  }

  function applyStatic() {
    document.documentElement.lang = lang;
    $$('[data-ui]').forEach(function (el) { el.textContent = u(el.getAttribute('data-ui')); });
    $$('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    var g = $('.lang'); if (g) g.setAttribute('aria-label', u('langLabel'));
    renderThemeToggle();
  }
  function bindLang(render) {
    $$('.lang button').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-lang');
        if (l === lang) return;
        lang = l; put('lang', l); applyStatic(); render(false);
      });
    });
  }

  function projectUrl(p) { return 'proyecto.html?p=' + encodeURIComponent(p.id); }
  function tagsHtml(keys) {
    return '<ul class="tags">' + (keys || []).map(function (k) {
      return '<li class="tag">' + esc(t(S.categories[k])) + '</li>';
    }).join('') + '</ul>';
  }
  function mediaEl(m, alt, eager) {
    if (m.video) {
      var attrs = m.loop ? ' loop muted autoplay playsinline' : ' controls muted playsinline';
      return '<video src="' + esc(m.video) + '"' + (m.poster ? ' poster="' + esc(m.poster) + '"' : '') + attrs +
        ' preload="metadata" aria-label="' + esc(alt) + '"></video>';
    }
    return '<img src="' + esc(m.src) + '" alt="' + esc(alt) + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async">';
  }
  function mediaClass(m) { return 'media' + (m.plan ? ' is-plan' : '') + (m.fit ? ' is-fit' : ''); }

  /* ---------- portada: maqueta 3D ---------- */
  var heroModel = null, heroInst = null;
  function initHero() {
    var H = S.hero || {}, stage = $('#hero-stage');
    // ?maqueta=avion | fabrica | no  permite elegir la inicial sin tocar data.js
    heroModel = params.get('maqueta') || H.model;
    if (!stage || !heroModel || heroModel === 'no') { var hb = $('#hero-bottom'); if (hb) hb.hidden = true; heroModel = null; return; }
    function go() {
      if (!window.Maqueta) return;
      heroInst = window.Maqueta.mount(stage, { model: heroModel, stage: true });
      if (heroInst) renderSwitch();
    }
    if (window.Maqueta) { go(); return; }
    var sc = document.createElement('script');
    sc.src = 'js/maqueta.js?v=' + (H.version || '1'); sc.async = true; sc.onload = go;
    document.head.appendChild(sc);
  }
  function renderSwitch() {
    var box = $('#model-switch');
    if (!box || !heroInst) return;
    box.hidden = false;
    box.setAttribute('aria-label', u('modelLabel'));
    box.innerHTML = ['avion', 'fabrica'].map(function (m) {
      return '<button type="button" data-model="' + m + '" aria-pressed="' + (m === heroModel) + '">' + u(m) + '</button>';
    }).join('');
  }
  function bindSwitch() {
    var box = $('#model-switch'); if (!box) return;
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !heroInst) return;
      heroModel = b.getAttribute('data-model'); heroInst.setModel(heroModel); renderSwitch();
    });
  }

  /* ---------- portada ---------- */
  var activeFilter = 'all';

  function renderHome(first) {
    var P = S.projects, person = S.person;
    safe(function () { $('#kicker').textContent = t(person.kicker); });
    if (first) safe(initHero); else safe(renderSwitch);
    safe(renderSkills);
    safe(function () { renderProjects(P); });
    safe(renderHobbies);
    safe(renderTravel);
    if (first) safe(initTravel);
    safe(function () { renderContact(person); });
    document.title = person.name + (lang === 'es' ? ', ingeniero' : ', engineer');
  }

  function renderSkills() {
    $('#skills-list').innerHTML = S.skills.map(function (s) {
      return '<article class="skill"><h3><span class="mark" aria-hidden="true"></span>' + esc(t(s.title)) + '</h3><p>' + esc(t(s.text)) + '</p></article>';
    }).join('');
  }

  function renderProjects(P) {
    var counts = {};
    P.forEach(function (p) { (p.tags || []).forEach(function (k) { counts[k] = (counts[k] || 0) + 1; }); });
    var keys = Object.keys(S.categories).filter(function (k) { return counts[k]; })
      .sort(function (a, b) { return counts[b] - counts[a]; });
    var chips = [['all', u('all'), P.length]].concat(keys.map(function (k) { return [k, t(S.categories[k]), counts[k]]; }));
    var fl = $('#filters');
    fl.setAttribute('aria-label', u('filterLabel'));
    fl.innerHTML = chips.map(function (c) {
      return '<button type="button" class="chip" data-filter="' + c[0] + '" aria-pressed="' + (c[0] === activeFilter) + '">' +
        esc(c[1]) + '<span>' + c[2] + '</span></button>';
    }).join('');

    var feat = P.filter(function (p) { return p.featured; })[0];
    var fe = $('#feature');
    if (feat) {
      fe.href = projectUrl(feat);
      fe.setAttribute('data-tags', (feat.tags || []).join(' '));
      fe.innerHTML = '<div class="feature__img"><img src="' + esc(feat.cover) + '" alt="" decoding="async"></div>' +
        '<div class="feature__text"><span class="year">' + esc(feat.year || '') + '</span>' +
        '<p class="feature__title">' + esc(t(feat.title)) + '</p>' +
        '<p class="card__meta">' + esc(t(feat.discipline)) + (feat.demo && feat.demo.ready ? '. ' + u('demoNote') : '') + '</p></div>';
    } else { fe.hidden = true; }

    var cad = S.links.filter(function (l) { return l.icon === 'grabcad'; })[0];
    $('#cards').innerHTML = P.filter(function (p) { return p !== feat; }).map(function (p) {
      return '<a class="card" href="' + projectUrl(p) + '" data-tags="' + esc((p.tags || []).join(' ')) + '">' +
        '<div class="card__img' + (p.coverFit ? ' is-fit' : '') + '"><img src="' + esc(p.cover) + '" alt="" loading="lazy" decoding="async"></div>' +
        '<span class="year">' + esc(p.year || '') + '</span>' +
        '<span class="card__title">' + esc(t(p.title)) + '</span>' +
        '<span class="card__meta">' + esc(t(p.discipline)) + '</span></a>';
    }).join('') + (cad ? '<a class="card--cad" href="' + esc(cad.href) + '" target="_blank" rel="noopener"><small>' +
      u('cadSmall') + '</small><strong>' + u('cadBig') + '</strong></a>' : '');
    applyFilter();
  }

  function hideNav(hash) {
    $$('.nav__links a[href$="' + hash + '"]').forEach(function (a) { a.parentNode.hidden = true; });
  }
  function fmt(v) { return typeof v === 'number' ? v.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US') : String(v); }

  function tileHtml(it) {
    var inner = (BRANDS[it.icon] ? '<span class="tile__icon">' + BRANDS[it.icon] + '</span>' : '') +
      '<span class="tile__text">' + (it.kind ? '<small>' + esc(t(it.kind)) + '</small>' : '') +
      '<strong>' + esc(t(it.label) || u('soon')) + '</strong></span>';
    // sin dirección = todavía no está listo
    if (!it.href) return '<div class="tile tile--soon">' + inner + '</div>';
    var ext = /^https?:/i.test(it.href);
    return '<a class="tile" href="' + esc(it.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>';
  }

  // calificaciones por estrellas: una barra por nivel, de 5★ a 1★, con su número
  function ratingsHtml(r) {
    var total = r.reduce(function (a, b) { return a + b; }, 0) || 1;
    var rows = [];
    for (var s = r.length; s >= 1; s--) {
      var n = r[s - 1] || 0, share = n / total;
      var label = s + ' ' + u(s === 1 ? 'star' : 'stars');
      var pct = share.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US', { style: 'percent', maximumFractionDigits: 1 });
      rows.push('<li title="' + esc(u('ratingTip').replace('{n}', fmt(n)).replace('{s}', label).replace('{p}', pct)) + '">' +
        '<span class="meters__stars" aria-hidden="true">' + new Array(s + 1).join('★') + '</span><span class="sr">' + esc(label) + ': </span>' +
        '<span class="meters__track" aria-hidden="true"><span class="meters__fill" style="width:' + (share * 100).toFixed(1) + '%"></span></span>' +
        '<span class="meters__value">' + esc(fmt(n)) + '</span></li>');
    }
    return '<p class="meters__title">' + esc(u('ratingsLabel')) + '</p><ul class="meters">' + rows.join('') + '</ul>';
  }

  // horas por juego: barras de más a menos, con el nombre arriba
  function hoursHtml(list) {
    var games = list.slice().sort(function (a, b) { return (b.value || 0) - (a.value || 0); });
    var max = games.length ? games[0].value || 1 : 1;
    return '<p class="meters__title">' + esc(u('hoursLabel')) + '</p><ul class="meters meters--named">' +
      games.map(function (g) {
        var v = fmt(g.value || 0) + ' h', w = (g.value || 0) / max * 100;
        return '<li title="' + esc(u('hoursTip').replace('{v}', v).replace('{g}', t(g.title))) + '">' +
          '<span class="meters__name">' + esc(t(g.title)) + '</span><span class="meters__value">' + esc(v) + '</span>' +
          '<span class="meters__track" aria-hidden="true"><span class="meters__fill" style="width:' + w.toFixed(2) + '%' +
          (g.value > 0 ? ';min-width:2px' : '') + '"></span></span></li>';
      }).join('') + '</ul>';
  }

  // pantalla de tubo con la actividad reciente: logros como barra de segmentos
  function screenHtml(sc) {
    var games = sc.games || [];
    if (!games.length) return '';
    var title = t(sc.title), loc = lang === 'es' ? 'es-MX' : 'en-US';
    return '<figure class="screen" aria-label="' + esc(title) + '"><div class="screen__glass">' +
      '<div class="screen__head"><span>' + esc(title) + '</span>' +
      (sc.recent != null ? '<span>' + esc(u('screenHours').replace('{h}', fmt(sc.recent))) + '</span>' : '') + '</div>' +
      games.map(function (g) {
        var a = g.achievements, ach = '';
        if (a && a[1]) {
          var segs = '';
          for (var i = 0; i < a[1]; i++) segs += '<i' + (i < a[0] ? ' class="on"' : '') + '></i>';
          ach = '<span class="screen__ach" title="' + esc(u('achTip').replace('{a}', a[0]).replace('{b}', a[1])) + '">' +
            '<span class="screen__segs" aria-hidden="true">' + segs + '</span>' +
            '<span class="screen__count">' + a[0] + '/' + a[1] + ' <small>' + esc(u('achievements')) + '</small></span></span>';
        }
        var last = '';
        if (g.last) { try { last = new Date(g.last + 'T12:00:00').toLocaleDateString(loc, { day: 'numeric', month: 'short' }); } catch (e) { last = g.last; } }
        var inner = '<span class="screen__game">' + esc(t(g.title)) + '</span>' + ach + '<span class="screen__date">' + esc(last) + '</span>';
        return g.href ? '<a class="screen__row" href="' + esc(g.href) + '" target="_blank" rel="noopener">' + inner + '</a>'
          : '<div class="screen__row">' + inner + '</div>';
      }).join('') + '</div></figure>';
  }

  // tira de película de 35 mm con hasta 4 películas
  function reelHtml(reel) {
    var films = (reel.films || []).slice(0, 4);
    if (!films.length) return '';
    var title = t(reel.title);
    return '<figure class="reel" aria-label="' + esc(title) + '"><div class="reel__strip">' +
      '<span class="reel__holes" aria-hidden="true"></span><div class="reel__frames">' +
      '<span class="reel__leader" aria-hidden="true">' + esc(title) + '</span>' +
      films.map(function (f) {
        var inner = '<span class="reel__year">' + esc(f.year || '') + '</span><span class="reel__title">' + esc(t(f.title)) + '</span>';
        return f.href ? '<a class="reel__frame" href="' + esc(f.href) + '" target="_blank" rel="noopener">' + inner + '</a>'
          : '<span class="reel__frame">' + inner + '</span>';
      }).join('') +
      '</div><span class="reel__holes" aria-hidden="true"></span></div></figure>';
  }

  function renderHobbies() {
    var box = $('#hobbies-list'); if (!box) return;
    var H = (S.hobbies || []).filter(function (h) { return h.items && h.items.length; });
    if (!H.length) {
      // sin hobbies: se oculta la sección y su enlace del menú
      var sec = $('#hobbies'); if (sec) sec.hidden = true;
      hideNav('#hobbies');
      return;
    }
    box.innerHTML = H.map(function (h) {
      var facts = (h.facts || []).map(function (f) {
        return '<div><dt>' + esc(t(f.label)) + '</dt><dd>' + esc(fmt(f.value)) + '</dd></div>';
      }).join('');
      return '<article class="hobby"><div class="hobby__head"><h3><span class="mark" aria-hidden="true"></span>' + esc(t(h.title)) + '</h3>' +
        (h.text ? '<p>' + esc(t(h.text)) + '</p>' : '') +
        (facts ? '<dl class="facts">' + facts + '</dl>' : '') +
        (h.ratings ? ratingsHtml(h.ratings) : '') +
        (h.hours ? hoursHtml(h.hours) : '') +
        (h.factsNote ? '<p class="facts__note">' + esc(t(h.factsNote)) + '</p>' : '') + '</div>' +
        '<div class="hobby__items">' + h.items.map(tileHtml).join('') + (h.reel ? reelHtml(h.reel) : '') + (h.screen ? screenHtml(h.screen) : '') + '</div></article>';
    }).join('');
  }

  /* ---------- viajes: contador, lista y globo ---------- */
  var globe = null, globeMode = 'globo', tripOn = null, names = {};
  function travelCodes() {
    return ((S.travel && S.travel.countries) || []).map(function (c) { return String(c).toUpperCase(); });
  }
  function countryName(code) {
    var k = lang + code;
    if (!names[k]) {
      try { names[k] = new Intl.DisplayNames([lang], { type: 'region' }).of(code) || code; } catch (e) { names[k] = code; }
    }
    return names[k];
  }

  function renderTravel() {
    var sec = $('#viajes'); if (!sec) return;
    var codes = travelCodes();
    if (!codes.length) { sec.hidden = true; hideNav('#viajes'); return; }
    $('#travel-stats').innerHTML = '<div class="stat"><strong>' + codes.length + '</strong><span>' +
      u(codes.length === 1 ? 'country' : 'countries') + '</span></div>';
    $('#travel-list').innerHTML = codes.map(function (c) {
      return '<li><button type="button" class="trip' + (c === tripOn ? ' is-on' : '') + '" data-code="' + esc(c) + '">' +
        '<span class="trip__name">' + esc(countryName(c)) + '</span></button></li>';
    }).join('');
    $('#travel-note').textContent = u(globeMode === 'mapa' ? 'travelNoteMap' : 'travelNoteGlobe');
    if (globe) globe.canvas.setAttribute('aria-label', u('mapAlt') + codes.map(countryName).join(', ') + '.');
    var sw = $('#travel-switch');
    if (sw && globe) {
      sw.hidden = false;
      sw.setAttribute('aria-label', u('viewLabel'));
      sw.innerHTML = [['globo', 'globe'], ['mapa', 'map']].map(function (v) {
        return '<button type="button" data-view="' + v[0] + '" aria-pressed="' + (v[0] === globeMode) + '">' + u(v[1]) + '</button>';
      }).join('');
    }
  }

  function markTrip(code) {
    tripOn = code;
    $$('#travel-list .trip').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-code') === code); });
  }

  function initTravel() {
    var stage = $('#travel-stage');
    if (!stage || !travelCodes().length) return;
    // ?viajes=mapa | globo  permite elegir la vista inicial
    var q = params.get('viajes'); if (q === 'mapa' || q === 'globo') globeMode = q;
    stage.classList.toggle('is-map', globeMode === 'mapa');
    function go() {
      if (globe || !window.Globo) return;
      globe = window.Globo.mount(stage, { visited: travelCodes(), mode: globeMode, onHover: markTrip });
      if (!globe) return;
      globe.canvas.setAttribute('role', 'img');
      renderTravel();
    }
    function load() {
      if (window.Globo) { go(); return; }
      var sc = document.createElement('script');
      sc.src = 'js/globo.js?v=' + ((S.hero && S.hero.version) || '1'); sc.async = true; sc.onload = go;
      document.head.appendChild(sc);
    }
    if (!window.IntersectionObserver) { load(); return; }
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); load(); }
    }, { rootMargin: '600px 0px' });
    io.observe($('#viajes'));
  }

  function bindTravel() {
    var list = $('#travel-list'), sw = $('#travel-switch');
    if (!list) return;
    function on(e) {
      var b = e.target.closest && e.target.closest('.trip');
      if (!b || !globe) return;
      var code = b.getAttribute('data-code');
      if (code !== tripOn) { markTrip(code); globe.focus(code); }
    }
    function off() { markTrip(null); if (globe) globe.blur(); }
    list.addEventListener('mouseover', on);
    list.addEventListener('focusin', on);
    list.addEventListener('click', on);
    list.addEventListener('mouseleave', function () { if (!list.contains(document.activeElement)) off(); });
    list.addEventListener('focusout', function (e) { if (!list.contains(e.relatedTarget)) off(); });
    if (sw) sw.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !globe) return;
      globeMode = b.getAttribute('data-view');
      $('#travel-stage').classList.toggle('is-map', globeMode === 'mapa');
      globe.setMode(globeMode);
      renderTravel();
    });
  }

  function renderContact(person) {
    var c = S.links.map(function (l) {
      return '<a href="' + esc(l.href) + '" target="_blank" rel="noopener">' + (BRANDS[l.icon] || '') + esc(l.label) + '</a>';
    }).join('');
    if (person.email) c += '<a href="mailto:' + esc(person.email) + '">' + esc(person.email) + '</a>';
    $('#contact-links').innerHTML = c;
    var ph = $('#contact-photo');
    if (ph && person.photo) { ph.src = person.photo; ph.alt = person.name; }
  }

  function applyFilter() {
    $$('#filters .chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === activeFilter)); });
    $$('#feature, #cards .card').forEach(function (c) {
      c.hidden = activeFilter !== 'all' && (' ' + c.getAttribute('data-tags') + ' ').indexOf(' ' + activeFilter + ' ') < 0;
    });
  }
  function bindFilters() {
    var fl = $('#filters'); if (!fl) return;
    fl.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      activeFilter = b.getAttribute('data-filter'); applyFilter();
    });
  }

  /* ---------- página de proyecto ---------- */
  function renderProject() {
    var P = S.projects, id = params.get('p'), i = -1;
    P.forEach(function (p, k) { if (p.id === id) i = k; });
    var main = $('#project');
    if (i < 0) {
      $('#subnav').hidden = true;
      main.innerHTML = '<section class="p-hero"><div class="container"><h1 class="p-title">' + u('notFound') +
        '</h1><p class="p-summary" style="margin-top:24px"><a class="link-accent" href="index.html#proyectos">' + u('back') + '</a></p></div></section>';
      document.title = u('notFound');
      return;
    }
    var p = P[i], next = P[(i + 1) % P.length];
    var media = (p.media && p.media.length) ? p.media : [{ src: p.cover, fit: p.coverFit }];
    var lead = media[0], gal = media.slice(1);
    var points = p.results ? t(p.results) : null;
    var pointsTitle = p.id === 'gemelo-digital' ? u('features') : u('points');

    var sub = [['resumen', u('overview')]];
    if (points) sub.push(['puntos', pointsTitle]);
    sub.push(['ficha', u('specs')]);
    if (gal.length) sub.push(['galeria', u('gallery')]);
    $('#subnav').innerHTML = '<div class="container"><span class="subnav__title">' + esc(t(p.title)) + '</span>' +
      sub.map(function (s) { return '<a href="#' + s[0] + '">' + esc(s[1]) + '</a>'; }).join('') + '</div>';

    var meta = '';
    if (p.year) meta += '<div><dt>' + u('year') + '</dt><dd>' + esc(p.year) + '</dd></div>';
    if (p.role) meta += '<div><dt>' + u('role') + '</dt><dd>' + esc(t(p.role)) + '</dd></div>';
    if (p.demo && p.demo.ready) meta += '<div class="p-actions"><a class="btn btn--accent" href="' + esc(p.demo.href) + '">' + esc(t(p.demo.label)) + '</a>' +
      (p.demo.note ? '<p class="p-note">' + esc(t(p.demo.note)) + '</p>' : '') + '</div>';

    var specs = [
      [u('context'), esc(t(p.context))],
      [u('role'), esc(t(p.role))],
      [u('year'), p.year ? esc(p.year) : ''],
      [u('discipline'), esc(t(p.discipline))],
      [u('categories'), tagsHtml(p.tags)]
    ].filter(function (s) { return s[1]; });

    var links = (p.links || []).map(function (l) {
      return '<a class="btn" href="' + esc(l.href) + '" target="_blank" rel="noopener">' + esc(t(l.label)) + '</a>';
    }).join('');

    function block(id, title, inner) {
      return '<section class="p-block" id="' + id + '"><div class="container"><div class="grid section__head"><h2 class="section__title">' + esc(title) +
        '</h2><div class="p-block__body">' + inner + '</div></div></div></section>';
    }

    main.innerHTML =
      '<section class="p-hero"><div class="container">' +
        '<p class="p-kicker">' + esc(t(p.context)) + '</p>' +
        '<h1 class="p-title">' + esc(t(p.title)) + '</h1>' +
        '<div class="grid p-intro"><p class="p-summary">' + esc(t(p.summary)) + '</p>' +
        (meta ? '<dl class="p-meta">' + meta + '</dl>' : '') + '</div>' +
        '<figure class="p-lead" style="margin-left:0;margin-right:0"><div class="' + mediaClass(lead) + '">' + mediaEl(lead, t(lead.caption), true) + '</div></figure>' +
      '</div></section>' +
      block('resumen', u('overview'), '<div class="prose">' + t(p.body).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</div>' +
        (links ? '<div class="links">' + links + '</div>' : '')) +
      (points ? block('puntos', pointsTitle, '<ul class="points">' + points.map(function (r) { return '<li><span class="mark" aria-hidden="true"></span>' + esc(r) + '</li>'; }).join('') + '</ul>') : '') +
      block('ficha', u('specs'), '<dl class="specs">' + specs.map(function (s) { return '<div><dt>' + esc(s[0]) + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl>') +
      (gal.length ? '<section class="p-block" id="galeria"><div class="container"><div class="grid section__head" style="margin-bottom:32px"><h2 class="section__title">' + u('gallery') + '</h2></div><div class="gallery">' +
        gal.map(function (m, k) {
          var wide = m.plan || (gal.length % 2 === 1 && k === gal.length - 1 && !m.tall);
          return '<figure class="' + (wide ? 'is-wide' : '') + (m.tall ? ' is-tall' : '') + '"><div class="' + mediaClass(m) + '">' +
            mediaEl(m, t(m.caption), false) + '</div><figcaption>' + esc(t(m.caption)) + '</figcaption></figure>';
        }).join('') + '</div></div></section>' : '') +
      '<nav class="next"><div class="container"><small>' + u('next') + '</small><a href="' + projectUrl(next) + '">' + esc(t(next.title)) + '</a></div></nav>';

    document.title = t(p.title) + ' · Jorge Talavera';
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', t(p.summary));
  }

  /* ---------- arranque ---------- */
  var page = document.body.getAttribute('data-page');
  var render = page === 'project' ? renderProject : renderHome;
  safe(applyStatic);
  safe(function () { render(true); });
  bindLang(render);
  bindTheme();
  bindFilters();
  bindSwitch();
  bindTravel();
})();
