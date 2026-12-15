/*
 * Page: Messages  (#/messages  and  #/messages/<conversationId>)
 * Example conversations. Replies are fake (made by store.addAutoReply).
 * Later phase: use a real-time service (for example WebSockets).
 */
(function () {
  "use strict";
  var S = window.Rizeup.store, U = window.Rizeup.ui, C = window.Rizeup.components;
  var esc = U.esc, icon = U.icon;

  function partner(conv) {
    return conv.withType === "org" ? S.getOrg(conv.withId) : S.getCreator(conv.withId);
  }

  function listItem(conv, activeId) {
    var p = partner(conv);
    var last = conv.messages[conv.messages.length - 1];
    var unread = S.isUnread(conv) && conv.id !== activeId;
    return '<a href="#/messages/' + conv.id + '" class="conv ' + (conv.id === activeId ? "active " : "") + (unread ? "unread" : "") + '">' +
      U.avatar(p, "md", conv.withType === "org") +
      '<span class="conv-main"><span class="conv-top"><strong>' + esc(p.name) + "</strong>" + (p.verified ? U.verifiedBadge() : "") +
      '<span class="muted tiny">' + (last ? U.timeAgo(last.time) : "") + "</span></span>" +
      '<span class="muted small conv-last">' + (last ? (last.from === "me" ? "You: " : "") + esc(last.text) : "Say hello 👋") + "</span></span>" +
      (unread ? '<span class="dot" aria-label="Unread"></span>' : "") + "</a>";
  }

  function bubble(m) {
    return '<div class="bubble-row ' + (m.from === "me" ? "mine" : "") + '"><div class="bubble">' + esc(m.text) +
      '<span class="bubble-time">' + U.clockTime(m.time) + "</span></div></div>";
  }

  function render(params) {
    var activeId = params.id || "";
    var convs = S.listConversations();
    var active = activeId ? S.getConversation(activeId) : null;
    if (active) S.markRead(active.id);

    var list = '<div class="conv-list card"><h1 class="conv-list-title">Messages</h1>' +
      convs.map(function (c) { return listItem(c, activeId); }).join("") + "</div>";

    var chat;
    if (!active) {
      chat = '<div class="chat card chat-empty">' + icon("message") + "<h3>Your messages</h3>" +
        '<p class="muted">Choose a conversation to start chatting.</p></div>';
    } else {
      var p = partner(active);
      var profileLink = active.withType === "org" ? "#/opportunities" : "#/profile/" + p.id;
      chat = '<div class="chat card">' +
        '<header class="chat-head"><a href="#/messages" class="icon-btn back-btn" aria-label="Back to all messages">' + icon("back") + "</a>" +
        '<a href="' + profileLink + '" class="post-author">' + U.avatar(p, "sm", active.withType === "org") +
        '<span class="who"><strong>' + esc(p.name) + " " + (p.verified ? U.verifiedBadge() : "") + "</strong>" +
        '<span class="muted small">' + esc(active.withType === "org" ? p.kind + " · " + p.location : C.rolesText(p)) + "</span></span></a>" +
        C.moreMenu("message", active.id) + "</header>" +
        '<div class="chat-body" id="chat-body">' +
        '<div class="chat-notice">' + icon("shield") + " Keep chats on Rizeup. Never send money or passwords. Use ⋯ to report.</div>" +
        active.messages.map(bubble).join("") + "</div>" +
        '<form class="chat-form" data-form="chat" data-id="' + active.id + '">' +
        '<input name="text" placeholder="Write a message…" autocomplete="off" maxlength="1000" aria-label="Write a message">' +
        '<button class="icon-btn send-btn" type="submit" aria-label="Send">' + icon("send") + "</button></form></div>";
    }

    return '<section class="page messages ' + (active ? "has-active" : "") + '">' + list + chat + "</section>";
  }

  function mount(root) {
    var body = root.querySelector("#chat-body");
    if (body) body.scrollTop = body.scrollHeight;
    var input = root.querySelector(".chat-form input");
    if (input && window.matchMedia("(min-width: 900px)").matches) input.focus();
  }

  window.Rizeup.forms.chat = function (form) {
    var input = form.text;
    var text = input.value.trim();
    if (!text) return;
    var id = form.dataset.id;
    var body = document.getElementById("chat-body");
    body.insertAdjacentHTML("beforeend", bubble(S.sendMessage(id, text)));
    input.value = "";
    body.scrollTop = body.scrollHeight;
    // Fake "typing…" and reply, so the demo feels alive.
    body.insertAdjacentHTML("beforeend", '<div class="bubble-row typing-row"><div class="bubble typing"><span></span><span></span><span></span></div></div>');
    body.scrollTop = body.scrollHeight;
    setTimeout(function () {
      var t = body.querySelector(".typing-row");
      if (t) t.remove();
      if (!document.body.contains(body)) { S.addAutoReply(id); return; }
      body.insertAdjacentHTML("beforeend", bubble(S.addAutoReply(id)));
      body.scrollTop = body.scrollHeight;
      window.Rizeup.app.updateBadges();
    }, 1300);
  };

  window.Rizeup.views.messages = { title: "Messages", render: render, mount: mount };
})();
