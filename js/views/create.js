/*
 * Page: Create post  (#/create)
 * No real upload in this prototype: the user picks a cover style and
 * the app draws the picture. The new post is kept for this session only.
 *
 * Later phase: replace the "cover style" part with a real file input,
 * upload the file to storage, and save the post with store.createPost.
 */
(function () {
  "use strict";
  var S = window.Rizeup.store, U = window.Rizeup.ui, C = window.Rizeup.components;
  var esc = U.esc, icon = U.icon;

  var TYPES = [
    { id: "image",   label: "Image",   icon: "image", hint: "Art, photos, designs" },
    { id: "video",   label: "Video",   icon: "video", hint: "Clips, reels, films" },
    { id: "audio",   label: "Audio",   icon: "music", hint: "Songs, beats, voice" },
    { id: "writing", label: "Writing", icon: "pen",   hint: "Poems, stories, pages" }
  ];
  var PALETTES = [
    ["#5b3df5", "#22d3ee"], ["#ff5f6d", "#ffc371"], ["#11998e", "#38ef7d"],
    ["#f857a6", "#ff5858"], ["#141e30", "#ef473a"], ["#f7971e", "#ffd200"]
  ];
  var SHAPES = ["circles", "waves", "grid", "sun", "blob", "stripes", "mountains", "rings"];

  function render() {
    return '<section class="page create">' +
      '<header class="page-head"><div><h1>Create post</h1><p class="muted">Share your work with your fans.</p></div></header>' +
      '<div class="create-grid">' +
      '<form class="card create-form" data-form="create-post" novalidate>' +

      '<fieldset><legend>1. Type of work</legend><div class="type-grid">' +
      TYPES.map(function (t, i) {
        return '<label class="type-card"><input type="radio" name="type" value="' + t.id + '"' + (i === 0 ? " checked" : "") + ">" +
          '<span class="type-inner">' + icon(t.icon) + "<strong>" + t.label + '</strong><span class="muted tiny">' + t.hint + "</span></span></label>";
      }).join("") + "</div></fieldset>" +

      "<fieldset><legend>2. Your work</legend>" +
      '<div class="dropzone" aria-hidden="true">' + icon("plus") + '<span><strong>File uploads come in a later phase.</strong><br><span class="muted small">For now, choose a cover style below.</span></span></div>' +
      '<div class="field"><span>Cover colors</span><div class="swatches">' +
      PALETTES.map(function (p, i) {
        return '<label class="swatch" style="background:linear-gradient(135deg,' + p[0] + "," + p[1] + ')"><input type="radio" name="palette" value="' + i + '"' + (i === 0 ? " checked" : "") + '><span class="sr-only">Palette ' + (i + 1) + "</span></label>";
      }).join("") + "</div></div>" +
      '<label class="field"><span>Pattern</span><select name="shape">' + SHAPES.map(function (s) { return '<option value="' + s + '">' + s[0].toUpperCase() + s.slice(1) + "</option>"; }).join("") + "</select></label>" +
      '<label class="field writing-only" hidden><span>Your text</span><textarea name="excerpt" rows="4" maxlength="600" placeholder="Paste a poem or the first lines of your story"></textarea></label>' +
      "</fieldset>" +

      "<fieldset><legend>3. Details</legend>" +
      '<label class="field"><span>Title <em class="req">*</em></span><input name="title" maxlength="80" required placeholder="Give your work a name"></label>' +
      '<label class="field"><span>Caption</span><textarea name="caption" rows="3" maxlength="300" placeholder="Tell the story behind it"></textarea></label>' +
      '<label class="field"><span>Category <em class="req">*</em></span><select name="category" required>' +
      '<option value="">Choose a category</option>' +
      S.getCategories().map(function (c) { return '<option value="' + c.id + '">' + esc(c.label) + "</option>"; }).join("") + "</select></label>" +
      '<p class="form-error" role="alert" hidden></p>' +
      "</fieldset>" +

      '<div class="form-foot"><p class="muted small">' + icon("shield") + " Only post work you made or have the rights to share.</p>" +
      '<button class="btn btn-primary btn-lg" type="submit">Publish</button></div>' +
      "</form>" +

      '<aside class="create-preview"><h2 class="small-caps">Preview</h2><div id="preview"></div></aside>' +
      "</div></section>";
  }

  function readForm(form) {
    var d = new FormData(form);
    var palette = PALETTES[Number(d.get("palette")) || 0];
    return {
      type: d.get("type"), title: (d.get("title") || "").trim(), caption: (d.get("caption") || "").trim(),
      category: d.get("category"), excerpt: (d.get("excerpt") || "").trim(),
      colors: palette, shape: d.get("shape")
    };
  }

  function updatePreview(form) {
    var v = readForm(form);
    form.querySelector(".writing-only").hidden = v.type !== "writing";
    var fake = {
      id: "preview", creatorId: "me", type: v.type, title: v.title || "Untitled work",
      caption: v.caption || "Your caption will show here.", category: v.category || "more",
      likes: 0, comments: 0, shares: 0, createdAt: new Date().toISOString(),
      duration: v.type === "video" ? "0:30" : "1:00",
      excerpt: v.excerpt || "Your text will show here.",
      art: { colors: v.colors, shape: v.shape }
    };
    var me = S.getCurrentUser();
    document.getElementById("preview").innerHTML = '<div class="card post preview-card">' +
      '<header class="post-head"><span class="post-author">' + U.avatar(me, "md") + '<span class="who"><strong>' + esc(me.name) + '</strong><span class="muted small">' + esc(C.rolesText(me)) + " · now</span></span></span></header>" +
      C.media(fake, false) +
      '<div class="post-body"><h3 class="post-title">' + esc(fake.title) + "</h3><p>" + esc(fake.caption) + "</p></div></div>";
  }

  function mount(root) {
    var form = root.querySelector('[data-form="create-post"]');
    form.addEventListener("input", function () { updatePreview(form); });
    form.addEventListener("change", function () { updatePreview(form); });
    updatePreview(form);
  }

  window.Rizeup.forms["create-post"] = function (form) {
    var v = readForm(form);
    var err = form.querySelector(".form-error");
    var missing = [];
    if (!v.title) missing.push("a title");
    if (!v.category) missing.push("a category");
    if (missing.length) {
      err.textContent = "Please add " + missing.join(" and ") + ".";
      err.hidden = false;
      (v.title ? form.category : form.title).focus();
      return;
    }
    S.createPost(v);
    U.toast("Published! Your post is at the top of the feed (this session only).");
    location.hash = "#/";
  };

  window.Rizeup.views.create = { title: "Create post", render: render, mount: mount };
})();
