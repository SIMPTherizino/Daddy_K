const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Data anime s japonskymi nazvy, odkazy na studia a nazvy epizod
let anime = [
  {
    id: 1, nazev: "Attack on Titan", nazevJP: "進撃の巨人", autor: "Hajime Isayama",
    studio: "MAPPA / Wit Studio", studioUrl: "https://www.mappa.co.jp",
    rok: 2013, zanr: "Akční", epizody: 87, hodnoceni: 9.0,
    obrazek: "https://cdn.myanimelist.net/images/anime/10/47347l.jpg",
    odKdy: "2013-04", doKdy: "2023-11",
    sezony: [
      { nazev: "Season 1", epizody: 25, rok: 2013, nazevEpizod: [
        "To You, in 2000 Years", "That Day", "A Dim Light Amid Despair", "The Night of the Closing Ceremony", "First Battle",
        "The World the Girl Saw", "Small Blade", "Hearing the Heartbeat", "Whereabouts of His Left Arm", "Response",
        "Idol", "Wound", "Primal Desire", "Can't Look into His Eyes Yet", "Special Operations Squad",
        "What Needs to be Done Now", "Female Titan", "Forest of Giant Trees", "Bite", "Erwin Smith",
        "Crushing Blow", "The Defeated", "Smile", "Mercy", "Wall"
      ]},
      { nazev: "Season 2", epizody: 12, rok: 2017, nazevEpizod: [
        "Beast Titan", "I'm Home", "Southwestward", "Soldier", "Historia",
        "Warrior", "Close Combat", "The Hunters", "Opening", "Children",
        "Charge", "Scream"
      ]},
      { nazev: "Season 3", epizody: 22, rok: 2018, nazevEpizod: [
        "Smoke Signal", "Pain", "Old Story", "Trust", "Reply",
        "Sin", "Wish", "Outside the Walls of Orvud District", "Ruler of the Walls", "Friends",
        "Bystander", "Night of the Battle to Retake the Wall", "The Town Where Everything Began", "Thunder Spears", "Descent",
        "Perfect Game", "Hero", "Midnight Sun", "The Basement", "That Day",
        "The Attack Titan", "The Other Side of the Wall"
      ]},
      { nazev: "The Final Season", epizody: 28, rok: 2021, nazevEpizod: [
        "The Other Side of the Sea", "Midnight Train", "The Door of Hope", "From One Hand to Another", "Declaration of War",
        "The War Hammer Titan", "Assault", "Above and Below", "Brave Volunteers", "A Sound Argument",
        "Deceiver", "Guides", "Children of the Forest", "Savagery", "Sole Salvation",
        "Above and Below", "Judgment", "Sneak Attack", "Two Brothers", "Memories of the Future",
        "From You, 2000 Years Ago", "Thaw", "Retrograde", "The Dawn of Humanity",
        "The Rumbling", "Sinners", "The Final Chapters"
      ]}
    ]
  },
  {
    id: 2, nazev: "Death Note", nazevJP: "デスノート", autor: "Tsugumi Ohba",
    studio: "Madhouse", studioUrl: "https://www.madhouse.co.jp",
    rok: 2006, zanr: "Thriller", epizody: 37, hodnoceni: 9.0,
    obrazek: "https://cdn.myanimelist.net/images/anime/9/9453l.jpg",
    odKdy: "2006-10", doKdy: "2007-06",
    sezony: [
      { nazev: "Season 1", epizody: 37, rok: 2006, nazevEpizod: [
        "Rebirth", "Confrontation", "Dealings", "Pursuit", "Tactics",
        "Unraveling", "Overcast", "Glare", "Encounter", "Doubt",
        "Assault", "Love", "Confession", "Friend", "Wager",
        "Decision", "Execution", "Ally", "Matsuda", "Makeshift",
        "Performance", "Guidance", "Frenzy", "Revival", "Silence",
        "Renewal", "Abduction", "Impatience", "Father", "Justice",
        "Transfer", "Selection", "Scorn", "Vigilance", "Malice",
        "1.28", "New World"
      ]}
    ]
  },
  {
    id: 3, nazev: "Fullmetal Alchemist: Brotherhood", nazevJP: "鋼の錬金術師 FULLMETAL ALCHEMIST", autor: "Hiromu Arakawa",
    studio: "Bones", studioUrl: "https://www.bones.co.jp",
    rok: 2009, zanr: "Fantasy", epizody: 64, hodnoceni: 9.2,
    obrazek: "https://cdn.myanimelist.net/images/anime/1208/94745l.jpg",
    odKdy: "2009-04", doKdy: "2010-07",
    sezony: [
      { nazev: "Season 1", epizody: 64, rok: 2009, nazevEpizod: [
        "Fullmetal Alchemist", "The First Day", "City of Heresy", "An Alchemist's Anguish", "Rain of Sorrows",
        "Road of Hope", "Hidden Truths", "The Fifth Laboratory", "Created Feelings", "Separate Destinations",
        "Miracle at Rush Valley", "One is All, All is One", "Beasts of Dublith", "Those Who Lurk Underground"
      ]}
    ]
  },
  {
    id: 4, nazev: "Steins;Gate", nazevJP: "シュタインズ・ゲート", autor: "Jukki Hanada",
    studio: "White Fox", studioUrl: "https://www.white-fox.jp",
    rok: 2011, zanr: "Sci-Fi", epizody: 24, hodnoceni: 9.1,
    obrazek: "https://cdn.myanimelist.net/images/anime/5/73199l.jpg",
    odKdy: "2011-04", doKdy: "2011-09",
    sezony: [
      { nazev: "Season 1", epizody: 24, rok: 2011, nazevEpizod: [
        "Prologue of the Beginning and End", "Time Travel Paranoia", "Parallel World Paranoia",
        "Interpreter Rendezvous", "Starmine Rendezvous", "Butterfly Effect's Divergence",
        "Divergence Singularity", "Chaos Theory Homeostasis", "Endless Apoptosis"
      ]}
    ]
  },
  {
    id: 5, nazev: "One Punch Man", nazevJP: "ワンパンマン", autor: "ONE",
    studio: "Madhouse / J.C.Staff", studioUrl: "https://www.madhouse.co.jp",
    rok: 2015, zanr: "Komedie", epizody: 24, hodnoceni: 8.7,
    obrazek: "https://cdn.myanimelist.net/images/anime/12/76049l.jpg",
    odKdy: "2015-10", doKdy: "2019-07",
    sezony: [
      { nazev: "Season 1", epizody: 12, rok: 2015, nazevEpizod: [
        "The Strongest Man", "The Lone Cyborg", "The Obsessive Scientist", "The Modern Ninja",
        "The Ultimate Master", "The Terrifying City", "The Supreme Pupil", "The Deep Sea King",
        "Unyielding Justice", "Unparalleled Peril", "The Dominator of the Universe", "The Strongest Hero"
      ]},
      { nazev: "Season 2", epizody: 12, rok: 2019, nazevEpizod: [
        "Return of the Hero", "The Human Monster", "The Hunt Begins", "Metal Bat",
        "The Martial Arts Tournament", "The Uprising of the Monsters", "The Class S Heroes",
        "The Resistance of the Strong", "The Troubles of the Strongest", "Justice Under Siege",
        "Everyone'sستream", "Cleaning Up theستream"
      ]}
    ]
  },
  {
    id: 6, nazev: "Demon Slayer", nazevJP: "鬼滅の刃", autor: "Koyoharu Gotouge",
    studio: "ufotable", studioUrl: "https://www.ufotable.com",
    rok: 2019, zanr: "Akční", epizody: 55, hodnoceni: 8.6,
    obrazek: "https://cdn.myanimelist.net/images/anime/1286/99889l.jpg",
    odKdy: "2019-04", doKdy: "2024-06",
    sezony: [
      { nazev: "Season 1: Tanjiro Kamado", epizody: 26, rok: 2019, nazevEpizod: [
        "Cruelty", "Trainer Sakonji Urokodaki", "Sabito and Makomo", "Final Selection",
        "My Own Steel", "Swordsman Accompanying a Demon", "Muzan Kibutsuji", "The Smell of Enchanting Blood",
        "Temari Demon and Arrow Demon", "Together Forever", "Tsuzumi Mansion", "The Boar Bares Its Fangs"
      ]},
      { nazev: "Mugen Train Arc", epizody: 7, rok: 2021, nazevEpizod: [
        "Flame Hashira Kyojuro Rengoku", "Deep Sleep", "Should Have Been", "Insult",
        "Move Forward!", "Akaza", "Set Your Heart Ablaze"
      ]},
      { nazev: "Entertainment District Arc", epizody: 11, rok: 2022, nazevEpizod: [
        "Sound Hashira Tengen Uzui", "Infiltration Investigation", "What Are You?",
        "Tonight", "Things Are Gonna Get Real Flashy!!", "Layered Memories",
        "Transformation", "Gathering", "Defeating an Upper Rank Demon", "Never Give Up", "No Matter How Many Lives"
      ]},
      { nazev: "Swordsmith Village Arc", epizody: 11, rok: 2023, nazevEpizod: [
        "Someone's Dream", "Yoriichi Type Zero", "A Sword from Over 300 Years Ago",
        "Thank You, Tokito", "Bright Red Sword", "Aren't You Going to Become a Hashira?",
        "Awfulستream", "The Mu in Muichiro", "Mist Hashira Muichiro Tokito",
        "Love Hashira Mitsuri Kanroji", "A Connected Bond: Daybreak and First Light"
      ]}
    ]
  },
  {
    id: 7, nazev: "Jujutsu Kaisen", nazevJP: "呪術廻戦", autor: "Gege Akutami",
    studio: "MAPPA", studioUrl: "https://www.mappa.co.jp",
    rok: 2020, zanr: "Akční", epizody: 47, hodnoceni: 8.7,
    obrazek: "https://cdn.myanimelist.net/images/anime/1171/109222l.jpg",
    odKdy: "2020-10", doKdy: "2024-01",
    sezony: [
      { nazev: "Season 1", epizody: 24, rok: 2020, nazevEpizod: [
        "Ryomen Sukuna", "For Myself", "Girl of Steel", "Curse Womb Must Die",
        "Curse Womb Must Die II", "After Rain", "Assault", "Boredom", "Small Fry and Reverse Retribution",
        "Idle Transfiguration", "Narrow-minded", "To You, Someday", "Tomorrow",
        "Kyoto Sister School Goodwill Event", "Kyoto Sister School Goodwill Event II",
        "Kyoto Sister School Goodwill Event III", "Accomplices", "Sage", "Black Flash",
        "Nonstandard", "Jujutsu Koshien", "The Origin of Obedience", "The Origin of Obedience II", "Accomplices"
      ]},
      { nazev: "Season 2", epizody: 23, rok: 2023, nazevEpizod: [
        "Hidden Inventory", "Hidden Inventory 2", "Hidden Inventory 3", "Hidden Inventory 4",
        "Premature Death", "Shibuya Incident", "Shibuya Incident - Gate Open",
        "Shibuya Incident - Rain", "Shibuya Incident - Thunderclap", "Shibuya Incident - Right and Wrong",
        "Shibuya Incident - Seance", "Shibuya Incident - Dagon", "Shibuya Incident - Jujutsu Kaisen"
      ]}
    ]
  },
  {
    id: 8, nazev: "Spy x Family", nazevJP: "スパイファミリー", autor: "Tatsuya Endo",
    studio: "Wit Studio / CloverWorks", studioUrl: "https://www.wit-studio.com",
    rok: 2022, zanr: "Komedie", epizody: 37, hodnoceni: 8.6,
    obrazek: "https://cdn.myanimelist.net/images/anime/1441/122795l.jpg",
    odKdy: "2022-04", doKdy: "2024-12",
    sezony: [
      { nazev: "Season 1 Part 1", epizody: 12, rok: 2022, nazevEpizod: [
        "Operation Strix", "Secure a Wife", "Prepare for the Interview", "The Prestigious School's Interview",
        "Will They Pass or Fail", "The Friendship Scheme", "The Target's Second Son",
        "The Counter-Secret Police Cover Operation", "Show Off How in Love You Are",
        "The Great Dodgeball Plan", "Stella", "Penguin Park"
      ]},
      { nazev: "Season 1 Part 2", epizody: 13, rok: 2022, nazevEpizod: [
        "Project Apple", "Disarm the Time Bomb", "A New Family Member", "The Role of a Mother and Wife",
        "Daybreak", "The Campbelldon Tennis Tournament", "Underground Tennis Tournament",
        "Friendship Scheme", "Nightfall", "First Fit ofستream", "Bond", "The Pursuit of Luxury", "The Future"
      ]},
      { nazev: "Season 2", epizody: 12, rok: 2023, nazevEpizod: [
        "Bond's Strategy", "Yor'sستream", "Mission and Family", "Shopping Trip",
        "Short Mission", "The Unwavering Path", "Who is This Mission For?",
        "The Symphony Upon the Ship", "Confrontation", "A Family Outing on the Ship",
        "Perceptions Clear as Day", "The Curtain Rises"
      ]}
    ]
  },
  {
    id: 9, nazev: "Naruto Shippuden", nazevJP: "ナルト 疾風伝", autor: "Masashi Kishimoto",
    studio: "Pierrot", studioUrl: "https://www.pierrot.jp",
    rok: 2007, zanr: "Akční", epizody: 500, hodnoceni: 8.3,
    obrazek: "https://cdn.myanimelist.net/images/anime/5/17407l.jpg",
    odKdy: "2007-02", doKdy: "2017-03",
    sezony: [
      { nazev: "Kazekage Rescue", epizody: 32, rok: 2007, nazevEpizod: [
        "Homecoming", "The Akatsuki Makes Its Move", "The Results of Training", "The Jinchuriki of the Sand",
        "The Kazekage Stands Tall", "Mission Cleared", "Run, Kankuro", "Team Kakashi Deployed"
      ]},
      { nazev: "Pain's Assault", epizody: 30, rok: 2010, nazevEpizod: [
        "Invasion of Pain", "Shinra Tensei", "Planetary Devastation", "Confession",
        "Nine Tails Unleashed", "The Fourth Hokage", "Naruto vs Pain", "Hero of the Hidden Leaf"
      ]},
      { nazev: "Fourth Shinobi War", epizody: 200, rok: 2014, nazevEpizod: [
        "The Fourth Great Ninja War Begins", "White Zetsu Army", "The Allied Forces Technique",
        "Revived Monsters", "Power of the Tailed Beasts", "The Ten-Tails", "Obito Uchiha",
        "Madara Uchiha", "The Infinite Tsukuyomi", "Naruto and Sasuke"
      ]}
    ]
  },
  {
    id: 10, nazev: "Your Name", nazevJP: "君の名は。", autor: "Makoto Shinkai",
    studio: "CoMix Wave Films", studioUrl: "https://www.comixwave.jp",
    rok: 2016, zanr: "Romance", epizody: 1, hodnoceni: 8.9,
    obrazek: "https://cdn.myanimelist.net/images/anime/5/87048l.jpg",
    odKdy: "2016-08", doKdy: "2016-08",
    sezony: [
      { nazev: "Film", epizody: 1, rok: 2016, nazevEpizod: ["Your Name (Kimi no Na wa)"] }
    ]
  },
  {
    id: 11, nazev: "Violet Evergarden", nazevJP: "ヴァイオレット・エヴァーガーデン", autor: "Kana Akatsuki",
    studio: "Kyoto Animation", studioUrl: "https://www.kyotoanimation.co.jp",
    rok: 2018, zanr: "Drama", epizody: 13, hodnoceni: 8.7,
    obrazek: "https://cdn.myanimelist.net/images/anime/1795/95088l.jpg",
    odKdy: "2018-01", doKdy: "2018-04",
    sezony: [
      { nazev: "Season 1", epizody: 13, rok: 2018, nazevEpizod: [
        "I Love You and Auto Memory Dolls", "Anywhere You Wish to Go", "May You Be an Exemplary Auto Memory Doll",
        "You Won't Be a Tool, but a Person Worthy of That Name", "You Write Letters That Bring People Together",
        "Somewhere, Under a Starry Sky", "In Solis", "Leon Stephanotis and Violet Evergarden",
        "Violet Evergarden", "Loved Ones Will Always Watch Over You", "I Don't Want Anybody Else to Die",
        "Unnamed", "Auto Memory Doll and I Love You"
      ]}
    ]
  },
  {
    id: 12, nazev: "Mob Psycho 100", nazevJP: "モブサイコ100", autor: "ONE",
    studio: "Bones", studioUrl: "https://www.bones.co.jp",
    rok: 2016, zanr: "Komedie", epizody: 37, hodnoceni: 8.6,
    obrazek: "https://cdn.myanimelist.net/images/anime/8/80356l.jpg",
    odKdy: "2016-07", doKdy: "2023-03",
    sezony: [
      { nazev: "Season 1", epizody: 12, rok: 2016, nazevEpizod: [
        "Self-Proclaimed Psychic: Reigen Arataka", "Doubts About Youth", "An Invite to a Meeting",
        "Idiots Only Event", "OCHIMUSHA", "Discord", "Exaltation", "The Older Brother Bows",
        "Claw", "The Heinous Aura", "Master", "Mob and Reigen"
      ]},
      { nazev: "Season 2", epizody: 13, rok: 2019, nazevEpizod: [
        "Ripped Apart", "Urban Legends", "One Danger After Another", "Inside",
        "Discord", "Poor,ستream", "Cornered", "Older Brother",
        "Show Me What You've Got", "Collision", "Guidance", "The Battle for Socialستream", "Boss Fight"
      ]},
      { nazev: "Season 3", epizody: 12, rok: 2022, nazevEpizod: [
        "Future", "ستream Cling", "Gettingستream", "Divine Tree",
        "Divine Tree 2", "Mob 1", "Mob 2", "Communication",
        "Mob 3", "Confession", "Mob", "Continuation"
      ]}
    ]
  },
  {
    id: 13, nazev: "Chainsaw Man", nazevJP: "チェンソーマン", autor: "Tatsuki Fujimoto",
    studio: "MAPPA", studioUrl: "https://www.mappa.co.jp",
    rok: 2022, zanr: "Horor", epizody: 12, hodnoceni: 8.5,
    obrazek: "https://cdn.myanimelist.net/images/anime/1806/126216l.jpg",
    odKdy: "2022-10", doKdy: "2022-12",
    sezony: [
      { nazev: "Season 1", epizody: 12, rok: 2022, nazevEpizod: [
        "Dog & Chainsaw", "Arrival in Tokyo", "Meowy's Whereabouts", "Rescue",
        "Gun Devil", "Kill Denji", "The Taste of a Kiss", "Gunfire",
        "From Kyoto", "Bruised & Battered", "Mission Start", "Katana vs. Chainsaw"
      ]}
    ]
  },
  {
    id: 14, nazev: "Tokyo Ghoul", nazevJP: "東京喰種", autor: "Sui Ishida",
    studio: "Pierrot", studioUrl: "https://www.pierrot.jp",
    rok: 2014, zanr: "Horor", epizody: 48, hodnoceni: 7.8,
    obrazek: "https://cdn.myanimelist.net/images/anime/5/64449l.jpg",
    odKdy: "2014-07", doKdy: "2018-12",
    sezony: [
      { nazev: "Season 1", epizody: 12, rok: 2014, nazevEpizod: [
        "Tragedy", "Incubation", "Dove", "Supper", "Scars",
        "Cloudburst", "Captivity", "Circular", "Birdcage", "Aogiri",
        "High Spirits", "Ghoul"
      ]},
      { nazev: "√A", epizody: 12, rok: 2015, nazevEpizod: [
        "New Surge", "Dancing Flowers", "Hangman", "Deeper Layers",
        "Rift", "Thousand Paths", "Permeation", "Old Nines",
        "City in Waiting", "Last Rain", "Deluge of Flowers", "Research"
      ]},
      { nazev: "re:", epizody: 24, rok: 2018, nazevEpizod: [
        "Those Who Hunt: START", "member", "fresh", "MAIN",
        "Press", "turn", "mind", "TAKe", "play", "think",
        "writE", "Beautiful Dream", "Incarnation", "white darkness",
        "union", "vive", "Transmutation", "Remembrance", "Encounters",
        "Bonds", "Crossroads", "Call", "Daybreak", "E"
      ]}
    ]
  },
  {
    id: 15, nazev: "My Hero Academia", nazevJP: "僕のヒーローアカデミア", autor: "Kohei Horikoshi",
    studio: "Bones", studioUrl: "https://www.bones.co.jp",
    rok: 2016, zanr: "Akční", epizody: 138, hodnoceni: 8.4,
    obrazek: "https://cdn.myanimelist.net/images/anime/10/78745l.jpg",
    odKdy: "2016-04", doKdy: "2024-10",
    sezony: [
      { nazev: "Season 1", epizody: 13, rok: 2016, nazevEpizod: [
        "Izuku Midoriya: Origin", "What It Takes to Be a Hero", "Roaring Muscles",
        "Start Line", "What I Can Do for Now", "Rage, You Damned Nerd",
        "Deku vs. Kacchan", "Bakugo's Start Line", "Yeah, Just Do Your Best, Ida!",
        "Encounter with the Unknown", "Game Over", "All Might", "In Each of Our Hearts"
      ]},
      { nazev: "Season 2", epizody: 25, rok: 2017, nazevEpizod: [
        "That's the Idea, Ochaco", "Roaring Sports Festival", "In Their Own Quirky Ways",
        "Strategy, Strategy, Strategy", "Cavalry Battle Finale", "Head On",
        "Victory or Defeat", "Battle On, Challengers!", "Bakugo vs. Uraraka",
        "Shoto Todoroki: Origin", "Fight On, Ida", "Climax", "Time to Pick Some Names"
      ]},
      { nazev: "Season 3", epizody: 25, rok: 2018, nazevEpizod: [
        "Game Start", "Wild, Wild Pussycats", "Kota", "My Hero",
        "Drive It Home, Iron Fist!", "Roaring Upheaval", "What a Twist!",
        "From Ida to Midoriya", "All For One", "Symbol of Peace", "One For All",
        "End of the Beginning, Beginning of the End", "Moving into Dorms"
      ]},
      { nazev: "Season 4", epizody: 25, rok: 2019, nazevEpizod: [
        "The Scoop on U.A. Class 1-A", "Overhaul", "Boy Meets...", "Fighting Fate",
        "Let's Go, Gutsy Red Riot", "An Unpleasant Talk", "GO!!", "Suneater of the Big Three",
        "Red Riot", "Temp Squad", "Lemillion", "Infinite 100%", "Bright Future"
      ]},
      { nazev: "Season 5", epizody: 25, rok: 2021, nazevEpizod: [
        "All Hands on Deck! Class 1-A", "Vestiges", "Clash! Class A vs. Class B!",
        "Match 3", "Match 3 Conclusion", "Inheritance", "Match 4 Conclusion",
        "The New Power and All For One", "Revival Party", "That Which Is Inherited",
        "Tomura Shigaraki: Origin", "The Hellish Todoroki Family", "My Villain Academia"
      ]},
      { nazev: "Season 6", epizody: 25, rok: 2022, nazevEpizod: [
        "A Quiet Beginning", "Destruction Sense", "One's Justice", "Inheritance",
        "The Thrill of Destruction", "Encounter", "Disaster Walker", "League of Villains vs. U.A. Students",
        "Katsuki Bakugo: Rising", "The Ones Within Us", "Dabi's Dance",
        "Threads of Hope", "Final Performance"
      ]}
    ]
  },
];

let nextId = 16;

// ENDPOINT 1: GET - vsechna anime s filtry
app.get("/api/anime", (req, res) => {
  let vysledek = [...anime];
  if (req.query.zanr) vysledek = vysledek.filter((a) => a.zanr === req.query.zanr);
  if (req.query.rok) vysledek = vysledek.filter((a) => a.rok === parseInt(req.query.rok));
  if (req.query.hledat) {
    const h = req.query.hledat.toLowerCase();
    vysledek = vysledek.filter((a) =>
      a.nazev.toLowerCase().includes(h) || a.nazevJP.includes(h) || a.studio.toLowerCase().includes(h)
    );
  }
  res.json(vysledek);
});

// ENDPOINT 2: GET - jedno anime podle ID
app.get("/api/anime/:id", (req, res) => {
  const item = anime.find((a) => a.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ chyba: "Anime nenalezeno" });
  res.json(item);
});

// ENDPOINT 3: POST - pridani noveho anime
app.post("/api/anime", (req, res) => {
  const b = req.body;
  if (!b.nazev || !b.autor || !b.rok || !b.zanr) {
    return res.status(400).json({ chyba: "Název, autor, rok a žánr jsou povinné" });
  }
  const nove = {
    id: nextId++, nazev: b.nazev, nazevJP: b.nazevJP || "", autor: b.autor,
    studio: b.studio || "", studioUrl: b.studioUrl || "",
    rok: parseInt(b.rok), zanr: b.zanr,
    epizody: parseInt(b.epizody) || 0, hodnoceni: parseFloat(b.hodnoceni) || 0,
    obrazek: b.obrazek || "", odKdy: b.odKdy || "", doKdy: b.doKdy || "",
    sezony: b.sezony || []
  };
  anime.push(nove);
  res.status(201).json(nove);
});

// ENDPOINT 4: PUT - uprava anime
app.put("/api/anime/:id", (req, res) => {
  const index = anime.findIndex((a) => a.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ chyba: "Anime nenalezeno" });
  const b = req.body;
  const a = anime[index];
  anime[index] = {
    ...a,
    nazev: b.nazev || a.nazev, nazevJP: b.nazevJP !== undefined ? b.nazevJP : a.nazevJP,
    autor: b.autor || a.autor, studio: b.studio !== undefined ? b.studio : a.studio,
    studioUrl: b.studioUrl !== undefined ? b.studioUrl : a.studioUrl,
    rok: b.rok ? parseInt(b.rok) : a.rok, zanr: b.zanr || a.zanr,
    epizody: b.epizody !== undefined ? parseInt(b.epizody) : a.epizody,
    hodnoceni: b.hodnoceni !== undefined ? parseFloat(b.hodnoceni) : a.hodnoceni,
    obrazek: b.obrazek !== undefined ? b.obrazek : a.obrazek,
    odKdy: b.odKdy !== undefined ? b.odKdy : a.odKdy, doKdy: b.doKdy !== undefined ? b.doKdy : a.doKdy,
    sezony: b.sezony !== undefined ? b.sezony : a.sezony,
  };
  res.json(anime[index]);
});

// ENDPOINT 5: DELETE - smazani anime
app.delete("/api/anime/:id", (req, res) => {
  const index = anime.findIndex((a) => a.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ chyba: "Anime nenalezeno" });
  res.json(anime.splice(index, 1)[0]);
});

app.listen(PORT, () => console.log(`Server běží na http://localhost:${PORT}`));
