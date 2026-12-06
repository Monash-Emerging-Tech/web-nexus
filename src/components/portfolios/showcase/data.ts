// Content for the Projects page (/portfolios).
// To update a project, edit its entry below. Files live in public/portfolio/.
//
//   pitch      one line shown on the tile and at the top of the project
//   about      optional paragraph under the pitch at the top of the project
//   problem    "Why it matters" (a blank line between paragraphs starts a new one)
//   built      "What we built" bullet points; module.items adds short extra lines under them
//   next       "What's next" (nextLabel can rename it, e.g. "Outcome")
//   tools      [[label, text], ...]          showcase  [[event, details], ...]
//   team       'Full Name' or 'Full Name — project lead' (only the lead gets a label)
//   links      [[button label, url], ...]    shown as crimson buttons under the team
//   gallery    [[file, one-line context, width/height, 'player'?], ...]
//              pictures and clips are placed between the text sections, in order.
//              .mp4 clips loop silently like a GIF; add 'player' for controls and sound.
//              A YouTube video is written as 'youtube:VIDEO_ID' (the part after ?v= in its link).
//              Each .mp4 needs a same-name .jpg poster frame next to it.
//
// FEATURED sets which projects get a full page, in order. Every other project
// appears in the "More projects" strip at the bottom, except those in HIDDEN,
// which are not shown anywhere.

export type GalleryItem = [src: string, caption: string, ratio: number, mode?: "player"];

export interface ShowcaseProject {
  id: string;
  t: string;
  platform: string | null;
  pitch: string | null;
  about?: string;
  lead: string | null;
  team: string[];
  partner: string | null;
  problem: string | null;
  built: (string | null)[];
  module: { title: string; items?: [string, string][]; phases?: [string, boolean][] } | null;
  nextLabel?: string;
  next: string | null;
  tools?: [string, string][];
  showcase?: [string, string][];
  links: [string, string][];
  img: string;
  gallery?: GalleryItem[];
}

export const FEATURED = ["globes", "badhi", "campus", "brainxr", "peptrac", "platypus"];

export const HIDDEN = ["wastewater"];

export const PROJECTS: ShowcaseProject[] = [
  {
    "id": "peptrac",
    "t": "PEPtrac",
    "platform": "Mobile AR · Unity",
    "pitch": "A mobile AR app that makes PEP breathing therapy engaging for all ages: a dragon game for kids and a lung-tracking experience for adults.",
    "lead": "Rohan Shetty",
    "team": [
      "Rohan Shetty — project lead; AR / Unity development and stakeholder communication",
      "Hu Anne — gameplay logic and design documentation",
      "Ilya Zyuzin — concept art, 3D dragon modelling and rigging"
    ],
    "partner": "Prof. Anne Holland (Monash University / Alfred Health) · Nathan Ward (Royal Adelaide Hospital) · Bruce Ward (University of Adelaide) · University of Adelaide",
    "problem": "PEP therapy helps people with respiratory conditions such as cystic fibrosis, but it has to be repeated several times a day, which makes it tiring and hard to stay motivated. PEPtrac makes therapy more engaging and gives clinical and research partners a prototype to test with patients.",
    "built": [
      "An age slider that switches between a kids and an adult experience",
      "Kids: customisable AR dragons that fly while you breathe, scored on steady pressure",
      "Adults: a 3D lung model synced to therapy, daily streaks and breathing metrics"
    ],
    "module": {
      "title": "Two versions, one therapy",
      "items": [
        [
          "Kids",
          "Dragons circle an egg during each session; the day’s last session hatches it, earlier ones drop shell shards to spend."
        ],
        [
          "Adults",
          "Lungs inflate and deflate with each breath, with pressure and breath-length trends and tips to improve."
        ],
        [
          "Fair scoring",
          "Parents set up to 30 sessions a day, and scores scale by session count so every child earns the same."
        ]
      ]
    },
    "nextLabel": "What’s next",
    "next": "Delivering a polished prototype our clinical partners can test with patients of different ages, then preparing for hospital testing once approvals are in place.",
    "tools": [
      [
        "Software",
        "Unity 6.3 LTS (URP) · Autodesk Maya · Blender · Substance Painter · Toony Colors Pro 2 · GitHub · Google Docs · Canva"
      ],
      [
        "Hardware",
        "Particle Photon2 testbed · Mikroe board with Photon2 and microSD Click · Particle CLI · Particle Console"
      ]
    ],
    "showcase": [
      [
        "MNET End of Year Showcase",
        "27 October 2026 · G03, FIT Building, Monash Clayton"
      ]
    ],
    "links": [],
    "img": "/portfolio/peptrac.png",
    "gallery": [
      [
        "/portfolio/g/peptrac-ar.mp4",
        "The AR app on a phone: summon, pet and feed your dragon",
        0.562
      ],
      [
        "/portfolio/g/peptrac-modelling.mp4",
        "Modelling the dragon in Maya",
        1.258
      ],
      [
        "/portfolio/g/peptrac-idle.mp4",
        "The dragon’s idle animation",
        0.562
      ],
      [
        "/portfolio/g/peptrac-chest.webp",
        "The in-game reward chest",
        0.448
      ],
      [
        "/portfolio/g/peptrac-storyboard.png",
        "Earlier version: the first storyboard for Drago’s breathing tutorial.",
        2.469
      ]
    ]
  },
  {
    "id": "brainxr",
    "t": "BrainXR",
    "platform": "VR · WebXR · Web",
    "pitch": "An immersive experience visualising real-time brain activity.",
    "lead": "Suraj Nukala",
    "team": [
      "Suraj Nukala — project lead",
      "Jason Manoj Joy",
      "Jaemin Park",
      "Harihara Sudan",
      "Divyanshi Bhati",
      "Divyansh Bhutra",
      "Azzam Muntaqo",
      "Rohan Kalanje"
    ],
    "partner": "Exertion Games Lab (XGL) · BrainPark",
    "problem": "BrainXR aims to demystify brain signals, and especially to make focus data more accessible. Researchers need clearer ways to measure focus: standard lab tests have blind spots, as the Stroop test excludes colour-blind participants and PASAT depends on arithmetic skill.",
    "built": [
      "An XR platform that streamlines focus-metric analytics for researchers",
      "VR tests that separate focus, attention, cognitive load and working memory",
      "Audio and foveation stimuli, with EEG data visualised in web and XR"
    ],
    "module": null,
    "nextLabel": "What’s next",
    "next": "Completing the simulated MVP on the DEAP dataset, then moving to real-time EEG and a designed experiment.",
    "tools": [
      [
        "Software",
        "Blender · Three.js · React Three Fiber · WebXR · Python"
      ]
    ],
    "showcase": [
      [
        "FIT5147 Embodied Visualisation Showcase",
        "Data Visualisation, Semester 2 2026"
      ],
      [
        "IEEE VR XR Gallery",
        "Submitted"
      ]
    ],
    "links": [
      [
        "Website",
        "https://brainxr.monashemerging.tech/"
      ]
    ],
    "img": "/portfolio/brainxr.png",
    "gallery": [
      [
        "/portfolio/g/brainxr-lab.mp4",
        "Trying BrainXR in a VR headset.",
        0.75
      ],
      [
        "/portfolio/g/brainxr-film.mp4",
        "Our IEEE VR XR Gallery submission video.",
        1.778
      ],
      [
        "/portfolio/g/brainxr-plasma.png",
        "Building the glowing EEG cap material in Blender.",
        1.324
      ],
      [
        "/portfolio/g/brainxr-eeg.png",
        "The EEG cap in the lab.",
        1.333
      ]
    ]
  },
  {
    "id": "campus",
    "t": "CampusGuessr",
    "platform": "Web · VR",
    "pitch": "An immersive web and VR game that places you in 360° locations across Monash campuses and scores how accurately you can pin where you are on the map.",
    "lead": "Zaina Rehman",
    "team": [
      "Zaina Rehman — project lead",
      "Mashael Ahmed",
      "Ivan Li",
      "Rohan Shetty",
      "Nathan"
    ],
    "partner": "Monash College",
    "problem": "CampusGuessr lets Monash students from all over the world explore the Australian campuses virtually. It helps new students get familiar with their campus, and it’s a fun way to test how well you know yours.",
    "built": [
      "Drop into a 360° photo taken somewhere on a Monash campus",
      "Pin the building, floor and exact spot on an interactive MazeMap floor plan",
      "Scores reward distance and floor accuracy, with harsher penalties on multi-storey maps"
    ],
    "module": {
      "title": "Working today",
      "items": [
        [
          "The game",
          "Core play loop live in the browser."
        ],
        [
          "Monash College map pack",
          "Multi-storey maps where the floor matters most."
        ],
        [
          "Level info and data capture",
          "Pop-ups for each level and a backend that records play."
        ]
      ]
    },
    "nextLabel": "What’s next",
    "next": "Clayton and Docklands (Monash College) are done on the web. Next up: the Caulfield campus and VR, with team names on the leaderboard already in testing.",
    "links": [],
    "img": "/portfolio/campus.webp",
    "gallery": [
      [
        "/portfolio/g/campus-stall.jpg",
        "Playing the Monash College map at our stall.",
        0.667
      ],
      [
        "/portfolio/g/campus-walkthrough.mp4",
        "How a round works: pick a campus, make your guess, play five rounds.",
        1.778
      ],
      [
        "/portfolio/g/campus-clayton-vr.jpg",
        "Presenting the Clayton campus in VR.",
        1.5
      ],
      [
        "/portfolio/g/campus-quest.jpg",
        "Trying CampusGuessr on a Meta Quest 3.",
        1.5
      ],
      [
        "/portfolio/g/campus-unity.png",
        "The Monash College menu scene in Unity.",
        1.648
      ]
    ],
    "tools": [
      [
        "Software",
        "Unity · Maya · Blender · Visual Studio Code · Cloudflare · OpenXR · GitHub"
      ],
      [
        "Hardware",
        "Insta360 Titan · Meta Quest 3"
      ]
    ],
    "showcase": [
      [
        "PAX Aus 2026",
        "9–11 October 2026 · Monash IT Student Teams stall, Melbourne Convention and Exhibition Centre"
      ],
      [
        "Monash College 3D Blast",
        "Monash College"
      ]
    ]
  },
  {
    "id": "mcav",
    "t": "MCAV x MNET",
    "platform": "VR",
    "pitch": "First-person VR simulations of road scenarios around Clayton campus.",
    "lead": "Abyead Enan · Debbee · Renee McMillan",
    "team": [
      "Abyead Enan — project lead",
      "Debbee — project lead",
      "Renee McMillan — project lead"
    ],
    "partner": "MCAV (Monash Connected Autonomous Vehicles)",
    "problem": "To trust autonomous vehicles, we need to understand how passengers feel inside them, including in dangerous situations that can’t safely be tested on real roads.",
    "built": [
      "Real-time first-person simulations of scenarios around Monash Clayton",
      "Car accident scenarios tested safely in VR",
      "Integration with biometric sensing such as heart rate, sweat and vision tracking"
    ],
    "module": null,
    "nextLabel": "The goal",
    "next": "Understand human–autonomous vehicle interaction: whether passengers feel comfortable and trust the vehicle they ride in.",
    "links": [],
    "img": "/portfolio/mcav.png"
  },
  {
    "id": "caivr",
    "t": "CAIVR",
    "platform": "VR · Unity · Maya",
    "pitch": "Conversational AI in VR for practising real-world social and academic interactions.",
    "lead": "Abyead Enan · Billy Hristoglou",
    "team": [
      "Abyead Enan — project lead",
      "Billy Hristoglou — project lead",
      "Oskar Videll-Jane",
      "Anthony Taing"
    ],
    "partner": null,
    "problem": "Students need safe, low-pressure ways to practise the social and academic conversations they face at university.",
    "built": [
      "A VR simulation tool for rehearsing real-world interactions",
      "Built in Unity with characters modelled in Autodesk Maya",
      "3D environments inspired by Monash Clayton, around a core VR framework for the AI"
    ],
    "module": null,
    "nextLabel": "What’s next",
    "next": "Designing Clayton-inspired environments and building the core VR framework for the AI system.",
    "links": [
      [
        "GitHub",
        "https://github.com/Monash-Emerging-Tech/CAIVR-Conversational-AI-in-VR"
      ]
    ],
    "img": "/portfolio/caivr.png",
    "gallery": [
      [
        "/portfolio/g/caivr-hands.png",
        "Hand models and shader set-up in Unity",
        1.778
      ]
    ]
  },
  {
    "id": "platypus",
    "t": "Platypus Forest",
    "platform": "VR · Unity · Meta Quest 3",
    "pitch": "Meet Australia’s most peculiar national pride.",
    "lead": "Krittapong Tiankarot · Omar Salem · Abdullah Malik",
    "team": [
      "Omar Salem — project lead",
      "Krittapong Tiankarot — project lead",
      "Ji Wong",
      "Kalisha Munasinghe",
      "Abdullah Malik — project lead"
    ],
    "partner": null,
    "problem": "The project acts as an introduction, both for new members and for new audiences. People of all experience levels collaborate on it, from modelling and coding to music and more. Many MNET members learnt and experimented with Unity through their work on Platypus Forest, and it is still a great beginner-friendly project.\n\nFor audiences, Platypus Forest opens up the world of XR to anyone willing to jump in. It has proven a favourite at conventions such as PAX and has become a staple of MNET’s showcase floors.",
    "built": [
      "A walking-simulator forest to explore in VR",
      "Interactions with several platypi, MEPO included",
      "Signposts along the trail with platypus facts"
    ],
    "module": null,
    "nextLabel": "What’s next",
    "next": "Growing the demo for future events and for faculty: a new platypus model and animations, letting players pat the platypus, and a bigger forest and lake.",
    "tools": [
      [
        "Software",
        "Unity · BandLab (music) · GitHub"
      ],
      [
        "Hardware",
        "Meta Quest 3"
      ]
    ],
    "showcase": [
      [
        "PAX Aus 2026",
        "9–11 October 2026 · Monash IT Student Teams stall, Melbourne Convention and Exhibition Centre"
      ],
      [
        "MNET End of Year Showcase",
        "27 October 2026 · G03, FIT Building, Monash Clayton"
      ]
    ],
    "links": [
      [
        "GitHub",
        "https://github.com/Monash-Emerging-Tech/platypus-forest"
      ]
    ],
    "img": "/portfolio/platypus.png",
    "gallery": [
      [
        "/portfolio/g/platypus-welcome.png",
        "Welcome to Platypus Forest: the view from the start of the trail.",
        2.256
      ],
      [
        "youtube:omBucZG1hj0",
        "Platypus Forest gameplay.",
        1.778,
        "player"
      ],
      [
        "/portfolio/g/platypus-model.webp",
        "The platypus model in Blender.",
        1.756
      ],
      [
        "/portfolio/g/platypus-pax.mp4",
        "Playing Platypus Forest on a Meta Quest 3 at PAX Aus 2026.",
        0.562
      ],
      [
        "/portfolio/g/platypus-signs.webp",
        "Signposts along the boardwalk share facts about the platypus.",
        3.393
      ],
      [
        "/portfolio/g/platypus-island.webp",
        "The sinkhole lake scene in Unity, from above and in-game.",
        1.109
      ],
      [
        "/portfolio/g/platypus-bridge.webp",
        "Building the boardwalk bridge in Unity.",
        1.47
      ],
      [
        "/portfolio/g/platypus-pond.png",
        "The lake, with a platypus out for a swim.",
        1.09
      ]
    ],
    "about": "Platypus Forest is one of MNET’s most versatile and treasured projects. It started as a send-off gift to our first team lead: a cozy, friendly environment to explore and enjoy. Since then, it has taken on a life of its own."
  },
  {
    "id": "bikevr",
    "t": "BikeVR",
    "platform": "VR",
    "pitch": "Improving cycling safety through virtual reality.",
    "lead": "Carol Le",
    "team": [
      "Carol Le — project lead",
      "Isha",
      "Anthony Adhiarsa",
      "Rick Liu"
    ],
    "partner": "IA Labs",
    "problem": "Cycling infrastructure is often designed without knowing how riders actually feel on it: how comfortable, safe or stressed they are.",
    "built": [
      "Immersive cycling experiences in VR",
      "Measures of rider comfort, safety and stress",
      "Simulations combined with real-world data"
    ],
    "module": null,
    "nextLabel": "The goal",
    "next": "Support the design of safer and more inclusive cycling infrastructure.",
    "links": [],
    "img": "/portfolio/bikevr.jpg"
  },
  {
    "id": "quantum",
    "t": "Quantum Computing",
    "platform": "Workshops · Hardware · Web",
    "pitch": "Making quantum computing more accessible across Monash University.",
    "lead": "Luke Downward · Liam Quinn",
    "team": [
      "Luke Downward — project lead",
      "Sota Kawasaki",
      "Anthony Wilson",
      "Liam Quinn — project lead; qubit theory and Mathematica model",
      "Mehrnaz Zarkalam",
      "Faiz Ahmed",
      "Bhanusorn Jiravachara"
    ],
    "partner": null,
    "problem": "Quantum computing is hard to get into: the theory is dense and the hardware is out of reach for most students.",
    "built": [
      "A series of hands-on workshops",
      "Physical hardware, including an NMR qubit",
      "Web applications for exploring quantum concepts"
    ],
    "module": {
      "title": "This semester",
      "items": [
        [
          "NMR qubit",
          "Building a nuclear magnetic resonance qubit: circuitry, signal analysis, physics and engineering design. Next: distance-entanglement stress testing."
        ],
        [
          "QCET",
          "Building and deploying a Quantum Circuit Educational Tool on the web."
        ],
        [
          "Workshops",
          "The workshop series is on pause for now, and the team is open to newly pitched ideas."
        ]
      ]
    },
    "nextLabel": "What’s next",
    "next": "Taking the NMR qubit toward research and distance-entanglement stress testing.",
    "links": [],
    "img": "/portfolio/quantum.png",
    "gallery": [
      [
        "/portfolio/g/quantum-talk.png",
        "Presenting at a quantum computing workshop",
        1.865
      ],
      [
        "/portfolio/g/quantum-workshop.png",
        "A quantum computing workshop session",
        0.75
      ],
      [
        "/portfolio/g/quantum-signal.png",
        "Circuit simulation from the signal-analysis work",
        4.116
      ]
    ]
  },
  {
    "id": "mocap",
    "t": "Motion Capture",
    "platform": "Motion capture · 3D",
    "pitch": "Exploring motion capture for 3D animation and related technologies.",
    "lead": "Rohan",
    "team": [
      "Rohan — project lead",
      "Anthony Adhiarsa",
      "Toph"
    ],
    "partner": null,
    "problem": null,
    "built": [
      "Research into motion capture technologies",
      "Testing pipelines for 3D character animation",
      "Applying mocap to virtual production and teaching"
    ],
    "module": null,
    "nextLabel": "What’s next",
    "next": null,
    "links": [],
    "img": "/portfolio/mocap.jpg"
  },
  {
    "id": "timetravel",
    "t": "Time Travel AVP",
    "platform": "Apple Vision Pro · Blender · Unity / visionOS",
    "pitch": "Recreating 1960s Monash in 3D, and bringing it back to life on Apple Vision Pro.",
    "lead": "Luca · Ken",
    "team": [
      "Luca — project lead",
      "Ken — project lead"
    ],
    "partner": "Monash University Archives · Monash alumni",
    "problem": "The Monash of the 1960s survives only in scattered photos, plans and memories. This is environment design disguised as an archival project: piecing that record together so people can stand inside it again.",
    "built": [
      "Collection: gathering photos and documents from Monash alumni and the University Archives",
      "Mapping and validation: placing every source on the historical campus map",
      "Modelling: rebuilding the buildings in Blender, ready for Apple Vision Pro"
    ],
    "module": {
      "title": "From archive to headset",
      "phases": [
        [
          "Collection",
          false
        ],
        [
          "Mapping and validation",
          false
        ],
        [
          "Modelling",
          false
        ],
        [
          "Apple Vision Pro",
          false
        ]
      ]
    },
    "nextLabel": "What’s next",
    "next": "Taking the rebuilt campus onto Apple Vision Pro, with real-time optimisation so it runs smoothly in the headset.",
    "links": [],
    "img": "/portfolio/timetravel.png",
    "gallery": [
      [
        "/portfolio/g/timetravel-mapping.png",
        "Mapping archive photos onto the 1960s campus",
        1.195
      ],
      [
        "/portfolio/g/timetravel-archive.png",
        "Source material from the Monash University Archives",
        1.458
      ]
    ]
  },
  {
    "id": "ieeevr",
    "t": "IEEE VR 3D UI",
    "platform": "VR · AR · MR · Desktop · Mobile",
    "pitch": "New 3D interfaces that let people collaborate on shared spatial content, across any device.",
    "lead": null,
    "team": [],
    "partner": "IEEE VR 2027 3DUI Contest",
    "problem": "People increasingly work on the same 3D content from different devices: one in a headset, another on a laptop or phone. Interfaces rarely let them collaborate well across that mix.",
    "built": [
      "Interaction techniques for effective cross-platform, multi-user spatial collaboration",
      "Letting users manipulate, create, annotate, inspect, organise and coordinate around shared content",
      "Working across VR, AR, MR, desktop and mobile"
    ],
    "module": {
      "title": "Contest timeline",
      "items": [
        [
          "11 Dec 2026",
          "Contest registration: title and team members."
        ],
        [
          "16 Dec 2026",
          "Two-page abstract and video due."
        ],
        [
          "23 Dec 2026",
          "Accepted entries notified."
        ],
        [
          "12 Jan 2027",
          "Camera-ready version due."
        ]
      ]
    },
    "nextLabel": "What’s next",
    "next": "A new project where the team decides the direction, aiming for an entry in IEEE VR, starting with around 4–5 members.",
    "links": [],
    "img": "/portfolio/ieeevr.jpg"
  },
  {
    "id": "globes",
    "t": "Globes",
    "platform": "Apple Vision Pro",
    "pitch": "An Apple Vision Pro app for visualising maps on globes in augmented reality, developed by Monash University and Stanford University.",
    "lead": "Boosung Jung · Jamie",
    "team": [
      "Boosung Jung — project lead; SharePlay",
      "Jamie — project lead"
    ],
    "partner": "Embodied Visualisation group (EmVis) · Stanford University · IA Labs",
    "problem": "Globes aims to revolutionise map visualisation by bringing AR and VR together.\n\nIn collaboration with Monash and Stanford University, the project harnesses the power of Apple Vision Pro to bring globes to life in stunning, interactive 3D. With a seamless blend of cutting-edge technology and immersive design, it turns traditional cartography into an engaging, hands-on experience.",
    "built": [
      "Historic maps projected onto a physical globe through Apple Vision Pro",
      "Turn the real globe and the map turns with it in the headset",
      "A SharePlay feature, so people can explore globes together",
      "Fixes and improvements from IA Labs’ backlog"
    ],
    "module": null,
    "nextLabel": "Outcome",
    "next": null,
    "links": [
      [
        "App Store (Apple Vision Pro)",
        "https://apps.apple.com/au/app/globes/id6480082996"
      ]
    ],
    "img": "/portfolio/globes.jpg",
    "about": "One of MNET’s most exciting projects, the AVP Globes initiative is redefining how we experience maps through augmented reality.",
    "tools": [
      [
        "Software",
        "Xcode · SwiftUI"
      ],
      [
        "Hardware",
        "Apple Vision Pro"
      ],
      [
        "Skills",
        "Multithreading · Algorithms"
      ]
    ],
    "gallery": [
      [
        "/portfolio/g/globes-room.png",
        "Browsing globes from the app’s library in your own room.",
        1.777
      ],
      [
        "/portfolio/g/globes-stall.jpg",
        "The Globe Digitisation display at an MNET showcase stall.",
        0.992
      ],
      [
        "/portfolio/g/globes-gallery.png",
        "Two globes side by side, with options to animate through the collection.",
        1.777
      ],
      [
        "/portfolio/g/globes-poster.jpg",
        "The Globes AVP poster on the MNET stand.",
        1.499
      ],
      [
        "/portfolio/g/globes-celestial.png",
        "A historic celestial globe in an outdoor scene.",
        1.777
      ]
    ]
  },
  {
    "id": "wastewater",
    "t": "Wastewater Twin",
    "platform": "VR · Unity · Maya",
    "pitch": "A digital twin of a wastewater treatment pilot plant, for training and showcase.",
    "lead": "Rick Liu · Rohan Rajesh",
    "team": [
      "Rick Liu — project lead",
      "Rohan Rajesh — team lead",
      "Jaylen N — project manager",
      "Hasee — project member"
    ],
    "partner": "Monash Pilot Processes (MPP)",
    "problem": "Access to MPP’s pilot plant is limited by occupancy, operating hours and safety rules, so new operators and students get little hands-on time.",
    "built": [
      "A virtual replica of the plant to explore component by component",
      "Scenario simulation without affecting real operations",
      "Training for new operators at their own pace, without risk"
    ],
    "module": {
      "title": "Who uses it",
      "items": [
        [
          "MPP operators",
          "Onboarding new team members before they enter the plant."
        ],
        [
          "Engineering units",
          "First-year units label the waste system; second-year units use parts as sandboxes."
        ],
        [
          "Industry",
          "A demo MPP intends to take to industry as a showcase."
        ]
      ]
    },
    "nextLabel": "Outcome",
    "next": null,
    "links": [
      [
        "GitHub",
        "https://github.com/Monash-Emerging-Tech/mpp-cdio-demo"
      ]
    ],
    "img": "/portfolio/wastewater.png",
    "gallery": [
      [
        "/portfolio/g/wastewater-blender.jpg",
        "The plant model in the 3D viewport",
        1.865
      ]
    ]
  },
  {
    "id": "badhi",
    "t": "BADHI",
    "platform": "Apple Vision Pro · VR · AR",
    "pitch": "A joint Monash University and Indonesian initiative using emerging technologies like Gaussian splatting to digitally preserve, and reimagine access to, Balinese cultural heritage.",
    "lead": "Neharika Shimpiger",
    "team": [
      "Neharika Shimpiger — project lead",
      "Rohan",
      "Richard Viera",
      "David Lie",
      "Kenneth Law"
    ],
    "partner": "Embodied Visualisation group (EmVis) · BADHI",
    "problem": "Bali’s cultural heritage, from its temples to ancient texts and artefacts, needs preserving, and most people will never see it in person.",
    "built": [
      "Detailed 3D models of Balinese temples, texts and artefacts, captured with Gaussian splatting",
      "An Apple Vision Pro experience for exploring the temple architecture immersively",
      "VR and AR experiences, plus a prototype dashboard for loading the 3D models"
    ],
    "module": null,
    "nextLabel": "What’s next",
    "next": null,
    "links": [
      [
        "Website",
        "https://badhi.id/"
      ]
    ],
    "img": "/portfolio/badhi.png",
    "gallery": [
      [
        "/portfolio/g/badhi-stall.jpg",
        "The Vision Pro experience on show at our stand",
        1.778
      ],
      [
        "/portfolio/g/badhi-splats-light.mp4",
        "The temple's Gaussian splats, rendered with light",
        1.77
      ],
      [
        "/portfolio/g/badhi-temple-clean.png",
        "One temple's splat after clean-up",
        1.055
      ],
      [
        "/portfolio/g/badhi-render-bts.mp4",
        "Behind the scenes: an earlier rendering pass in the Vision Pro simulator",
        1.778
      ],
      [
        "/portfolio/g/badhi-mission.png",
        "The mission behind the Bali Digital Heritage Initiative",
        1.5
      ],
      [
        "/portfolio/g/badhi-hands-on.png",
        "Hands-on with a 3D-scanned temple",
        1.761
      ],
      [
        "/portfolio/g/badhi-poster.png",
        "Bali Temples: 3D-recording more than 5,000 Balinese temples",
        1.5
      ],
      [
        "/portfolio/g/badhi-bali-avp.png",
        "A scanned temple, ready for Apple Vision Pro",
        1.822
      ]
    ],
    "about": "An Apple Vision Pro experience lets you interact, up close and immersively, with detailed 3D models of Balinese temple architecture. The project was completed in collaboration with the Embodied Visualisation group (EmVis) and BADHI."
  },
  {
    "id": "fire",
    "t": "Fire to Flourish",
    "platform": null,
    "pitch": "A serious game made with the Monash Sustainable Development Institute.",
    "lead": "Nicole Ellis · James",
    "team": [
      "Nicole Ellis — project lead; game design and overview",
      "James — project lead; character descriptions",
      "Hayden Donald — narrative design",
      "Bavley Danial",
      "Aaron Poon",
      "Ibrahim Ahsen"
    ],
    "partner": "MSDI (Monash Sustainable Development Institute)",
    "problem": null,
    "built": [
      null,
      null,
      null
    ],
    "module": null,
    "nextLabel": "What’s next",
    "next": null,
    "links": [],
    "img": "/portfolio/fire.jpg"
  }
];
