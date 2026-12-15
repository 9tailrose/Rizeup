/*
 * Rizeup — STORE (data access layer)
 * ---------------------------------------------------------------
 * This is the ONLY file that reads js/data.js and that saves changes.
 * Pages (js/views/*.js) call the functions below and never touch the
 * data directly.
 *
 * Today:   data comes from window.RizeupData (example data), and
 *          changes (likes, new posts, messages ...) are kept in
 *          sessionStorage. They disappear when the browser tab closes.
 *
 * Later:   replace the inside of each function with a call to a real
 *          server (for example fetch("/api/posts")). Keep the function
 *          names the same, and the pages will keep working.
 *          Tip: a real server is slow, so these functions will then
 *          return Promises. Pages would use `await Rizeup.store.x()`.
 */
(function () {
  "use strict";

  var DB = window.RizeupData;
  var SESSION_KEY = "rizeup.session.v1";

  // ---------- Session state (things the user changed in this session) ----------
  var emptyState = function () {
    return {
      likes: {},          // postId -> true
      saves: {},          // postId -> true
      shares: {},         // postId -> extra share count
      comments: {},       // postId -> [{ creatorId, text, time }]
      follows: DB.currentUser.following.slice(), // creator ids
      newPosts: [],       // posts created by the user in this session
      newCollabs: [],     // collab requests created in this session
      interested: {},     // collabId -> true
      applied: {},        // opportunityId -> true
      reports: [],        // [{ type, id, reason, time }]
      messages: {},       // conversationId -> [extra messages]
      newConversations: [],
      readConversations: {}
    };
  };

  var state = load();

  function load() {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) return Object.assign(emptyState(), JSON.parse(raw));
    } catch (e) { /* sessionStorage can be blocked; that is fine */ }
    return emptyState();
  }
  function save() {
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function now() { return new Date().toISOString(); }
  function newId(prefix) { return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function byNewest(a, b) { return new Date(b.createdAt) - new Date(a.createdAt); }

  // ---------- People ----------
  function getCurrentUser() {
    var me = DB.currentUser;
    return Object.assign({}, me, { following: state.follows });
  }
  function getCreator(id) {
    if (id === "me") return getCurrentUser();
    return DB.creators.find(function (c) { return c.id === id; }) || null;
  }
  function getOrg(id) {
    return DB.organizations.find(function (o) { return o.id === id; }) || null;
  }
  function listCreators(opts) {
    opts = opts || {};
    var list = DB.creators.slice();
    if (opts.category) list = list.filter(function (c) { return c.category === opts.category || hasPostIn(c.id, opts.category); });
    if (opts.query) {
      var q = opts.query.toLowerCase();
      list = list.filter(function (c) {
        return (c.name + " " + c.handle + " " + c.roles.join(" ") + " " + c.location).toLowerCase().indexOf(q) !== -1;
      });
    }
    // "Trending" = most followers in this example. A real app would use recent growth.
    list.sort(function (a, b) { return getFollowerCount(b.id) - getFollowerCount(a.id); });
    return opts.limit ? list.slice(0, opts.limit) : list;
  }
  function hasPostIn(creatorId, category) {
    return DB.posts.some(function (p) { return p.creatorId === creatorId && p.category === category; });
  }

  // ---------- Following ----------
  function isFollowing(creatorId) { return state.follows.indexOf(creatorId) !== -1; }
  function toggleFollow(creatorId) {
    if (isFollowing(creatorId)) state.follows = state.follows.filter(function (id) { return id !== creatorId; });
    else state.follows.push(creatorId);
    save();
    return isFollowing(creatorId);
  }
  function getFollowerCount(creatorId) {
    var c = getCreator(creatorId);
    if (!c) return 0;
    var base = c.followers || 0;
    var startedFollowing = DB.currentUser.following.indexOf(creatorId) !== -1;
    // Adjust the count when the user follows / unfollows in this session.
    if (isFollowing(creatorId) && !startedFollowing) base += 1;
    if (!isFollowing(creatorId) && startedFollowing) base -= 1;
    return base;
  }

  // ---------- Categories ----------
  function getCategories() { return DB.categories.slice(); }
  function getCategory(id) { return DB.categories.find(function (c) { return c.id === id; }) || null; }

  // ---------- Posts ----------
  function allPosts() { return state.newPosts.concat(DB.posts); }
  function getPost(id) { return allPosts().find(function (p) { return p.id === id; }) || null; }

  /** tab: "foryou" | "following" */
  function getFeed(tab) {
    var list = allPosts();
    if (tab === "following") {
      list = list.filter(function (p) { return p.creatorId === "me" || isFollowing(p.creatorId); });
      return list.sort(byNewest);
    }
    // "For You": mix of new and popular. Simple score for the prototype.
    var hour = 3600 * 1000;
    return list.slice().sort(function (a, b) {
      var score = function (p) {
        if (p.creatorId === "me") return Infinity; // your new posts first
        var ageH = (Date.now() - new Date(p.createdAt)) / hour;
        return Math.log10(p.likes + 10) * 10 - ageH * 0.15;
      };
      return score(b) - score(a);
    });
  }
  function getPostsByCreator(creatorId) {
    return allPosts().filter(function (p) { return p.creatorId === creatorId; }).sort(byNewest);
  }
  function getPostsByCategory(category) {
    return allPosts().filter(function (p) { return p.category === category; })
      .sort(function (a, b) { return b.likes - a.likes; });
  }

  /** Make a new post. In a later phase this uploads a file and saves to the database. */
  function createPost(input) {
    var post = {
      id: newId("p"),
      creatorId: "me",
      type: input.type,
      title: input.title,
      caption: input.caption,
      category: input.category,
      likes: 0, comments: 0, shares: 0,
      createdAt: now(),
      duration: input.type === "video" ? "0:30" : input.type === "audio" ? "1:00" : undefined,
      excerpt: input.type === "writing" ? (input.excerpt || input.caption) : undefined,
      art: { colors: input.colors || DB.currentUser.colors, shape: input.shape || "circles" }
    };
    state.newPosts.unshift(post);
    save();
    return post;
  }

  function isLiked(postId) { return !!state.likes[postId]; }
  function isSaved(postId) { return !!state.saves[postId]; }
  function getLikeCount(post) { return post.likes + (isLiked(post.id) ? 1 : 0); }
  function getShareCount(post) { return post.shares + (state.shares[post.id] || 0); }
  function toggleLike(postId) {
    if (state.likes[postId]) delete state.likes[postId]; else state.likes[postId] = true;
    save();
    return isLiked(postId);
  }
  function toggleSave(postId) {
    if (state.saves[postId]) delete state.saves[postId]; else state.saves[postId] = true;
    save();
    return isSaved(postId);
  }
  function getSavedPosts() { return allPosts().filter(function (p) { return isSaved(p.id); }); }
  function sharePost(postId) {
    state.shares[postId] = (state.shares[postId] || 0) + 1;
    save();
  }

  // ---------- Comments ----------
  function getComments(post) {
    // Example comments: pick 3 from the sample list, based on the post id.
    var n = 0;
    for (var i = 0; i < post.id.length; i++) n += post.id.charCodeAt(i);
    var samples = post.creatorId === "me" ? [] : [0, 1, 2].map(function (k) {
      var s = DB.sampleComments[(n + k * 2) % DB.sampleComments.length];
      return { creatorId: s.creatorId, text: s.text, time: post.createdAt };
    }).filter(function (c) { return c.creatorId !== post.creatorId; });
    return samples.concat(state.comments[post.id] || []);
  }
  function getCommentCount(post) { return post.comments + (state.comments[post.id] || []).length; }
  function addComment(postId, text) {
    var c = { creatorId: "me", text: text, time: now() };
    (state.comments[postId] = state.comments[postId] || []).push(c);
    save();
    return c;
  }

  // ---------- Opportunities (verified posters only) ----------
  function listOpportunities(opts) {
    opts = opts || {};
    return DB.opportunities.filter(function (o) {
      var org = getOrg(o.orgId);
      if (!org || !org.verified) return false;          // safety rule: verified only
      if (opts.category && o.category !== opts.category) return false;
      if (opts.location === "remote" && !o.remote) return false;
      if (opts.location && opts.location !== "remote" && o.location !== opts.location) return false;
      if (opts.kind && o.kind !== opts.kind) return false;
      return true;
    }).sort(function (a, b) { return new Date(a.deadline) - new Date(b.deadline); });
  }
  function getOpportunityLocations() {
    var set = {};
    DB.opportunities.forEach(function (o) { if (!o.remote) set[o.location] = true; });
    return Object.keys(set).sort();
  }
  function getOpportunityKinds() {
    var set = {};
    DB.opportunities.forEach(function (o) { set[o.kind] = true; });
    return Object.keys(set);
  }
  function applyToOpportunity(id) { state.applied[id] = true; save(); }
  function hasApplied(id) { return !!state.applied[id]; }

  // ---------- Collab board (anyone can post) ----------
  function listCollabs(opts) {
    opts = opts || {};
    return state.newCollabs.concat(DB.collabs)
      .filter(function (c) { return !opts.category || c.category === opts.category; })
      .sort(byNewest);
  }
  function createCollab(input) {
    var c = {
      id: newId("cb"), creatorId: "me", title: input.title, description: input.description,
      category: input.category, lookingFor: input.lookingFor, location: input.location || "Remote", createdAt: now()
    };
    state.newCollabs.unshift(c);
    save();
    return c;
  }
  function toggleInterested(id) {
    if (state.interested[id]) delete state.interested[id]; else state.interested[id] = true;
    save();
    return !!state.interested[id];
  }
  function isInterested(id) { return !!state.interested[id]; }

  // ---------- Messages ----------
  function allConversations() { return state.newConversations.concat(DB.conversations); }
  function getConversation(id) {
    var c = allConversations().find(function (x) { return x.id === id; });
    if (!c) return null;
    return Object.assign({}, c, { messages: c.messages.concat(state.messages[id] || []) });
  }
  function listConversations() {
    return allConversations().map(function (c) { return getConversation(c.id); })
      .sort(function (a, b) {
        var last = function (c) { return c.messages.length ? new Date(c.messages[c.messages.length - 1].time) : 0; };
        return last(b) - last(a);
      });
  }
  function isUnread(conv) {
    var last = conv.messages[conv.messages.length - 1];
    return !!last && last.from === "them" && !state.readConversations[conv.id];
  }
  function markRead(id) { state.readConversations[id] = true; save(); }
  function getUnreadCount() { return listConversations().filter(isUnread).length; }
  function sendMessage(convId, text) {
    var m = { from: "me", text: text, time: now() };
    (state.messages[convId] = state.messages[convId] || []).push(m);
    save();
    return m;
  }
  /** Add a fake reply so the chat feels alive. A real app gets this from the server. */
  function addAutoReply(convId) {
    var replies = ["Sounds great!", "Let me check and get back to you.", "Love that idea 🙌", "Can you send a link?", "Thanks for reaching out!"];
    var m = { from: "them", text: replies[Math.floor(Math.random() * replies.length)], time: now() };
    (state.messages[convId] = state.messages[convId] || []).push(m);
    state.readConversations[convId] = true;
    save();
    return m;
  }
  /** Find or start a conversation with a creator or organization. */
  function startConversation(withId, withType) {
    var existing = allConversations().find(function (c) { return c.withId === withId; });
    if (existing) return existing.id;
    var c = { id: newId("m"), withId: withId, withType: withType, messages: [] };
    state.newConversations.unshift(c);
    save();
    return c.id;
  }

  // ---------- Safety: reports ----------
  /** type: "post" | "opportunity" | "collab" | "message" | "profile" */
  function report(type, id, reason, details) {
    state.reports.push({ type: type, id: id, reason: reason, details: details || "", time: now() });
    save();
  }
  function isReported(type, id) {
    return state.reports.some(function (r) { return r.type === type && r.id === id; });
  }

  // ---------- Reset (handy while testing the prototype) ----------
  function resetSession() {
    state = emptyState();
    save();
  }

  window.Rizeup = window.Rizeup || {};
  window.Rizeup.store = {
    getCurrentUser: getCurrentUser, getCreator: getCreator, getOrg: getOrg, listCreators: listCreators,
    isFollowing: isFollowing, toggleFollow: toggleFollow, getFollowerCount: getFollowerCount,
    getCategories: getCategories, getCategory: getCategory,
    getPost: getPost, getFeed: getFeed, getPostsByCreator: getPostsByCreator, getPostsByCategory: getPostsByCategory,
    createPost: createPost, isLiked: isLiked, isSaved: isSaved, getLikeCount: getLikeCount, getShareCount: getShareCount,
    toggleLike: toggleLike, toggleSave: toggleSave, getSavedPosts: getSavedPosts, sharePost: sharePost,
    getComments: getComments, getCommentCount: getCommentCount, addComment: addComment,
    listOpportunities: listOpportunities, getOpportunityLocations: getOpportunityLocations, getOpportunityKinds: getOpportunityKinds,
    applyToOpportunity: applyToOpportunity, hasApplied: hasApplied,
    listCollabs: listCollabs, createCollab: createCollab, toggleInterested: toggleInterested, isInterested: isInterested,
    listConversations: listConversations, getConversation: getConversation, sendMessage: sendMessage,
    addAutoReply: addAutoReply, startConversation: startConversation, isUnread: isUnread, markRead: markRead, getUnreadCount: getUnreadCount,
    report: report, isReported: isReported, resetSession: resetSession
  };
})();
