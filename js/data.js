/*
 * Rizeup — EXAMPLE DATA ONLY
 * ---------------------------------------------------------------
 * Every name, company, post and message in this file is made up.
 *
 * This file is the "fake database". The rest of the app never reads
 * it directly: it goes through js/store.js. In a later phase you can
 * delete this file and make store.js load the same shapes of data
 * from a real server / database instead.
 *
 * Shapes (think of each one as a database table):
 *   categories     { id, label, colors[2] }
 *   creators       { id, name, handle, roles[], category, bio, location,
 *                    followers, following, openToWork, links[], colors[2] }
 *   organizations  { id, name, kind, about, location, verified, colors[2] }
 *   posts          { id, creatorId, type, title, caption, category, likes,
 *                    comments, shares, createdAt, art{colors[], shape},
 *                    duration?, excerpt? }
 *   opportunities  { id, orgId, title, kind, category, location, remote,
 *                    pay, deadline, description }
 *   collabs        { id, creatorId, title, description, category,
 *                    lookingFor, location, createdAt }
 *   conversations  { id, withId, withType, messages[{ from, text, time }] }
 */
(function () {
  "use strict";

  // Helper: an ISO date that is `hours` hours before now.
  function ago(hours) {
    return new Date(Date.now() - hours * 3600 * 1000).toISOString();
  }
  // Helper: an ISO date that is `days` days after now (for deadlines).
  function inDays(days) {
    return new Date(Date.now() + days * 86400 * 1000).toISOString();
  }

  var categories = [
    { id: "music",       label: "Music",            colors: ["#ff5f6d", "#ffc371"] },
    { id: "art",         label: "Art",              colors: ["#7f5af0", "#2cb1bc"] },
    { id: "writing",     label: "Writing",          colors: ["#355c7d", "#c06c84"] },
    { id: "film",        label: "Film and Acting",  colors: ["#141e30", "#ef473a"] },
    { id: "dance",       label: "Dance",            colors: ["#f857a6", "#ff5858"] },
    { id: "modeling",    label: "Modeling",         colors: ["#c471f5", "#fa71cd"] },
    { id: "comics",      label: "Comics",           colors: ["#f7971e", "#ffd200"] },
    { id: "photography", label: "Photography",      colors: ["#0f2027", "#2c5364"] },
    { id: "books",       label: "Books",            colors: ["#8e6e53", "#e0c3a0"] },
    { id: "fashion",     label: "Fashion",          colors: ["#ee0979", "#ff6a00"] },
    { id: "more",        label: "More",             colors: ["#56ab2f", "#a8e063"] }
  ];

  // The person "using" the prototype. In a later phase this comes from login.
  var currentUser = {
    id: "me",
    name: "Alex Kim",
    handle: "alexkim",
    roles: ["Guitarist", "Composer"],
    category: "music",
    bio: "Indie guitarist writing film-style music. Looking for singers and directors.",
    location: "Portland, OR",
    followers: 312,
    following: ["c1", "c2", "c3", "c8", "c10", "c12", "c19"],
    openToWork: true,
    links: [{ label: "alexkim.example", url: "#" }],
    colors: ["#5b3df5", "#22d3ee"]
  };

  var creators = [
    { id: "c1",  name: "Maya Okafor",     handle: "mayasings",     roles: ["Singer", "Songwriter"],          category: "music",       location: "Atlanta, GA",     followers: 48200,  following: 310, openToWork: true,  colors: ["#ff5f6d", "#ffc371"], bio: "Soul singer with a pen. Writing songs about home, love and late buses.", links: [{ label: "Listen on my site", url: "#" }, { label: "Booking", url: "#" }] },
    { id: "c2",  name: "Jonah Reyes",     handle: "jonahbeats",    roles: ["Beat Producer", "DJ"],           category: "music",       location: "Los Angeles, CA", followers: 21900,  following: 540, openToWork: true,  colors: ["#00c6ff", "#0072ff"], bio: "Boom-bap and lo-fi beats. 200+ beats made this year. Let's build.", links: [{ label: "Beat store", url: "#" }] },
    { id: "c3",  name: "Lina Park",       handle: "linadraws",     roles: ["Illustrator", "Painter"],        category: "art",         location: "Seoul / Toronto", followers: 87400,  following: 220, openToWork: false, colors: ["#7f5af0", "#2cb1bc"], bio: "Soft colors, loud feelings. Gouache and digital paint.", links: [{ label: "Portfolio", url: "#" }, { label: "Print shop", url: "#" }] },
    { id: "c4",  name: "Theo Brandt",     handle: "theowrites",    roles: ["Novelist", "Poet"],              category: "writing",     location: "Chicago, IL",     followers: 9300,   following: 180, openToWork: true,  colors: ["#355c7d", "#c06c84"], bio: "Short fiction about small towns. First novel coming next spring.", links: [{ label: "Newsletter", url: "#" }] },
    { id: "c5",  name: "Ama Mensah",      handle: "amaacts",       roles: ["Actor", "Voice Actor"],          category: "film",        location: "London, UK",      followers: 33100,  following: 410, openToWork: true,  colors: ["#141e30", "#ef473a"], bio: "Stage and screen. Accents: West African, RP, General American.", links: [{ label: "Showreel", url: "#" }, { label: "Agent contact", url: "#" }] },
    { id: "c6",  name: "Rio Santos",      handle: "riomoves",      roles: ["Dancer", "Choreographer"],       category: "dance",       location: "Miami, FL",       followers: 61500,  following: 600, openToWork: true,  colors: ["#f857a6", "#ff5858"], bio: "Hip-hop and Afro-house. I teach every Saturday.", links: [{ label: "Classes", url: "#" }] },
    { id: "c7",  name: "Sasha Volkova",   handle: "sashav",        roles: ["Model", "Stylist"],              category: "modeling",    location: "New York, NY",    followers: 120400, following: 350, openToWork: true,  colors: ["#c471f5", "#fa71cd"], bio: "Editorial and runway. Styling for small brands on the side.", links: [{ label: "Comp card", url: "#" }] },
    { id: "c8",  name: "Kenji Mori",      handle: "kenjiink",      roles: ["Comic Artist", "Storyboard Artist"], category: "comics",  location: "Osaka, JP",       followers: 54800,  following: 150, openToWork: false, colors: ["#f7971e", "#ffd200"], bio: "Making a weekly sci-fi web comic: 'Orbit Diner'.", links: [{ label: "Read Orbit Diner", url: "#" }] },
    { id: "c9",  name: "Priya Nair",      handle: "priyaframes",   roles: ["Photographer"],                  category: "photography", location: "Mumbai, IN",      followers: 40200,  following: 290, openToWork: true,  colors: ["#0f2027", "#2c5364"], bio: "Portraits and city light. Available for editorial work.", links: [{ label: "Portfolio", url: "#" }] },
    { id: "c10", name: "Diego Alvarez",   handle: "diegofilms",    roles: ["Filmmaker", "Editor"],           category: "film",        location: "Mexico City, MX", followers: 27700,  following: 330, openToWork: true,  colors: ["#e65c00", "#f9d423"], bio: "Short films and music videos. Two festival selections in 2026.", links: [{ label: "Vimeo-style reel", url: "#" }] },
    { id: "c11", name: "Zoe Laurent",     handle: "zoelaurent",    roles: ["Fashion Designer"],              category: "fashion",     location: "Paris, FR",       followers: 73900,  following: 260, openToWork: false, colors: ["#ee0979", "#ff6a00"], bio: "Upcycled denim and bold cuts. Small batch only.", links: [{ label: "Lookbook", url: "#" }] },
    { id: "c12", name: "Marcus Bell",     handle: "marcusbars",    roles: ["Rapper", "Lyricist"],            category: "music",       location: "Detroit, MI",     followers: 15600,  following: 480, openToWork: true,  colors: ["#232526", "#5b3df5"], bio: "Bars about the city that raised me. Looking for producers.", links: [{ label: "Mixtape", url: "#" }] },
    { id: "c13", name: "Nora Lindqvist",  handle: "noraauthor",    roles: ["Author", "Illustrator"],         category: "books",       location: "Stockholm, SE",   followers: 18800,  following: 140, openToWork: false, colors: ["#8e6e53", "#e0c3a0"], bio: "Picture books for kids who ask too many questions.", links: [{ label: "My books", url: "#" }] },
    { id: "c14", name: "Felix Adeyemi",   handle: "felixforms",    roles: ["Sculptor", "3D Artist"],         category: "art",         location: "Berlin, DE",      followers: 12400,  following: 200, openToWork: true,  colors: ["#11998e", "#38ef7d"], bio: "Clay, steel and polygons. Public art commissions open.", links: [{ label: "Studio", url: "#" }] },
    { id: "c15", name: "Isla Moreno",     handle: "islamoreno",    roles: ["Singer", "Actor"],               category: "music",       location: "Madrid, ES",      followers: 39500,  following: 390, openToWork: true,  colors: ["#fc466b", "#3f5efb"], bio: "Musical theatre kid who never grew out of it.", links: [{ label: "Showreel", url: "#" }] },
    { id: "c16", name: "Omar Haddad",     handle: "omarstreets",   roles: ["Street Photographer", "Videographer"], category: "photography", location: "Cairo, EG", followers: 22300, following: 310, openToWork: true, colors: ["#3a1c71", "#ffaf7b"], bio: "Strangers, shadows and good timing.", links: [{ label: "Photo zine", url: "#" }] },
    { id: "c17", name: "Bea Kowalski",    handle: "beaballet",     roles: ["Ballet Dancer", "Teacher"],      category: "dance",       location: "Warsaw, PL",      followers: 28600,  following: 170, openToWork: false, colors: ["#ffafbd", "#ffc3a0"], bio: "Principal dancer. Teaching adult beginners is my joy.", links: [{ label: "Workshops", url: "#" }] },
    { id: "c18", name: "Leo Tanaka",      handle: "leoanimates",   roles: ["Animator", "Comic Artist"],      category: "comics",      location: "Vancouver, CA",   followers: 31200,  following: 260, openToWork: true,  colors: ["#4776e6", "#8e54e9"], bio: "2D animation, loops and tiny stories.", links: [{ label: "Reel", url: "#" }] },
    { id: "c19", name: "Grace Whitfield", handle: "gracepoems",    roles: ["Poet", "Spoken Word Artist"],    category: "writing",     location: "Nairobi, KE",     followers: 14700,  following: 230, openToWork: true,  colors: ["#614385", "#516395"], bio: "Poems you can say out loud. Open mic host.", links: [{ label: "Poetry blog", url: "#" }] },
    { id: "c20", name: "Sam Rivera",      handle: "samglow",       roles: ["Makeup Artist", "Model"],        category: "fashion",     location: "Austin, TX",      followers: 26900,  following: 420, openToWork: true,  colors: ["#f953c6", "#b91d73"], bio: "Editorial makeup and bold looks. They/them.", links: [{ label: "Bookings", url: "#" }] }
  ];

  // Only VERIFIED organizations can post opportunities.
  var organizations = [
    { id: "o1", name: "Northlume Records",       kind: "Business",  verified: true, location: "Los Angeles, CA", colors: ["#0f0c29", "#5b3df5"], about: "Independent record label for soul, hip-hop and indie." },
    { id: "o2", name: "Brightframe Casting Co.", kind: "Recruiter", verified: true, location: "London, UK",      colors: ["#141e30", "#ef473a"], about: "Casting for film, TV and commercials." },
    { id: "o3", name: "Velvetline Models",       kind: "Scout",     verified: true, location: "New York, NY",    colors: ["#c471f5", "#fa71cd"], about: "Model management and scouting." },
    { id: "o4", name: "Harborglow Arts Festival", kind: "Business", verified: true, location: "Miami, FL",       colors: ["#f857a6", "#ff5858"], about: "Yearly music, dance and visual art festival." },
    { id: "o5", name: "Paperkite Press",         kind: "Business",  verified: true, location: "Chicago, IL",     colors: ["#8e6e53", "#e0c3a0"], about: "Small publisher of fiction, poetry and picture books." },
    { id: "o6", name: "Pixelwell Animation",     kind: "Business",  verified: true, location: "Vancouver, CA",   colors: ["#4776e6", "#8e54e9"], about: "Animation studio for series and ads." },
    { id: "o7", name: "Lanternhouse Theatre",    kind: "Business",  verified: true, location: "Madrid, ES",      colors: ["#e65c00", "#f9d423"], about: "Musical theatre and new plays." },
    { id: "o8", name: "Jordan Ellis",            kind: "Talent Scout", verified: true, location: "Atlanta, GA",  colors: ["#11998e", "#38ef7d"], about: "Independent music and dance scout." }
  ];

  // type: image | video | audio | writing
  // art.shape: circles | waves | grid | sun | blob | stripes | mountains | rings
  var posts = [
    { id: "p1",  creatorId: "c1",  type: "audio",   title: "Late Bus Home (demo)",      caption: "Wrote this on the 2am bus. Rough demo, real feelings.", category: "music", likes: 4210, comments: 312, shares: 120, createdAt: ago(2),  duration: "3:12", art: { colors: ["#ff5f6d", "#ffc371"], shape: "waves" } },
    { id: "p2",  creatorId: "c1",  type: "video",   title: "Live at the Corner Room",   caption: "Thank you to everyone who came out. Full set soon!", category: "music", likes: 6120, comments: 401, shares: 230, createdAt: ago(30), duration: "1:45", art: { colors: ["#c94b4b", "#4b134f"], shape: "rings" } },
    { id: "p3",  creatorId: "c2",  type: "audio",   title: "Rainy Tape #7",             caption: "Free for non-profit use. Tag me if you write to it.", category: "music", likes: 2380, comments: 188, shares: 340, createdAt: ago(4),  duration: "2:30", art: { colors: ["#00c6ff", "#0072ff"], shape: "grid" } },
    { id: "p4",  creatorId: "c2",  type: "video",   title: "Making a beat in 10 min",   caption: "Sample flip from an old vinyl. Speed run.", category: "music", likes: 3900, comments: 260, shares: 180, createdAt: ago(50), duration: "10:02", art: { colors: ["#1d2b64", "#f8cdda"], shape: "stripes" } },
    { id: "p5",  creatorId: "c3",  type: "image",   title: "Garden of Small Moons",     caption: "Gouache on paper. 30 x 40 cm. Prints next week.", category: "art", likes: 9800, comments: 520, shares: 410, createdAt: ago(1),  art: { colors: ["#7f5af0", "#2cb1bc"], shape: "circles" } },
    { id: "p6",  creatorId: "c3",  type: "image",   title: "Morning Tea Study",         caption: "Color study before the big piece.", category: "art", likes: 5400, comments: 190, shares: 88,  createdAt: ago(70), art: { colors: ["#ffecd2", "#fcb69f"], shape: "blob" } },
    { id: "p7",  creatorId: "c4",  type: "writing", title: "The Last Diner on Route 9", caption: "Opening page of a new short story. Thoughts?", category: "writing", likes: 1120, comments: 96, shares: 40, createdAt: ago(6), excerpt: "The coffee was always too hot and the pie was always too sweet, and that is exactly why Marta kept the lights on until 3 a.m., waiting for someone who had promised to come back.", art: { colors: ["#fdfbfb", "#ebedee"], shape: "stripes" } },
    { id: "p8",  creatorId: "c4",  type: "writing", title: "Small Town, Big Sky",       caption: "A poem for my hometown.", category: "writing", likes: 860, comments: 54, shares: 31, createdAt: ago(90), excerpt: "We measured time in harvests, / in the slow turn of the water tower's shadow, / in who left and who stayed / and who came back changed.", art: { colors: ["#fdfbfb", "#ebedee"], shape: "stripes" } },
    { id: "p9",  creatorId: "c5",  type: "video",   title: "Monologue: 'The Letter'",   caption: "Self-tape practice. Notes welcome!", category: "film", likes: 3300, comments: 240, shares: 75, createdAt: ago(8), duration: "2:05", art: { colors: ["#141e30", "#ef473a"], shape: "sun" } },
    { id: "p10", creatorId: "c5",  type: "audio",   title: "Voice Reel 2026",           caption: "Narration, animation and ads in one minute.", category: "film", likes: 1900, comments: 110, shares: 60, createdAt: ago(120), duration: "1:00", art: { colors: ["#232526", "#ef473a"], shape: "waves" } },
    { id: "p11", creatorId: "c6",  type: "video",   title: "Afro-house combo",          caption: "Learn this in Saturday class. Count is slow then fast.", category: "dance", likes: 11200, comments: 800, shares: 960, createdAt: ago(3), duration: "0:58", art: { colors: ["#f857a6", "#ff5858"], shape: "rings" } },
    { id: "p12", creatorId: "c6",  type: "image",   title: "Rooftop rehearsal",         caption: "Golden hour with the crew.", category: "dance", likes: 7300, comments: 210, shares: 120, createdAt: ago(80), art: { colors: ["#ff9966", "#ff5e62"], shape: "mountains" } },
    { id: "p13", creatorId: "c7",  type: "image",   title: "Editorial: Blue Hour",      caption: "Shot for an indie magazine. Styling by me.", category: "modeling", likes: 15400, comments: 640, shares: 300, createdAt: ago(5), art: { colors: ["#c471f5", "#fa71cd"], shape: "blob" } },
    { id: "p14", creatorId: "c7",  type: "video",   title: "Runway walk practice",      caption: "Posture first, then attitude.", category: "modeling", likes: 9100, comments: 380, shares: 150, createdAt: ago(100), duration: "0:40", art: { colors: ["#434343", "#c471f5"], shape: "stripes" } },
    { id: "p15", creatorId: "c8",  type: "image",   title: "Orbit Diner — Ch. 12",      caption: "New chapter! The robot waiter finally talks.", category: "comics", likes: 8800, comments: 710, shares: 520, createdAt: ago(7), art: { colors: ["#f7971e", "#ffd200"], shape: "grid" } },
    { id: "p16", creatorId: "c8",  type: "image",   title: "Character sheet: Pip",      caption: "Pip's design, three angles.", category: "comics", likes: 4600, comments: 200, shares: 140, createdAt: ago(130), art: { colors: ["#fceabb", "#f8b500"], shape: "circles" } },
    { id: "p17", creatorId: "c9",  type: "image",   title: "Monsoon Portraits",         caption: "Strangers who said yes. Mumbai, July.", category: "photography", likes: 6700, comments: 300, shares: 210, createdAt: ago(9), art: { colors: ["#0f2027", "#2c5364"], shape: "rings" } },
    { id: "p18", creatorId: "c9",  type: "image",   title: "City Light No. 4",          caption: "35mm, no edits.", category: "photography", likes: 3900, comments: 120, shares: 70, createdAt: ago(140), art: { colors: ["#134e5e", "#71b280"], shape: "mountains" } },
    { id: "p19", creatorId: "c10", type: "video",   title: "Short film: 'Paper Planes'", caption: "Our festival short is now online. 12 minutes.", category: "film", likes: 5200, comments: 430, shares: 390, createdAt: ago(11), duration: "12:10", art: { colors: ["#e65c00", "#f9d423"], shape: "sun" } },
    { id: "p20", creatorId: "c10", type: "video",   title: "Music video BTS",           caption: "How we lit the night scene with two lamps.", category: "film", likes: 2600, comments: 150, shares: 90, createdAt: ago(160), duration: "4:20", art: { colors: ["#1f1c2c", "#928dab"], shape: "rings" } },
    { id: "p21", creatorId: "c11", type: "image",   title: "Upcycled Denim Jacket",     caption: "Five old jeans, one new jacket.", category: "fashion", likes: 12800, comments: 560, shares: 610, createdAt: ago(12), art: { colors: ["#2b5876", "#4e4376"], shape: "stripes" } },
    { id: "p22", creatorId: "c11", type: "image",   title: "Spring sketches",           caption: "From sketchbook to studio.", category: "fashion", likes: 6900, comments: 240, shares: 130, createdAt: ago(170), art: { colors: ["#ee0979", "#ff6a00"], shape: "blob" } },
    { id: "p23", creatorId: "c12", type: "audio",   title: "Concrete Garden (verse)",   caption: "Need a beat for this. Producers, DM me.", category: "music", likes: 2100, comments: 190, shares: 80, createdAt: ago(14), duration: "0:52", art: { colors: ["#232526", "#5b3df5"], shape: "grid" } },
    { id: "p24", creatorId: "c12", type: "video",   title: "Freestyle on the 8 Mile bus", caption: "One take. No edits.", category: "music", likes: 3800, comments: 290, shares: 170, createdAt: ago(200), duration: "1:30", art: { colors: ["#000000", "#5b3df5"], shape: "waves" } },
    { id: "p25", creatorId: "c13", type: "image",   title: "Why Is the Sky? — cover",   caption: "My new picture book cover! Out in May.", category: "books", likes: 4400, comments: 330, shares: 220, createdAt: ago(16), art: { colors: ["#8e6e53", "#e0c3a0"], shape: "sun" } },
    { id: "p26", creatorId: "c13", type: "writing", title: "Why Is the Sky? — page 1",  caption: "First page text. Illustrations coming.", category: "books", likes: 1500, comments: 80, shares: 45, createdAt: ago(210), excerpt: "Every morning, Elsa asked the same question. Every morning, Grandpa gave a different answer. Today he said, 'Because someone has to hold the clouds.'", art: { colors: ["#fdfbfb", "#ebedee"], shape: "stripes" } },
    { id: "p27", creatorId: "c14", type: "image",   title: "Steel Bloom",               caption: "Public sculpture for a park in Berlin. 4 m tall.", category: "art", likes: 3700, comments: 160, shares: 95, createdAt: ago(18), art: { colors: ["#11998e", "#38ef7d"], shape: "rings" } },
    { id: "p28", creatorId: "c14", type: "video",   title: "3D turntable: 'Heron'",     caption: "Digital sculpt, 12 hours.", category: "art", likes: 2200, comments: 70, shares: 50, createdAt: ago(220), duration: "0:20", art: { colors: ["#0f2027", "#38ef7d"], shape: "circles" } },
    { id: "p29", creatorId: "c15", type: "video",   title: "Audition song: 'Open Road'", caption: "Belting practice. Be kind!", category: "music", likes: 4900, comments: 350, shares: 160, createdAt: ago(20), duration: "2:48", art: { colors: ["#fc466b", "#3f5efb"], shape: "sun" } },
    { id: "p30", creatorId: "c15", type: "image",   title: "Opening night",             caption: "My first lead role. I cried. Twice.", category: "film", likes: 7600, comments: 410, shares: 140, createdAt: ago(230), art: { colors: ["#3f5efb", "#fc466b"], shape: "mountains" } },
    { id: "p31", creatorId: "c16", type: "image",   title: "Shadow Market",             caption: "Waited 40 minutes for this light.", category: "photography", likes: 5100, comments: 220, shares: 130, createdAt: ago(22), art: { colors: ["#3a1c71", "#ffaf7b"], shape: "stripes" } },
    { id: "p32", creatorId: "c16", type: "video",   title: "Cairo in 60 seconds",       caption: "Short city film for a travel brand.", category: "photography", likes: 4300, comments: 180, shares: 200, createdAt: ago(240), duration: "1:00", art: { colors: ["#d76d77", "#ffaf7b"], shape: "mountains" } },
    { id: "p33", creatorId: "c17", type: "video",   title: "Adult beginners recital",   caption: "So proud of my Tuesday class!", category: "dance", likes: 8200, comments: 620, shares: 280, createdAt: ago(24), duration: "3:40", art: { colors: ["#ffafbd", "#ffc3a0"], shape: "circles" } },
    { id: "p34", creatorId: "c17", type: "image",   title: "Pointe shoes, week 3",      caption: "They never last long.", category: "dance", likes: 3600, comments: 110, shares: 40, createdAt: ago(250), art: { colors: ["#ee9ca7", "#ffdde1"], shape: "blob" } },
    { id: "p35", creatorId: "c18", type: "video",   title: "Loop: Rainy window cat",    caption: "12 frames, hand-drawn.", category: "comics", likes: 10200, comments: 500, shares: 700, createdAt: ago(26), duration: "0:06", art: { colors: ["#4776e6", "#8e54e9"], shape: "circles" } },
    { id: "p36", creatorId: "c18", type: "image",   title: "Comic strip: Monday",       caption: "Every Monday, in four panels.", category: "comics", likes: 5800, comments: 260, shares: 330, createdAt: ago(260), art: { colors: ["#ffd200", "#4776e6"], shape: "grid" } },
    { id: "p37", creatorId: "c19", type: "writing", title: "Inheritance",               caption: "Performed this at open mic last night.", category: "writing", likes: 2900, comments: 240, shares: 310, createdAt: ago(28), excerpt: "My mother gave me her laugh, / loud enough to wake a sleeping street. / My father gave me silence, / and I have spent my whole life / learning which one to use.", art: { colors: ["#fdfbfb", "#ebedee"], shape: "stripes" } },
    { id: "p38", creatorId: "c19", type: "audio",   title: "Spoken word: 'Matatu Prayer'", caption: "Recorded with live street sound.", category: "writing", likes: 1700, comments: 90, shares: 120, createdAt: ago(270), duration: "2:15", art: { colors: ["#614385", "#516395"], shape: "waves" } },
    { id: "p39", creatorId: "c20", type: "image",   title: "Chrome Lids look",          caption: "Editorial makeup for a zine shoot.", category: "fashion", likes: 6400, comments: 290, shares: 170, createdAt: ago(32), art: { colors: ["#f953c6", "#b91d73"], shape: "rings" } },
    { id: "p40", creatorId: "c20", type: "video",   title: "Glow routine in 3 steps",   caption: "Simple, fast, works on camera.", category: "modeling", likes: 4800, comments: 210, shares: 260, createdAt: ago(280), duration: "1:20", art: { colors: ["#b91d73", "#f953c6"], shape: "sun" } }
  ];

  // kind: Job | Casting | Gig | Show | Modeling call
  var opportunities = [
    { id: "op1",  orgId: "o1", title: "Session vocalist for debut EP",      kind: "Gig",           category: "music",       location: "Los Angeles, CA", remote: false, pay: "$600 / day",            deadline: inDays(9),  description: "Two studio days. Soul / R&B style. Send a demo and your range." },
    { id: "op2",  orgId: "o1", title: "Beat producer — label pack",         kind: "Job",           category: "music",       location: "Remote",          remote: true,  pay: "$300 per beat",         deadline: inDays(14), description: "We need 10 original beats for our new artists. Hip-hop and lo-fi." },
    { id: "op3",  orgId: "o2", title: "Lead role casting: indie drama",     kind: "Casting",       category: "film",        location: "London, UK",      remote: false, pay: "£4,500 total",          deadline: inDays(6),  description: "Female lead, age 25–35. Self-tape first. Shooting in March." },
    { id: "op4",  orgId: "o2", title: "Voice actors for animated ad",       kind: "Casting",       category: "film",        location: "Remote",          remote: true,  pay: "£250 per session",      deadline: inDays(11), description: "Warm, friendly voices. Home studio needed." },
    { id: "op5",  orgId: "o3", title: "Open modeling call — new faces",     kind: "Modeling call", category: "modeling",    location: "New York, NY",    remote: false, pay: "Paid contracts",        deadline: inDays(4),  description: "No experience needed. All heights and sizes. Bring a friend." },
    { id: "op6",  orgId: "o3", title: "Fashion week show models",           kind: "Show",          category: "fashion",     location: "New York, NY",    remote: false, pay: "$900 per show",         deadline: inDays(20), description: "Runway models for three shows in February." },
    { id: "op7",  orgId: "o4", title: "Festival dance crew performances",   kind: "Show",          category: "dance",       location: "Miami, FL",       remote: false, pay: "$1,200 per crew",       deadline: inDays(18), description: "15-minute sets on the main stage. Crews of 4–10." },
    { id: "op8",  orgId: "o4", title: "Live mural artists",                 kind: "Gig",           category: "art",         location: "Miami, FL",       remote: false, pay: "$2,000 + materials",    deadline: inDays(25), description: "Paint a 3 x 6 m wall live over two festival days." },
    { id: "op9",  orgId: "o5", title: "Picture book illustrator",           kind: "Job",           category: "books",       location: "Remote",          remote: true,  pay: "$5,000 advance",        deadline: inDays(30), description: "32-page book for ages 4–7. Warm, playful style." },
    { id: "op10", orgId: "o5", title: "Poetry anthology — submissions",     kind: "Gig",           category: "writing",     location: "Remote",          remote: true,  pay: "$150 per poem",         deadline: inDays(12), description: "Theme: 'Home'. Up to 3 poems. Free to submit." },
    { id: "op11", orgId: "o6", title: "Junior 2D animator",                 kind: "Job",           category: "comics",      location: "Vancouver, CA",   remote: false, pay: "CA$58,000 / year",      deadline: inDays(16), description: "Full-time. Toon Boom or similar. Portfolio required." },
    { id: "op12", orgId: "o7", title: "Musical theatre ensemble casting",   kind: "Casting",       category: "film",        location: "Madrid, ES",      remote: false, pay: "€2,100 / month",        deadline: inDays(8),  description: "Singers who move well. 3-month run. Spanish helpful." }
  ];

  var collabs = [
    { id: "cb1",  creatorId: "c12", title: "Rapper needs a beat producer",          category: "music",       lookingFor: "Beat Producer",   location: "Remote",          createdAt: ago(3),   description: "I have 6 verses ready for an EP. Looking for dark, soulful beats. Split 50/50." },
    { id: "cb2",  creatorId: "c4",  title: "Writer looking for a comic artist",     category: "comics",      lookingFor: "Comic Artist",    location: "Remote",          createdAt: ago(10),  description: "20-page sci-fi script is done. Need an artist for a pitch to publishers." },
    { id: "cb3",  creatorId: "c10", title: "Director needs actors for short film",  category: "film",        lookingFor: "Actors",          location: "Mexico City, MX", createdAt: ago(20),  description: "Two roles, weekend shoot. Food and credit, small fee." },
    { id: "cb4",  creatorId: "c6",  title: "Dancer wants a music video director",   category: "dance",       lookingFor: "Filmmaker",       location: "Miami, FL",       createdAt: ago(26),  description: "New choreography, need someone to shoot a one-take video." },
    { id: "cb5",  creatorId: "c9",  title: "Photographer seeks models for portfolio", category: "photography", lookingFor: "Models",        location: "Mumbai, IN",      createdAt: ago(40),  description: "Trade shoot (TFP). You get all edited photos." },
    { id: "cb6",  creatorId: "c1",  title: "Singer looking for a guitarist",        category: "music",       lookingFor: "Guitarist",       location: "Atlanta, GA",     createdAt: ago(55),  description: "Acoustic set for small venues. Weekly rehearsal." },
    { id: "cb7",  creatorId: "c13", title: "Author needs a book cover designer",    category: "books",       lookingFor: "Designer",        location: "Remote",          createdAt: ago(70),  description: "Middle-grade novel. Fun, bright cover. Paid project." },
    { id: "cb8",  creatorId: "c11", title: "Designer wants a stylist + makeup artist", category: "fashion",   lookingFor: "Stylist, MUA",    location: "Paris, FR",       createdAt: ago(90),  description: "Lookbook shoot in April. Help me make it shine." },
    { id: "cb9",  creatorId: "c19", title: "Poet looking for a producer for an album", category: "writing",   lookingFor: "Music Producer",  location: "Remote",          createdAt: ago(110), description: "Spoken word over ambient music. 8 tracks." },
    { id: "cb10", creatorId: "c18", title: "Animator needs a voice actor",          category: "more",        lookingFor: "Voice Actor",     location: "Remote",          createdAt: ago(130), description: "One-minute animated short. Two characters." }
  ];

  // Example comments that the prototype shows under any post.
  var sampleComments = [
    { creatorId: "c3",  text: "This is so good. The colors!" },
    { creatorId: "c12", text: "Okay this one hits different." },
    { creatorId: "c6",  text: "Saving this for later 🔥" },
    { creatorId: "c19", text: "Beautiful work. Keep going." },
    { creatorId: "c2",  text: "Would love to collab on something like this." },
    { creatorId: "c9",  text: "How long did this take you?" }
  ];

  // withType: "creator" | "org"   from: "me" | "them"
  var conversations = [
    { id: "m1", withId: "c1",  withType: "creator", messages: [
      { from: "them", text: "Hi Alex! I saw your collab reply. Do you play acoustic?", time: ago(5) },
      { from: "me",   text: "Yes! Mostly fingerstyle. I loved 'Late Bus Home'.",     time: ago(4.8) },
      { from: "them", text: "Thank you! Want to jam on Thursday?",                   time: ago(4.5) }
    ]},
    { id: "m2", withId: "o1",  withType: "org", messages: [
      { from: "them", text: "Hello from Northlume Records. Thanks for applying.",     time: ago(26) },
      { from: "them", text: "Can you send two more demos? Links are fine.",          time: ago(25.9) }
    ]},
    { id: "m3", withId: "c10", withType: "creator", messages: [
      { from: "me",   text: "Hey Diego, can I score your next short?",               time: ago(50) },
      { from: "them", text: "Maybe! Send me something moody.",                       time: ago(48) }
    ]},
    { id: "m4", withId: "c8",  withType: "creator", messages: [
      { from: "them", text: "Your theme music idea for Orbit Diner was great.",      time: ago(80) }
    ]},
    { id: "m5", withId: "c19", withType: "creator", messages: [
      { from: "them", text: "Open mic on Friday. You should play!",                  time: ago(120) },
      { from: "me",   text: "I'll be there.",                                        time: ago(119) }
    ]}
  ];

  // Everything is exposed on one object so store.js can read it.
  window.RizeupData = {
    categories: categories,
    currentUser: currentUser,
    creators: creators,
    organizations: organizations,
    posts: posts,
    opportunities: opportunities,
    collabs: collabs,
    sampleComments: sampleComments,
    conversations: conversations
  };
})();
