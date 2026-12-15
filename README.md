# Rizeup
A showcase and opportunity platform for creatives (clickable prototype).

Creative people show their work, grow a fan base, collaborate, and find real
opportunities from **verified** businesses, recruiters and scouts.

> This is a prototype. All people, companies, posts and messages are made up.
> Nothing is uploaded or sent. Your clicks are kept only while the browser tab is open.

## How to open it
**Easiest:** download the one file `Rizeup-prototype.html` and double-click it
(or drag it into Chrome or Edge). It has everything inside it.

**From the full folder:** unzip the folder, then open `index.html`.
No server and no installs are needed.

After you change the code, run `python3 tools/build_single_file.py`
to make a new `Rizeup-prototype.html`.

## Pages
| Page | Address | What you can do |
|---|---|---|
| Home feed | `#/` and `#/following` | "For You" and "Following" tabs. Like, comment, share, save, follow, play video/audio, report. |
| Explore | `#/explore` | Categories, search, trending creators, popular work. |
| Creator profile | `#/profile/c1` (or `#/profile/me`) | Photo, roles, bio, followers, links, "Open to work" badge, grid of work. Your own profile has a "Saved" tab and a "Reset demo" button. |
| Opportunities | `#/opportunities` | Jobs, castings, gigs, shows, modeling calls from verified posters only. Filters by category, location and type. Safety tips. |
| Collab board | `#/collab` | Anyone can post a request. Filter by category. |
| Create post | `#/create` | Choose type, cover style, title, caption, category. Live preview. The post shows at the top of the feed. |
| Messages | `#/messages` | Conversation list and chat, with fake replies. |

Every post, opportunity, collab request, profile and conversation has a **⋯ → Report** option.

## Code structure
```
index.html            The one HTML page: side bar, top bar, bottom bar, and the <main> area.
css/styles.css        All styles. Change the colors in :root to re-theme the app.
js/data.js            EXAMPLE DATA ONLY (the "fake database"). Replace this later.
js/store.js           Data access layer. The only file that reads data.js and saves changes.
js/ui.js              Helpers: icons, avatars, generated artwork, toast, pop-up dialogs.
js/components.js      Shared pieces: post card, opportunity card, collab card, Report dialog, click handlers.
js/views/*.js         One file per page (feed, explore, profile, opportunities, collab, create, messages).
js/app.js             Router (reads the address after "#") and one click/submit listener for the whole app.
```

## Plan for a later phase (real accounts, uploads, database)
1. **Database:** keep the same shapes as in `js/data.js` (creators, organizations,
   posts, opportunities, collabs, conversations). Make tables with the same fields.
2. **Server API:** change the inside of each function in `js/store.js` to call your
   server (for example `fetch("/api/posts")`). Keep the function names.
   The functions will then return Promises, so pages use `await`.
3. **Accounts:** `currentUser` in `js/data.js` becomes the logged-in user.
4. **Uploads:** in `js/views/create.js`, replace the "cover style" part with a real
   file input and upload the file to storage.
5. **Verification:** only organizations with `verified: true` can post opportunities.
   `store.listOpportunities` already checks this; the server must check it too.
6. **Reports:** `store.report()` should send the report to a moderation queue.
