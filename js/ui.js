/*
 * Rizeup — UI HELPERS
 * Small tools that every page uses: icons, avatars, generated artwork,
 * number/time formats, toast messages and pop-up dialogs.
 * No outside libraries. No image files: all pictures are drawn with SVG.
 */
(function () {
  "use strict";

  // ---------- Text safety ----------
  // Always escape user text before putting it in HTML (prevents broken pages / script injection).
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // ---------- Formats ----------
  function formatCount(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, "") + "M";
    if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace(/\.0$/, "") + "K";
    return String(n);
  }
  function timeAgo(iso) {
    var s = Math.max(0, (Date.now() - new Date(iso)) / 1000);
    if (s < 60) return "now";
    if (s < 3600) return Math.floor(s / 60) + "m";
    if (s < 86400) return Math.floor(s / 3600) + "h";
    if (s < 86400 * 7) return Math.floor(s / 86400) + "d";
    return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }
  function daysLeft(iso) {
    var d = Math.ceil((new Date(iso) - Date.now()) / 86400000);
    if (d <= 0) return "Closes today";
    if (d === 1) return "1 day left";
    return d + " days left";
  }
  function formatDate(iso) {
    return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }
  function clockTime(iso) {
    return new Date(iso).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  }

  // ---------- Icons (inline SVG, stroke style) ----------
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
    explore: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5"/><circle cx="17" cy="9" r="2.8"/><path d="M17 14.5c2.4 0 4.1 1.6 4.6 4"/>',
    message: '<path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.4-5.4A8.5 8.5 0 1 1 21 12z"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-9.3-9.3C1.4 7.9 3.6 4.5 7 4.5c2.1 0 3.5 1.1 5 3 1.5-1.9 2.9-3 5-3 3.4 0 5.6 3.4 4.3 6.7-1.8 4.7-9.3 9.3-9.3 9.3z"/>',
    comment: '<path d="M20 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/>',
    share: '<path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><path d="m16 6-4-4-4 4M12 2v13"/>',
    bookmark: '<path d="M19 21 12 16l-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
    flag: '<path d="M4 21V4M4 4h12l-2 4 2 4H4"/>',
    play: '<path d="M7 4.5v15l13-7.5z"/>',
    pause: '<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    cash: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/>',
    calendar: '<rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.8"/><path d="m21 15-5-5L5 21"/>',
    video: '<rect x="2" y="5" width="15" height="14" rx="2"/><path d="m17 10 5-3v10l-5-3z"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6.5 8-6.5s7.2 2.5 8 6.5"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || "") + "</svg>";
  }
  // Filled check badge for verified accounts.
  function verifiedBadge(label) {
    return '<span class="verified" title="Verified account">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l2.6 1.9 3.2-.2 1 3 2.7 1.8-1 3 1 3-2.7 1.8-1 3-3.2-.2L12 22.2l-2.6-1.9-3.2.2-1-3-2.7-1.8 1-3-1-3 2.7-1.8 1-3 3.2.2z"/><path d="m8 12.3 2.6 2.6L16.2 9.3" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      (label ? "<span>" + esc(label) + "</span>" : "") + "</span>";
  }

  // ---------- Avatars (initials on a gradient) ----------
  function initials(name) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  /** person: a creator or organization. size: "xs" | "sm" | "md" | "lg" | "xl" */
  function avatar(person, size, isOrg) {
    var c = person.colors || ["#999", "#666"];
    return '<span class="avatar avatar-' + (size || "md") + (isOrg ? " avatar-org" : "") + '" style="background:linear-gradient(135deg,' + c[0] + "," + c[1] + ')" aria-hidden="true">' +
      esc(initials(person.name)) + "</span>";
  }

  // ---------- Generated artwork ----------
  // A tiny "random" number maker that always gives the same numbers for the same seed,
  // so each post always gets the same picture.
  function seeded(seedStr) {
    var h = 1779033703 ^ seedStr.length;
    for (var i = 0; i < seedStr.length; i++) {
      h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      h ^= h >>> 16;
      return (h >>> 0) / 4294967296;
    };
  }

  /** Returns an SVG picture made only with code (gradient + simple shapes). */
  function art(seed, colors, shape) {
    var r = seeded(seed);
    var id = "g" + seed.replace(/[^a-z0-9]/gi, "") + Math.floor(r() * 1e6);
    var c0 = colors[0], c1 = colors[1];
    var W = 400, H = 400, s = "";
    var white = function (o) { return 'fill="#fff" fill-opacity="' + o.toFixed(2) + '"'; };
    var i;
    switch (shape) {
      case "circles":
        for (i = 0; i < 9; i++) s += '<circle cx="' + (r() * W) + '" cy="' + (r() * H) + '" r="' + (20 + r() * 90) + '" ' + white(0.08 + r() * 0.25) + "/>";
        break;
      case "waves":
        for (i = 0; i < 6; i++) {
          var y = 120 + i * 45, a = 20 + r() * 40;
          s += '<path d="M0 ' + y + " C 100 " + (y - a) + ", 200 " + (y + a) + ", 300 " + y + " S 400 " + (y - a) + ", 400 " + y + ' V400 H0 Z" ' + white(0.08 + i * 0.03) + "/>";
        }
        break;
      case "grid":
        for (var gx = 0; gx < 6; gx++) for (var gy = 0; gy < 6; gy++)
          s += '<rect x="' + (14 + gx * 64) + '" y="' + (14 + gy * 64) + '" width="52" height="52" rx="' + (r() > 0.5 ? 26 : 10) + '" ' + white(0.05 + r() * 0.35) + "/>";
        break;
      case "sun":
        s += '<circle cx="200" cy="' + (150 + r() * 40) + '" r="' + (90 + r() * 30) + '" ' + white(0.85) + "/>";
        for (i = 0; i < 7; i++) s += '<rect x="0" y="' + (250 + i * 22) + '" width="400" height="' + (6 + i * 1.5) + '" fill="' + c0 + '" fill-opacity="0.55"/>';
        break;
      case "blob":
        for (i = 0; i < 3; i++) {
          var cx = 80 + r() * 240, cy = 80 + r() * 240, rr = 70 + r() * 70, pts = [];
          for (var k = 0; k < 6; k++) {
            var ang = (k / 6) * Math.PI * 2, rad = rr * (0.7 + r() * 0.5);
            pts.push([cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad]);
          }
          var d = "M" + pts[0].join(" ");
          for (k = 0; k < 6; k++) {
            var p1 = pts[(k + 1) % 6], mid = [(pts[k][0] + p1[0]) / 2, (pts[k][1] + p1[1]) / 2];
            d += " Q" + pts[k].join(" ") + " " + mid.join(" ");
          }
          s += '<path d="' + d + 'Z" ' + white(0.15 + r() * 0.25) + "/>";
        }
        break;
      case "stripes":
        for (i = -8; i < 12; i++) s += '<rect x="' + (i * 44) + '" y="-100" width="18" height="700" transform="rotate(30 200 200)" ' + white(0.06 + r() * 0.12) + "/>";
        break;
      case "mountains":
        for (i = 0; i < 4; i++) {
          var base = 220 + i * 45, path = "M0 400 L0 " + base;
          for (var x = 0; x <= 400; x += 50) path += " L" + x + " " + (base - r() * (110 - i * 20));
          s += '<path d="' + path + ' L400 400 Z" fill="#000" fill-opacity="' + (0.1 + i * 0.1) + '"/>';
        }
        s += '<circle cx="' + (80 + r() * 240) + '" cy="90" r="34" ' + white(0.8) + "/>";
        break;
      case "rings":
      default:
        var rx = 120 + r() * 160, ry = 120 + r() * 160;
        for (i = 1; i < 10; i++) s += '<circle cx="' + rx + '" cy="' + ry + '" r="' + i * 28 + '" fill="none" stroke="#fff" stroke-opacity="' + (0.35 - i * 0.03) + '" stroke-width="' + (2 + r() * 6) + '"/>';
        break;
    }
    return '<svg class="art" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c0 + '"/><stop offset="1" stop-color="' + c1 + '"/></linearGradient></defs>' +
      '<rect width="400" height="400" fill="url(#' + id + ')"/>' + s + "</svg>";
  }

  // ---------- Toast (small message at the bottom) ----------
  var toastTimer;
  function toast(text) {
    var el = document.getElementById("toast");
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2400);
  }

  // ---------- Modal (pop-up dialog) ----------
  var lastFocus = null;
  function openModal(html, opts) {
    opts = opts || {};
    var root = document.getElementById("modal-root");
    lastFocus = document.activeElement;
    root.innerHTML =
      '<div class="modal-backdrop" data-action="close-modal"></div>' +
      '<div class="modal ' + (opts.wide ? "modal-wide" : "") + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.label || "Dialog") + '">' +
      '<button class="icon-btn modal-close" data-action="close-modal" aria-label="Close">' + icon("x") + "</button>" +
      html + "</div>";
    root.classList.add("open");
    document.body.classList.add("no-scroll");
    var focusable = root.querySelector("input, textarea, select, button:not(.modal-close)");
    if (focusable) setTimeout(function () { focusable.focus(); }, 30);
    return root.querySelector(".modal");
  }
  function closeModal() {
    var root = document.getElementById("modal-root");
    root.classList.remove("open");
    root.innerHTML = "";
    document.body.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.getElementById("modal-root").classList.contains("open")) closeModal();
  });

  window.Rizeup = window.Rizeup || {};
  window.Rizeup.ui = {
    esc: esc, formatCount: formatCount, timeAgo: timeAgo, daysLeft: daysLeft, formatDate: formatDate, clockTime: clockTime,
    icon: icon, verifiedBadge: verifiedBadge, avatar: avatar, initials: initials, art: art,
    toast: toast, openModal: openModal, closeModal: closeModal
  };
})();
