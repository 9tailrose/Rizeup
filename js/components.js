/*
 * Rizeup — SHARED COMPONENTS
 * Pieces that appear on many pages: post cards, opportunity cards,
 * collab cards, creator cards, and the Report / Comments dialogs.
 *
 * Each component is a function that returns an HTML string.
 * Clicks are handled with data-action="..." attributes. The handlers
 * live in Rizeup.actions (bottom of this file) and app.js sends each
 * click to the right handler.
 */
(function () {
  "use strict";
  var S = window.Rizeup.store;
  var U = window.Rizeup.ui;
  var esc = U.esc, icon = U.icon;

  var TYPE_LABEL = { image: "Image", video: "Video", audio: "Audio", writing: "Writing" };

  function authorOf(post) { return S.getCreator(post.creatorId); }
  function rolesText(person) { return (person.roles || []).join(" • "); }
  function categoryLabel(id) { var c = S.getCategory(id); return c ? c.label : id; }

  function durationSeconds(d) {
    if (!d) return 8;
    var parts = d.split(":").map(Number);
    return parts[0] * 60 + (parts[1] || 0);
  }

  // ---------- Media (the work itself) ----------
  function media(post, compact) {
    var a = U.art(post.id, post.art.colors, post.art.shape);
    var label = esc(TYPE_LABEL[post.type] + ": " + post.title);
    if (post.type === "writing") {
      return '<div class="media media-writing" role="img" aria-label="' + label + '">' +
        '<div class="paper"><div class="paper-kicker">' + icon("pen") + " " + esc(categoryLabel(post.category)) + "</div>" +
        '<h3 class="paper-title">' + esc(post.title) + "</h3>" +
        (compact ? "" : '<p class="paper-text">' + esc(post.excerpt || "") + "</p>") + "</div></div>";
    }
    if (post.type === "image") {
      return '<div class="media media-image" role="img" aria-label="' + label + '">' + a + "</div>";
    }
    // Video and audio: a cover with a play button. Playback is simulated.
    var secs = Math.min(durationSeconds(post.duration), 30);
    var wave = "";
    if (post.type === "audio") {
      var r = 0;
      for (var i = 0; i < 40; i++) {
        r = (Math.sin(i * 1.7 + post.id.length) + Math.sin(i * 0.53)) * 0.5;
        wave += '<span style="height:' + Math.round(25 + Math.abs(r) * 70) + '%"></span>';
      }
    }
    return '<div class="media media-' + post.type + '" style="--play-secs:' + secs + 's">' + a +
      (post.type === "audio" ? '<div class="wave" aria-hidden="true">' + wave + "</div>" : "") +
      '<button class="play-btn" data-action="play" aria-label="Play ' + label + '">' + icon("play", "i-play") + icon("pause", "i-pause") + "</button>" +
      '<span class="media-badge">' + icon(post.type === "video" ? "video" : "music") + " " + esc(post.duration || "") + "</span>" +
      '<div class="progress"><span></span></div>' +
      (compact ? "" : '<span class="demo-note">Demo playback — no real ' + post.type + " in this prototype</span>") +
      "</div>";
  }

  // Small square used in grids (profile, explore).
  function tile(post) {
    var badge = post.type === "image" ? "" : '<span class="tile-type">' + icon(post.type === "video" ? "video" : post.type === "audio" ? "music" : "pen") + "</span>";
    return '<button class="tile" data-action="open-post" data-id="' + post.id + '" aria-label="Open ' + esc(post.title) + '">' +
      (post.type === "writing"
        ? '<div class="tile-writing"><span>' + esc(post.title) + "</span></div>"
        : U.art(post.id, post.art.colors, post.art.shape)) +
      badge + '<span class="tile-hover">' + icon("heart") + " " + U.formatCount(S.getLikeCount(post)) + "</span></button>";
  }

  // ---------- "More" menu with Report ----------
  function moreMenu(type, id, extra) {
    return '<div class="menu-wrap">' +
      '<button class="icon-btn" data-action="toggle-menu" aria-haspopup="true" aria-label="More options">' + icon("more") + "</button>" +
      '<div class="menu" role="menu" hidden>' + (extra || "") +
      '<button role="menuitem" class="menu-danger" data-action="report" data-type="' + type + '" data-id="' + id + '">' + icon("flag") + " Report</button>" +
      "</div></div>";
  }

  // ---------- Post card ----------
  function postCard(post) {
    var a = authorOf(post);
    if (!a) return "";
    var liked = S.isLiked(post.id), saved = S.isSaved(post.id);
    var isMe = post.creatorId === "me";
    var follow = isMe ? "" :
      '<button class="btn btn-sm ' + (S.isFollowing(a.id) ? "btn-ghost" : "btn-soft") + '" data-action="follow" data-id="' + a.id + '" data-follow="' + a.id + '" data-off="btn-soft">' + (S.isFollowing(a.id) ? "Following" : "Follow") + "</button>";
    return '<article class="card post" data-post="' + post.id + '">' +
      '<header class="post-head">' +
      '<a href="#/profile/' + a.id + '" class="post-author">' + U.avatar(a, "md") +
      '<span class="who"><strong>' + esc(a.name) + (isMe ? ' <span class="you-tag">You</span>' : "") + "</strong>" +
      '<span class="muted small">' + esc(rolesText(a)) + " · " + U.timeAgo(post.createdAt) + "</span></span></a>" +
      '<div class="post-head-actions">' + follow +
      moreMenu("post", post.id, '<button role="menuitem" data-action="share" data-id="' + post.id + '">' + icon("link") + " Copy link</button>") +
      "</div></header>" +
      media(post) +
      '<div class="post-actions">' +
      '<button class="act like ' + (liked ? "on" : "") + '" data-action="like" data-id="' + post.id + '" aria-pressed="' + liked + '" aria-label="Like">' + icon("heart") + '<span class="count">' + U.formatCount(S.getLikeCount(post)) + "</span></button>" +
      '<button class="act" data-action="comments" data-id="' + post.id + '" aria-label="Comments">' + icon("comment") + '<span class="count" data-comment-count="' + post.id + '">' + U.formatCount(S.getCommentCount(post)) + "</span></button>" +
      '<button class="act" data-action="share" data-id="' + post.id + '" aria-label="Share">' + icon("share") + '<span class="count" data-share-count="' + post.id + '">' + U.formatCount(S.getShareCount(post)) + "</span></button>" +
      '<span class="spacer"></span>' +
      '<button class="act save ' + (saved ? "on" : "") + '" data-action="save" data-id="' + post.id + '" aria-pressed="' + saved + '" aria-label="Save">' + icon("bookmark") + "</button>" +
      "</div>" +
      '<div class="post-body"><h3 class="post-title">' + esc(post.title) + "</h3>" +
      "<p>" + esc(post.caption) + "</p>" +
      '<a class="chip chip-sm" href="#/explore/' + post.category + '">' + esc(categoryLabel(post.category)) + "</a></div>" +
      "</article>";
  }

  // ---------- Creator card (Explore / suggestions) ----------
  function creatorCard(c) {
    var f = S.isFollowing(c.id);
    return '<div class="card creator-card">' +
      '<a href="#/profile/' + c.id + '" class="creator-card-link">' + U.avatar(c, "lg") +
      "<strong>" + esc(c.name) + "</strong>" +
      '<span class="muted small">' + esc(rolesText(c)) + "</span>" +
      '<span class="muted small">' + U.formatCount(S.getFollowerCount(c.id)) + " followers</span></a>" +
      (c.openToWork ? '<span class="badge badge-open">Open to work</span>' : '<span class="badge badge-empty"></span>') +
      '<button class="btn btn-sm ' + (f ? "btn-ghost" : "btn-primary") + '" data-action="follow" data-id="' + c.id + '" data-follow="' + c.id + '">' + (f ? "Following" : "Follow") + "</button>" +
      "</div>";
  }

  // Small row (sidebar suggestions)
  function creatorRow(c) {
    var f = S.isFollowing(c.id);
    return '<div class="creator-row"><a href="#/profile/' + c.id + '" class="creator-row-link">' + U.avatar(c, "sm") +
      '<span class="who"><strong>' + esc(c.name) + '</strong><span class="muted small">' + esc(rolesText(c)) + "</span></span></a>" +
      '<button class="link-btn" data-action="follow" data-id="' + c.id + '" data-follow="' + c.id + '">' + (f ? "Following" : "Follow") + "</button></div>";
  }

  // ---------- Opportunity card ----------
  function opportunityCard(o) {
    var org = S.getOrg(o.orgId);
    var applied = S.hasApplied(o.id);
    return '<article class="card opp">' +
      '<header class="opp-head">' + U.avatar(org, "md", true) +
      '<div class="who"><strong>' + esc(org.name) + "</strong> " + U.verifiedBadge("Verified") +
      '<span class="muted small">' + esc(org.kind) + " · " + esc(org.location) + "</span></div>" +
      moreMenu("opportunity", o.id) + "</header>" +
      '<div class="opp-tags"><span class="chip chip-sm chip-accent">' + esc(o.kind) + '</span><span class="chip chip-sm">' + esc(categoryLabel(o.category)) + "</span></div>" +
      '<h3 class="opp-title">' + esc(o.title) + "</h3>" +
      '<p class="muted">' + esc(o.description) + "</p>" +
      '<ul class="facts">' +
      "<li>" + icon("pin") + "<span>" + esc(o.location) + "</span></li>" +
      "<li>" + icon("cash") + "<span>" + esc(o.pay) + "</span></li>" +
      "<li>" + icon("calendar") + "<span>Apply by " + U.formatDate(o.deadline) + ' <em class="deadline">(' + U.daysLeft(o.deadline) + ")</em></span></li>" +
      "</ul>" +
      '<div class="opp-actions">' +
      '<button class="btn ' + (applied ? "btn-ghost" : "btn-primary") + '" data-action="apply" data-id="' + o.id + '"' + (applied ? " disabled" : "") + ">" + (applied ? "Applied ✓" : "Apply") + "</button>" +
      '<button class="btn btn-ghost" data-action="message" data-id="' + org.id + '" data-type="org">' + icon("message") + " Message</button>" +
      "</div></article>";
  }

  // ---------- Collab card ----------
  function collabCard(c) {
    var a = S.getCreator(c.creatorId);
    var on = S.isInterested(c.id);
    var isMe = c.creatorId === "me";
    return '<article class="card collab">' +
      '<header class="post-head"><a href="#/profile/' + a.id + '" class="post-author">' + U.avatar(a, "sm") +
      '<span class="who"><strong>' + esc(a.name) + (isMe ? ' <span class="you-tag">You</span>' : "") + '</strong><span class="muted small">' + esc(rolesText(a)) + " · " + U.timeAgo(c.createdAt) + "</span></span></a>" +
      moreMenu("collab", c.id) + "</header>" +
      '<h3 class="collab-title">' + esc(c.title) + "</h3>" +
      '<p class="muted">' + esc(c.description) + "</p>" +
      '<div class="opp-tags"><span class="chip chip-sm">' + esc(categoryLabel(c.category)) + '</span><span class="chip chip-sm chip-accent">Looking for: ' + esc(c.lookingFor) + '</span><span class="chip chip-sm">' + icon("pin") + esc(c.location) + "</span></div>" +
      (isMe ? '<p class="muted small">This is your request. Replies will show in Messages.</p>' :
        '<div class="opp-actions"><button class="btn ' + (on ? "btn-ghost" : "btn-primary") + '" data-action="interested" data-id="' + c.id + '">' + (on ? "Interested ✓" : "I'm interested") + "</button>" +
        '<button class="btn btn-ghost" data-action="message" data-id="' + a.id + '" data-type="creator">' + icon("message") + " Message</button></div>") +
      "</article>";
  }

  // ---------- Dialogs ----------
  var REPORT_REASONS = [
    "Spam or scam",
    "Asks for money to apply",
    "Fake account or impersonation",
    "Harassment or hate",
    "Nudity or sexual content",
    "Stolen work (copyright)",
    "Unsafe meeting or suspicious offer",
    "Something else"
  ];
  function openReport(type, id) {
    if (S.isReported(type, id)) { U.toast("You already reported this. Thank you."); return; }
    var nice = { post: "post", opportunity: "opportunity", collab: "collab request", message: "conversation", profile: "profile" }[type] || "item";
    U.openModal(
      '<form class="report-form" data-form="report" data-type="' + type + '" data-id="' + id + '">' +
      '<div class="dialog-icon danger">' + icon("flag") + "</div>" +
      "<h2>Report this " + nice + "</h2>" +
      '<p class="muted">Your report is private. The person will not know who reported them.</p>' +
      '<fieldset class="reasons"><legend class="sr-only">Reason</legend>' +
      REPORT_REASONS.map(function (r, i) {
        return '<label class="radio"><input type="radio" name="reason" value="' + esc(r) + '"' + (i === 0 ? " required" : "") + "><span>" + esc(r) + "</span></label>";
      }).join("") + "</fieldset>" +
      '<label class="field"><span>More details (optional)</span><textarea name="details" rows="2" maxlength="500" placeholder="Tell us what happened"></textarea></label>' +
      '<div class="dialog-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button><button class="btn btn-danger" type="submit">Send report</button></div>' +
      "</form>", { label: "Report" });
  }

  function commentHTML(c) {
    var a = S.getCreator(c.creatorId);
    return '<li class="comment">' + U.avatar(a, "sm") + '<div><strong>' + esc(a.name) + '</strong> <span class="muted small">' + U.timeAgo(c.time) + "</span><p>" + esc(c.text) + "</p></div></li>";
  }
  function openComments(postId) {
    var post = S.getPost(postId);
    var list = S.getComments(post);
    U.openModal(
      "<h2>Comments</h2>" +
      '<p class="muted small">' + esc(post.title) + " · " + U.formatCount(S.getCommentCount(post)) + " comments (showing examples)</p>" +
      '<ul class="comments" id="comment-list">' + (list.length ? list.map(commentHTML).join("") : '<li class="muted">No comments yet. Be the first.</li>') + "</ul>" +
      '<form class="comment-form" data-form="comment" data-id="' + post.id + '">' + U.avatar(S.getCurrentUser(), "sm") +
      '<input name="text" placeholder="Add a kind comment…" maxlength="300" autocomplete="off" aria-label="Write a comment" required>' +
      '<button class="btn btn-primary btn-sm" type="submit">Post</button></form>', { label: "Comments" });
  }

  function openPost(postId) {
    var post = S.getPost(postId);
    if (!post) return;
    U.openModal('<div class="post-modal">' + postCard(post) + "</div>", { wide: true, label: post.title });
  }

  // ---------- Click handlers shared by all pages ----------
  function refreshFollowButtons(id) {
    var on = S.isFollowing(id);
    document.querySelectorAll('[data-follow="' + id + '"]').forEach(function (b) {
      b.textContent = on ? "Following" : "Follow";
      if (b.classList.contains("btn")) {
        b.classList.toggle("btn-ghost", on);
        b.classList.toggle(b.dataset.off || "btn-primary", !on);
      }
    });
    var fc = document.querySelector('[data-follower-count="' + id + '"]');
    if (fc) fc.textContent = U.formatCount(S.getFollowerCount(id));
  }

  window.Rizeup.actions = {
    "close-modal": function () { U.closeModal(); },
    "toggle-menu": function (el) {
      var menu = el.nextElementSibling;
      var wasHidden = menu.hidden;
      closeMenus();
      menu.hidden = !wasHidden;
    },
    like: function (el) {
      var id = el.dataset.id, on = S.toggleLike(id), post = S.getPost(id);
      document.querySelectorAll('[data-action="like"][data-id="' + id + '"]').forEach(function (b) {
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on);
        b.querySelector(".count").textContent = U.formatCount(S.getLikeCount(post));
        b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
      });
    },
    save: function (el) {
      var id = el.dataset.id, on = S.toggleSave(id);
      document.querySelectorAll('[data-action="save"][data-id="' + id + '"]').forEach(function (b) {
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on);
        b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
      });
      U.toast(on ? "Saved to your collection" : "Removed from saved");
    },
    share: function (el) {
      var id = el.dataset.id, post = S.getPost(id);
      S.sharePost(id);
      var link = location.href.split("#")[0] + "#/post/" + id;
      if (navigator.clipboard) navigator.clipboard.writeText(link).catch(function () {});
      document.querySelectorAll('[data-share-count="' + id + '"]').forEach(function (s) { s.textContent = U.formatCount(S.getShareCount(post)); });
      closeMenus();
      U.toast("Link copied (demo link)");
    },
    comments: function (el) { openComments(el.dataset.id); },
    "open-post": function (el) { openPost(el.dataset.id); },
    follow: function (el) {
      var id = el.dataset.id, on = S.toggleFollow(id);
      refreshFollowButtons(id);
      U.toast(on ? "You follow " + S.getCreator(id).name : "Unfollowed");
    },
    play: function (el) {
      var m = el.closest(".media");
      // Stop any other playing media first.
      document.querySelectorAll(".media.playing").forEach(function (x) { if (x !== m) x.classList.remove("playing"); });
      m.classList.toggle("playing");
      var bar = m.querySelector(".progress span");
      if (m.classList.contains("playing")) {
        bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
        bar.onanimationend = function () { m.classList.remove("playing"); };
      }
    },
    report: function (el) { closeMenus(); openReport(el.dataset.type, el.dataset.id); },
    apply: function (el) {
      var o = S.listOpportunities().find(function (x) { return x.id === el.dataset.id; });
      var org = S.getOrg(o.orgId);
      U.openModal(
        '<form data-form="apply" data-id="' + o.id + '">' +
        '<div class="dialog-icon">' + icon("briefcase") + "</div>" +
        "<h2>Apply: " + esc(o.title) + "</h2>" +
        '<p class="muted">' + esc(org.name) + " " + U.verifiedBadge() + " will see your Rizeup profile and work.</p>" +
        '<label class="field"><span>Short message</span><textarea name="note" rows="3" maxlength="500" required placeholder="Say who you are and why you fit."></textarea></label>' +
        '<div class="safety-inline">' + icon("shield") + " Reminder: real opportunities never ask you to pay to apply.</div>" +
        '<div class="dialog-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">Send application</button></div></form>',
        { label: "Apply" });
    },
    interested: function (el) {
      var on = S.toggleInterested(el.dataset.id);
      el.textContent = on ? "Interested ✓" : "I'm interested";
      el.classList.toggle("btn-ghost", on);
      el.classList.toggle("btn-primary", !on);
      U.toast(on ? "We told them you are interested" : "Removed");
    },
    message: function (el) {
      var convId = S.startConversation(el.dataset.id, el.dataset.type);
      U.closeModal();
      location.hash = "#/messages/" + convId;
    }
  };

  // Form submissions inside dialogs.
  window.Rizeup.forms = {
    report: function (form) {
      var fd = new FormData(form);
      S.report(form.dataset.type, form.dataset.id, fd.get("reason"), fd.get("details"));
      U.openModal('<div class="center"><div class="dialog-icon ok">' + icon("shield") + "</div><h2>Thanks for your report</h2>" +
        '<p class="muted">Our safety team will review it. (In this prototype, nothing is sent.)</p>' +
        '<div class="dialog-actions center"><button class="btn btn-primary" data-action="close-modal">Done</button></div></div>', { label: "Report sent" });
    },
    comment: function (form) {
      var input = form.querySelector("input");
      var text = input.value.trim();
      if (!text) return;
      var c = S.addComment(form.dataset.id, text);
      var list = document.getElementById("comment-list");
      var empty = list.querySelector("li.muted");
      if (empty) empty.remove();
      list.insertAdjacentHTML("beforeend", commentHTML(c));
      list.scrollTop = list.scrollHeight;
      input.value = "";
      var post = S.getPost(form.dataset.id);
      document.querySelectorAll('[data-comment-count="' + post.id + '"]').forEach(function (s) { s.textContent = U.formatCount(S.getCommentCount(post)); });
    },
    apply: function (form) {
      S.applyToOpportunity(form.dataset.id);
      document.querySelectorAll('[data-action="apply"][data-id="' + form.dataset.id + '"]').forEach(function (b) {
        b.textContent = "Applied ✓"; b.disabled = true; b.classList.replace("btn-primary", "btn-ghost");
      });
      U.closeModal();
      U.toast("Application sent (demo)");
    }
  };

  function closeMenus() { document.querySelectorAll(".menu:not([hidden])").forEach(function (m) { m.hidden = true; }); }

  window.Rizeup.views = window.Rizeup.views || {};   // pages add themselves here
  window.Rizeup.changes = window.Rizeup.changes || {}; // <select> change handlers by form name

  window.Rizeup.components = {
    media: media, tile: tile, postCard: postCard, creatorCard: creatorCard, creatorRow: creatorRow,
    opportunityCard: opportunityCard, collabCard: collabCard, moreMenu: moreMenu,
    openReport: openReport, openComments: openComments, openPost: openPost,
    categoryLabel: categoryLabel, rolesText: rolesText, closeMenus: closeMenus
  };
})();
