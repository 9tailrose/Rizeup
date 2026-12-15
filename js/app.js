/*
 * Rizeup — APP (router + click handling)
 * ---------------------------------------------------------------
 * The app is a "single page app": there is one HTML page, and the
 * part after "#" in the address decides which page to show.
 *   #/                     Home feed (For You)
 *   #/following            Home feed (Following)
 *   #/explore[/category]   Explore
 *   #/profile/<id>         Creator profile ("me" = you)
 *   #/opportunities        Opportunities board
 *   #/collab               Collab board
 *   #/create               Create post
 *   #/messages[/<id>]      Messages
 *   #/post/<id>            Opens one post in a pop-up over the feed
 */
(function () {
  "use strict";
  var R = window.Rizeup;
  var S = R.store, U = R.ui;
  var main = document.getElementById("app");

  // ---------- Router ----------
  function parseHash() {
    var raw = (location.hash || "#/").slice(1);           // "/explore/music?x=1"
    var qIndex = raw.indexOf("?");
    var path = qIndex === -1 ? raw : raw.slice(0, qIndex);
    var params = {};
    if (qIndex !== -1) {
      raw.slice(qIndex + 1).split("&").forEach(function (pair) {
        var kv = pair.split("=");
        if (kv[0]) params[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || "");
      });
    }
    var parts = path.split("/").filter(Boolean);
    return { parts: parts, params: params };
  }

  function resolve(route) {
    var p = route.parts, params = route.params;
    switch (p[0] || "") {
      case "":              return { view: "feed", nav: "home", params: params };
      case "following":     params.tab = "following"; return { view: "feed", nav: "home", params: params };
      case "explore":       params.id = p[1]; return { view: "explore", nav: "explore", params: params };
      case "profile":       params.id = p[1] || "me"; return { view: "profile", nav: params.id === "me" ? "profile" : "explore", params: params };
      case "opportunities": return { view: "opportunities", nav: "opportunities", params: params };
      case "collab":        return { view: "collab", nav: "collab", params: params };
      case "create":        return { view: "create", nav: "create", params: params };
      case "messages":      params.id = p[1]; return { view: "messages", nav: "messages", params: params };
      case "post":          return { view: "feed", nav: "home", params: params, openPost: p[1] };
      default:              return { view: "feed", nav: "home", params: params };
    }
  }

  var lastView = null;
  function render() {
    var r = resolve(parseHash());
    var view = R.views[r.view];
    U.closeModal();
    main.innerHTML = view.render(r.params);
    if (view.mount) view.mount(main, r.params);
    document.title = view.title + " · Rizeup";
    document.body.dataset.view = r.view;
    document.body.classList.toggle("chat-open", r.view === "messages" && !!r.params.id);
    // Scroll to top when the page changes (not when only a filter changes).
    if (lastView !== r.view + (r.params.id || "")) window.scrollTo(0, 0);
    lastView = r.view + (r.params.id || "");
    setActiveNav(r.nav);
    updateBadges();
    if (r.openPost) R.components.openPost(r.openPost);
  }

  function setActiveNav(nav) {
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var on = a.dataset.nav === nav;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function updateBadges() {
    var n = S.getUnreadCount();
    document.querySelectorAll("[data-unread]").forEach(function (b) {
      b.textContent = n;
      b.hidden = n === 0;
    });
  }

  // ---------- One listener for all clicks, submits and changes ----------
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!e.target.closest(".menu-wrap")) R.components.closeMenus();
    if (!el) return;
    var fn = R.actions[el.dataset.action];
    if (!fn) return;
    if (el.tagName === "A" && el.getAttribute("href") === "#") e.preventDefault();
    if (el.tagName === "BUTTON" && el.type === "submit" && el.form) return; // let the form submit
    fn(el, e);
  });

  document.addEventListener("submit", function (e) {
    var form = e.target.closest("[data-form]");
    if (!form) return;
    e.preventDefault();
    if (!form.noValidate && !form.checkValidity()) { form.reportValidity(); return; }
    var fn = R.forms[form.dataset.form];
    if (fn) fn(form, e);
  });

  document.addEventListener("change", function (e) {
    var form = e.target.closest("[data-form]");
    if (form && R.changes[form.dataset.form]) R.changes[form.dataset.form](form, e);
  });

  // Fill in "you" in the side bar / top bar.
  function renderShell() {
    var me = S.getCurrentUser();
    document.querySelectorAll("[data-me-avatar]").forEach(function (el) { el.innerHTML = U.avatar(me, el.dataset.meAvatar || "sm"); });
    document.querySelectorAll("[data-me-name]").forEach(function (el) { el.textContent = me.name; });
    document.querySelectorAll("[data-me-roles]").forEach(function (el) { el.textContent = me.roles.join(" • "); });
    document.querySelectorAll("[data-icon]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", U.icon(el.dataset.icon)); });
  }

  R.actions.skip = function () { main.focus(); };

  window.addEventListener("hashchange", render);
  R.app = { render: render, updateBadges: updateBadges };
  renderShell();
  render();
})();
