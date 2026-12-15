/*
 * Page: Home feed  (#/  and  #/following)
 */
(function () {
  "use strict";
  var S = window.Rizeup.store, U = window.Rizeup.ui, C = window.Rizeup.components;
  var esc = U.esc, icon = U.icon;

  function render(params) {
    var tab = params.tab === "following" ? "following" : "foryou";
    var me = S.getCurrentUser();
    var posts = S.getFeed(tab);

    var tabs = '<div class="tabs" role="tablist">' +
      '<a role="tab" href="#/" class="tab ' + (tab === "foryou" ? "active" : "") + '" aria-selected="' + (tab === "foryou") + '">For You</a>' +
      '<a role="tab" href="#/following" class="tab ' + (tab === "following" ? "active" : "") + '" aria-selected="' + (tab === "following") + '">Following</a>' +
      "</div>";

    var composer = '<a href="#/create" class="card composer">' + U.avatar(me, "md") +
      '<span class="composer-fake">Share your latest work, ' + esc(me.name.split(" ")[0]) + "…</span>" +
      '<span class="composer-icons">' + icon("image") + icon("video") + icon("music") + icon("pen") + "</span></a>";

    var list = posts.length ? posts.map(C.postCard).join("") :
      '<div class="card empty">' + icon("users") + "<h3>Your Following feed is empty</h3>" +
      '<p class="muted">Follow creators to see their new work here.</p><a class="btn btn-primary" href="#/explore">Find creators</a></div>';

    // Right column (desktop only): suggestions + opportunities teaser
    var suggestions = S.listCreators().filter(function (c) { return !S.isFollowing(c.id); }).slice(0, 5);
    var opps = S.listOpportunities().slice(0, 3);
    var aside =
      '<div class="card side-card"><h3>Creators to follow</h3>' + suggestions.map(C.creatorRow).join("") +
      '<a class="see-all" href="#/explore">See all</a></div>' +
      '<div class="card side-card"><h3>Closing soon ' + U.verifiedBadge() + "</h3>" +
      opps.map(function (o) {
        var org = S.getOrg(o.orgId);
        return '<a class="mini-opp" href="#/opportunities"><strong>' + esc(o.title) + '</strong><span class="muted small">' + esc(org.name) + " · " + U.daysLeft(o.deadline) + "</span></a>";
      }).join("") + '<a class="see-all" href="#/opportunities">All opportunities</a></div>' +
      '<p class="muted tiny side-foot">Rizeup prototype · Example data only</p>';

    return '<div class="with-aside"><section class="feed">' +
      '<h1 class="sr-only">Home feed</h1>' + tabs + composer + list +
      '</section><aside class="aside">' + aside + "</aside></div>";
  }

  window.Rizeup.views = window.Rizeup.views || {};
  window.Rizeup.views.feed = { title: "Home", render: render };
})();
