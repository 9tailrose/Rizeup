/*
 * Page: Collab board  (#/collab?category=..)
 * Anyone can post a collaboration request.
 */
(function () {
  "use strict";
  var S = window.Rizeup.store, U = window.Rizeup.ui, C = window.Rizeup.components;
  var esc = U.esc, icon = U.icon;

  function render(params) {
    var cat = params.category || "";
    var list = S.listCollabs({ category: cat });

    var chips = '<div class="chip-row" role="group" aria-label="Filter by category">' +
      '<a class="chip ' + (!cat ? "active" : "") + '" href="#/collab">All</a>' +
      S.getCategories().map(function (c) {
        return '<a class="chip ' + (c.id === cat ? "active" : "") + '" href="#/collab?category=' + c.id + '">' + esc(c.label) + "</a>";
      }).join("") + "</div>";

    var cards = list.length ? list.map(C.collabCard).join("") :
      '<div class="card empty">' + icon("users") + '<p class="muted">No requests in this category yet.</p>' +
      '<button class="btn btn-primary" data-action="new-collab">Post the first one</button></div>';

    return '<section class="page page-narrow">' +
      '<header class="page-head"><div><h1>Collab board</h1><p class="muted">Find people to create with. Anyone can post.</p></div>' +
      '<button class="btn btn-primary" data-action="new-collab">' + icon("plus") + " Post request</button></header>" +
      chips +
      '<div class="collab-grid">' + cards + "</div></section>";
  }

  window.Rizeup.actions["new-collab"] = function () {
    U.openModal(
      '<form data-form="new-collab"><h2>New collab request</h2>' +
      '<label class="field"><span>Title</span><input name="title" required maxlength="80" placeholder="Example: Singer needs a guitarist"></label>' +
      '<div class="field-row">' +
      '<label class="field"><span>Category</span><select name="category" required>' +
      S.getCategories().map(function (c) { return '<option value="' + c.id + '">' + esc(c.label) + "</option>"; }).join("") + "</select></label>" +
      '<label class="field"><span>Looking for</span><input name="lookingFor" required maxlength="40" placeholder="Example: Guitarist"></label></div>' +
      '<label class="field"><span>Location</span><input name="location" maxlength="40" placeholder="City, or Remote" value="Remote"></label>' +
      '<label class="field"><span>Details</span><textarea name="description" rows="3" required maxlength="400" placeholder="What is the project? What do you offer (pay, credit, split)?"></textarea></label>' +
      '<div class="dialog-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">Post request</button></div></form>',
      { label: "New collab request" });
  };

  window.Rizeup.forms["new-collab"] = function (form) {
    var d = new FormData(form);
    S.createCollab({
      title: d.get("title").trim(), category: d.get("category"), lookingFor: d.get("lookingFor").trim(),
      location: (d.get("location") || "").trim() || "Remote", description: d.get("description").trim()
    });
    U.closeModal();
    U.toast("Your request is live (this session only)");
    location.hash = "#/collab";
    window.Rizeup.app.render();
  };

  window.Rizeup.views.collab = { title: "Collab board", render: render };
})();
