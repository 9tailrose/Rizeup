/*
 * Page: Opportunities board  (#/opportunities?category=..&location=..&kind=..)
 * Only VERIFIED businesses, recruiters and scouts can post here.
 * (The rule is checked in store.listOpportunities.)
 */
(function () {
  "use strict";
  var S = window.Rizeup.store, U = window.Rizeup.ui, C = window.Rizeup.components;
  var esc = U.esc, icon = U.icon;

  function option(value, label, selected) {
    return '<option value="' + esc(value) + '"' + (value === selected ? " selected" : "") + ">" + esc(label) + "</option>";
  }

  function safetyBox() {
    return '<div class="card safety">' +
      '<h3>' + icon("shield") + " Safety tips</h3><ul>" +
      "<li><strong>Never pay to apply.</strong> Real jobs do not ask for fees.</li>" +
      "<li><strong>Meet in public places</strong> and bring a friend to first meetings.</li>" +
      "<li><strong>Check the Verified badge</strong> " + U.verifiedBadge() + " before you share personal details.</li>" +
      "<li><strong>Keep chats on Rizeup</strong> until you trust the poster.</li>" +
      "<li><strong>Report suspicious posts.</strong> Use the ⋯ menu on any post.</li>" +
      "</ul></div>";
  }

  function render(params) {
    var f = { category: params.category || "", location: params.location || "", kind: params.kind || "" };
    var list = S.listOpportunities(f);

    var filters = '<form class="filters" data-form="opp-filters" aria-label="Filter opportunities">' +
      '<label class="select-wrap"><span class="sr-only">Category</span><select name="category">' + option("", "All categories", f.category) +
      S.getCategories().map(function (c) { return option(c.id, c.label, f.category); }).join("") + "</select></label>" +
      '<label class="select-wrap"><span class="sr-only">Location</span><select name="location">' + option("", "All locations", f.location) + option("remote", "Remote only", f.location) +
      S.getOpportunityLocations().map(function (l) { return option(l, l, f.location); }).join("") + "</select></label>" +
      '<label class="select-wrap"><span class="sr-only">Type</span><select name="kind">' + option("", "All types", f.kind) +
      S.getOpportunityKinds().map(function (k) { return option(k, k, f.kind); }).join("") + "</select></label>" +
      ((f.category || f.location || f.kind) ? '<a class="link-btn" href="#/opportunities">Clear</a>' : "") +
      "</form>";

    var cards = list.length ? list.map(C.opportunityCard).join("") :
      '<div class="card empty">' + icon("filter") + '<p class="muted">No opportunities match these filters.</p><a class="btn btn-ghost" href="#/opportunities">Clear filters</a></div>';

    return '<div class="with-aside"><section class="page">' +
      '<header class="page-head"><div><h1>Opportunities</h1>' +
      '<p class="muted">Jobs, castings, gigs, shows and modeling calls. ' + U.verifiedBadge() + " Posted only by verified businesses, recruiters and scouts.</p></div>" +
      '<button class="btn btn-soft" data-action="post-opportunity">' + icon("plus") + " Post</button></header>" +
      '<div class="safety-mobile">' + safetyBox() + "</div>" +
      filters +
      '<p class="muted small result-count">' + list.length + " opportunit" + (list.length === 1 ? "y" : "ies") + "</p>" +
      '<div class="stack">' + cards + "</div>" +
      '</section><aside class="aside">' + safetyBox() + "</aside></div>";
  }

  // Filters change the address, so each filter view has its own link.
  function applyFilters(form) {
    var q = [];
    ["category", "location", "kind"].forEach(function (k) { if (form[k].value) q.push(k + "=" + encodeURIComponent(form[k].value)); });
    location.hash = "#/opportunities" + (q.length ? "?" + q.join("&") : "");
  }
  window.Rizeup.forms["opp-filters"] = applyFilters;

  window.Rizeup.changes["opp-filters"] = applyFilters;

  window.Rizeup.actions["post-opportunity"] = function () {
    U.openModal('<div class="center"><div class="dialog-icon">' + icon("shield") + "</div>" +
      "<h2>Verified accounts only</h2>" +
      '<p class="muted">To keep creators safe, only verified businesses, recruiters and scouts can post opportunities. ' +
      "In the real app, they will apply for verification with company details and ID.</p>" +
      '<p class="muted">Want to find people to work with? Use the Collab board — anyone can post there.</p>' +
      '<div class="dialog-actions center"><button class="btn btn-ghost" data-action="close-modal">Close</button>' +
      '<a class="btn btn-primary" href="#/collab" data-action="close-modal">Go to Collab board</a></div></div>', { label: "Verified accounts only" });
  };

  window.Rizeup.views.opportunities = { title: "Opportunities", render: render };
})();
