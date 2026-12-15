/*
 * Page: Creator profile  (#/profile/<creatorId>  or  #/profile/me)
 */
(function () {
  "use strict";
  var S = window.Rizeup.store, U = window.Rizeup.ui, C = window.Rizeup.components;
  var esc = U.esc, icon = U.icon;

  function render(params) {
    var id = params.id || "me";
    var c = S.getCreator(id);
    if (!c) return '<section class="page"><div class="card empty"><h3>Creator not found</h3><a class="btn btn-primary" href="#/explore">Explore</a></div></section>';
    var isMe = id === "me";
    var tab = params.tab === "saved" && isMe ? "saved" : "work";
    var posts = tab === "saved" ? S.getSavedPosts() : S.getPostsByCreator(id);
    var following = isMe ? c.following.length : c.following;
    var cat = S.getCategory(c.category);

    var actions = isMe
      ? '<a class="btn btn-primary" href="#/create">' + icon("plus") + " New post</a>" +
        '<button class="btn btn-ghost" data-action="reset-demo">' + icon("refresh") + " Reset demo</button>"
      : '<button class="btn ' + (S.isFollowing(id) ? "btn-ghost" : "btn-primary") + '" data-action="follow" data-id="' + id + '" data-follow="' + id + '">' + (S.isFollowing(id) ? "Following" : "Follow") + "</button>" +
        '<button class="btn btn-ghost" data-action="message" data-id="' + id + '" data-type="creator">' + icon("message") + " Message</button>" +
        C.moreMenu("profile", id);

    var links = (c.links || []).map(function (l) {
      return '<a class="chip" href="' + esc(l.url) + '" data-action="demo-link">' + icon("link") + esc(l.label) + "</a>";
    }).join("");

    var grid = posts.length ? '<div class="tile-grid">' + posts.map(C.tile).join("") + "</div>" :
      '<div class="card empty">' + (tab === "saved"
        ? icon("bookmark") + '<p class="muted">Nothing saved yet. Tap the bookmark on any post.</p>'
        : icon("image") + '<p class="muted">No work yet.</p>' + (isMe ? '<a class="btn btn-primary" href="#/create">Share your first work</a>' : "")) + "</div>";

    return '<section class="page profile">' +
      '<div class="cover" style="background:linear-gradient(120deg,' + c.colors[0] + "," + c.colors[1] + ')">' + U.art(c.id + "cover", c.colors, "waves") + "</div>" +
      '<div class="profile-head card">' +
      '<div class="profile-photo">' + U.avatar(c, "xl") + "</div>" +
      '<div class="profile-main">' +
      '<div class="profile-name-row"><h1>' + esc(c.name) + "</h1>" + (c.openToWork ? '<span class="badge badge-open">' + icon("briefcase") + " Open to work</span>" : "") + "</div>" +
      '<p class="handle muted">@' + esc(c.handle) + " · " + icon("pin") + " " + esc(c.location) + "</p>" +
      '<p class="roles">' + esc(C.rolesText(c)) + "</p>" +
      '<p class="bio">' + esc(c.bio) + "</p>" +
      '<div class="stats">' +
      '<span><strong data-follower-count="' + id + '">' + U.formatCount(S.getFollowerCount(id)) + "</strong> followers</span>" +
      "<span><strong>" + U.formatCount(following) + "</strong> following</span>" +
      "<span><strong>" + S.getPostsByCreator(id).length + "</strong> works</span>" +
      (cat ? '<a class="chip chip-sm" href="#/explore/' + cat.id + '">' + esc(cat.label) + "</a>" : "") +
      "</div>" +
      (links ? '<div class="links">' + links + "</div>" : "") +
      '<div class="profile-actions">' + actions + "</div>" +
      "</div></div>" +
      '<div class="tabs" role="tablist">' +
      '<a role="tab" class="tab ' + (tab === "work" ? "active" : "") + '" href="#/profile/' + id + '">' + icon("image") + " Work</a>" +
      (isMe ? '<a role="tab" class="tab ' + (tab === "saved" ? "active" : "") + '" href="#/profile/me?tab=saved">' + icon("bookmark") + " Saved</a>" : "") +
      "</div>" + grid + "</section>";
  }

  window.Rizeup.actions["demo-link"] = function () { U.toast("Example link — not a real website"); };
  // Ask in our own dialog (some viewers block the browser's confirm() box).
  window.Rizeup.actions["reset-demo"] = function () {
    U.openModal('<div class="center"><div class="dialog-icon danger">' + icon("refresh") + "</div>" +
      "<h2>Reset the demo?</h2>" +
      '<p class="muted">This clears everything you did in this session: likes, saves, posts, comments and messages.</p>' +
      '<div class="dialog-actions center"><button class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button class="btn btn-danger" data-action="reset-demo-confirm">Reset</button></div></div>', { label: "Reset demo" });
  };
  window.Rizeup.actions["reset-demo-confirm"] = function () {
    S.resetSession();
    U.closeModal();
    if (location.hash === "#/" || location.hash === "") window.Rizeup.app.render(); else location.hash = "#/";
    window.Rizeup.app.updateBadges();
    U.toast("Demo reset");
  };

  window.Rizeup.views.profile = { title: "Profile", render: render };
})();
