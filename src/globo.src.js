/* Globo terráqueo y mapamundi de la sección Viajes.
   Dibuja con d3-geo sobre un <canvas>: proyección ortográfica (un globo que gira solo y se puede
   arrastrar) o Equal Earth (mapa plano). Los colores salen de las variables --map-* de site.css.
   Mapa: Natural Earth 1:110m, dominio público (ver src/mundo.build.mjs).
   Se compila a js/globo.js con esbuild (ver README). */
import { geoOrthographic, geoEqualEarth, geoPath, geoGraticule, geoCentroid, geoContains, geoDistance } from 'd3-geo';
import { feature, mesh, merge } from 'topojson-client';
import world from './mundo.json';

const COUNTRIES = feature(world, world.objects.countries).features;
const BY_CODE = {};
COUNTRIES.forEach(function (f) { if (f.id) BY_CODE[f.id] = f; });
const CENTER = {};
const BORDERS = mesh(world, world.objects.countries, function (a, b) { return a !== b; });
const LAND = feature(world, world.objects.land);
const LAND_FLAT = merge(world, world.objects.countries.geometries.filter(function (g) { return g.id !== 'AQ'; }));
const GRID = geoGraticule().step([20, 20])();
const SPHERE = { type: 'Sphere' };

const SPEED = 6;        // giro automático, grados por segundo
const TILT = 35;        // inclinación máxima de la vista inicial
const FOCUS_TILT = 50;  // inclinación máxima al ir a un país

function reduced() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
function css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function wrap(d) { return ((d % 360) + 540) % 360 - 180; }
function centroid(code) { return CENTER[code] || (CENTER[code] = geoCentroid(BY_CODE[code])); }

// centro (lon, lat) de varios países: promedio de sus centroides sobre la esfera
function centerOf(codes) {
  var x = 0, y = 0, z = 0, n = 0, r = Math.PI / 180;
  codes.forEach(function (c) {
    var p = centroid(c), lo = p[0] * r, la = p[1] * r;
    x += Math.cos(la) * Math.cos(lo); y += Math.cos(la) * Math.sin(lo); z += Math.sin(la); n++;
  });
  if (!n) return [0, 20];
  return [Math.atan2(y, x) / r, Math.atan2(z, Math.hypot(x, y)) / r];
}

export function has(code) { return !!BY_CODE[code]; }
export function continentOf(code) { return world.continents[code] || ''; }

export function mount(host, opts) {
  opts = opts || {};
  var canvas = document.createElement('canvas');
  var ctx = canvas.getContext && canvas.getContext('2d');
  if (!ctx) return null;
  canvas.className = 'globo';
  host.insertBefore(canvas, host.firstChild);

  var mode = opts.mode === 'mapa' ? 'mapa' : 'globo';
  var visited = (opts.visited || []).filter(has);
  var focus = null, hover = null, over = false;
  var c0 = centerOf(visited);
  var rot = [-c0[0], -clamp(c0[1], -TILT, TILT)];
  var w = 0, h = 0, dpr = 1, C = {}, proj = null, path = null;
  var visible = !window.IntersectionObserver, raf = 0, last = 0, timer = 0;
  var spin = !reduced(), resumeAt = 0, anim = null, drag = null;

  function colors() {
    C = {
      ocean: css('--map-ocean'), land: css('--map-land'), grid: css('--map-grid'), border: css('--map-border'),
      outline: css('--map-outline'), shade: css('--map-shade'), visited: css('--accent'), ink: css('--ink')
    };
  }
  function size() {
    var r = host.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, Math.round(r.width * dpr)); h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }
  function project() {
    var pad = 3 * dpr, box = [[pad, pad], [w - pad, h - pad]];
    proj = mode === 'globo'
      ? geoOrthographic().rotate(rot).fitExtent(box, SPHERE)
      : geoEqualEarth().fitExtent(box, LAND_FLAT);
    path = geoPath(proj, ctx);
  }
  function front(p) { return mode !== 'globo' || geoDistance(p, [-rot[0], -rot[1]]) < Math.PI / 2 - 0.02; }

  function draw() {
    if (!w) return;
    project();
    var globe = mode === 'globo', active = focus || hover;
    ctx.clearRect(0, 0, w, h);
    if (globe) {
      ctx.beginPath(); path(SPHERE); ctx.fillStyle = C.ocean; ctx.fill();
      ctx.beginPath(); path(GRID); ctx.strokeStyle = C.grid; ctx.lineWidth = dpr; ctx.stroke();
    }
    ctx.beginPath(); path(globe ? LAND : LAND_FLAT); ctx.fillStyle = C.land; ctx.fill();
    visited.forEach(function (code) {
      ctx.globalAlpha = active && active !== code ? 0.4 : 1;
      ctx.beginPath(); path(BY_CODE[code]); ctx.fillStyle = C.visited; ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.beginPath(); path(BORDERS); ctx.strokeStyle = C.border; ctx.lineWidth = 0.75 * dpr; ctx.stroke();
    // los países pequeños llevan un anillo para que se vean
    visited.forEach(function (code) {
      var c = centroid(code);
      if (path.area(BY_CODE[code]) > 110 * dpr * dpr || !front(c)) return;
      var p = proj(c);
      ctx.globalAlpha = active && active !== code ? 0.4 : 1;
      ctx.beginPath(); ctx.arc(p[0], p[1], 7 * dpr, 0, 2 * Math.PI);
      ctx.strokeStyle = C.visited; ctx.lineWidth = 1.5 * dpr; ctx.stroke();
    });
    ctx.globalAlpha = 1;
    if (active) { ctx.beginPath(); path(BY_CODE[active]); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5 * dpr; ctx.stroke(); }
    if (globe) {
      var t = proj.translate(), r = proj.scale();
      var g = ctx.createRadialGradient(t[0] - r * 0.3, t[1] - r * 0.35, r * 0.15, t[0], t[1], r);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, C.shade);
      ctx.beginPath(); path(SPHERE); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); path(SPHERE); ctx.strokeStyle = C.outline; ctx.lineWidth = 1.5 * dpr; ctx.stroke();
    }
  }

  function frame(now) {
    raf = 0;
    var dt = last ? Math.min(0.1, (now - last) / 1000) : 0, more = false;
    last = now;
    if (anim) {
      var k = Math.min(1, (now - anim.t0) / anim.dur), e = ease(k);
      rot = [anim.from[0] + anim.d[0] * e, anim.from[1] + anim.d[1] * e];
      if (k < 1) more = true; else anim = null;
    } else if (mode === 'globo' && spin && !drag && !focus && !over && now >= resumeAt) {
      rot = [rot[0] + SPEED * dt, rot[1]];
      more = true;
    }
    draw();
    if (more && visible) raf = requestAnimationFrame(frame);
    else last = 0;
  }
  function kick() { if (!raf && visible) raf = requestAnimationFrame(frame); }
  function pause(ms) { // detiene el giro automático y lo reanuda después
    resumeAt = performance.now() + ms;
    clearTimeout(timer); timer = setTimeout(kick, ms + 30);
  }

  function hitAt(e) {
    var r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) * dpr, y = (e.clientY - r.top) * dpr;
    var p = proj && proj.invert([x, y]);
    if (!p || isNaN(p[0]) || !front(p)) return null;
    var i, code, q;
    for (i = 0; i < visited.length; i++) if (geoContains(BY_CODE[visited[i]], p)) return visited[i];
    for (i = 0; i < visited.length; i++) { // anillos de los países pequeños
      code = visited[i];
      if (!front(centroid(code))) continue;
      q = proj(centroid(code));
      if (Math.hypot(q[0] - x, q[1] - y) < 10 * dpr) return code;
    }
    return null;
  }
  function setHover(code) {
    if (code === hover) return;
    hover = code;
    canvas.classList.toggle('is-over-country', !!code);
    if (opts.onHover) opts.onHover(code);
    kick();
  }

  canvas.addEventListener('pointerdown', function (e) {
    if (mode !== 'globo' || e.button > 0) return;
    drag = { x: e.clientX, y: e.clientY, rot: rot.slice(), id: e.pointerId, touch: e.pointerType === 'touch' };
    anim = null;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* sin captura */ }
    canvas.classList.add('is-dragging');
  });
  canvas.addEventListener('pointermove', function (e) {
    if (drag && e.pointerId === drag.id) {
      var k = 90 / (proj.scale() / dpr); // grados por píxel
      rot = [drag.rot[0] + (e.clientX - drag.x) * k,
        drag.touch ? drag.rot[1] : clamp(drag.rot[1] - (e.clientY - drag.y) * k, -80, 80)];
      kick();
      return;
    }
    if (e.pointerType !== 'touch') setHover(hitAt(e));
  });
  function end(e) {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null; canvas.classList.remove('is-dragging'); pause(2500);
  }
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  canvas.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') { over = true; } });
  canvas.addEventListener('pointerleave', function () { over = false; setHover(null); pause(1200); });

  function focusOn(code) {
    if (!BY_CODE[code]) return;
    focus = code;
    if (mode === 'globo') {
      var c = centroid(code), to = [-c[0], -clamp(c[1], -FOCUS_TILT, FOCUS_TILT)];
      var d = [wrap(to[0] - rot[0]), to[1] - rot[1]];
      if (reduced()) { rot = [rot[0] + d[0], to[1]]; anim = null; }
      else anim = { from: rot.slice(), d: d, t0: performance.now(), dur: 650 + Math.abs(d[0]) * 2.5 };
    }
    kick();
  }
  function blur() { if (!focus) return; focus = null; pause(1500); kick(); }
  function setMode(m) {
    mode = m === 'mapa' ? 'mapa' : 'globo';
    anim = null; drag = null; setHover(null);
    canvas.classList.toggle('is-map', mode === 'mapa');
    size(); kick();
  }

  colors(); size();
  canvas.classList.toggle('is-map', mode === 'mapa');
  draw();
  if (window.ResizeObserver) new ResizeObserver(function () { size(); draw(); kick(); }).observe(host);
  else window.addEventListener('resize', function () { size(); draw(); });
  new MutationObserver(function () { colors(); draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (es) {
      visible = es[es.length - 1].isIntersecting;
      if (visible) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; last = 0; }
    }).observe(host);
  } else kick();

  return { canvas: canvas, setMode: setMode, focus: focusOn, blur: blur, mode: function () { return mode; } };
}
