/*
 * Page: Explore  (#/explore  and  #/explore/<categoryId>)
 * Categories, a creator search box, trending creators and popular work.
 */
(function () {
  "use strict";
  var S = window.Rizeup.store, U = window.Rizeup.ui, C = window.Rizeup.components;
  var esc = U.esc, icon = U.icon;

  var CAT_ICON = { music: "music", art: "image", writing: "pen", film: "video", dance: "users", modeling: "user",
    comics: "sparkle", photography: "image", books: "bookmark", fashion: "sparkle", more: "plus" };

  function render(params) {
    var catId = params.id || "";
    var cat = catId ? S.getCategory(catId) : null;
    var query = params.q || "";

    var cats = '<div class="cat-grid">' + S.getCategories().map(function (c) {
      return '<a href="#/explore/' + (c.id === catId ? "" : c.id) + '" class="cat-tile ' + (c.id === catId ? "active" : "") + '" style="background:linear-gradient(135deg,' + c.colors[0] + "," + c.colors[1] + ')">' +
        icon(CAT_ICON[c.id] || "sparkle") + "<span>" + esc(c.label) + "</span></a>";
    }).join("") + "</div>";

    var search = '<form class="search" data-form="explore-search" role="search">' + icon("search") +
      '<input name="q" value="' + esc(query) + '" placeholder="Search creators, roles or cities" aria-label="Search creators"></form>';

    var creators = S.listCreators({ category: catId || null, query: query || null, limit: query ? 50 : 8 });
    var heading = query ? 'Results for "' + esc(query) + '"' : cat ? "Trending in " + esc(cat.label) : "Trending creators";
    var creatorGrid = creators.length ? '<div class="creator-grid">' + creators.map(C.creatorCard).join("") + "</div>" :
      '<div class="card empty"><p class="muted">No creators found. Try another word.</p></div>';

    var posts = cat ? S.getPostsByCategory(catId) :
      S.getFeed("foryou").slice().sort(function (a, b) { return b.likes - a.likes; }).slice(0, 12);
    var postGrid = posts.length ? '<div class="tile-grid">' + posts.map(C.tile).join("") + "</div>" :
      '<div class="card empty"><p class="muted">No work in this category yet. Be the first to post!</p><a class="btn btn-primary" href="#/create">Create post</a></div>';

    return '<section class="page">' +
      '<header class="page-head"><div><h1>Explore</h1><p class="muted">Find creators and work you love.</p></div></header>' +
      search + cats +
      '<div class="section-head"><h2>' + heading + "</h2>" + (cat ? '<a class="link-btn" href="#/explore">Clear filter</a>' : "") + "</div>" +
      creatorGrid +
      (query ? "" : '<div class="section-head"><h2>' + (cat ? "Popular " + esc(cat.label) + " work" : "Popular work") + "</h2></div>" + postGrid) +
      "</section>";
  }

  // Search form: put the query in the address (#/explore?q=...) so the back button works.
  window.Rizeup.forms["explore-search"] = function (form) {
    var q = form.q.value.trim();
    location.hash = "#/explore" + (q ? "?q=" + encodeURIComponent(q) : "");
  };

  window.Rizeup.views.explore = { title: "Explore", render: render };
})();
