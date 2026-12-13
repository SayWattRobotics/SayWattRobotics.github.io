/* =================================================================
   ★ THIS IS THE ONLY FILE YOU NEED TO EDIT ★

   Everything on the website comes from this file. To change the site,
   change the text below, save, and (if using GitHub) commit the file.
   The website updates itself.

   THE SITE HAS THREE PAGES:
     • landing — the front hub            (index.html)
     • rov     — the MATE ROV team page   (MATEROV.html)
     • fll     — the FIRST LEGO League page (fll.html)
   Each has its own section below. Edit whichever you need.

   A FEW SIMPLE RULES so nothing breaks:
   1. Keep every piece of text inside "double quotes".
   2. Keep the comma at the end of each line.
   3. Don't delete the { } [ ] brackets — just edit text between them.
   4. To add an item, copy a block from { to }, paste it, edit it.

   If the site ever shows a blank page, you most likely deleted a
   quote, comma, or bracket. Undo your last change and save again.
   ================================================================= */

window.SITE = {

  /* =================================================================
     ORG — applies to the WHOLE site (both team pages)
     ================================================================= */
  org: {
    name:         "Say Watt Robotics",
    location:     "Madison, AL",
    contactEmail: "contact@saywattrobotics.org",    // ← your real club email

    // The "Donate" button in the top navigation bar.
    // • Leave it as "#sponsors" and the button scrolls down to the
    //   sponsor section and opens the funding plan.
    // • Or paste a real donation-page link (PayPal, Givebutter,
    //   Zeffy, etc.) and the button sends people straight there.
    donateUrl: "#sponsors",

    // The top-left logo is built automatically from the Say Watt
    // emblem (assets/logo-emblem.png) — no logo file to manage here.
  },

  /* =================================================================
     SPONSORS — shown at the bottom of EVERY page
     Each sponsor links to their real website. If you add a logo image
     file (see "logo"), it shows the logo; otherwise it shows the name.
     ================================================================= */
  sponsors: [
    {
      name: "Tennessee Valley Robotics",
      url:  "https://www.tnvrobotics.org/",
      logo: "sponsors/tennessee-valley-robotics.png"
    },
    {
      // Charitable arm of the AUVSI Pathfinder Chapter (Huntsville).
      // This is the actual donor — the $2,500 came from the Foundation,
      // not from AUVSI national.
      name: "Pathfinder Charitable Foundation",
      url:  "https://www.auvsipathfinder.org/foundation-home",
      logo: "sponsors/pathfinder-charitable-foundation.jpg"
    },
    {
      name: "DoW STEM",
      url:  "https://dowstem.us/",
      logo: "sponsors/DoDSTEM.png"
    },
    {
      name: "National Space Club",
      url:  "https://www.spaceclubhsv.org/",
      logo: "sponsors/NSC.png"
    },
    {
      name: "TactWare",
      url:  "https://tactware.net/",
      logo: "sponsors/TactWare.png"
    },
    {
      name:"GigaParts",
      url: "https://www.gigaparts.com/",
      logo: "sponsors/GigaParts.png"
    }
  ],
  sponsorLede:
    "Say Watt Robotics runs on the generosity of our sponsors. Their support " +
    "puts real engineering tools in students' hands — and we'd love to add yours.",

  /* The framing line at the top of the funding plan. It introduces the
     two teams so a sponsor knows there are two ways to give. */
  fundingLede:
    "Say Watt Robotics fields two competition teams — and both are raising " +
    "money this season. Here's exactly where each one stands, and what your " +
    "support buys, side by side. Back whichever team you like — or both.",

  /* The transparency pledge — a highlighted badge at the top of the funding
     plan. The itemized tiers below are the proof behind the "100%" claim. */
  fundingPledge: {
    badge:    "100% to the mission",
    headline: "Every dollar reaches the team. $0 goes to overhead.",
    body:
      "We're an all-volunteer, parent-run team — no salaries, no office, no " +
      "administrative costs. Sponsors give by check or Venmo, so there are no " +
      "processing fees either. Every dollar you give maps to a specific part " +
      "on the list below.",
    goesTo:
      "Thrusters, tether, the manipulator, the camera, and the trip to " +
      "compete — every line itemized below.",
    neverGoesTo:
      "Salaries, office rent, administrative overhead, or fundraising costs. " +
      "There are none — and there never will be.",
  },

  /* =================================================================
     LANDING PAGE — the main hub (index.html)
     The welcome text and the two team cards on the front page.
     ================================================================= */
  landing: {
    eyebrow:      "Madison, Alabama",
    heroHeadline: "One workshop. Two teams.",
    heroSub:
      "Say Watt Robotics is a student robotics program in Madison, Alabama. " +
      "We started in FIRST LEGO League and now field a MATE ROV team too. " +
      "Choose a team to explore — or scroll down to sponsor the program.",
    teams: [
      {
        name:    "MATE ROV",
        tagline: "Our RANGER-class team building an underwater robot and a " +
                 "profiling float for the 2027 Competition.",
        art:     "assets/rov-illustration.png",
        href:    "MATEROV.html",
        cta:     "Explore the ROV team"
      },
      {
        name:    "FIRST LEGO League",
        tagline: "Our founding team — designing, building, and programming " +
                 "LEGO robots for the FIRST LEGO League Challenge.",
        art:     "assets/lego-robot-illustration.png",
        href:    "fll.html",
        cta:     "Explore the FLL team"
      }
    ]
  },

  /* =================================================================
     ROV TEAM  —  the MATEROV.html page
     ================================================================= */
  rov: {

    /* ---- 1. TEAM headline information ---- */
    team: {
      // The ROV team hasn't picked its own name yet. Update this when
      // they do. "Say Watt Robotics" is fine to leave for now.
      name:        "Say Watt Robotics — ROV Team",
      season:      "2026–2027 Season",
      heroHeadline:"Engineering an underwater robot, one week at a time.",
      heroSub:     "A student-run RANGER-class team building an ROV and a profiling float for the 2026-2027 Season.",
      facts: [
        "RANGER Class",
        "MATE ROV Competition",
        "Regional · April 2027",
        "Students at the pool"
      ]
    },

    curriculumLede:
      "The full season is organized into six phases. Open any phase to see " +
      "its weeks, and open any week to see exactly what was taught. Use the " +
      "search box to jump straight to any topic, skill, or lesson.",

    /* ---- 2. CURRICULUM — phases, weeks, lessons ----
       status can be:  "complete"  "active"  "upcoming"  */
    phases: [

      {
        name:    "Phase 1 — Foundation",
        dates:   "Summer 2026 · 12 lessons · dates set with the team",
        status:  "active",
        summary: "The goal isn't a competition ROV. It's a team that exists, a starter " +
                 "ROV in the water, and kids who have soldered something.",
        resources: [
          { label: "Phase 1 Plan (PDF) — the 12-lesson plan", url: "Classes/Phase%201/0%20Phase%201%20Plan.pdf" }
        ],
        weeks: [
          {
            label: "1.1",
            theme: "Kickoff — form the company",
            lessons: [
              "Overview of the MATE ROV Competition and the RANGER class",
              "Assigning the six company roles — CEO, CFO, and the mechanical, electrical, software, and communications leads",
              "Walking the season timeline and its six phases",
              "Setting the safety culture — every meeting opens with a safety brief",
              "Starting the community-outreach log on day one"
            ],
            resources: [
              { label: "Meeting 1.1 field log — what we did on day one", url: "#field-log-1-1" },
              { label: "Photo Release Form — for parents to sign before any team photo goes online", url: "Team_Files/Photo%20Release%20Form.pdf" },
              { label: "Class 1.1 slide deck (view)", url: "Classes/Phase%201/1.1%20Kickoff%20-%20Slides.pdf" },
              { label: "Class 1.1 slides (PowerPoint)", url: "Classes/Phase%201/1.1%20Kickoff%20-%20Slides.pptx" },
              { label: "Class 1.1 prep sheet (PDF)", url: "Classes/Phase%201/1.1%20Kickoff%20-%20Prep%20Sheet.pdf" },
              { label: "Class 1.1 instructor notes (PDF)", url: "Classes/Phase%201/1.1%20Kickoff%20-%20Instructor%20Notes.pdf" },
              { label: "Homework — ROV 101 and ROV Design (MATE presentation)", url: "https://docs.google.com/presentation/d/e/2PACX-1vTql59VIKXynX5l6OrLGbOcxuekBsvHDZzkmqO37C_3kOFx3K9sbHUjmqJgSWZP_by8WUMNWb1GXN4v/pub?start=false&loop=false&delayms=3000" },
              { label: "Homework — How to Get a Team Started (MATE presentation)", url: "https://docs.google.com/presentation/d/e/2PACX-1vSRLerTRTqIqNuLh1LyRupOuqgAKxFCaHuACFYmSPNw8HRB9vDzBJLCwLT-rIoRTt-GruDI7zj8ccSC/pub?start=false&loop=false&delayms=3000" }
            ]
          },
          {
            label: "1.2",
            theme: "Soldering bootcamp",
            lessons: [
              "Soldering safety — irons, burns, fumes, eye protection",
              "The three joints: cold, good, and bridged — know them on sight",
              "The five moves, demonstrated once: strip, tin, heat, feed, heat-shrink",
              "Hands-on practice until every kid has a clean, steady joint"
            ],
            resources: [
              { label: "Class 1.2 slide deck (view)", url: "Classes/Phase%201/1.2%20Soldering%20Bootcamp%20-%20Slides.pdf" },
              { label: "Class 1.2 slides (PowerPoint)", url: "Classes/Phase%201/1.2%20Soldering%20Bootcamp%20-%20Slides.pptx" },
              { label: "Class 1.2 prep sheet (PDF)", url: "Classes/Phase%201/1.2%20Soldering%20Bootcamp%20-%20Prep%20Sheet.pdf" },
              { label: "Class 1.2 instructor notes (PDF)", url: "Classes/Phase%201/1.2%20Soldering%20Bootcamp%20-%20Instructor%20Notes.pdf" }
            ]
          },
          {
            label: "1.3",
            theme: "Kit unboxing & first electronics",
            lessons: [
              "Inventory the SeaMATE Triggerfish against the build manual",
              "Read the build sequence; make the first real kit joints",
              "Open the three records — GitHub repo, project notebook, photo log",
              "Sketch the waterproofing capsule — a sealed PVC body, one cable penetration"
            ],
            resources: [
              { label: "Class 1.3 slide deck (view)", url: "Classes/Phase%201/1.3%20Kit%20Unboxing%20and%20First%20Electronics%20-%20Slides.pdf" },
              { label: "Class 1.3 slides (PowerPoint)", url: "Classes/Phase%201/1.3%20Kit%20Unboxing%20and%20First%20Electronics%20-%20Slides.pptx" },
              { label: "Class 1.3 prep sheet (PDF)", url: "Classes/Phase%201/1.3%20Kit%20Unboxing%20and%20First%20Electronics%20-%20Prep%20Sheet.pdf" },
              { label: "Class 1.3 instructor notes (PDF)", url: "Classes/Phase%201/1.3%20Kit%20Unboxing%20and%20First%20Electronics%20-%20Instructor%20Notes.pdf" }
            ]
          },
          {
            label: "1.4",
            theme: "Electronics workshop",
            lessons: [
              "The multimeter — voltage, continuity, current, and Ohm's law",
              "How switches work; building a circuit on the Simple Circuits Lab Kit",
              "The schematic symbols — learning to read a circuit",
              "The Electrical Symbols handout — kept forever, the standard the competition SID is graded against"
            ],
            resources: [
              { label: "Class 1.4 slide deck (view)", url: "Classes/Phase%201/1.4%20Electronics%20Workshop%20-%20Slides.pdf" },
              { label: "Class 1.4 slides (PowerPoint)", url: "Classes/Phase%201/1.4%20Electronics%20Workshop%20-%20Slides.pptx" },
              { label: "Class 1.4 prep sheet (PDF)", url: "Classes/Phase%201/1.4%20Electronics%20Workshop%20-%20Prep%20Sheet.pdf" },
              { label: "Class 1.4 instructor notes (PDF)", url: "Classes/Phase%201/1.4%20Electronics%20Workshop%20-%20Instructor%20Notes.pdf" }
            ]
          },
          {
            label: "1.5",
            theme: "Control box I",
            lessons: [
              "The PufferFish practice board — earn a clean joint first",
              "Start the TriggerFish REV 4 control-box build, stage by stage",
              "Meter-check each stage as you go — continuity good, no shorts"
            ],
            resources: [
              { label: "Class 1.5 slide deck (view)",          url: "Classes/Phase%201/1.5%20Control%20Box%20I%20-%20Slides.pdf" },
              { label: "Class 1.5 slides (PowerPoint)",        url: "Classes/Phase%201/1.5%20Control%20Box%20I%20-%20Slides.pptx" },
              { label: "Class 1.5 prep sheet (PDF)",           url: "Classes/Phase%201/1.5%20Control%20Box%20I%20-%20Prep%20Sheet.pdf" },
              { label: "Class 1.5 instructor notes (PDF)",     url: "Classes/Phase%201/1.5%20Control%20Box%20I%20-%20Instructor%20Notes.pdf" }
            ]
          },
          {
            label: "1.6",
            theme: "Control box II",
            lessons: [
              "Finish the control-box wiring",
              "Build the ROV's power wire; connect the tether",
              "Fuse the circuit to its full-load amps",
              "Meter-check every stage before first power-up"
            ],
            resources: [
              { label: "Class 1.6 slide deck (view)",          url: "Classes/Phase%201/1.6%20Control%20Box%20II%20-%20Slides.pdf" },
              { label: "Class 1.6 slides (PowerPoint)",        url: "Classes/Phase%201/1.6%20Control%20Box%20II%20-%20Slides.pptx" },
              { label: "Class 1.6 prep sheet (PDF)",           url: "Classes/Phase%201/1.6%20Control%20Box%20II%20-%20Prep%20Sheet.pdf" },
              { label: "Class 1.6 instructor notes (PDF)",     url: "Classes/Phase%201/1.6%20Control%20Box%20II%20-%20Instructor%20Notes.pdf" }
            ]
          },
          {
            label: "1.7",
            theme: "Capsule build & first splash",
            lessons: [
              "Build the capsules for real — PVC, end caps, O-rings, epoxy",
              "First poolside safety brief — lifeguard, buddy system, dry hands",
              "Every kid in the water — comfort and familiarity first",
              "Capsule drop #1 — open it, check the towel, log the result"
            ],
            resources: [
              { label: "Class 1.7 slide deck (view)",          url: "Classes/Phase%201/1.7%20Capsule%20Build%20%26%20First%20Splash%20-%20Slides.pdf" },
              { label: "Class 1.7 slides (PowerPoint)",        url: "Classes/Phase%201/1.7%20Capsule%20Build%20%26%20First%20Splash%20-%20Slides.pptx" },
              { label: "Class 1.7 prep sheet (PDF)",           url: "Classes/Phase%201/1.7%20Capsule%20Build%20%26%20First%20Splash%20-%20Prep%20Sheet.pdf" },
              { label: "Class 1.7 instructor notes (PDF)",     url: "Classes/Phase%201/1.7%20Capsule%20Build%20%26%20First%20Splash%20-%20Instructor%20Notes.pdf" }
            ]
          },
          {
            label: "1.8",
            theme: "Build & iterate I",
            lessons: [
              "Assemble the Triggerfish frame, thrusters, and tether — the first full build",
              "Poolside safety, tether handling, and deck discipline"
            ]
          },
          {
            label: "1.9",
            theme: "Build & iterate II",
            lessons: [
              "Pool operations — flying the Triggerfish on the tether",
              "Capsule dive #2 — diagnose every leak to a cause, then re-seal",
              "Notebook: what leaked, why, and the fix that was tried"
            ]
          },
          {
            label: "1.10",
            theme: "Pilot & validate I",
            lessons: [
              "Tuning buoyancy and trim",
              "Every team member pilots the Triggerfish"
            ]
          },
          {
            label: "1.11",
            theme: "Pilot & validate II",
            lessons: [
              "Capsule dive #3 — the gate is three consecutive dry dives",
              "Basic electrical troubleshooting; tracing voltage through the ROV",
              "First SID exposure — the TriggerFish System Integration Diagram"
            ]
          },
          {
            label: "1.12",
            theme: "Showcase & launch Phase 2",
            lessons: [
              "The final Triggerfish demonstration for parents, stakeholders, and sponsors",
              "Role retrospective — reviewing the notebook, outreach, and photo logs",
              "Previewing Phase 2 — sub-team mini-projects and the float v1",
              "Thank-yous to every host, donor, and volunteer — logged as outreach"
            ]
          }
        ]
      },

      {
        name:    "Phase 2 — Capability",
        dates:   "August – mid-October 2026 · 10 weeks",
        status:  "upcoming",
        summary: "School's back. A steady weekly cadence, and each sub-team takes on a " +
                 "mini-project mapped to a real RANGER skill. The prototypes are " +
                 "throwaway — the learning is the deliverable.",
        weeks: [
          {
            label: "Cadence",
            theme: "Settle into the season",
            lessons: [
              "Setting a weekly cadence — one weeknight plus one weekend block",
              "Each sub-team chooses a mini-project mapped to a real RANGER skill",
              "Community outreach continues"
            ]
          },
          {
            label: "Mechanical",
            theme: "Design and 3D-print a gripper",
            lessons: [
              "Designing a working gripper in CAD",
              "3D-printing the parts and testing the mechanism"
            ]
          },
          {
            label: "Electrical",
            theme: "Build a topside control box",
            lessons: [
              "Building a fused topside control box",
              "Making proper, reliable wire terminations"
            ]
          },
          {
            label: "Software",
            theme: "Computer vision",
            lessons: [
              "Writing a Python program that detects and counts objects in a webcam feed",
              "Working with OpenCV on a USB camera"
            ]
          },
          {
            label: "Float",
            theme: "Build float v1",
            lessons: [
              "Building a v1 vertical profiler with a syringe buoyancy engine",
              "Reaching 2.5 m depth and transmitting the reading",
              "Building on a NiMH battery — the chemistry the rules require (alkaline and lithium-polymer are not permitted)"
            ]
          },
          {
            label: "CAD",
            theme: "CAD & photogrammetry for everyone",
            lessons: [
              "Completing the Onshape learning path",
              "Capturing a household object with photogrammetry"
            ],
            resources: [
              { label: "Onshape", url: "https://www.onshape.com" }
            ]
          }
        ]
      },

      {
        name:    "Phase 3 — Design",
        dates:   "Mid-October 2026 – mid-January 2027 · 12 weeks",
        status:  "upcoming",
        summary: "The 2027 manual drops in November. The team decomposes the missions, " +
                 "runs trade studies, locks the CAD, and orders the competition vehicle " +
                 "before the holiday break.",
        weeks: [
          {
            label: "Manual",
            theme: "Read and decompose the 2027 manual",
            lessons: [
              "Within 48 hours of release, the full team reads the manual together",
              "A two-week decomposition — every task broken into requirements, scoring, and constraints"
            ]
          },
          {
            label: "Trade studies",
            theme: "Trade studies & design decisions",
            lessons: [
              "Trade studies on frame architecture, payload tools, cameras, and the float comms protocol",
              "Every decision earns a written rationale in the project notebook — these become the technical documentation in March"
            ]
          },
          {
            label: "CAD lock",
            theme: "Lock the design",
            lessons: [
              "CAD locked by mid-December",
              "Long-lead parts ordered before the holiday break — Blue Robotics lead times stretch from February onward"
            ]
          },
          {
            label: "Vehicle",
            theme: "Choose the competition vehicle",
            lessons: [
              "The trade studies conclude in the team's own vehicle decisions — the budget funds the default candidates; the students confirm or amend them",
              "Default candidates: six Blue Robotics T200 thrusters, a pre-terminated tether, a sealed enclosure, an aluminum T-slot frame, a regulated topside supply",
              "Designing to the weight budget — under 15 kg in air earns the +10-point tier",
              "A go / no-go on the thrusters in the fall — the full T200 set if funding is in hand, bilge-pump conversions if not",
              "Standing up the topside bench replica in December, so software develops before the build begins"
            ]
          }
        ]
      },

      {
        name:    "Phase 4 — Build",
        dates:   "Mid-January – February 2027 · 6 weeks",
        status:  "upcoming",
        summary: "Construction. Frame, electronics, tether, float, and manipulator come " +
                 "together — and the team plans for two weeks of “it doesn't work” " +
                 "before it works.",
        weeks: [
          {
            label: "Construction",
            theme: "Build the competition vehicle",
            lessons: [
              "Building the tether, topside control box, and ROV frame",
              "Integrating the electronics",
              "Building the float and the pneumatic manipulator"
            ]
          },
          {
            label: "Bench",
            theme: "Software on the bench replica",
            lessons: [
              "Software develops in parallel on the December bench replica while the real vehicle stays safe",
              "The replica doubles as the demonstration rig whenever the ROV is in pieces"
            ]
          },
          {
            label: "Milestones",
            theme: "Hit the build milestones",
            lessons: [
              "Bare frame wet by the end of January",
              "Electronics integrated by mid-February",
              "First full-system test by the end of February",
              "Planning for two weeks of “it doesn't work” before it works"
            ]
          },
          {
            label: "Safety",
            theme: "Start the safety and Q&A tracks",
            lessons: [
              "Beginning the fluid-power quiz",
              "Beginning the safety pre-inspection tracking",
              "Weekly mock Q&A begins in January — one mentor plus one outside adult per session"
            ]
          }
        ]
      },

      {
        name:    "Phase 5 — Test & Document",
        dates:   "March 2027 · 4 weeks",
        status:  "upcoming",
        summary: "Weekly full-mission rehearsals, locked SIDs, the JSEA, the technical " +
                 "documentation, and the first mock engineering presentations.",
        weeks: [
          {
            label: "Rehearsals",
            theme: "Full-mission rehearsals",
            lessons: [
              "Full mission rehearsals at the deep-water pool every weekend",
              "Timing each task — identify what breaks, then fix it"
            ]
          },
          {
            label: "Documents",
            theme: "Lock the documentation",
            lessons: [
              "Locking the SIDs — electrical, fluid power, and the non-ROV device",
              "Writing the JSEA, focused on poolside operations",
              "Drafting the technical documentation — student-written, with any AI assistance disclosed as the rules require"
            ]
          },
          {
            label: "Presentation",
            theme: "Prepare the engineering presentation",
            lessons: [
              "Weekly mock engineering presentations with an outside adult acting as judge",
              "Practicing the live, oral presentation — no slide deck is permitted"
            ]
          },
          {
            label: "Marketing",
            theme: "Build the marketing display",
            lessons: [
              "Preparing the marketing display, including the digital copy now required"
            ]
          }
        ]
      },

      {
        name:    "Phase 6 — Polish & Compete",
        dates:   "April 2027 · through the regional",
        status:  "upcoming",
        summary: "Documentation submitted, the marketing display printed, the " +
                 "presentation rehearsed, and the trailer packed for our 2027 regional.",
        weeks: [
          {
            label: "Submit",
            theme: "Submit the documentation",
            lessons: [
              "Documentation submission deadlines hit in early April — confirm the exact dates once the regional is assigned",
              "Confirm regional registration is complete (registration opens mid-February)"
            ]
          },
          {
            label: "Display",
            theme: "Print the marketing display",
            lessons: [
              "Printing the marketing display at 36 × 48 inches",
              "Preparing handouts for the event"
            ]
          },
          {
            label: "Rehearse",
            theme: "Rehearse the presentation",
            lessons: [
              "At least five engineering-presentation rehearsals",
              "Continuing the weekly mock Q&A that began in January"
            ]
          },
          {
            label: "Compete",
            theme: "Travel to Competition",
            lessons: [
              "Packing the trailer",
              "Driving to our 2027 MATE ROV regional, late April 2027"
            ]
          }
        ]
      }

    ],

    /* ---- 2b. SEASON PLAN — a link to the full plan PDF ----
       Shows one elegant link card at the top of the Curriculum section.
       • pdf — the plan file; it sits next to index.html, keep it there.
       • Leave pdf as "" to hide the card. */
    roadmap: {
      title: "The 2026–2027 Season Plan",
      blurb: "Twelve months, six phases, one regional — the full plan, from the first soldering iron to the competition.",
      pdf:   "RANGER_2027_Plan.pdf"
    },

    /* ---- 3. CALENDAR — dates written as "YYYY-MM-DD" ---- */
    calendar: [
      // Weekly Phase 1 meetings — 3 PM Sundays at Mr. Holcombe's house.
      // Each Class row has a deep link to the matching curriculum week
      // (#week-1-2 → Class 1.2).
      { date: "2026-06-14", title: "Summer Learning and Season Interest Kickoff",  type: "Milestone", location: "Say Watt Robotics Headquarters" },
      { date: "2026-06-21", title: "Class 1.2 — Soldering Bootcamp",               type: "Class",     location: "3 PM  ·  Mr. Holcombe's house",  url: "#week-1-2" },
      { date: "2026-06-28", title: "Class 1.3 — Kit Unboxing & First Electronics", type: "Class",     location: "3 PM  ·  Mr. Holcombe's house",  url: "#week-1-3" },
      { date: "2026-07-05", title: "Class 1.4 — Electronics Workshop",             type: "Class",     location: "3 PM  ·  Mr. Holcombe's house",  url: "#week-1-4" },
      { date: "2026-07-12", title: "Class 1.5 — Control Box I",                    type: "Class",     location: "3 PM  ·  Mr. Holcombe's house",  url: "#week-1-5" },
      { date: "2026-07-19", title: "Class 1.6 — Control Box II",                   type: "Class",     location: "3 PM  ·  Mr. Holcombe's house",  url: "#week-1-6" },
      { date: "2026-07-26", title: "Class 1.7 — Capsule Build & First Splash",     type: "Class",     location: "3 PM  ·  Mr. Holcombe's house",  url: "#week-1-7" },
      { date: "2026-08-09", title: "Class 1.8 — Build & Iterate I",                type: "Class",     location: "3 PM  ·  Mr. Holcombe's house",  url: "#week-1-8" },
      { date: "2026-08-16", title: "Class 1.9 — Build & Iterate II",               type: "Class",     location: "3 PM  ·  Mr. Holcombe's house",  url: "#week-1-9" },
      { date: "2026-11-01", title: "2027 competition manual drops — full-team read-through within 48 hours", type: "Milestone", location: "materovcompetition.org", url: "https://materovcompetition.org" },
      { date: "2026-12-14", title: "CAD locked — long-lead parts ordered before the holiday break", type: "Milestone", location: "Team workspace" },
      { date: "2027-02-15", title: "Regional registration opens — we register this week", type: "Milestone", location: "2027 MATE ROV regional (assignment TBD)" },
      { date: "2027-04-05", title: "Documentation submission deadline — confirm exact date once regional is assigned", type: "Deadline", location: "2027 MATE ROV regional (assignment TBD)" },
      { date: "2027-04-23", title: "2027 MATE ROV regional competition", type: "Competition", location: "Regional and dates TBD" }
    ],

    /* ---- 4. RESOURCES — grouped links and documents ---- */
    resources: [
      {
        category: "Competition",
        items: [
          { title: "MATE ROV Competition site", description: "Official rules, news, and forum",
            url: "https://materovcompetition.org" },
          { title: "MATE ROV regionals (all)", description: "Where we'll compete — regional assignment finalized at registration",
            url: "https://materovcompetition.org/regionals" },
          { title: "Safety inspection tutorial", description: "What inspectors check before the pool",
            url: "https://materovcompetition.org/safety" }
        ]
      },
      {
        category: "Team Documents",
        items: [
          { title: "Team Google Drive", description: "Project notebook, photo log, parts list, every working file",
            url: "https://drive.google.com/drive/folders/1MUgbtFhBYDasChrol9BsCRQBBEiibHU0" },
          { title: "Bill of Materials (view PDF)", description: "Current parts list, tier-by-tier, with funding status",
            url: "Team_Files/Bill%20of%20Materials.pdf" },
          { title: "Bill of Materials (download Excel)", description: "Editable workbook — formulas roll up to the season meter",
            url: "Team_Files/Bill%20of%20Materials.xlsx" },
          { title: "Pool-Test Log (view PDF)", description: "Template — one row per pool session, plus pre/post checklist",
            url: "Team_Files/Pool-Test%20Log.pdf" },
          { title: "Pool-Test Log (download Excel)", description: "Editable template — fill in during the session",
            url: "Team_Files/Pool-Test%20Log.xlsx" },
          { title: "Photo Release Form (PDF)", description: "Required from every parent before a student appears in team photos",
            url: "Team_Files/Photo%20Release%20Form.pdf" }
        ]
      },
      {
        category: "Build References",
        items: [
          { title: "TriggerFish ROV Guide", description: "MATE's official build curriculum for our starter ROV — presentations, activities, and materials",
            url: "https://materovcompetition.org/rov-kits/triggerfish-rov-guide" },
          { title: "Blue Robotics", description: "Thrusters, enclosures, penetrators",
            url: "https://bluerobotics.com" },
          { title: "Onshape", description: "Free browser-based CAD",
            url: "https://www.onshape.com" },
          { title: "Soldering guide", description: "Adafruit's beginner walkthrough",
            url: "https://learn.adafruit.com/adafruit-guide-excellent-soldering" },
		  { title: "rovAR Simulator", description: "Interactive AR Underwater ROV Simulator",
		    url: "https://ncatech.org/rovar/#Educator" }
        ]
      }
    ],

    /* ---- 5. TEAM ROSTER ----
       MATE runs the competition like a company: every student holds a
       real title with real duties. Each card shows the role and a
       one-line summary; on the website, clicking a card opens it to
       reveal the full duty list.

       Elected at Class 1.9 on 16 August 2026. The three executive
       officers were seated first from the students' stated position
       preferences; the executives then assigned the lead roles. Edit a
       name, role, detail, or duty list freely as the season develops. */
    roster: [
      {
        name: "Trenton", role: "CEO",
        detail: "Schedule, judges, and the safety briefing",
        duties: [
          "Owns the team's schedule and meeting agendas, and keeps every sub-team on track to its deadlines.",
          "Is the team's main point of contact with the judges, competition officials, and the regional coordinator.",
          "Leads the safety briefing at the start of every pool session and competition run.",
          "Runs team meetings, assigns action items, and follows up to make sure they get done.",
          "Keeps the whole team pointed at the season's milestones — and steps in when a sub-team falls behind.",
          "Helps lead the engineering presentation and hands each question to the right teammate.",
          "Builds team culture so every member has a real job and a voice. (The CEO does not pilot — running the company is a full job.)"
        ]
      },
      {
        name: "Maddox", role: "CFO",
        detail: "Budget, bill of materials, cost report, and the engineering notebook",
        duties: [
          "Maintains the team budget and tracks every dollar spent against it.",
          "Keeps the Bill of Materials — the master list of every part — updated weekly, not the night before a deadline.",
          "Collects and files every invoice and receipt.",
          "Writes the cost report that goes into the technical documentation and is scored by the judges.",
          "Owns the engineering notebook — the formal record of designs, decisions, build logs, and trade studies that the judges read at competition.",
          "Warns the team before a purchase pushes the build over budget, and asks 'what does this trade off?'",
          "Works with the CEO and mentors to track sponsors and fundraising.",
          "Reports the financial picture to the team so spending decisions are made with eyes open."
        ]
      },
      {
        name: "Annabelle", role: "COO",
        detail: "Day-to-day operations, the integrated master schedule, and the workspace",
        duties: [
          "Owns the integrated master schedule — the one calendar that shows what every sub-team owes, and when.",
          "Turns the CEO's plan into the week's actual work: who is doing what this Sunday, and what they need to have on the table when they arrive.",
          "Runs the integrated product team meetings so the leads talk to each other instead of building in parallel and colliding later.",
          "Tracks action items to closure and surfaces the ones that are slipping before they become a deadline problem.",
          "Owns logistics — workspace setup, tool and part availability, transport to pool sessions, and the pack-out list.",
          "Keeps the leads unblocked: when two sub-teams need the same part, the same bench, or the same afternoon, the COO resolves it.",
          "Is the CEO's backup for running a meeting or a competition day."
        ]
      },
      {
        name: "Isaac", role: "CTO / Chief Engineer",
        detail: "Technical authority across the vehicle — the design integrates or it doesn't ship",
        duties: [
          "Holds technical authority over the whole vehicle: how the mechanical, electrical, software, and payload pieces fit together as one system.",
          "Runs the design reviews and makes the call when two sub-teams want incompatible things.",
          "Owns the system-level requirements and makes sure every sub-team's design traces back to a mission task or a rule.",
          "Reviews the System Interconnection Diagram, the trade studies, and the technical documentation for engineering soundness before they go to the judges.",
          "Sets the engineering standards the team builds to — how a joint is made, how a change is documented, what 'done' means.",
          "Works with the COO to sequence technical work so integration is not left until the last month.",
          "Leads the technical half of the engineering presentation and can defend any design decision to a judge."
        ]
      },
      {
        name: "Adrian", role: "Mechanical Lead",
        detail: "Frame, structure, and how it all mounts together",
        duties: [
          "Designs the ROV frame and leads its construction.",
          "Owns the structural layout — where every component mounts, and whether the frame survives handling, transport, and the water.",
          "Runs trade studies on frame material and geometry, and records the reasoning in the engineering notebook.",
          "Leads the CAD work for the mechanical design.",
          "Makes sure the build passes safety inspection — no sharp edges, shrouded propellers, proper strain relief.",
          "Coordinates with Propulsion, Buoyancy, Payload, and Electrical so everything physically fits and balances.",
          "Owns the fabrication plan: what gets cut, drilled, and assembled in what order."
        ]
      },
      {
        name: "Sam", role: "Propulsion Lead",
        detail: "Thrusters, thrust vectors, and how the vehicle moves",
        duties: [
          "Owns the thruster selection and the thrust-vector layout — how many motors, pointed which way, and why.",
          "Runs the trade studies on motor placement against measured handling, not against a sketch.",
          "Characterizes thrust and current draw for each motor so the electrical team can size the fuse and the software team can size the mixing.",
          "Diagnoses propulsion faults to a cause — a motor that runs slow, runs one direction, or doesn't pull its share.",
          "Owns propeller guards and shrouding for safety inspection.",
          "Works with the Pilot Station lead so the control mapping matches how the vehicle actually moves.",
          "Documents the propulsion design and its rationale for the technical documentation."
        ]
      },
      {
        name: "Eli", role: "Payload / Manipulator Lead",
        detail: "Grippers, tools, and everything the ROV carries to do a job",
        duties: [
          "Designs and builds the manipulator and any mission-specific tools — grippers, hooks, cutters, collection devices.",
          "Reads the mission tasks closely and turns them into tool requirements: what has to be grabbed, moved, measured, or retrieved.",
          "Prototypes and tests each tool against a mock-up of the actual mission prop before it goes near the pool.",
          "Owns payload mounting and the mass and drag budget the payload costs the vehicle.",
          "Works with Propulsion and Buoyancy so a loaded ROV still flies and still trims.",
          "Makes sure every tool passes safety inspection — no pinch hazards, no unshielded sharp edges.",
          "Documents the payload design and its mission rationale."
        ]
      },
      {
        name: "Evan", role: "Buoyancy / Stability Control Lead",
        detail: "Trim, ballast, and keeping the vehicle level",
        duties: [
          "Owns buoyancy and trim — making the vehicle sit level and neutral in the water.",
          "Designs a tunable buoyancy system: a way to add and remove trim, not a fixed block of foam.",
          "Owns the flotation mounting so nothing comes loose in the water.",
          "Keeps center of mass below center of buoyancy so the vehicle self-rights, and verifies it after every configuration change.",
          "Re-trims the vehicle whenever payload, batteries, or hardware move, and logs the new configuration.",
          "Runs the trim checks poolside before each run and records the result in the Pool-Test Log.",
          "Works with Mechanical and Payload, because every gram they add is a trim problem."
        ]
      },
      {
        name: "Rebecca", role: "Electrical / Power Lead",
        detail: "Power system, SID, and fuse selection",
        duties: [
          "Designs the power system — the path from the topside supply, through the fuse, to every device.",
          "Draws the System Interconnection Diagram (SID) using proper, standard electrical symbols.",
          "Selects the main fuse from measured full-load-amp values and documents the choice against the rules.",
          "Wires and tests the motor controllers and motor connections.",
          "Owns clean, reliable wiring and solder joints — no 'rat's nest,' with strain relief at every termination.",
          "Makes sure the electrical build passes safety inspection — fuse placement, correct fuse type, waterproofed motors.",
          "Meters faults to a cause instead of guessing, and records the measurements in the engineering notebook."
        ]
      },
      {
        name: "Rhylan", role: "Sensor Lead",
        detail: "Depth, cameras, and everything the vehicle measures",
        duties: [
          "Owns the sensor suite — depth, temperature, cameras, and any mission-specific instrument.",
          "Runs the trade studies on each sensor: analog versus digital, resolution, cost, and how it interfaces to the microcontroller.",
          "Calibrates every sensor and knows how accurate each reading actually is.",
          "Owns camera placement and the field of view the pilot flies on.",
          "Waterproofs sensor housings and penetrators, and verifies them before every pool session.",
          "Works with Software/Telemetry so readings reach the surface in a form the team can use.",
          "Documents the sensor design and calibration for the technical documentation."
        ]
      },
      {
        name: "Liam", role: "Tether Lead",
        detail: "The tether, its management, and the strain relief at both ends",
        duties: [
          "Owns the tether build — conductors, waterproofing, penetrators, and strain relief at both ends.",
          "Manages the tether during every run: feeding slack, taking it up, and keeping it clear of obstacles and propellers.",
          "Calls out obstructions, distances, and hazards to the pilot in real time.",
          "Inspects the tether and its strain relief before and after every session for wear or damage.",
          "Keeps the tether properly protected with braided sleeving or spiral wrap — never tape as the main method.",
          "Measures and accounts for voltage drop down the tether so the electrical team can design around it.",
          "Helps deploy and recover the ROV safely at poolside, and practices the run choreography with the pilot."
        ]
      },
      {
        name: "Tyler", role: "Pilot Station / Control Lead",
        detail: "The control box, the operator interface, and flying the vehicle",
        duties: [
          "Owns the pilot station — the control box, the joysticks, the displays, and how the whole thing sets up poolside.",
          "Designs the operator interface so the pilot doesn't have to fight it: control mapping, labeling, and feedback that match how the vehicle moves.",
          "Operates the ROV during mission runs and pool rehearsals, and logs serious water time.",
          "Learns each mission task cold, and the most efficient order to attempt them in.",
          "Works in constant communication with the Tether Lead during every run.",
          "Gives the engineers honest feedback after each test: what handled well, what to change.",
          "Stays calm and focused under competition lights — the pilot should be the steadiest teammate, not the loudest."
        ]
      },
      {
        name: "Oliver", role: "Software / Telemetry Lead",
        detail: "Control software, the GUI, video, and the data that comes back up",
        duties: [
          "Builds and maintains the control software — the loop from the gamepad through the microcontroller to the thrusters.",
          "Owns the graphical user interface the pilot and crew actually look at during a run.",
          "Sets up the video streaming and keeps the camera delay low, testing it regularly.",
          "Handles telemetry — depth, sensor data, and the profiling float's transmitted readings.",
          "Writes any computer-vision code for mission tasks such as detecting, counting, and measuring objects.",
          "Keeps the code in version control on the team GitHub with clean, student-pushed commits.",
          "Documents any AI tools used, as the rules require, and can explain every part of the code to a judge."
        ]
      },
      {
        name: "Frankie", role: "Test & Quality Lead / Safety & Compliance Lead",
        detail: "The JSEA, the safety inspection, and proving the thing actually works",
        duties: [
          "Owns the Job Safety Analysis (JSEA) and keeps it current as the build changes.",
          "Runs the pre-splash safety and waterproofing checks, and has the authority to stop a launch.",
          "Owns the Pool-Test Log — every session logged, pass or fail, with the configuration that was in the water.",
          "Writes and runs the test plans that prove each subsystem works before it gets integrated.",
          "Prepares the vehicle for the competition safety inspection and knows every rule it will be checked against.",
          "Tracks every open defect to closure so nothing quietly stays broken.",
          "Enforces the standing safety rules at the bench and poolside, for everybody, including the leads."
        ]
      },
      {
        name: "Lillian", role: "Marketing / Communications / Public Outreach Lead",
        detail: "The team's story, the marketing display, and the community",
        duties: [
          "Owns the team's public story — how Say Watt Robotics is presented to sponsors, the community, and the judges.",
          "Builds the marketing display that is scored at competition.",
          "Runs outreach: school visits, community events, and demonstrations that get other kids interested.",
          "Keeps the website's Field Log and photo record current so the season is documented as it happens, not reconstructed later.",
          "Writes the sponsor thank-yous and keeps sponsors updated on what their support built.",
          "Manages photo consent, and makes sure no student appears in public material without a release on file.",
          "Works with the CFO on the fundraising ask and the materials behind it."
        ]
      },
      {
        name: "Luke", role: "Document Manager Lead",
        detail: "The technical documentation, version control, and where everything lives",
        duties: [
          "Owns the technical documentation package that goes to the judges — structure, deadlines, and final assembly.",
          "Maintains the document control system: GitHub for code, Google Drive for everything else, one current version of each file.",
          "Enforces naming and versioning so nobody works from a stale copy.",
          "Collects each lead's written contribution on schedule instead of the week of the deadline.",
          "Proofreads and formats the documentation for consistency before submission.",
          "Keeps the engineering notebook complete alongside the CFO, and makes sure decisions get written down when they are made.",
          "Archives every trade study, test result, and design revision so the team can show its reasoning."
        ]
      },
      {
        name: "Carter", role: "Strategic Lead",
        detail: "Mission strategy, run order, and where the points actually are",
        duties: [
          "Studies the mission tasks and the scoring rubric closely, and knows where the points actually are.",
          "Builds the run plan: which tasks to attempt, in what order, and what to skip when the clock is short.",
          "Runs the time trials so the plan is based on how long tasks really take, not how long the team hopes they take.",
          "Identifies which mission tasks need a dedicated tool and gets that requirement to the Payload lead early.",
          "Plans the contingencies — what the team does when a task fails or a system goes down mid-run.",
          "Works with the CEO and CTO to make sure the build schedule serves the scoring strategy.",
          "Debriefs every practice run against the plan and adjusts."
        ]
      }
    ],

    /* ---- 5d. MEETING NOTES — the field log ----
       The Notetaker writes this each week, in the kids' voice. Renders
       as a chronological feed in the Field Log section of the page and
       links from the matching curriculum week's resources. Set
       photoConsentPending: true to hide the photo gallery for any
       entry until every kid in the photos has a release form on file. */
    meetingNotes: [
      {
        week:  "2.12",
        date:  "Sunday, December 13, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "The Float Gets Its Nervous System — A Finished Sensor Board, a Stepper Board in Progress, and an End Cap That Fits",

        heroPhoto: {
          src:     "assets/meetings/2.12/00-hero-buoyancy-engine-on-the-bench.jpg",
          alt:     "The Say Watt Robotics profiler's buoyancy engine on a table: syringes held in a 3D-printed frame with a stepper motor below and a lead screw on top, with wires running off the bench.",
          caption: "The profiler's buoyancy engine on the bench: syringes in a 3D-printed frame, with the stepper motor below and the lead screw on top.",
          requiresConsent: false
        },

        recap:
          "Ten of us at 2.12 — Maddox, Liam, Tyler, Evan, Rebecca, Adrian, Trenton, Sam, Isaac, and Rhylan " +
          "— from 3:00 to 5:00, and the float's electronics took a big step from breadboard to permanent. " +
          "Electrical finished the sensor perfboard: the pressure, temperature, and light sensors on one " +
          "board, with a 12-volt input, a 12-to-5-volt buck converter, and the data lines — SDA and SCL, a " +
          "OneWire line, and signal pins — running back to the ESP32. The SD card reader still has to go " +
          "on. Work also started on a second board for the stepper motor: 12 volts in to run the driver " +
          "and the motor, 3.3-volt logic from the ESP32, and the driver and its coil connections soldered " +
          "down and wired toward the terminal blocks. On the mechanical side, the end cap has a winner: the " +
          "team sanded the inside edge of the PVC to guide the cap in and is using the version with a " +
          "91.5 mm gland and a 6.5 mm gland height. More electronics-holder designs went into CAD, and the " +
          "battery will get its own holder below the electronics, which avoids problems printing one big " +
          "part. Software finished troubleshooting the first profiler code and revised it so the next step " +
          "should be tuning. And last week's ROV design document was shared with the project leads to help " +
          "each of them think through what their part of the ROV needs to be competitive.",

        byNumbers: [
          { value: "10",   label: "students at the session" },
          { value: "3",    label: "sensors on the finished perfboard — pressure, temperature, light" },
          { value: "91.5", label: "mm gland on the end cap the team chose" },
          { value: "2",    label: "perfboards — sensors done, stepper motor in progress" }
        ],

        decisions: [
          "The profiler uses the end cap with a 91.5 mm gland and a 6.5 mm gland height, with the inside edge of the PVC sanded to guide it in.",
          "The battery gets its own holder below the electronics holder, to avoid problems with 3D printing.",
          "The stepper motor gets its own perfboard: 12 V to the driver and motor, 3.3 V logic from the ESP32."
        ],

        actionItems: [
          { item: "Look over the new profiler code", owner: "Software group", due: "by 2.13" }
        ],

        learned: [
          "One board, many signals. The sensor board shares its power and two kinds of data line — SDA/SCL and a OneWire line — so three sensors need only a handful of wires back to the ESP32.",
          "Keep power and logic straight. The stepper board runs the motor on 12 volts but talks to the ESP32 at 3.3 volts; mixing those up is how parts get burned out.",
          "Sometimes the fix is sandpaper. A sanded lead-in on the inside of the pipe helps the end cap and its O-ring slide in without catching.",
          "Design for the printer. Splitting the battery into its own holder keeps each printed part simple enough to print well.",
          "Debug first, then tune. With the first profiler code troubleshot, the next job is adjusting numbers instead of hunting bugs."
        ],

        studentOutcomes: [
          "Completed the float's sensor perfboard with pressure, temperature, and light sensors and a 12-to-5-volt buck converter.",
          "Soldered the stepper motor driver and its coil connections onto a second perfboard.",
          "Sanded a lead-in on the PVC and chose the 91.5 mm gland end cap.",
          "Designed electronics-holder options in CAD and split the battery into its own holder.",
          "Finished troubleshooting the first profiler code."
        ],

        nextWeek:
          "Wire the SD card reader onto the sensor board, finish the stepper motor board, review the " +
          "revised profiler code, and start tuning it. On the ROV, the research keeps going in the areas " +
          "still open: cameras and processing; power, tether, and topside; software; and budget and schedule.",

        photos: [
          { src: "assets/meetings/2.12/01-electronics-holder-in-onshape.jpg", caption: "An electronics holder design in Onshape, one of this week's round of holder sketches." },
          { src: "assets/meetings/2.12/02-sensor-perfboard-and-esp32.jpg", caption: "The sensor perfboard wired to the ESP32: pressure, temperature, and light sensors, a 12-to-5-volt buck converter, and the data lines back to the board." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.12/meeting-note.pdf"
      },
      {
        week:  "2.11",
        date:  "Sunday, December 6, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "Where Are the Points? — Mapping the 2027 Manual Before Building the ROV",

        recap:
          "Five of us at 2.11 — Maddox, Liam, Tyler, Evan, and Rebecca — from 3:00 to 5:00. With the full " +
          "2027 manual out, the focus turned from the float to the ROV itself, and to the question every " +
          "first-year team has to answer: where are the points, and which ones can we realistically get? " +
          "Working from a starting-point design document, the team mapped the manual into tiers. “Task 0” " +
          "is the size and weight spec: 60 points for an ROV under 100 cm total and under 6 kg. After that " +
          "come three tiers worth about 225 more: mostly software and camera work (90), single-gripper " +
          "grab-and-carry tasks (55), and precise insertions (about 80). About 50 points of tasks went on " +
          "the “probably too hard for year one” list. For propulsion, three six-thruster layouts were " +
          "compared under MATE's 25-amp limit. Six TD1.2 thrusters (about $413) came out ahead of a hybrid " +
          "with two T200s, which costs about twice as much and buys the pilot only about 45 seconds of " +
          "extra working time per run, so the vertical mounts will be built to fit T200s later. Staying " +
          "inside the size and weight limits points to a compact frame, about 38 × 30 × 28 cm and 1.2 kg or " +
          "less, with HDPE side plates, 3D-printed brackets, and a 3-inch center enclosure, proven first " +
          "with a full-size cardboard mock-up. For tools, one gripper that closes on 8–28 mm round handles " +
          "covers about 115 points, with a printed hook and a seedling comb for the rest. Cheap gripper " +
          "candidates will be tested on a “prop zoo” of practice handles, and those results become the " +
          "manipulator trade study. On the float, software started on the stepper motor's PID control and " +
          "the mission sequence.",

        byNumbers: [
          { value: "5",   label: "students at the session" },
          { value: "60",  label: "points for hitting the size and weight spec — “Task 0”" },
          { value: "6",   label: "TD1.2 thrusters, picked over a pricier hybrid" },
          { value: "115", label: "points (about) within reach of one gripper for 8–28 mm handles" }
        ],

        decisions: [
          "The size and weight bonus is a design requirement: under 100 cm total and under 6 kg, with every tool on board.",
          "Propulsion: six TD1.2 thrusters, with the vertical mounts built to fit T200s for a later upgrade.",
          "Frame direction: compact, about 38 × 30 × 28 cm and 1.2 kg or less, with HDPE side plates, printed brackets, and a 3-inch center enclosure, proven first in cardboard.",
          "Tools: one gripper for 8–28 mm round handles, plus a printed hook and a seedling comb, chosen by testing on a “prop zoo” of practice handles.",
          "About 50 points of tasks are set aside as too hard for a first-year team."
        ],

        actionItems: [
          { item: "Research cameras and processing for the ROV",                        owner: "Mechanical group", due: "by 2.12" },
          { item: "Research power, tether, and topside",                                owner: "Mechanical group", due: "by 2.12" },
          { item: "Research the ROV software",                                          owner: "Mechanical group", due: "by 2.12" },
          { item: "Research the budget and schedule",                                   owner: "Mechanical group", due: "by 2.12" },
          { item: "Proofread the profiler test code so its values match the hardware",  owner: "Software group",   due: "by 2.12" }
        ],

        learned: [
          "Find the points before you build. Breaking the manual into tiers shows where a first-year team's time pays off — and 60 points come just from building small and light.",
          "Small and light is a requirement, not a hope. Every subsystem has to fit inside the 100 cm and 6 kg budget from day one, and anything that sticks out counts toward the size measurement.",
          "Faster isn't always better value. The pricier thruster mix bought the pilot only about 45 seconds a run. Working time, not top speed, decides how many tasks get done.",
          "Start from what you're grabbing. Most props share a few handle shapes, so one gripper sized for 8–28 mm round handles covers most of the targeted points.",
          "Test cheap before buying expensive. A “prop zoo” of practice handles turns gripper choices into timed data — the kind of evidence a trade study needs.",
          "Cardboard first. A full-size mock-up proves the parts fit before anyone cuts plastic."
        ],

        studentOutcomes: [
          "Mapped the 2027 manual's points into tiers and identified a target set for a first-year team.",
          "Compared three six-thruster layouts against MATE's 25-amp limit.",
          "Set size and weight targets for the ROV frame.",
          "Defined a gripper test plan around the props' handle sizes.",
          "Started the stepper motor PID and mission code for the float."
        ],

        nextWeek:
          "Keep the research going in the areas still open — cameras and processing; power, tether, and " +
          "topside; software; and budget and schedule — and get the float's test code matching its hardware.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.11/meeting-note.pdf"
      },
      {
        week:  "2.10",
        date:  "Sunday, November 29, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "Packing the Float — An Electronics Holder Takes Shape, and the Manipulator Gets Watertight",

        heroPhoto: {
          src:     "assets/meetings/2.10/00-hero-electronics-holder-cad.jpg",
          alt:     "CAD view of the Say Watt Robotics profiler's electronics holder sitting inside the float's pipe, with slots for circuit boards and a battery.",
          caption: "The new electronics holder, inside the pipe in CAD: room for four perfboards and the battery.",
          requiresConsent: false
        },

        recap:
          "Ten of us at 2.10 — Maddox, Liam, Tyler, Evan, Adrian, Frankie, Sam, Rhylan, Trenton, and " +
          "Luke — from 3:00 to 5:00. Two weeks ago the profiler's electronics holder was a mock-up; this " +
          "week mechanical turned it into a real design: a frame that slides inside the float's pipe and " +
          "carries four perfboards and the battery. Electrical started filling one of those boards, " +
          "soldering the wires for the depth sensor onto a perfboard. The manipulator design got two " +
          "upgrades: an O-ring groove to keep water out, and a smaller gearbox. And software updated who " +
          "can work in the team's GitHub repository, then started configuring the stepper motor that " +
          "drives the buoyancy engine.",

        byNumbers: [
          { value: "10", label: "students at the session" },
          { value: "4",  label: "perfboards the new electronics holder carries — plus the battery" },
          { value: "2",  label: "manipulator upgrades — an O-ring groove and a smaller gearbox" },
          { value: "1",  label: "sensor getting its first soldered wiring — depth" }
        ],

        decisions: [
          "The profiler's electronics will ride in a holder that carries four perfboards and the battery inside the pipe.",
          "The manipulator design adds an O-ring groove to keep water out and shrinks the gearbox.",
          "Electronics are moving from breadboards to soldered perfboards, starting with the depth sensor."
        ],

        actionItems: [
          { item: "Create a variant of the electronics holder with a mount for the ESP32", owner: "Mechanical group", due: "by 2.11" },
          { item: "Resume soldering the perfboard",                                       owner: "Electrical group", due: "by 2.11" },
          { item: "Finish the stepper motor configuration",                               owner: "Software group",   due: "by 2.11" }
        ],

        learned: [
          "Give every part a home. A holder that fixes the boards and the battery in place means nothing shifts when the float tilts — and the weight sits where the buoyancy math expects it.",
          "Every joint is a leak path. Adding an O-ring groove to the manipulator design closes one before the part is ever printed.",
          "Smaller is easier. A smaller gearbox is less to waterproof and less weight hanging off the end of the arm.",
          "Perfboard is the bench made permanent. Breadboards are for trying things; soldered connections are what survive being packed into a pipe and sent four meters down.",
          "Shared code needs a gatekeeper. Setting GitHub permissions decides who can change the code everyone else depends on."
        ],

        studentOutcomes: [
          "Designed an electronics holder that carries four perfboards and the battery inside the float.",
          "Added an O-ring groove and shrank the gearbox in the manipulator design.",
          "Began soldering the depth sensor's wiring onto a perfboard.",
          "Updated GitHub permissions for the team's code repository.",
          "Started configuring the stepper motor that drives the buoyancy engine."
        ],

        nextWeek:
          "Mechanical builds a version of the holder with a spot for the ESP32, electrical gets back to " +
          "soldering the perfboard, and software finishes configuring the stepper motor. MATE has now " +
          "released the full 2027 RANGER manual, mission tasks included, so every design can be checked " +
          "against the real rules.",

        photos: [
          { src: "assets/meetings/2.10/01-manipulator-section-cad.jpg", caption: "A cutaway of the updated manipulator in CAD: the arm runs from the housing out to the gripper's claws." },
          { src: "assets/meetings/2.10/02-manipulator-gearbox-cad.jpg", caption: "Close-up of the manipulator cutaway, from the updated design with its new O-ring groove." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.10/meeting-note.pdf"
      },
      {
        week:  "2.9",
        date:  "Sunday, November 15, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "Read the Rules, Find a Way — A Screw-In End Cap, a Wired-Up Pressure Sensor, and a Name Up for Debate",

        heroPhoto: {
          src:     "assets/meetings/2.9/00-hero-living-room-work-session.jpg",
          alt:     "Say Watt Robotics ROV team members working on laptops on a living-room sofa while one teammate stands and shows the group a part.",
          caption: "A full house for 2.9: CAD, KiCad, and code on the couch while a teammate shows the room a part.",
          requiresConsent: false
        },

        recap:
          "Thirteen of us at 2.9 — Trenton, Maddox, Isaac, Annabelle, Liam, Adrian, Tyler, Rhylan, Evan, " +
          "Eli, Oliver, Frankie, and Rebecca — from 3:00 to 5:00, our biggest turnout of the fall. The end " +
          "cap has been the float's stubborn problem: the PVC pipe isn't a perfect circle, and an O-ring " +
          "needs an even squeeze all the way around to seal. This week mechanical researched O-rings and " +
          "the alternatives, then went back to the float rules and found another way in. The rules allow " +
          "a commercial pressure relief valve set at 15 psi or less, and with one in the cap, a screw-in " +
          "end cap becomes an option. So mechanical started an alternative end cap alongside the O-ring " +
          "version, built a mock-up in CAD of the holder that will carry the electronics inside the float, " +
          "and went after two gremlins in the buoyancy engine: slop in the stepper drive and syringe " +
          "handles that twist. On the manipulator, the wrist housing now has a way to mount. Electrical " +
          "soldered header pins onto the pressure sensor and spent the afternoon checking code to get the " +
          "parts on the bench talking to each other, with more work in KiCad. Off the bench, management " +
          "started T-shirt designs and floated a new team name — “Say Watt-er” — which is officially up " +
          "for debate, and marketing talked through starting an Instagram account.",

        byNumbers: [
          { value: "13", label: "students at the session — our biggest turnout of the fall" },
          { value: "15", label: "psi — the highest setting the rules allow for the float's relief valve" },
          { value: "2",  label: "end-cap designs in play" },
          { value: "1",  label: "team name up for debate" }
        ],

        decisions: [
          "A screw-in end cap is back on the table: the float rules allow a commercial pressure relief valve set at 15 psi or less, and with one in place a screw-in cap is an option.",
          "Mechanical is developing an alternative end cap in parallel with the O-ring design instead of betting on one.",
          "The electronics will ride in a dedicated holder inside the float; a mock-up is in CAD.",
          "“Say Watt-er” is on the table as the team name — officially up for debate.",
          "Team T-shirt design has started."
        ],

        actionItems: [
          { item: "Continue the CAD prototypes",                                  owner: "Mechanical group", due: "by 2.10" },
          { item: "Finalize the electronics holder",                              owner: "Mechanical group", due: "by 2.10" },
          { item: "Finalize the alternative end cap",                             owner: "Mechanical group", due: "by 2.10" },
          { item: "Finalize the assemblies",                                      owner: "Mechanical group", due: "by 2.10" },
          { item: "Keep going on the profiler's KiCad schematic and board",       owner: "Electrical group", due: "by 2.10" },
          { item: "Verify the SD card works",                                     owner: "Software group",   due: "by 2.10" },
          { item: "Find the login and create the team's Instagram account",       owner: "Marketing",        due: "by 2.10" }
        ],

        learned: [
          "Read the rules before you fight the problem. Weeks of O-ring trouble sent the team back to the float rules, and the rules held another answer: a pressure relief valve set at 15 psi or less opens the door to a screw-in end cap.",
          "Keep a plan B moving. Building the alternative end cap alongside the O-ring version means a dead end on one doesn't stop the float.",
          "Slop adds up. A little play in the stepper drive, or a syringe handle that twists, means the buoyancy engine doesn't move the volume it thinks it moved — and the float won't sit where the code says it should.",
          "Know where everything lives before you print. A mock-up of the electronics holder in CAD shows whether the board, the battery, and the wiring actually fit inside the pipe.",
          "Soldering is step one; talking is the test. Pins on the pressure sensor only matter once every part on the bench can talk to the others — which is what the afternoon was spent proving."
        ],

        studentOutcomes: [
          "Researched O-rings and alternative end-cap designs for pipe that isn't perfectly round.",
          "Read the float rules and identified a pressure relief valve (15 psi or less) as the path to a screw-in end cap.",
          "Modeled a mock electronics holder and an alternative end cap in CAD.",
          "Worked on slop in the stepper drive and twisting syringe handles in the buoyancy engine.",
          "Designed a way to mount the manipulator's wrist housing.",
          "Soldered header pins onto the pressure sensor and troubleshot communication between bench components.",
          "Started team T-shirt designs."
        ],

        nextWeek:
          "Finalize the electronics holder, the alternative end cap, and the assemblies; keep going in " +
          "KiCad; prove the SD card works; and get the Instagram account live. MATE has now posted four " +
          "of the five parts of the 2027 RANGER manual — specs, rules, documentation, and deadlines — with " +
          "the mission tasks still to come, so the team's plans get their first check against the real " +
          "rule book.",

        photos: [
          { src: "assets/meetings/2.9/01-manipulator-v2-in-onshape.jpg", caption: "Manipulator v2 in Onshape: the wrist gear (orange) and housing, with a new way to mount it." },
          { src: "assets/meetings/2.9/02-sd-card-test-on-the-bench-esp32.jpg", caption: "Getting the parts to talk: an SD-card test sketch going onto the bench ESP32 in the Arduino IDE, with the hand-drawn wiring diagram beside the laptop." },
          { src: "assets/meetings/2.9/03-testing-at-the-counter.jpg", caption: "Working the breadboard at the counter, with code open on the laptop beside it." },
          { src: "assets/meetings/2.9/04-soldering-at-the-bench-mat.jpg", caption: "At the soldering mat. Putting header pins on the pressure sensor was one of this week's electrical jobs." },
          { src: "assets/meetings/2.9/05-sketching-the-end-cap.jpg", caption: "Sketching the pipe and an end cap on graph paper." },
          { src: "assets/meetings/2.9/06-electronics-holder-in-onshape.jpg", caption: "The electronics holder taking shape in Onshape, inside the team's profiler model." },
          { src: "assets/meetings/2.9/07-t-shirt-designs.jpg", caption: "T-shirt mock-ups in progress, in the team's red and yellow." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.9/meeting-note.pdf"
      },
      {
        week:  "2.8",
        date:  "Sunday, November 8, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "New Seats, a New Look — Two Leads Trade Jobs, the Logo Gets Its Colors, and the End Cap Flips",

        recap:
          "Six of us at 2.8 — Trenton, Maddox, Liam, Rebecca, Luke, and Tyler — from 3:00 to 5:00. A small " +
          "group, and a week of quiet but real changes. First, the org chart moved: Liam and Rebecca " +
          "switched roles, so Liam is now Tether Lead and Rebecca is Electrical Lead. Second, the team " +
          "started building a brand. Work began on a logo for general use, with a font and two exact " +
          "colors written down so everything we make can match: Bangers for the type, red #D93732, and " +
          "yellow #FFF14A. Third, mechanical rethought the profiler's end cap. The PVC pipe isn't a perfect " +
          "circle, so the next test print flips the O-ring end cap from a male-to-female fit to a " +
          "female-to-male one. Electrical kept drawing the profiler's schematic, and management updated " +
          "the profiler parts list, with the Blue Robotics sensors next to go onto it and into the budget.",

        byNumbers: [
          { value: "6", label: "students at the session" },
          { value: "2", label: "leads who traded jobs" },
          { value: "2", label: "brand colors, written down to the hex code" },
          { value: "1", label: "end cap flipped for a new test print" }
        ],

        decisions: [
          "Liam and Rebecca switched roles: Liam is now Tether Lead and Rebecca is Electrical Lead.",
          "The team's look starts with a written standard: the Bangers font, red #D93732, and yellow #FFF14A.",
          "The next end-cap test print is female-to-male instead of male-to-female, because the PVC pipe isn't a perfect circle."
        ],

        actionItems: [
          { item: "Add the Blue Robotics sensors to the parts list and budget", owner: "Management group", due: "by 2.9" },
          { item: "Find a good O-ring solution",                                owner: "Mechanical group", due: "by 2.9" },
          { item: "Work on the profiler PCB and schematic",                     owner: "Electrical group", due: "by 2.9" },
          { item: "Make more logo prototypes",                                  owner: "Marketing",        due: "by 2.9" },
          { item: "Set up a team email and create an Instagram account",        owner: "Marketing",        due: "by 2.9" }
        ],

        learned: [
          "A company can move people. Two leads trading roles midseason is how a team puts people where they fit — the jobs stay the same; the names on them change.",
          "A brand is a set of rules. One font and two exact colors, written as hex codes, mean every shirt, slide, and post looks like the same team — and the marketing display the judges see in April starts here.",
          "Design for the part you have. Real PVC pipe isn't a perfect circle, so the end cap has to work with the pipe the team actually owns, not the one in the drawing.",
          "Small sessions still move things. Six people, three real decisions."
        ],

        studentOutcomes: [
          "Reassigned two lead roles: Tether and Electrical.",
          "Started a branding guide with a set font and exact color codes.",
          "Designed a female-to-male O-ring end cap for a test print.",
          "Continued the profiler's electrical schematic.",
          "Updated the profiler parts list."
        ],

        nextWeek:
          "Find an O-ring solution that seals, keep building the schematic and the board, get the Blue " +
          "Robotics sensors onto the parts list and into the budget, and keep the logo going — more " +
          "prototypes, a team email, and an Instagram account.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.8/meeting-note.pdf"
      },
      {
        week:  "2.7",
        date:  "Sunday, November 1, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "The Schedule Ships, the Float Gets a Flowchart — and a Short Circuit Teaches Us Why Fuses Matter",

        heroPhoto: {
          src:     "assets/meetings/2.7/00-hero-profiler-software-flowchart.jpg",
          alt:     "Flowchart of the profiler's software: a main control state engine runs a mission sequence of init, descend, hold and log, surface, and transmit, with three branches below for depth control, data collection, and data comms.",
          caption: "The profiler's brain on paper: a five-step mission sequence on top, with depth control (PID, stepper and syringe, depth-sensor feedback), data collection, and data comms branching underneath.",
          requiresConsent: false
        },

        recap:
          "Eleven of us at 2.7 — Trenton, Isaac, Annabelle, Tyler, Luke, Liam, Rebecca, Oliver, Eli, " +
          "Frankie, and Rhylan — from 3:00 to 5:00. The headline is a document, and it is a big one. The " +
          "integrated master schedule — the one calendar that shows what every sub-team owes and when — " +
          "is finished and uploaded to the team's Google Drive. It first went on the action list at 1.9, " +
          "back on August 16. Eleven weeks is a long time for one document, and a schedule that is nearly " +
          "done schedules nothing; now this one is done, just ahead of the full 2027 manual. The rest of " +
          "the room was busy. Software drew the profiler's brain: a flowchart that walks the float through " +
          "five steps — start up, descend, hold and log, surface, transmit — with three jobs underneath " +
          "it: depth control, data collection, and getting the data back to the surface. We also learned " +
          "PID control, the feedback loop that will hold the float at depth. Mechanical worked on the " +
          "manipulator's wrist gearing and housing, kept building the full profiler assembly, and modeled " +
          "stand-offs for the buoyancy engine. The O-ring test bed came off the printer and still doesn't " +
          "seal, so it goes back to research. And electrical learned a lesson the hard way: the battery's " +
          "positive and negative leads touched, and we think the short burned out the stepper motor " +
          "driver. Two new drivers are on order, and protecting connections and fusing them properly is " +
          "now written into our notes. Marketing is still looking for a new lead.",

        byNumbers: [
          { value: "11", label: "students at the session" },
          { value: "11", label: "weeks from first assignment to a finished schedule" },
          { value: "5",  label: "steps in the profiler's mission flowchart" },
          { value: "2",  label: "replacement stepper drivers on order" }
        ],

        decisions: [
          "The integrated master schedule is finished and lives on the team's Google Drive, where every sub-team can plan against it.",
          "The profiler's software is organized as a state machine — start up, descend, hold and log, surface, transmit — with depth control, data collection, and communications as separate branches.",
          "Depth will be held with a PID loop: the depth sensor reports, the controller decides, and the stepper-driven syringe moves.",
          "Two replacement stepper motor drivers were ordered after a battery short took one out.",
          "Schematic consistency gets settled before the board is laid out: whether symbols should share a size and shape is now an action item, not an afterthought."
        ],

        actionItems: [
          { item: "Finish the profiler's full assembly and master sketch",                                                    owner: "Mechanical group", due: "by 2.8" },
          { item: "Fix the O-ring end cap",                                                                                   owner: "Mechanical group", due: "by 2.8" },
          { item: "Research stand-offs for the buoyancy engine",                                                              owner: "Mechanical group", due: "by 2.8" },
          { item: "Decide whether schematic symbols need a consistent size and shape — and how to make them match in KiCad", owner: "Electrical group", due: "by 2.8" },
          { item: "Keep building the profiler PCB",                                                                           owner: "Electrical group", due: "by 2.8" },
          { item: "Name an owner for each piece of the profiler code: the depth control loop, sensor data collection, and the comms path", owner: "Software group", due: "by 2.8" }
        ],

        learned: [
          "Finished is a feature. A schedule that is ninety percent done for eleven weeks schedules nothing; once it is on the shared drive, every sub-team can plan against it.",
          "A flowchart turns one big program into jobs people can own. Once the profiler's logic was drawn as depth control, data collection, and comms, the next step was obvious: give each branch a developer.",
          "PID control is how you hold still in moving water. The controller looks at how far the float is from its target depth, how long it has been off, and how fast that error is changing — then nudges the syringe to close the gap without overshooting.",
          "Shorts are fast, and fuses are faster. When the battery leads touched, the stepper driver paid for it. A fuse in the right place opens before parts cook — which is why the 2027 float rules require one within 5 cm of the battery's positive terminal.",
          "A test bed that fails is doing its job. The O-ring test bed still doesn't seal, and finding that on the bench beats finding it four meters down.",
          "The schematic comes before the board, and consistency is how a drawing gets read. If the same kind of part always looks the same, a judge — or a teammate at 9 p.m. the night before competition — can read the schematic at a glance."
        ],

        studentOutcomes: [
          "Finished the integrated master schedule and published it to the team's Google Drive.",
          "Drew the profiler's software logic as a state-machine flowchart and learned the principles of PID depth control.",
          "Modeled the manipulator's wrist gearing and housing in CAD.",
          "Continued the profiler's full assembly and modeled stand-offs for the buoyancy engine.",
          "Printed an O-ring test bed and found that the seal needs more work.",
          "Worked on the profiler's electrical schematic in KiCad and traced a burned-out stepper driver to a battery short."
        ],

        nextWeek:
          "Split the profiler code into owned pieces — depth loop, sensor data, comms — and start writing " +
          "them against the flowchart. Mechanical finishes the full assembly and goes back at the O-ring " +
          "seal; electrical settles the schematic symbol question, keeps building the board, and gets the " +
          "new stepper drivers in when they arrive. The full 2027 MATE competition manual is expected this " +
          "month; when it lands, the new schedule gets checked against the real deadlines.",

        photos: [
          { src: "assets/meetings/2.7/01-manipulator-wrist-gear-cad.jpg", caption: "The manipulator's wrist gearing in CAD: a large ring gear inside the housing, with a servo mounted alongside it." },
          { src: "assets/meetings/2.7/02-manipulator-wrist-housing-cad.jpg", caption: "The wrist housing in CAD, with the arm running out to the gripper's stacked claws." },
          { src: "assets/meetings/2.7/03-bench-check-with-a-multimeter.jpg", caption: "Bench time with a coach and a multimeter while the electrical crew looks on." },
          { src: "assets/meetings/2.7/04-santa-hats-and-laptops.jpg", caption: "Santa hats in November: laptop work from the couch." },
          { src: "assets/meetings/2.7/05-planning-in-the-living-room.jpg", caption: "A planning huddle in the living room. The Santa hats stayed on." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.7/meeting-note.pdf"
      },
      {
        week:  "2.6",
        date:  "Sunday, October 25, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "Does It Fit? — End Cap Seals and the Whole Profiler in CAD",

        recap:
          "Five of us at 2.6 — Trenton, Isaac, Rebecca, Adrian, and Frankie — from 3:00 to 5:00. A small " +
          "table and a focused one. Mechanical worked on the fit of the end cap seals in CAD, picking up " +
          "where 2.5 left off: last week the team calculated the depth of the O-ring groove, and this week " +
          "they worked out how the cap, the ring, and the tube actually come together. They also started " +
          "putting the whole profiler together as one CAD assembly — hull, end caps, and buoyancy engine " +
          "in the same model — which is where parts that look perfect on their own find out whether they " +
          "collide with their neighbors. Electrical kept moving in KiCad on the circuit board that will " +
          "run the float.",

        byNumbers: [
          { value: "5", label: "students at the session" },
          { value: "1", label: "full profiler assembly started in CAD" },
          { value: "2", label: "tracks moving — mechanical CAD and KiCad" }
        ],

        decisions: [
          "The profiler is being modeled as a full assembly, not as a pile of separate parts.",
          "End cap seal fitment gets settled in CAD before the next print."
        ],

        learned: [
          "Model the assembly, not just the parts. A part can look perfect alone and still collide with its neighbor; the full assembly is where interference shows up before anything gets printed.",
          "A seal is a fit, not a part. An O-ring only works when the groove, the ring, and the surface it presses against all line up, and CAD is the cheapest place to check that.",
          "A small table still moves the work. Five people kept both the mechanical model and the circuit board going."
        ],

        studentOutcomes: [
          "Worked out end cap seal fitment in CAD.",
          "Started a full CAD assembly of the profiler.",
          "Continued the profiler's circuit board in KiCad."
        ],

        nextWeek:
          "Bring the buoyancy engine into the full assembly, keep the KiCad board moving, and get the " +
          "end cap ready to print.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.6/meeting-note.pdf"
      },
      {
        week:  "2.5",
        date:  "Sunday, October 18, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "Cardboard, Then Plastic, Then Brass — The Buoyancy Engine Takes Shape",

        heroPhoto: {
          src:     "assets/meetings/2.5/00-hero-wiring-the-stepper-driver.jpg",
          alt:     "A Say Watt Robotics student and a coach at a kitchen island wiring a stepper motor driver to an ESP32 microcontroller on a breadboard, with a laptop, soldering station, and multimeter nearby.",
          caption: "Wiring the buoyancy engine's stepper driver to the ESP32, with a coach checking the pinout. Breadboard first; solder once it works.",
          requiresConsent: false
        },

        recap:
          "Eight of us at 2.5 — Trenton, Liam, Luke, Adrian, Tyler, Rebecca, Rhylan, and Sam — from 3:00 " +
          "to 5:00, and the buoyancy engine — the part of the float worth 20 of its 70 points — started " +
          "to look like a machine. Electrical finally soldered the 12-volt to 5-volt buck converter, " +
          "closing the joint that the 18-gauge wire wouldn't fit back at 2.3. Then they reconnected the " +
          "ESP32 to a TMC2209, a quiet stepper motor driver that turns pulses from the microcontroller " +
          "into precise steps, reloaded the software, and tested the new stepper motor on a " +
          "240-millimeter lead screw. A stepper suits this job because steps are countable: count them " +
          "and you know exactly how far the plungers moved and how much water the float has taken on. " +
          "One detail from the notes is worth underlining — last season's electrical schematic is what " +
          "made rebuilding the controller quick. Next to the bench sat the float's wiring diagram, " +
          "drawn by hand: a 12-volt battery through a single fuse, the buck converter for the ESP32, the " +
          "motor driver and stepper on the 12-volt side with a 470-microfarad capacitor across the " +
          "supply, and a micro SD card, a pressure sensor, and a light sensor hanging off the ESP32. " +
          "Mechanical finalized the end cap design and did the math for its seal: they calculated the " +
          "depth of the groove the O-ring sits in and settled on a 25 percent squeeze. They also built a " +
          "working CAD model of the plunger system, and the syringe plate showed its whole iteration " +
          "history on the table in three pieces — a cardboard cutout, a first 3D print, and a second print " +
          "with a brass lead-screw nut pressed into the center. The search for a new marketing lead " +
          "continued.",

        byNumbers: [
          { value: "8",      label: "students at the session" },
          { value: "25%",    label: "O-ring squeeze the end cap seal is designed for" },
          { value: "240 mm", label: "lead screw on the new stepper motor" },
          { value: "3",      label: "generations of the syringe plate — cardboard, print, print with brass nut" }
        ],

        decisions: [
          "The buoyancy engine runs on a stepper motor through a TMC2209 driver, driving a 240 mm lead screw. Steps are countable, so the plunger position — and the water the float is carrying — is known, not guessed.",
          "The end cap seals on an O-ring, with the groove depth calculated for 25 percent squeeze.",
          "The 12 V to 5 V buck converter is soldered, closing an item that had been open since 2.3.",
          "The float's power system is on paper: a 12 V battery through a single fuse, a 5 V buck converter for the ESP32, and the motor driver on the 12 V side with a 470 µF capacitor across it.",
          "The controller gets its own circuit board. The next electrical step is a PCB, starting with the ESP32 drawn properly in KiCad."
        ],

        actionItems: [
          { item: "Create the profiler's circuit board (PCB)",                          owner: "Electrical group", due: "by 2.6" },
          { item: "Find the ESP32 KiCad file, or redraw the ESP32 in KiCad",            owner: "Electrical group", due: "by 2.6" }
        ],

        learned: [
          "A stepper motor moves in exact steps. Count them and you know how far the plungers traveled, which is how the float knows how much water it is holding without a separate sensor.",
          "An O-ring seals by being squeezed. The groove it sits in has to be cut to a depth that compresses the ring by a set fraction of its thickness — too little and it leaks, too much and it can't seat. The team designed theirs for 25 percent.",
          "Last season's paperwork paid off. The old electrical schematic is what made rebuilding the buoyancy controller fast — which is the whole reason you draw schematics in the first place.",
          "A stepper driver wants a big capacitor across its motor supply. Motors throw voltage spikes back into the supply when they start and stop, and the capacitor soaks them up before they reach the driver.",
          "A lead screw multiplies force. A small motor turning a screw can push and pull syringe plungers against the water pressure at four meters, and a fine-pitch screw holds its position when the motor stops.",
          "Iterate in the cheapest material first. Cardboard tests the layout for free, the first print tests the shape, and the second print adds the hardware."
        ],

        studentOutcomes: [
          "Soldered the 12 V to 5 V buck converter.",
          "Reconnected the ESP32 and TMC2209 stepper driver, reloaded the controller software, and tested a new stepper motor on a 240 mm lead screw.",
          "Calculated the O-ring groove depth for the end cap, designing for 25 percent squeeze.",
          "Finalized the end cap design and built a working CAD model of the plunger system.",
          "Drew the profiler's power and signal diagram: battery, fuse, buck converter, ESP32, motor driver, stepper motor, SD card, and pressure and light sensors.",
          "Iterated the syringe plate from cardboard to two 3D-printed versions, the second carrying a brass lead-screw nut."
        ],

        nextWeek:
          "Start the profiler's circuit board in KiCad, beginning with the ESP32. The hand-drawn wiring " +
          "diagram is the starting point for the float's System Integration Diagram, and the data " +
          "packets have to carry depth, water temperature, and light with a timestamp — the format MATE " +
          "scores. The full 2027 competition manual is expected in November; when it lands, every " +
          "number from the preview mission gets checked against the final rules.",

        photos: [
          { src: "assets/meetings/2.5/05-buoyancy-engine-on-the-bench.jpg", caption: "The buoyancy engine on the bench: the stepper motor and lead screw running between the printed syringe plates, the syringe tips teed into one line, with the ESP32 and TMC2209 driver wired up beside it." },
          { src: "assets/meetings/2.5/01-tmc2209-pinout-on-the-breadboard.jpg", caption: "The TMC2209 pinout on the laptop, the ESP32 on a screw-terminal breakout, and the driver going into the breadboard. Look it up first, then plug it in." },
          { src: "assets/meetings/2.5/02-syringe-plate-cardboard-to-print.jpg", caption: "Three generations of the syringe plate under a length of PVC: the cardboard mockup, the first print, and the second print with a brass lead-screw nut in the center." },
          { src: "assets/meetings/2.5/03-printing-a-float-part.jpg", caption: "The next float part on the printer — the slicer preview on the monitor, the same disk taking shape on the bed." },
          { src: "assets/meetings/2.5/04-float-wiring-diagram-and-buoyancy-math.jpg", caption: "The float on paper: buoyancy math on the left, the power and signal diagram on the right, with syringes and an ESP32 within reach." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.5/meeting-note.pdf"
      },
      {
        week:  "2.4",
        date:  "Sunday, October 11, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "The Data Makes It Home — SD Card to Radio to Laptop, and a CAD File That Got Overwritten",

        recap:
          "Twelve of us at 2.4 — Maddox, Trenton, Adrian, Oliver, Eli, Liam, Rebecca, Annabelle, Rhylan, " +
          "Frankie, Isaac, and Tyler — from 3:00 to 5:00. The headline is a pipeline. The ESP32 " +
          "transmitter now stores its data on an SD card, reads it back, and sends it as one long string " +
          "of text over the radio link. On the other end the string arrives at the laptop's serial port, " +
          "and a Python script writes it out as a text file. Storage to radio to laptop to file: that is " +
          "the data path the 2027 float needs, working end to end on a table, and it leads straight to " +
          "the computer-generated graphs MATE scores at the station. Mechanical started printing the " +
          "float's end cap and began the CAD for the buoyancy engine's syringe puller. Along the way the " +
          "new model was saved over the original syringe-holder part — a lesson that costs exactly one " +
          "afternoon, once. Electrical set out to lay out a printed circuit board in KiCad and came away " +
          "with the first piece any board needs: the ESP32's pinout, drawn in KiCad. The manipulator " +
          "trade got its scores updated, and the tie broke: linear actuator 32, all-hydraulic 25, the " +
          "combination 20. The biggest swing was reliability — on prone-to-failure the actuator went " +
          "from 3 to 5 while hydraulics fell from 4 to 2, which lines up with what the 2.1 leak test " +
          "found about trapped air. Management built the official season budget spreadsheet, logged " +
          "the newly purchased parts, started tracking refunds, and researched team registration for the " +
          "events in Memphis and on Dauphin Island.",

        byNumbers: [
          { value: "12",  label: "students at the session" },
          { value: "1",   label: "data path working end to end — SD card to radio to laptop to file" },
          { value: "1st", label: "end cap on the 3D printer" },
          { value: "32–25", label: "linear actuator over all-hydraulic in the updated manipulator trade" }
        ],

        decisions: [
          "The float stores first and transmits second. Radio doesn't travel through water, so readings go to an SD card underwater and get sent as a text string once the float surfaces.",
          "The receiving end is a laptop running a Python script that catches the serial string and writes it to a text file — the starting point for the graphs MATE scores.",
          "The season has one official budget spreadsheet, with new parts logged as they arrive and refunds tracked in their own section.",
          "The float's first physical parts are coming off the printer while the buoyancy engine's syringe puller takes shape in CAD.",
          "The linear actuator leads the manipulator trade after the scores were updated — 32 to 25 over all-hydraulic, with the combination at 20."
        ],

        actionItems: [
          { item: "Finish the integrated master schedule",                                         owner: "Management",       due: "by 2.5" },
          { item: "Finish printing the end caps",                                                  owner: "Mechanical group", due: "by 2.5" },
          { item: "Finish the CAD models",                                                         owner: "Mechanical group", due: "by 2.5" },
          { item: "Finish soldering the buck converter",                                           owner: "Electrical group", due: "by 2.5" },
          { item: "Find out whether the receiver can send control commands back to the profiler", owner: "Software group",   due: "by 2.5" },
          { item: "Select a new marketing lead",                                                   owner: "Management",       due: "by 2.5" }
        ],

        learned: [
          "Radio doesn't travel through water at these frequencies. A float measures underwater and talks at the surface, so it has to remember everything in between — that is the SD card's job.",
          "A data pipeline is only as good as its last step. A string on a serial port isn't data until something writes it down; the Python script is what turns a stream into a file you can graph.",
          "Never edit the only copy. Start a new part or save a new version before changing an old one — and know where your CAD tool keeps its history, because Onshape keeps every change and an overwritten part can usually be rolled back.",
          "A pinout is page one of every circuit board. You can't route a PCB until you know exactly which pin does what, and drawing the ESP32's pins in KiCad is that page.",
          "Track refunds like purchases. Money that comes back still has to land somewhere in the budget.",
          "Commands can go both ways. If the receiver can tell the float what to do after it is deployed, MATE wants that described in the float's documentation — so the design and the paperwork travel together."
        ],

        studentOutcomes: [
          "Built an end-to-end data path: ESP32 to SD card, SD card to radio, radio to laptop serial port, serial port to text file through a Python script.",
          "Started 3D printing the profiler's end cap.",
          "Began CAD of the buoyancy engine's syringe puller.",
          "Drew an ESP32 pinout in KiCad as groundwork for a custom circuit board.",
          "Updated the manipulator actuation trade study; the linear actuator now leads 32 to 25.",
          "Built the official season budget spreadsheet, logged new parts, and set up refund tracking.",
          "Researched team registration for the Memphis and Dauphin Island events."
        ],

        nextWeek:
          "Finish the end caps and the CAD, finish the buck converter, and finish the integrated " +
          "master schedule. On the software side the question flips direction — can the receiver send " +
          "commands to the float, not just listen to it. And the marketing lead seat still needs filling.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.4/meeting-note.pdf"
      },
      {
        week:  "2.3",
        date:  "Sunday, October 4, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "Two ESP32s Start Talking — A First Radio Link, a First Sensor, and a Wire That Wouldn't Fit",

        heroPhoto: {
          src:     "assets/meetings/2.3/00-hero-cardboard-prototyping.jpg",
          alt:     "Two Say Watt Robotics ROV team members at a kitchen counter cutting cardboard mockups of the profiler's syringe plates, with a syringe on the cardboard.",
          caption: "Prototyping the cheapest way there is: cutting syringe-plate mockups out of a shipping box, with a real syringe on hand to check the fit.",
          requiresConsent: false
        },

        recap:
          "Nine of us at 2.3 — Rhylan, Tyler, Trenton, Sam, Frankie, Luke, Oliver, Eli, and Maddox — " +
          "from 3:00 to 5:00. The profiler went from a list to parts on the table. Management turned the " +
          "bill of materials into a parts list and updated the budget to match. The software track got " +
          "two ESP32 microcontrollers talking to each other over ESP-NOW, a protocol that lets the boards " +
          "send data straight to one another with no Wi-Fi network in between, then wired a temperature " +
          "sensor into the transmitter board and tested it in air — all of it written in C++ in the " +
          "Arduino IDE. Mechanical sharpened the sizing math: in a four-inch pipe, every centimeter of " +
          "height adds water pushed aside and adds pipe weight, and the difference between the two is " +
          "how much lift each centimeter buys. They also measured four- and five-inch circles to see how " +
          "many syringes each diameter could hold, and prototyping started the cheapest way there is — " +
          "with cardboard, while a coach walked everyone through the profiler model on the big screen. " +
          "Electrical soldered the power rail box and finished the 12-volt terminal " +
          "block, then ran into the wall every electrical team hits eventually: the 18-gauge wire would " +
          "not fit through the holes on the buck converter that steps 12 volts down to 5, so that joint " +
          "waits for next week. The payload track went back over the manipulator trade-offs. And the " +
          "team is looking for a new marketing lead.",

        byNumbers: [
          { value: "9",     label: "students at the session" },
          { value: "2",     label: "ESP32s talking over ESP-NOW" },
          { value: "1st",   label: "sensor wired into the float electronics" },
          { value: "18 AWG", label: "wire too thick for the buck converter's holes" }
        ],

        decisions: [
          "ESP-NOW is the first communication method proven on the bench. Of the options on the table — Bluetooth, Wi-Fi, and ESP-NOW — it is the one now working board to board.",
          "The float is programmed in C++ in the Arduino IDE, on both the transmitter and the receiver.",
          "Height is the tuning knob for buoyancy. In a four-inch pipe each centimeter of height adds a predictable amount of net lift, which turns the float's length into a calculation instead of a guess.",
          "Prototype in cardboard first. Syringe layouts get cut out of cardboard before anything is printed or bought."
        ],

        actionItems: [
          { item: "Get the parts in and inventory them",                       owner: "Sensor group",     due: "by 2.4" },
          { item: "Test SD card storage on the ESP32",                         owner: "Software group",   due: "by 2.4" },
          { item: "Finish the 12 V to 5 V buck converter connection",          owner: "Electrical group", due: "by 2.4" },
          { item: "Find a new marketing lead",                                 owner: "Management",       due: "by 2.4" }
        ],

        learned: [
          "ESP-NOW lets two ESP32s talk directly — no router, no Wi-Fi network, one board sending to the other by its hardware address. That matters at a competition where other teams' floats will be transmitting at the same time.",
          "Wire gauge has to fit the hardware. 18-gauge wire carries current well and is useless if it won't go through the hole on the board. That is a five-second check that saves an afternoon.",
          "Every centimeter of a float does two things at once: it pushes more water aside, which adds lift, and it adds more pipe, which adds weight. Net buoyancy per centimeter is the difference, and it lets you size the float with arithmetic.",
          "Measure the circle before you design the bundle. How many syringes fit inside a four-inch tube versus a five-inch tube decides how much water the buoyancy engine can move.",
          "Cardboard is the cheapest prototype there is. A syringe layout cut from a box tests the idea in minutes for nothing.",
          "A sensor in air is a start, not a result. The temperature sensor works on the bench; the float has to read water to within two degrees Celsius at four meters."
        ],

        studentOutcomes: [
          "Established ESP-NOW communication between two ESP32 microcontrollers.",
          "Integrated a temperature sensor with the ESP32 transmitter and tested it in air, programming both boards in C++ in the Arduino IDE.",
          "Calculated how a float's net buoyancy changes with its height in a four-inch pipe.",
          "Measured four- and five-inch diameters to determine how many syringes each could hold.",
          "Soldered the power rail box and completed the 12-volt terminal block.",
          "Diagnosed a wire-gauge mismatch at the buck converter.",
          "Turned the bill of materials into a parts list and updated the season budget.",
          "Started cardboard prototyping of the profiler."
        ],

        nextWeek:
          "Parts come in and get inventoried. The software track adds SD card storage so the float can " +
          "hold its data until it surfaces, electrical goes back to the buck converter with a wire that " +
          "fits, and the search for a new marketing lead continues.",

        photos: [
          { src: "assets/meetings/2.3/01-cad-walkthrough-on-the-big-screen.jpg", caption: "A coach walking the team through the profiler model in CAD on the TV." },
          { src: "assets/meetings/2.3/02-parts-list-on-the-laptop.jpg", caption: "The bill of materials becoming a parts list — the management track's job this week." },
          { src: "assets/meetings/2.3/03-esp32-and-sensors.jpg", caption: "The software and sensor bench: ESP32 boards and sensor modules laid out next to the laptop." },
          { src: "assets/meetings/2.3/04-soldering-the-power-rail.jpg", caption: "At the soldering station, working on the profiler's power wiring." },
          { src: "assets/meetings/2.3/05-12v-terminal-block.jpg", caption: "The finished 12-volt terminal block, with power fanned out to the profiler's connections." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.3/meeting-note.pdf"
      },
      {
        week:  "2.2",
        date:  "Sunday, September 27, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "The List Before the Parts — A Bill of Materials, and a Sizing Pass That Said Go Smaller",

        heroPhoto: {
          src:     "assets/meetings/2.2/00-hero-living-room-session.jpg",
          alt:     "Say Watt Robotics ROV team members gathered on couches in a living room during a working session, with a laptop presentation on the TV.",
          caption: "The living room at 2.2 — the session where the profiler stopped being a rubric and started being a list.",
          requiresConsent: false
        },

        recap:
          "Eleven of us at 2.2 — Trenton, Rhylan, Oliver, Eli, Annabelle, Liam, Maddox, Rebecca, Tyler, " +
          "Evan, and Adrian — from 3:00 to 5:00. This was the session where the profiler stopped being a " +
          "rubric and started being a list. The team built the float's first bill of materials. It isn't " +
          "finished — a few things are still missing — but the bulk of it is on the page, and a bill of " +
          "materials with gaps you can see is worth more than a design carried around in someone's head. " +
          "The buoyancy calculations started too, and the first pass did exactly what a first pass is " +
          "for. Sized around a six-inch PVC pipe, the math said the float would have to displace far " +
          "more water than the team could ever ballast to bring it to neutral. So the answer came back: " +
          "go smaller, to an outside diameter of roughly four and a half inches. Nobody had to buy or cut " +
          "a single piece of pipe to learn that. The payload track kept developing the manipulator " +
          "design alongside it.",

        byNumbers: [
          { value: "11",     label: "students at the session" },
          { value: "1st",    label: "bill of materials for the profiler" },
          { value: "6 in",   label: "pipe in the first sizing pass — too big" },
          { value: "4.5 in", label: "outside diameter the math pointed to instead" }
        ],

        decisions: [
          "The profiler gets a bill of materials before anything is ordered. The bulk is on the page, and the known gaps stay visible until they are filled.",
          "A six-inch pipe is out. The first buoyancy pass showed it would take far too much ballast to bring a float that size to neutral, and the sizing moved to roughly a 4.5-inch outside diameter.",
          "Orders follow the list. Every sub-team's job this week is the same: finish the bill of materials, then get the parts ordered."
        ],

        actionItems: [
          { item: "Finish the profiler bill of materials",                          owner: "Every sub-team", due: "by 2.3" },
          { item: "Order the parts once the bill of materials is closed",           owner: "Management",     due: "by 2.3" },
          { item: "Decide how the profiler talks to the topside (carried from 2.1)", owner: "Software group", due: "by 2.3" }
        ],

        learned: [
          "A bill of materials is a design document. Writing every part down is how you find the parts you forgot — and how the CFO learns what the float costs before the receipts arrive.",
          "Buoyancy is a volume problem. A float is neutral when it weighs exactly as much as the water it pushes aside, so every extra bit of diameter is water you have to match with weight.",
          "A first pass is supposed to be wrong in a useful direction. The six-inch answer was absurd, and absurd is informative: it told the team which way to go before anyone bought pipe.",
          "Do the math on paper first. Changing a number on a page costs nothing; changing a pipe costs a trip to the store and a cut you can't undo."
        ],

        studentOutcomes: [
          "Built the first bill of materials for the vertical profiling float.",
          "Ran a first-pass buoyancy sizing calculation and used it to rule out an oversized hull.",
          "Applied the neutral-buoyancy relationship — weight equals displaced water — to a real design decision.",
          "Continued the payload manipulator design."
        ],

        nextWeek:
          "Finish the bill of materials and get the parts ordered. The sizing calculation gets redone " +
          "against real four-inch pipe dimensions, the profiler's communications decision is still " +
          "waiting on the software track, and the manipulator design keeps moving.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.2/meeting-note.pdf"
      },
      {
        week:  "2.1",
        date:  "Sunday, September 20, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "100 Cycles, Zero Leaks — Phase 2 Opens with the Float Rubric and a Syringe Test",

        recap:
          "Five of us at 2.1 — Trenton, Isaac, Tyler, Rhylan, and Rebecca — from 3:00 to 5:00, for the " +
          "first session of Phase 2. Small table, big agenda. The first piece of the 2027 game is out: " +
          "MATE has released the preview mission for the float, and the team went through its rubric line " +
          "by line. The 2027 float has to stay under 60 centimeters tall including its antenna and under " +
          "18 across. It has to sink to two meters and hold there for thirty seconds, keep going to four " +
          "meters, then sample water temperature and light every half meter on the way back up and radio " +
          "the data home. A buoyancy engine — something that moves water in and out to change the " +
          "float's density — is worth 20 of the 70 points, and touching the bottom costs five. That is a " +
          "real engineering problem, and now the team knows exactly what it is. Meanwhile the payload " +
          "track ran the test the manipulator trade study was waiting on: is a syringe hydraulic system " +
          "tight enough to drive the claw? They filled the syringes with green-dyed water so any leak " +
          "would show, then cycled them — 20 push-pull cycles in air, 30 with a syringe fully underwater, " +
          "and 50 with a plunger submerged in glycerin. A hundred cycles, no leaks. The catch they found " +
          "was air. Bubbles in the line make the system spongy, and the longer the tube between syringes, " +
          "the harder it is to bleed, which means a hydraulic manipulator will be hard to set up the same " +
          "way twice. That is an honest result: it backs the leakage score in the trade table and names " +
          "setup as the real risk. On the revised trade table the two leading designs came out dead " +
          "even — linear actuator 29, all-hydraulic 29, the combination 19. The next test is the one " +
          "that counts — under the water pressure the " +
          "manipulator will actually see.",

        byNumbers: [
          { value: "5",   label: "students — the first session of Phase 2" },
          { value: "100", label: "push-pull cycles without a leak" },
          { value: "70",  label: "points in the 2027 float mission" },
          { value: "20",  label: "of them for using a buoyancy engine" }
        ],

        decisions: [
          "The float mission is the season's first known target. The 2027 preview rubric now drives the design: under 60 cm tall, under 18 cm across, a 2.0 m hold for 30 seconds, a profile to 4.0 m, temperature and light every half meter on the way up, and the data radioed home.",
          "A buoyancy engine is the plan, not an option. It is worth 20 of the 70 points, and a float that changes depth any other way gives half of them away.",
          "Syringe hydraulics passed the leak test — 100 cycles across air, underwater, and glycerin with no leakage — which backs the leakage score in the manipulator trade table. Trapped air, and how hard it is to bleed out, is now the risk to beat. On the revised table, linear actuator and all-hydraulic sit tied at 29.",
          "The next hydraulic test happens under real water pressure. A syringe that holds at the surface hasn't been proven at depth yet."
        ],

        actionItems: [
          { item: "Build the profiler bill of materials",                     owner: "Management",       due: "by 2.2" },
          { item: "Go over the profiler rubric again at the next meeting",    owner: "Management",       due: "by 2.2" },
          { item: "Research a pressure relief valve for the profiler",        owner: "Mechanical group", due: "by 2.2" },
          { item: "Bring the manipulator actuation trade to the full team for review", owner: "Mechanical group", due: "by 2.2" },
          { item: "Research light, pressure, and temperature sensors for the profiler", owner: "Sensor group", due: "by 2.2" },
          { item: "Decide how the profiler talks to the topside",             owner: "Software group",   due: "by 2.2" }
        ],

        learned: [
          "Read the rubric before you design anything. Every one of the float's 70 points traces back to a line in the preview mission — the hold, the profile, the nine readings, the packets, the graphs. A feature that can't point to the line it scores is decoration.",
          "A buoyancy engine changes the float's density by moving water in and out — not by pushing against the water with a propeller. That distinction is worth 20 points.",
          "Why a sealed tube needs a way to open: a battery that heats up or vents gas can raise the pressure inside a closed housing, and if the inside pushes harder than the outside, the housing has to open on purpose instead of failing on its own. For 2027 MATE accepts an O-ring end cap that can pop off, at least 2.5 cm across, or a commercial relief valve set at 15 psi or less.",
          "Color the water. Green dye turns a leak test from \"I think it's dry\" into something you can see.",
          "A test can pass and still find the problem. No leaks in 100 cycles — but the same test showed that trapped air, and long tubes that are hard to purge, are the real enemy of a hydraulic manipulator.",
          "Test in the conditions you will compete in. Surface results are a start; the manipulator works at depth, so the next leak test has to happen under water pressure."
        ],

        studentOutcomes: [
          "Reviewed the 2027 MATE float preview rubric and translated it into design requirements.",
          "Designed and ran a 100-cycle leak test on a syringe hydraulic system in air, underwater, and in glycerin, using dyed water to make leaks visible.",
          "Identified trapped air and tube length as the main risks of a hydraulic manipulator, and fed the result back into the actuation trade table.",
          "Learned why the float's sealed housing needs a pressure-relief mechanism and what MATE accepts for 2027.",
          "Set up the profiler's research tasks: bill of materials, pressure relief, sensors, and communications."
        ],

        nextWeek:
          "The profiler gets a bill of materials, and the rubric gets a second pass with more of the " +
          "team in the room. Research runs on three fronts — a pressure relief valve, the light, " +
          "pressure, and temperature sensors, and how the float talks to the topside. The manipulator " +
          "trade goes to the full team for review, and the next hydraulic test moves under real water " +
          "pressure.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/2.1/meeting-note.pdf"
      },
      {
        week:  "1.13",
        date:  "Sunday, September 13, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "Why a Company Has a Name — Liability, a Gripper That Closes, and a Shopping List for the CFO",

        heroPhoto: {
          src:     "assets/meetings/1.13/00-hero-closeout-living-room.jpg",
          alt:     "Thirteen Say Watt Robotics ROV team members gathered in the living room with laptops open for the end-of-session closeout meeting.",
          caption: "Thirteen at 1.13, laptops open for the closeout. It ran long, because the company name came up — and with it, the question of why companies exist at all.",
          requiresConsent: false
        },

        recap:
          "Thirteen of us at 1.13 — Trenton, Isaac, Liam, Annabelle, Lillian, Tyler, Evan, Oliver, Eli, " +
          "Frankie, Sam, Rebecca, and Rhylan — from 3:00 to 5:00. Every track moved, but the moment " +
          "worth writing down came at the closeout, when the company name came back around and the " +
          "question underneath it got asked out loud: why does a company exist in the first place? The " +
          "answer is liability. Build something under your own name and your own Social Security " +
          "number, and if somebody is hurt using it, they sue you — your house, your savings, " +
          "everything you have already earned. Build it under a company, and they sue the company. The " +
          "company can fail. You do not. That is what the letters in LLC actually mean, and it is why " +
          "MATE teams compete as companies rather than as clubs: the name on the technical " +
          "documentation is a real thing, not decoration. Two candidates are on the board — Aquassential " +
          "Systems and NewClear Systems — and the decision now has a date on it: September 30. It came " +
          "with a second lesson, which is how to triage a decision. Is it time-sensitive? Not today. Is " +
          "it important? Yes. That combination is exactly the kind that quietly slips, so it gets a " +
          "deadline instead of a shrug. On the build side, the payload track has something real: a hand " +
          "gripper driven by a linear actuator, prototyped and finished this session, with a control " +
          "program written to drive it. The hydraulic concept gets built too, and then both get " +
          "demonstrated side by side so the trade study is settled by watching rather than arguing. The " +
          "sensor track closed its recommendation and handed it to the CFO as a proposal he can act on " +
          "— a pressure sensor, an inertial measurement unit, and a camera. Management built a " +
          "prototype budget prioritization so the money goes to whatever has to be proven first, and " +
          "pushed the integrated master schedule toward final. Electrical kept the schematic moving in " +
          "KiCad. And marketing has the STEAM night slide " +
          "show for Rainbow Elementary essentially done, with fresh photos in it.",

        byNumbers: [
          { value: "13", label: "students at the session" },
          { value: "3",  label: "sensors on the proposal to the CFO" },
          { value: "2",  label: "candidate company names on the board" },
          { value: "17", label: "days to decide the name" }
        ],

        decisions: [
          "The sensor recommendation is closed and goes to the CFO as a proposal, not a wish: a pressure sensor, an inertial measurement unit, and a camera. It carries the head-to-head comparison work from 1.11 and 1.12 behind it, which is what makes it a proposal somebody can sign.",
          "The manipulator gets decided by demonstration. The linear-actuator hand gripper is prototyped and has code driving it; the hydraulic concept gets built next, and both get shown side by side before the trade is written down.",
          "Prototype money gets prioritized before anything is ordered. Management built a ranked list of what has to be proven first, so the budget buys certainty in the order the team needs it.",
          "The integrated master schedule stays a management priority and moved toward final this session. (It was finished and published at 2.7, on November 1.)",
          "The company name is a scheduled decision, not an open one. Two candidates, a September 30 deadline, and the reasoning for why the name matters now on the record."
        ],

        actionItems: [
          { item: "Finalize the company name and slogan",                                                  owner: "Trenton (CEO)",       due: "Sept 30" },
          { item: "Buy the sensors and the prototyping parts against the prioritized budget",               owner: "Maddox (CFO)",        due: "by 1.14" },
          { item: "Order the sensors so they can be tested during the prototype phase",                     owner: "Rhylan (Sensor)",     due: "by 1.14" },
          { item: "Build the hydraulic manipulator, demonstrate it against the linear actuator, write the trade", owner: "Eli (Payload)",  due: "by 1.14" },
          { item: "Finish the electrical schematic",                                                        owner: "Liam (Electrical)",   due: "by 1.14" },
          { item: "Keep the Arduino integration research going",                                            owner: "Oliver (Software)",   due: "by 1.14" },
          { item: "Finalize the motor control type",                                                        owner: "Oliver (Software)",   due: "by 1.14" },
          { item: "Stand up the team Instagram account (carried from 1.12)",                                owner: "Lillian (Marketing)", due: "by 1.14" },
          { item: "RSVP yes or no on GroupMe — no maybes",                                                  owner: "Every student",       due: "this week" }
        ],

        learned: [
          "Why businesses incorporate, in plain terms: build something under your own name and a person hurt using it sues you personally — your house, your savings, everything already earned. Build it under a company and they sue the company. The company can fail; you do not. That is what limited liability means.",
          "That is also why MATE teams compete as companies instead of clubs. The name goes on the technical documentation, the marketing display, and the poster at the regional — it is the entity doing the work, not a label on it.",
          "Two questions triage any decision: is it time-sensitive, and is it important? Important-but-not-urgent is the dangerous box, because nothing forces it and it slips. The fix is to put a date on it — which is how the company name got September 30.",
          "A prototype ends an argument a whiteboard cannot. Build the linear-actuator gripper, build the hydraulic one, run both, and let the trade study report what happened rather than what everyone expected.",
          "Prioritize the prototype money before you spend it. Not everything needs proving, and the things that do should be bought in the order the risk demands.",
          "A parts list becomes a purchase when somebody owns the decision. The sensor track's real job was not picking sensors — it was handing the CFO a proposal complete enough to act on."
        ],

        studentOutcomes: [
          "Learned what an LLC is and why engineers and inventors incorporate — limited liability explained in terms a builder can use.",
          "Closed a sensor proposal — pressure sensor, inertial measurement unit, and camera — and handed it to the CFO as a purchase recommendation.",
          "Built and finished a payload manipulator prototype: a hand gripper driven by a linear actuator.",
          "Wrote the control program that drives the manipulator prototype.",
          "Continued the TriggerFish control-box schematic in KiCad.",
          "Built a prototype budget prioritization — deciding which components get proven first, and with what money.",
          "Worked the integrated master schedule toward final.",
          "Finished the STEAM night slide show for Rainbow Elementary and refreshed the photographs in it.",
          "Brought two candidate company names to the team and learned how to put a deadline on an important decision."
        ],

        nextWeek:
          "The name has a date now — September 30, two candidates on the board. Of the four items " +
          "carried into this session, the integrated master schedule is nearly there and the name is " +
          "scheduled; capsule dive #3 (the gate is three consecutive dry dives) and the first System " +
          "Integration Diagram walkthrough are still open, along with the Phase 1 showcase and role " +
          "retrospective. Near-term: get the sensors ordered so the prototype phase can actually " +
          "start, build the hydraulic gripper and run it against the linear actuator with the trade " +
          "written down, finish the electrical schematic, and settle the motor control type. And " +
          "everybody RSVP on GroupMe — yes or no, no maybes.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.13/meeting-note.pdf"
      },
      {
        week:  "1.12",
        date:  "Sunday, September 6, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "690 Grams — Buoyancy Goes from Arithmetic to Measurement, and the Electrical Track Picks Its Language",

        recap:
          "Eleven of us at 1.12 — Trenton, Rhylan, Maddox, Liam, Isaac, Luke, Rebecca, Frankie, Oliver, " +
          "Eli, and Tyler — from 3:00 to 5:00. Almost everything on the table this week was a promise from " +
          "1.11 coming due. The headline is buoyancy again, but a different kind of buoyancy than last " +
          "time. At 1.11 we calculated the displacement of the PVC we had on hand and designed around the " +
          "number. This week we cut it, built it, and put it in water. Two 1-inch PVC buoyancy tubes, " +
          "455 mm end to end, 285.6 grams and 285.8 grams — two parts that were supposed to come out " +
          "identical came out identical, which is its own kind of good news. Both floated. Then we took " +
          "the measurement that actually matters: the ROV weighs 3,500 grams sitting on the bench and " +
          "690 grams once it is in the water. That second number is what a buoyancy design is aimed at, " +
          "and now we know it instead of guessing at it. The electrical track closed its 1.11 action item " +
          "too, and closed it properly — KiCad is the team's schematic and PCB tool, chosen with the pros " +
          "and cons written down, and ANSI is the symbol standard, chosen after comparing it against IEC " +
          "and NEMA. With a tool and a notation settled, they drew the first outline of how power actually " +
          "flows through the TriggerFish control box. The sensor and software track went after the float: " +
          "what a buoyancy engine is (a syringe that pulls water in to sink and pushes it out to rise), " +
          "what it requires (a watertight control box and a pressure sensor), and how a vehicle knows " +
          "which way is up (a 9-DoF IMU on the Raspberry Pi's I2C bus, Bosch or Adafruit, about twenty " +
          "dollars). Mechanical kept the TriggerFish frame moving in CAD and sketched manipulator " +
          "concepts. Management put the TVA grant into the season budget. And marketing started building " +
          "the slide show for STEAM night at Rainbow Elementary.",

        byNumbers: [
          { value: "11",    label: "students at the bench" },
          { value: "2",     label: "PVC buoyancy tubes built and float-tested" },
          { value: "690 g", label: "the ROV's weight in water — against 3,500 g in air" },
          { value: "3",     label: "symbol standards compared before choosing ANSI" }
        ],

        decisions: [
          "KiCad is the team's schematic and PCB tool, and the reasoning is on the record: it is free, the parts library is enormous, and the board space is unlimited. It is also complex, and some parts are hard to find. That is a trade the team made on purpose instead of defaulting into.",
          "ANSI is the team's electrical symbol standard. ANSI, IEC, and NEMA were all compared, and ANSI won because those are the symbols the team already recognizes. Which standard matters less than everybody drawing the same way — a documentation package that mixes notations is one the judges have to decode.",
          "Buoyancy is built and measured now, not calculated. Two 1-inch PVC tubes at 455 mm, 285.6 g and 285.8 g, both positively buoyant in the water test — and the vehicle they have to lift weighs 690 g in water against 3,500 g in air.",
          "The float's requirements get written before the float gets designed. A watertight control box and a pressure sensor are not optional, and the buoyancy engine is a syringe that takes water on to sink and pushes it out to rise.",
          "An IMU goes on the short list — 9 degrees of freedom, on the Raspberry Pi's I2C bus, with both Bosch and Adafruit offering one around twenty dollars. Yaw, pitch, and roll is how the vehicle knows its own orientation.",
          "The TVA grant is in the season budget. Money that has been awarded goes on the budget sheet, and the next question the CFO put to the team is what we should prototype — so the prototypes get costed instead of improvised."
        ],

        actionItems: [
          { item: "Bring candidate company names to the team for a vote (carried from 1.11)",                     owner: "Trenton (CEO)",       due: "by 1.13" },
          { item: "Finish the integrated master schedule — every sub-team on one calendar (carried from 1.11)",   owner: "Annabelle (COO)",     due: "by 1.13" },
          { item: "Decide what the team should prototype so it can be costed into the budget",                    owner: "Maddox (CFO)",        due: "by 1.13" },
          { item: "Fix the basic frame CAD",                                                                      owner: "Adrian (Mechanical)", due: "by 1.13" },
          { item: "Keep the manipulator brainstorm going — a pros-and-cons list for each way of moving the claw",  owner: "Eli (Payload)",       due: "by 1.13" },
          { item: "Research the sensor modules and bring back a recommendation",                                  owner: "Rhylan (Sensor)",     due: "by 1.13" },
          { item: "Finish the STEAM night slide show for Rainbow Elementary",                                     owner: "Lillian (Marketing)", due: "Sept 30" },
          { item: "Create the team Instagram account",                                                            owner: "Lillian (Marketing)", due: "by 1.13" },
          { item: "Get better photographs of the ROV for the marketing display",                                  owner: "Lillian (Marketing)", due: "by 1.13" }
        ],

        learned: [
          "Weight in air and weight in water are two different numbers, and the second one is what you design for. The ROV is 3,500 grams on the bench and 690 grams in the water — the water is already holding up most of it.",
          "Two parts that are supposed to be identical should measure identical. 285.6 grams and 285.8 grams out of the same build is evidence the process is repeatable, and repeatable is what you need when you build the second one and the third.",
          "A float test is cheap, fast, and final. You can argue with a calculation. You cannot argue with a tube that floats.",
          "Free is not the same as easy. KiCad costs nothing and gives you an enormous parts library and unlimited board space, and it is genuinely hard to learn and sometimes hard to find a part in. Writing both columns down is what turns a preference into a decision.",
          "There is more than one correct way to draw a resistor. ANSI, IEC, and NEMA are all real standards. The team picked ANSI because it already reads those symbols — and the choice matters mostly because everybody has to draw the same way.",
          "A buoyancy engine is a syringe. Draw water in and the float gets heavier and sinks; push it out and the float gets lighter and rises. The hard engineering is the watertight box around it and the pressure sensor that tells it how deep it is.",
          "An IMU is how a vehicle knows which way is up. Nine degrees of freedom gives you yaw, pitch, and roll, it talks to the Raspberry Pi over I2C, and it costs about twenty dollars — a lot of capability for the price of a pizza."
        ],

        studentOutcomes: [
          "Cut, assembled, and weighed two 1-inch PVC buoyancy tubes to a common spec, then float-tested both.",
          "Measured the ROV's mass in air and in water, and understood why the in-water number is the design target.",
          "Evaluated KiCad against the team's needs and wrote down the pros and cons before committing to it.",
          "Compared the ANSI, IEC, and NEMA electrical symbol standards and chose one for the whole team to draw in.",
          "Drew a first outline of how power flows through the TriggerFish control box.",
          "Researched vertical profiling floats and buoyancy engines, and turned that research into requirements instead of a wish list.",
          "Researched 9-DoF inertial measurement units for the Raspberry Pi, including how they interface and what they cost.",
          "Advanced the TriggerFish frame in CAD and sketched payload manipulator concepts.",
          "Started the outreach slide show for STEAM night at Rainbow Elementary."
        ],

        nextWeek:
          "Phase 1 still owes itself a closing — the final TriggerFish demonstration for parents, " +
          "stakeholders, and sponsors, and the role retrospective that goes with it. Four items have now " +
          "carried across two sessions and should close first: the company name vote, the integrated " +
          "master schedule, capsule dive #3 (the gate is three consecutive dry dives), and the first " +
          "walkthrough of a System Integration Diagram. The rest of the near-term work is concrete — the " +
          "frame CAD gets finished, the manipulator concepts get a written pros-and-cons list, the sensor " +
          "track brings back a recommendation, and the STEAM night slide show has a hard date: " +
          "September 30.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.12/meeting-note.pdf"
      },
      {
        week:  "1.11",
        date:  "Sunday, August 30, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "Do the Math — Buoyancy Stops Being a Guess, and the Company Starts Acting Like One",

        recap:
          "Fourteen of us at 1.11 — Trenton, Isaac, Luke, Maddox, Carter, Rebecca, Sam, Oliver, Eli, " +
          "Rhylan, Tyler, Adrian, Lillian, and Annabelle — from 3:00 to 5:00, matching the season's " +
          "biggest turnout. No pool this week and no build. This was a desk session, and it moved more " +
          "than most build nights do. The headline is buoyancy. Back at 1.8 we wrote down that we can't " +
          "tune buoyancy, that it's whatever the foam happens to give us. This week we stopped guessing " +
          "and started calculating: we worked out the water displacement of the PVC pipe we have on hand, " +
          "turned that number into how much lift each section actually provides, and designed a buoyancy " +
          "solution around the arithmetic instead of around a hunch. That is the difference between a " +
          "vehicle that floats and a vehicle you can trim. Alongside that, the mechanical track kept " +
          "closing out the PVC frame model in CAD and produced a V1 design of the payload manipulator, " +
          "with a cost breakdown of the whole concept so nobody falls in love with a claw we can't " +
          "afford. The electrical track spent the session learning to read and draw schematics — a " +
          "schematic is a language, and until you can read one you're guessing at what a circuit does. " +
          "The sensor track ran real comparisons: three camera modules against each other and two " +
          "pressure sensors against each other, judged against what the missions need rather than what " +
          "looks impressive. Management worked the integrated master schedule and the budget, and started " +
          "the conversation about the one thing a MATE company needs that we don't have yet — a name.",

        byNumbers: [
          { value: "14",  label: "students — matched the season high" },
          { value: "3",   label: "camera modules compared head to head" },
          { value: "2",   label: "pressure sensors on the short list" },
          { value: "V1",  label: "manipulator design, in CAD and costed" }
        ],

        decisions: [
          "Buoyancy is arithmetic from here forward. We calculated the water displacement of the PVC we have and built the design around that number — the 1.8 finding that we can't tune buoyancy is now being answered with math instead of more foam.",
          "The team needs a company name. Say Watt Robotics is the program; MATE teams compete as companies, and the company needs its own identity before the technical documentation and marketing display get written.",
          "The integrated master schedule stops being a document and gets integrated. Every sub-team's dates land on one calendar, and the schedule has to exist before the 2027 game manual drops in November.",
          "The budget gets finished against the grants actually in hand, not against a wish list. Cost enters the design conversation now, at concept, not after somebody has built the thing.",
          "Parts get compared against requirements before anything is bought. Cameras and pressure sensors go on a written short list, and the recommendation goes to the CFO with the reasoning attached."
        ],

        actionItems: [
          { item: "Bring three candidate company names to the team for a vote",                                    owner: "Trenton (CEO)",       due: "by 1.12" },
          { item: "Integrate the master schedule — every sub-team's deliverables on one calendar, before November", owner: "Annabelle (COO)",     due: "by 1.12" },
          { item: "Close the budget against confirmed grant funding",                                              owner: "Maddox (CFO)",        due: "by 1.12" },
          { item: "Finish the PVC frame model in CAD",                                                             owner: "Adrian (Mechanical)", due: "by 1.12" },
          { item: "Build the calculated buoyancy design and test whether the vehicle trims to neutral",             owner: "Mechanical group",    due: "by 1.12" },
          { item: "Pick a schematic and PCB drawing tool the whole electrical track will use",                     owner: "Electrical group",    due: "by 1.12" },
          { item: "Narrow to one camera and one pressure sensor, with the comparison written down",                owner: "Rhylan (Sensor)",     due: "by 1.12" },
          { item: "Cost out the V1 manipulator concept and bring it to the CFO",                                   owner: "Eli (Payload)",       due: "by 1.12" }
        ],

        learned: [
          "Buoyancy is a calculation, not a feeling. The displacement of a length of PVC pipe is a number you can work out at a desk, before you cut anything, and it tells you exactly how much lift you're going to get.",
          "A schematic is a language. Until you can read one, you are guessing at what a circuit does — and a team that guesses at its own wiring cannot troubleshoot it under pressure.",
          "Researching a part is not reading reviews. It is writing down what the mission requires and then checking each candidate against that list. Three cameras compared against requirements beats one camera chosen because it looked good.",
          "An integrated master schedule that hasn't been integrated is just a document. The value is in the merge — where two sub-teams find out they both need the same week.",
          "Cost belongs in the design conversation at concept, not after the build. The manipulator got a cost sheet at V1, which is the right time to learn a design is too expensive.",
          "MATE teams compete as companies, and a company has a name. That's not decoration — it's what goes on the technical documentation, the marketing display, and the poster at the regional."
        ],

        studentOutcomes: [
          "Calculated the water displacement of PVC pipe and converted it into usable lift, then designed a buoyancy solution from that number.",
          "Learned to read and draw electrical schematics — the notation, what the symbols mean, and how to trace a circuit on paper.",
          "Advanced the PVC frame model in CAD toward a finished assembly.",
          "Produced a V1 CAD design of the payload manipulator and built a cost breakdown of the concept.",
          "Ran a structured parts comparison: three camera modules and two pressure sensors, judged against mission requirements.",
          "Worked the integrated master schedule and the grant-based budget — the management side of an engineering program, not just the build side.",
          "Started the outreach and marketing track that MATE scores separately from the vehicle."
        ],

        nextWeek:
          "Class 1.12 closes Phase 1 — the final TriggerFish demonstration for parents, stakeholders, and " +
          "sponsors, plus the role retrospective. Before then: the company name goes to a vote, the budget " +
          "closes, the buoyancy design gets built and tested against the calculation, and the sensor track " +
          "brings back one camera and one pressure sensor with the reasoning written down. Two items from " +
          "the 1.11 plan did not happen this session and carry forward — capsule dive #3 (the gate is three " +
          "consecutive dry dives) and the first walkthrough of a System Integration Diagram.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.11/meeting-note.pdf"
      },
      {
        week:  "1.10",
        date:  "Sunday, August 23, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "The Org Chart Goes to Work — A New Motor Driver, and the Second Splash",

        recap:
          "Thirteen of us at 1.10 — Trenton, Isaac, Luke, Maddox, Carter, Rebecca, Sam, Frankie, Oliver, " +
          "Eli, Rhylan, Tyler, and Adrian — from 3:00 to 5:00. This was the first session run with the " +
          "structured roles we elected at 1.9, and the honest report is that it worked. People knew what " +
          "they owned and went and did it instead of waiting to be told. The build headline is that the " +
          "one-direction motor fault we have been carrying since 1.7 is finally closed. The electrical " +
          "track swapped in the replacement Sabertooth motor driver, found and resoldered a loose wire " +
          "while they were in there, and all four motors now run in both directions. Then we took the " +
          "vehicle back to the water for the second pool session, and the second splash told us more than " +
          "the first one did — because this time we knew what to look for. The nose sits up, the vehicle " +
          "is slow going forward, it gets noticeably harder to move the farther out it goes as the tether " +
          "drags, and it turns fast. Four observations, all of them useful, all of them written down. " +
          "Meanwhile the mechanical track took the TriggerFish CAD model to roughly forty percent, the " +
          "software track laid out the computing architecture it wants and started building the purchase " +
          "case to take to the CFO, the sensor track ruled out analog video and named a digital camera " +
          "candidate, and the payload track sketched claw concepts and ran into the real question — how " +
          "the joints actually move. Leadership spent their time on the unglamorous half: surveying " +
          "sub-roles, getting a schedule built before the game releases, and putting together a rough " +
          "bill of materials.",

        byNumbers: [
          { value: "4/4",  label: "motors running after the Sabertooth swap" },
          { value: "2nd",  label: "pool session of the season" },
          { value: "40%",  label: "TriggerFish CAD model complete" },
          { value: "13",   label: "students at the session" }
        ],

        retro: {
          title: "Second-splash observations",
          worked: [
            "All four motors run in both directions. The replacement Sabertooth plus a resoldered joint closed the fault we had been carrying since 1.7.",
            "The vehicle turns fast — yaw authority is not a problem, which tells us the horizontal thrust is there even if the forward speed is not.",
            "The first session with real roles ran itself. People knew what they owned and worked without being assigned tasks.",
            "We went into this splash with a list of things to watch, so the observations are specific instead of \"it felt slow.\""
          ],
          needsWork: [
            "The front of the ROV rides nose-up, every time. That is a trim problem, and it is almost certainly related to the next item.",
            "Forward speed is poor. A vehicle that flies nose-up is pushing water with its underside instead of moving through it — the two findings may be one finding.",
            "Tether drag scales with distance. The farther out the vehicle goes, the harder it is to move, which means the tether needs buoyancy management, not just more thrust.",
            "The control box is still analog. It got us into the water, but it cannot do what a mission run needs, and digitizing it is now an owned task."
          ]
        },

        decisions: [
          "The Sabertooth swap closes the 1.7 motor fault. Replacement driver in, loose wire resoldered, all four motors verified in both directions before the vehicle went in the water.",
          "The analog control box becomes a digital one. Analog got the TriggerFish into the pool; it is not the path to a vehicle that can fly a mission, and the conversion is now on somebody's plate.",
          "The computing architecture is settled in principle: a Raspberry Pi as the central hub, an Arduino handling the real-time motor signals, and the Pi carrying data topside. The Pi talks to the Arduino, and the Arduino talks to the motors.",
          "Analog video is ruled out. The SeaMATE TriggerFish Barracuda kit works, but a digital camera is what serves the image-recognition and modeling goals we have set — so the extra effort is worth it.",
          "The Raspberry Pi Camera Module 3 Wide NoIR is the sensor track's candidate to beat.",
          "Hardware requests go through the CFO with a written justification. The Raspberry Pi 4 Model B and the Arduino Mega 2560 R3 both get reviewed and presented before any money moves.",
          "The season schedule gets built before the game releases in November — not after, when everyone is reacting."
        ],

        actionItems: [
          { item: "Survey sub-roles so every lead knows who is on their sub-team",                                 owner: "All leads",           due: "by 1.11" },
          { item: "Build the season schedule before the 2027 game manual drops in November",                       owner: "Annabelle (COO)",     due: "by 1.11" },
          { item: "Turn the rough bill of materials into a costed list",                                           owner: "Maddox (CFO)",        due: "by 1.11" },
          { item: "Write the purchase case for the Raspberry Pi 4 Model B and Arduino Mega 2560 R3, present to CFO", owner: "Oliver (Software)",  due: "by 1.11" },
          { item: "Diagnose the nose-up trim and the poor forward speed — treat them as one problem first",        owner: "Frankie (Test) / Mechanical", due: "by 1.11" },
          { item: "Start converting the control box from analog to digital",                                       owner: "Electrical group",    due: "by 1.11" },
          { item: "Carry the TriggerFish CAD model past forty percent toward a complete assembly",                 owner: "Adrian (Mechanical)", due: "by 1.11" },
          { item: "Decide how the claw joints move — hydraulics or gears — and sketch the winner",                 owner: "Eli (Payload)",       due: "by 1.11" },
          { item: "Work out how the motors and the microcontroller actually talk to each other, signal by signal", owner: "Oliver (Software)",   due: "by 1.11" }
        ],

        learned: [
          "A motor that only runs one direction looks like a code problem right up until you swap the driver. We spent weeks with that fault; the fix was a new Sabertooth and a resoldered joint.",
          "Tether drag is a real force, not a nuisance. The vehicle got measurably harder to move the farther out it went, and no amount of extra thrust fixes a tether that is dragging — that is a buoyancy problem on the tether itself.",
          "Nose-up trim and slow forward speed are probably the same problem. A vehicle flying nose-high is shoving water with its belly. Chase the trim first and the speed may come with it.",
          "Choosing digital video over analog is a goals question, not a quality question. The Barracuda analog kit works fine — it just cannot feed the image recognition and modeling we want to do.",
          "The three-tier computing split has a reason behind it: the Pi is good at networking and video, the Arduino is good at precise timing, and asking either one to do the other's job is where teams lose their season.",
          "Wanting a part and getting a part are different steps. A purchase request goes to the CFO with a written case for why it is the right part — that is how a real company spends money.",
          "A claw is a joints problem before it is a claw problem. Hydraulics or gears is the decision that determines everything downstream."
        ],

        studentOutcomes: [
          "Ran the first working session under the elected org chart — leads owned their tracks without being assigned tasks.",
          "Replaced a failed motor driver and resoldered a bad joint, then verified all four motors in both directions before going in the water.",
          "Completed a second pool session and produced four specific, written handling observations instead of general impressions.",
          "Took a CAD model of the TriggerFish to roughly forty percent.",
          "Specified a computing architecture — Raspberry Pi as hub, Arduino for real-time motor control — and learned why the split exists.",
          "Compared analog and digital video paths and made a documented choice tied to team goals.",
          "Learned how a purchase request works inside a company: written justification, reviewed, presented to the CFO.",
          "Sketched manipulator concepts and identified the joint-actuation decision as the real design question."
        ],

        nextWeek:
          "Class 1.11 moves to the desk. The mechanical track calculates buoyancy properly instead of " +
          "guessing at foam, the electrical track learns to read schematics, the sensor track runs real " +
          "comparisons on cameras and pressure sensors, and management works the integrated master " +
          "schedule and the budget. The trim and speed findings from this splash go to the top of the " +
          "mechanical list.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.10/meeting-note.pdf"
      },
      {
        week:  "1.9",
        date:  "Sunday, August 16, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "Election Day — The Team Becomes a Company, and the ROV Gets a Brain",

        recap:
          "Class 1.9 is the day Say Watt Robotics stopped being a group of kids who build a robot " +
          "and became a company. Thirteen of us were there — Trenton, Rhylan, Luke, Frankie, Evan, " +
          "Annabelle, Maddox, Sam, Isaac, Adrian, Rebecca, Tyler, and Liam — from 3:00 to 5:00. " +
          "First we finished what we decided at 1.8 and actually registered where our documents " +
          "live: GitHub for code, Google Drive for everything else, with everybody signed up. Then " +
          "came the demo that made the digital side click — a mock remote operated vehicle running " +
          "on an Arduino microcontroller with a real graphical user interface, built across the " +
          "Arduino IDE and VS Code. Seeing a joystick move something on a screen through code we " +
          "could read is a different thing than reading about it. After that we talked about how " +
          "real engineering organizations work: the integrated product team, where the leads have " +
          "to talk to each other instead of building in parallel and colliding at the end, and the " +
          "integrated master schedule, which is the one calendar that says what every sub-team owes " +
          "and when. Then we ran the elections. We went back through everyone's stated position " +
          "preferences from 1.8 and seated the three executives — Trenton as CEO, Maddox as CFO, " +
          "Annabelle as COO — and the executives turned around and assigned the lead roles " +
          "themselves. Seventeen positions, every one of them filled, every one of them a real job " +
          "with real duties. Nobody on this team is a spare part.",

        byNumbers: [
          { value: "17",  label: "positions filled — every one a real job" },
          { value: "3",   label: "executives seated, who then picked the leads" },
          { value: "13",  label: "students at the session" },
          { value: "2",   label: "systems of record — GitHub and Drive" }
        ],

        todaysRoles: [
          { role: "CEO",                                          holder: "Trenton"   },
          { role: "CFO",                                          holder: "Maddox"    },
          { role: "COO",                                          holder: "Annabelle" },
          { role: "CTO / Chief Engineer",                         holder: "Isaac"     },
          { role: "Mechanical Lead",                              holder: "Adrian"    },
          { role: "Propulsion Lead",                              holder: "Sam"       },
          { role: "Payload / Manipulator Lead",                   holder: "Eli"       },
          { role: "Buoyancy / Stability Control Lead",            holder: "Evan"      },
          { role: "Electrical / Power Lead",                      holder: "Liam"      },
          { role: "Sensor Lead",                                  holder: "Rhylan"    },
          { role: "Tether Lead",                                  holder: "Rebecca"   },
          { role: "Pilot Station / Control Lead",                 holder: "Tyler"     },
          { role: "Software / Telemetry Lead",                    holder: "Oliver"    },
          { role: "Test & Quality / Safety & Compliance Lead",    holder: "Frankie"   },
          { role: "Marketing / Communications / Public Outreach", holder: "Lillian"   },
          { role: "Document Manager Lead",                        holder: "Luke"      },
          { role: "Strategic Lead",                               holder: "Carter"    }
        ],

        rolesNote:
          "The three executive officers were seated first, from the position preferences every " +
          "student wrote down at 1.8. The executives then assigned the lead roles themselves — " +
          "which is how it works in a real company, and which means the leads answer to teammates, " +
          "not to a coach. Full duty lists for every position are on the Team page.",

        decisions: [
          "GitHub for code, Google Drive for everything else — registered, not just agreed to. Everybody has an account and knows which system a given file belongs in.",
          "The three executives were seated from the students' own stated preferences, and then the executives assigned the leads. Coaches did not hand out the titles.",
          "Every position on the org chart is a real job with a written duty list. A title nobody can describe the work of is not a title.",
          "The team runs as an integrated product team. Leads are expected to talk to each other during the week, not discover a conflict at integration.",
          "The COO owns an integrated master schedule — one calendar, every sub-team's deliverables and dates on it."
        ],

        actionItems: [
          { item: "Publish the integrated master schedule — every sub-team's deliverables and due dates on one calendar",   owner: "Annabelle (COO)",  due: "by 1.10" },
          { item: "Run the first integrated product team meeting with all leads reporting status",                          owner: "Trenton (CEO)",    due: "by 1.10" },
          { item: "Confirm every student has GitHub and Google Drive access, and file the first documents in the right place", owner: "Luke (Document Manager)", due: "by 1.10" },
          { item: "Each lead reads their duty list and comes back with the first three things they own this season",        owner: "All leads",        due: "by 1.10" },
          { item: "Extend the Arduino mock-ROV demo toward the real vehicle — joystick to microcontroller to motor driver", owner: "Oliver (Software)", due: "by 1.10" },
          { item: "Carry over from 1.8: tunable buoyancy design, motor-placement trade study, and the Sabertooth swap",     owner: "Adrian / Evan / Liam", due: "by 1.10" }
        ],

        learned: [
          "An integrated product team is not a seating chart. The point is that the person designing the frame and the person designing the payload talk to each other while there's still time to change something — not at integration, when the only option left is a workaround.",
          "An integrated master schedule is what turns \"we should probably do that soon\" into a date somebody owns. One calendar, every sub-team, every deliverable.",
          "A microcontroller with a GUI is the bridge between what we built and what we need. The mock ROV demo showed the whole chain — joystick input, code we can read, something moving in response — and that chain is what makes a vehicle flyable instead of just powered.",
          "The Arduino IDE and VS Code are both tools for the same job, and knowing why you'd reach for each one is part of learning the craft.",
          "Picking leaders from what people actually want to do beats assigning by who's loudest. Everyone wrote down preferences a week before anyone got a title.",
          "Executives who pick their own leads own the outcome differently than executives who inherit them."
        ],

        studentOutcomes: [
          "Every student on the team now holds a named position with a written duty list — seventeen real jobs, no spare parts.",
          "Saw a complete digital control chain end to end: joystick input, Arduino microcontroller, code in the IDE, and a graphical interface responding in real time.",
          "First exposure to two professional development environments — the Arduino IDE and VS Code — and why a team might use both.",
          "Learned what an integrated product team and an integrated master schedule are, and why engineering organizations that skip them fail at integration.",
          "Registered on the team's real systems of record: GitHub for code, Google Drive for documents.",
          "Practiced how a real organization seats leadership — stated preferences first, executives seated from them, executives assigning their own leads."
        ],

        nextWeek:
          "Class 1.10 is the first week the org chart has to do actual work. The COO publishes the " +
          "integrated master schedule, the CEO runs the first integrated product team meeting, and " +
          "every lead comes back with the first three things they own. The engineering carryover " +
          "from 1.8 is still live: tunable buoyancy, the motor-placement trade study, and the " +
          "Sabertooth swap. And the software track keeps pushing the Arduino demo toward the real " +
          "vehicle.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.9/meeting-note.pdf"
      },
      {
        week:  "1.8",
        date:  "Sunday, August 9, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "Debrief and Go Digital — Grading the First Splash, Then Opening the Electronics Lab",

        recap:
          "Class 1.8 was the biggest turnout of the season — fourteen of us: Trenton, Rhylan, Luke, " +
          "Frankie, Evan, Carter, Maddox, Sam, Lillian, Isaac, Adrian, Rebecca, Tyler, and Liam — " +
          "from 3:00 to 5:00. No build tonight. We started by grading our own work on the first " +
          "splash, and we made ourselves write down both columns: six things that worked and six " +
          "things that have to change. The good column is real — the buoyancy devices did their job, " +
          "the center of mass sat below the center of buoyancy the way it's supposed to, the tether " +
          "waterproofing held, the frame stayed together, some of the motors ran, and the cart turned " +
          "out to be a genuinely good control platform. The other column matters more: we can't tune " +
          "buoyancy yet, the foam won't stay on, one motor still only runs one direction, the whole " +
          "thing is slow, the control station takes deliberate effort to make the ROV do what you " +
          "want, and our motor placement may not be the right one. Then we looked at the entire " +
          "season, start to finish, so everybody can see where this is going. We went through the " +
          "company — why MATE runs the team like one, and what each position actually does — and " +
          "every student wrote down their top three. Last hour we stood up an electronics lab: " +
          "HackPacks and computer stations, and a first pass at the digital side of the house — " +
          "Arduino Nano, servos, stepper motors, LED displays, and the IDE we'll write the code in. " +
          "We closed on how the team is going to work together: GitHub for anything that's code, " +
          "Google Drive for everything else.",

        byNumbers: [
          { value: "14",  label: "students — biggest turnout yet" },
          { value: "6",   label: "things that worked on the first splash" },
          { value: "6",   label: "problems named for the fix list" },
          { value: "1st", label: "digital electronics lab" }
        ],

        retro: {
          title: "First-splash retrospective",
          worked: [
            "The buoyancy devices did their job — the vehicle floated the way we intended it to.",
            "Center of mass sat below center of buoyancy. The ROV self-rights instead of rolling over, which is the whole reason we stack it that way.",
            "Tether waterproofing held. No intrusion through the tether run.",
            "Some of the motors worked — enough thrust to move the vehicle under control.",
            "The cart earned its place. We used it to haul everything to the pool and then as the topside control platform, and it was good at both.",
            "The frame stayed together. Everything we cut, drilled, and set-screwed in 1.5 through 1.7 held up in the water."
          ],
          needsWork: [
            "We can't tune buoyancy. Right now it's whatever the foam gives us — there's no way to trim the vehicle to neutral, and we need one.",
            "The buoyancy foam won't stay attached to the ROV. The mounting method has to change.",
            "One motor still only runs in one direction — the open Sabertooth fault from 1.7.",
            "The vehicle is slow. Slower than it should be, and we don't yet know whether that's thrust, drag, voltage, or all three.",
            "The control station takes deliberate effort. Making the ROV do what the operator wants is harder than it should be — that's an interface and mixing problem, not a pilot problem.",
            "Motor placement may be wrong. Alternative thrust vectors are on the table for the next frame revision."
          ]
        },

        decisions: [
          "Buoyancy becomes a tunable system, not a fixed one. \"Some foam attached to the frame\" is not a design — we need a way to add and remove trim, and a mount that survives the water.",
          "Motor placement is reopened. The first splash gave us real handling data, so alternative thrust vectors get evaluated against that instead of against a sketch.",
          "The team goes digital. Analog got the vehicle into the water; the Arduino Nano, servos, steppers, and displays we set up tonight are the path to a vehicle that can fly a mission.",
          "GitHub for code, Google Drive for everything else. One place per kind of file, decided now — before there are forty files and nobody knows which copy is current.",
          "Every student named a top-three position tonight. Elections come next, and nobody gets a title without knowing what the job actually is."
        ],

        actionItems: [
          { item: "Design a tunable buoyancy solution — adjustable trim plus a foam mount that stays attached in the water", owner: "Mechanical group", due: "by 1.9" },
          { item: "Trade-study alternative motor placements against the first-splash handling notes, not against a sketch",   owner: "Mechanical group", due: "by 1.9" },
          { item: "Close out the one-direction motor fault with the replacement Sabertooth 2x5 and re-measure",              owner: "Electrical group", due: "by 1.9" },
          { item: "Find the cause of the slow speed — separate thrust, drag, and voltage drop before changing anything",     owner: "Electrical group", due: "by 1.9" },
          { item: "Collect every student's top-three position picks and set an election date",                               owner: "Coach John",       due: "by 1.9" },
          { item: "Stand up the team GitHub org and the Drive folder structure; get every student an account and access",    owner: "Coach John",       due: "by 1.9" },
          { item: "Keep working the HackPack exercises between meetings — Arduino Nano, servo, stepper, and display",        owner: "All students",     due: "ongoing" }
        ],

        learned: [
          "A retrospective only works if you write both columns. It's easy to list what broke; it's just as important to write down what held, because that's the part you don't want to accidentally redesign away. Center of mass below center of buoyancy worked — so it stays.",
          "\"It's slow\" is not a diagnosis. Slow could be thrust, drag, voltage drop down the tether, or a motor that isn't pulling its share. Naming the candidates is the first step; measuring them is the second.",
          "\"The control station required deliberate control\" is an engineering finding, not a complaint about the pilot. When the operator has to fight the interface, the interface is the thing to fix.",
          "Buoyancy you can't adjust isn't really designed — it's whatever the foam happened to give you. A real vehicle has a way to trim to neutral and a mount that survives the water.",
          "Analog electronics got us into the pool. Digital is what makes the vehicle controllable — a microcontroller between the joystick and the motors is what turns raw throttle into something a pilot can actually fly.",
          "Deciding where files live before you have a lot of them is cheap. Deciding after is expensive. Code in GitHub, everything else in Drive."
        ],

        studentOutcomes: [
          "Ran a structured engineering retrospective on their own vehicle — separating what held up from what has to change, and writing both down honestly.",
          "Saw the full season laid out end to end, so this stops being a series of Sundays and starts being a project with a deadline.",
          "Learned what each company position actually does, and picked a top three. Choosing a role you understand is a different thing than volunteering for a title.",
          "First hands-on with digital electronics — Arduino Nano, servos, stepper motors, and LED displays on the HackPack stations, plus a first look at the IDE they'll write the code in.",
          "First exposure to version control and shared storage as a team practice: GitHub for code, Google Drive for everything else."
        ],

        nextWeek:
          "Class 1.9 turns the fix list into hardware. The tunable-buoyancy design and the foam mounting " +
          "get worked, the alternative motor placements get traded against what the first splash actually " +
          "showed us, and the electrical group closes out the one-direction motor with the replacement " +
          "Sabertooth. The HackPack work keeps going in parallel — every student needs to be comfortable " +
          "with the Nano before the code that flies this thing gets written. And elections are coming: " +
          "everyone named a top three tonight.",

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.8/meeting-note.pdf"
      },
      {
        week:  "1.7",
        date:  "Sunday, July 26, 2026",
        time:  "3:00 – 5:00 PM",
        theme: "First Splash — The ROV Gets Wet, and We Meter a Fault All the Way Down",

        heroPhoto: {
          src:     "assets/meetings/1.7/00-hero-poolside-first-splash.jpg",
          alt:     "Three Say Watt Robotics students at the edge of the pool at Class 1.7 with the four-motor PVC ROV on pool-noodle floats, the tether coiled on the deck, and the yellow TriggerFish control box on the cart beside them.",
          caption: "Poolside, minutes before the first splash — the frame on noodle floats, the tether flaked out on the deck, and the yellow control box powered up on the cart. Seven weeks from a box of PVC to a vehicle that goes in the water.",
          requiresConsent: false
        },

        recap:
          "Class 1.7 was the first time the ROV got wet. Eleven of us — Trenton, Rhylan, Luke, " +
          "Frankie, Evan, Carter, Maddox, Annabelle, Lillian, Madelyn, and Isaac — worked from " +
          "3:00 to 5:00. We started by connecting all four motors to the tether, testing the " +
          "motor pairs on each tether line and checking polarity on every one before anything " +
          "got power. On the frame we drilled set screws into the side-panel frame and cut the " +
          "vertical pole for 60° and 45°. The 70° angle that was on our cut list didn't survive " +
          "testing — at 70° we couldn't fit both vertical motors in at the same time, so the " +
          "frame told us the answer instead of the drawing. Then we ran the waterproofing check " +
          "and went in the water for the first time. That's where the problems showed up. Motor " +
          "4 only spins one direction, and it's inconsistent about it. So we metered the whole " +
          "chain instead of guessing: the right Sabertooth gave motor 3 a full 12 V at full " +
          "throttle both ways, but motor 4 got 6 V one way and 12 V the other. The left " +
          "Sabertooth gave motors 1 and 2 a full 12 V both ways. The joystick read 2.5 V at " +
          "center and 5 V at max — both correct — and we swapped the joystick anyway and got " +
          "the exact same error. Everything upstream checks out, so the fault is the board. We " +
          "ordered a new Sabertooth 2x5. Both vertical motors also only push the robot up and " +
          "never down, and that one is still open. Next up: sensors, microcontrollers, and " +
          "taking this ROV from analog to digital.",

        byNumbers: [
          { value: "11",   label: "students on the build" },
          { value: "4",    label: "motors connected to the tether" },
          { value: "1st",  label: "in-water test of the vehicle" },
          { value: "6 V",  label: "on motor 4 where 12 V belonged" }
        ],

        safety: [
          "Waterproofing check happens before anyone goes near the water — it is a gate, not a formality. We checked seals and penetrators dry-side first, and nothing got wet until that check was done.",
          "Polarity verified on every motor pair before power. Four motors, four checks, no assumptions.",
          "Poolside discipline: dry hands on the control box, the tether flaked out on the deck where it can't tangle a swimmer, and everyone clear of the vehicle before power goes on.",
          "When a motor misbehaves, you do not fix it by running it harder. Power down, get the meter out, and measure."
        ],

        decisions: [
          "The 70° vertical-motor angle is out. Testing showed the frame can't fit both vertical motors at 70° at the same time, so we cut the vertical pole for 60° and 45° instead. Test result beats cut list.",
          "Order a replacement Sabertooth 2x5. We are replacing the board because we measured it, not because we're out of ideas — the joystick, the wiring, and the left Sabertooth all read correct.",
          "Change one variable at a time. Swapping the joystick was the controlled experiment that ruled out the input side; the error stayed, and that told us more than a fix would have.",
          "The next research track is taking the ROV from analog to digital — sensors and microcontrollers. Analog got us into the water; it won't get us through a mission."
        ],

        waterproofing: [
          "Pre-splash inspection: motor seals and the tether run checked on the deck before anything went in the water. Passing that check is what earned the first splash — no check, no pool.",
          "Run one went in deliberately positively buoyant, on pool-noodle floats, with a swimmer alongside as spotter. If the controls quit on the first splash, the vehicle comes back up on its own instead of sitting on the bottom.",
          "The floats came off for the second run and the vehicle held station under the surface on the tether — which is also where the up-only vertical-motor behavior became obvious.",
          "The faults we found traced to the electronics, not to water: motor 4's one-direction anomaly reproduced at the Sabertooth outputs with a multimeter, off the water.",
          "Standing rule going forward: log the waterproofing check in the Pool-Test Log every session, pass or fail. A check nobody wrote down didn't happen."
        ],

        actionItems: [
          { item: "Install the new Sabertooth 2x5 when it arrives and re-run the full-throttle voltage measurement on all four motors, both directions", owner: "Electrical group", due: "by 1.8" },
          { item: "Diagnose why both vertical motors only drive the robot up and never down — check thrust direction, wiring, and mixing before blaming the board",  owner: "Electrical group", due: "by 1.8" },
          { item: "Finish mounting the vertical motors on the 60° and 45° cuts, and write up why 70° was rejected in the engineering notebook",                    owner: "Frame group",      due: "by 1.8" },
          { item: "Start the analog-to-digital research: candidate microcontrollers, depth and sensor options, and what each one costs",                          owner: "Sunday cohort",    due: "by 1.8" },
          { item: "Log the full Sabertooth voltage table and the joystick readings in the engineering notebook — this is the evidence behind the board swap",      owner: "Notetaker",        due: "by 1.8" }
        ],

        learned: [
          "How to isolate a fault instead of guessing at it. Motor 4 only spun one direction, so we measured the known-good channels first — left Sabertooth, motors 1 and 2, 12 V both ways; right Sabertooth, motor 3, 12 V both ways — then the suspect one: motor 4 at 6 V one way and 12 V the other. Then the input: joystick center 2.5 V, joystick max 5 V, both correct. Working from good to bad is what turns a mystery into a part number.",
          "Change one variable at a time. We swapped the joystick even though it metered fine, and the error came back identical. A test that doesn't fix anything still eliminates something.",
          "Testing beats the plan on paper. 70° was on our cut list from 1.6 and it did not survive contact with the actual frame — both vertical motors wouldn't fit. 60° and 45° came out of the build, not the drawing.",
          "Polarity is a check, not an assumption. Four motors got wired to the tether tonight and all four got verified before power. That's the cheapest ten minutes on the whole build.",
          "Two vertical motors that only go up are a different problem than a motor that runs slow. Direction and speed fail in different ways, and naming which one you have is half the diagnosis."
        ],

        studentOutcomes: [
          "Wired four motors to the tether, tested each motor pair on its tether line, and verified polarity on all four before any power was applied.",
          "Ran a real fault-isolation sequence with a multimeter — measure the known-good channels, then the suspect channel, then the input — and reached a defensible conclusion: replace the controller.",
          "Drilled set screws into the side-panel frame and cut vertical pipe to angle, then learned a design constraint by testing it rather than by drawing it.",
          "First in-water operation of the vehicle the team built, including running the pre-splash waterproofing check as the gate for going in at all.",
          "First exposure to what 'analog to digital' means for this ROV — and why the sensors-and-microcontroller track is the next real jump in capability."
        ],

        nextWeek:
          "Class 1.8 is Build & Iterate I. The replacement Sabertooth 2x5 goes in and every motor " +
          "gets re-measured at full throttle in both directions. The vertical-motor problem — up " +
          "but never down — gets chased down to a cause. The frame group finishes mounting the " +
          "vertical motors on the 60° and 45° cuts. And the whole team starts the research that " +
          "takes this vehicle from analog to digital: sensors, microcontrollers, and what it " +
          "costs to get there.",

        photos: [
          { src: "assets/meetings/1.7/01-motor-pairs-control-box-bench.jpg", caption: "Before the pool — testing the motor pairs on each tether line at the bench, with the yellow TriggerFish control box open and the tether coiled beside it. Polarity got checked on all four motors here, not at poolside." },
          { src: "assets/meetings/1.7/02-first-in-water-test-piloting.jpg",  caption: "The first in-water test, hands on the joysticks. This is the run where motor 4 showed the one-direction anomaly that sent us to the multimeter." }
        ],

        videos: [
          { src:     "assets/meetings/1.7/03-first-splash-noodle-floats.mp4",
            poster:  "assets/meetings/1.7/03-first-splash-noodle-floats.jpg",
            caption: "The first splash. Run one went in deliberately positively buoyant on pool-noodle floats — if the controls quit, the vehicle surfaces on its own instead of sitting on the bottom — with a swimmer alongside as spotter and the tether tended from the deck." },
          { src:     "assets/meetings/1.7/04-submerged-run-vertical-motors.mp4",
            poster:  "assets/meetings/1.7/04-submerged-run-vertical-motors.jpg",
            caption: "Noodles off, hovering on the tether over the 5-foot mark. This is the run where \"both vertical motors only go up\" stopped being a theory — the vehicle would climb on command and would not drive itself back down." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.7/meeting-note.pdf"
      },
      {
        week:  "1.6",
        date:  "Sunday, July 19, 2026",
        time:  "3:00 – 5:30 PM",
        theme: "TriggerFish Setbacks — Steps Back That Move Us Forward",

        heroPhoto: {
          src:     "assets/meetings/1.6/00-hero-rebecca-tether-solder.jpg",
          alt:     "Rebecca soldering the topside tether lead onto an 8-pin connector at Class 1.6, with the SeaMATE color-coded pinout reference on the counter next to her.",
          caption: "Rebecca on the topside tether lead — solder iron in one hand, the SeaMATE 8-conductor pinout reference at her elbow. She did the joints beautifully. And then we had to take them all apart.",
          requiresConsent: false
        },

        recap:
          "Class 1.6 was a night of setbacks that turned into the whole lesson. Four of us " +
          "— Rebecca, Tyler, Frankie, and Isaac — worked the TriggerFish control-box side of " +
          "the build from 3:00 to 5:30. Rebecca soldered the topside tether lead onto the " +
          "8-pin connector, and she did it really well. Then we tried to seat the metal " +
          "cover — and the eight color-coded conductors were too long to fit inside. " +
          "Everything had to come apart. Cables trimmed shorter. All eight joints re-soldered. " +
          "About an hour and a half we won't get back. On the bench test we still couldn't " +
          "get the LED indicators to read anything but red — polarity is off somewhere and " +
          "none of us can tell why yet, so Coach John's staying on the TriggerFish " +
          "manufacturer to sort it out before we power anything up. While the tether work " +
          "was happening, the rest of the team broke off to install the backplate into the " +
          "yellow Pelican case. Halfway through, one of the power cables came undone inside " +
          "a plastic protective sleeve. Re-setting that crimped joint was precision work — " +
          "no room to force it — and it swallowed another chunk of the night. But by the " +
          "end we did get the tether backplate mounted onto the case and the video wire " +
          "soldered onto the backplate. Two lessons from tonight, and both of them landed " +
          "hard: sometimes you have to take a step backward to take a step forward — that's " +
          "what perseverance actually looks like. And watch the whole install video before " +
          "you start work, even when the task feels intuitive. The gotchas live in the " +
          "parts you'd skip.",

        byNumbers: [
          { value: "4",           label: "students on the Sunday cohort" },
          { value: "8",           label: "conductors re-soldered on the tether" },
          { value: "~1.5 hr",     label: "solder rework" },
          { value: "1",           label: "video wire on the backplate (installed)" }
        ],

        safety: [
          "Watch the full install video before starting the work — even when the task feels intuitive. Half of tonight's rework would have been caught by finishing the video first.",
          "A crimped joint inside a plastic sleeve is a precision job, not a strength job. When it comes apart, force won't fix it — slowing down will.",
          "Cables that are too long for the enclosure force reworks that stress joints. Measure the enclosure clearance BEFORE the final solder, not after.",
          "Do not power up a board with the LED indicators reading reversed polarity. Meter it, ask the manufacturer, verify — then power."
        ],

        decisions: [
          "Watch the full install video before starting the work, every time. The gotchas — like cable-length versus enclosure clearance — live in the parts you'd skip.",
          "Measure cable length against the enclosure BEFORE the final solder. Cable management is a design step, not a cleanup step.",
          "Do not smoke-test the control board until the TriggerFish manufacturer answers on the reversed LED polarity. Verified beats \"probably working.\"",
          "Perseverance is the standard on this team: setbacks get named and worked through, not skipped over. Tonight was ninety minutes of the same solder done twice — and we still finished the video wire and the backplate."
        ],

        actionItems: [
          { item: "Follow up with the TriggerFish manufacturer on the reversed LED polarity — and hold power-up until the answer is in", owner: "Coach John",              due: "ongoing" },
          { item: "Standing rule: measure the enclosure clearance BEFORE final solder — \"measure the space, not the wire\"",           owner: "Sunday cohort",           due: "ongoing" },
          { item: "Cut vertical-motor pipe segments at 45° / 65° / 75° (SOHCAHTOA on the length)",                                       owner: "Frame group",             due: "by 1.7" },
          { item: "Trade-study depth sensor (analog vs digital) and pick a camera + display path",                                       owner: "Sunday cohort",           due: "by 1.8" },
          { item: "Continue backplate wiring and finish the control-box case assembly",                                                   owner: "Sunday cohort",           due: "by 1.7" }
        ],

        learned: [
          "Sometimes you take a step backward to take a step forward. Rebecca soldered the topside tether beautifully — and we still had to undo every joint because the cables were too long for the cover. That's ninety minutes of the same solder done twice. It's not failure — it's what a rework looks like when we catch a problem before it ships to the pool.",
          "Watch the whole video before you start. Even with a strong intuitive sense of what to do, the video is where the gotchas live — like cable-length-versus-enclosure-space — that intuition doesn't warn you about.",
          "A crimped joint inside a plastic sleeve is a precision job, not a strength job. When the power cable came apart during the backplate install, force wasn't going to fix it. Slowing down did.",
          "When the bench-test LEDs come back the wrong color, you don't power up and see what happens. You meter the board, you ask the manufacturer, and you don't move on until you understand why."
        ],

        studentOutcomes: [
          "First hands-on solder of the topside tether — 8 color-coded conductors mapped to the SeaMATE pinout — including the humbling experience of taking every joint apart and doing it over.",
          "First TriggerFish backplate mounted into the yellow Pelican control-box housing; first video wire soldered to the backplate.",
          "Real debugging experience: a bench-test result (reversed LED polarity) that doesn't yet have an answer — and the discipline to stop, meter, and reach the manufacturer instead of powering through.",
          "The reflex of watching the full reference video before starting the work — the same difference between a \"working\" build and a \"crafted\" one we named at 1.3."
        ],

        nextWeek:
          "Class 1.7 is Capsule Build & First Splash — the team builds the watertight capsules " +
          "and heads to the pool for the first time. Every kid in the water. Capsule drop #1 " +
          "with the towel check. Meanwhile the electronics track keeps chasing the LED-polarity " +
          "issue with the TriggerFish manufacturer, and the frame group cuts the 45° / 65° / 75° " +
          "pipe segments the vertical motors get mounted at.",

        photos: [
          { src: "assets/meetings/1.6/01-triggerfish-guide-and-case.jpg", caption: "The SeaMATE TriggerFish Guide open on the laptop (\"TF Installing the Tether Connector\") next to the yellow Pelican case with the backplane in hand. The Guide has been the team's procedural reference of record since 1.3." },
          { src: "assets/meetings/1.6/02-triggerfish-case-installation.jpg", caption: "Two of the team working the tether backplate onto the SeaMATE TriggerFish case; Rebecca still on the topside tether solder in the background. Parallel tracks all night." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.6/meeting-note.pdf"
      },
      {
        week:  "1.5",
        date:  "Sunday, July 12, 2026",
        time:  "3:00 – 4:45 PM",
        theme: "The Frame Becomes Real — PVC Cut List, Control Board, Peer-Taught CAD",

        heroPhoto: {
          src:     "assets/meetings/1.5/00-hero-pvc-frame-assembled.jpg",
          alt:     "Coach holding up the fully assembled four-motor TriggerFish PVC frame at Class 1.5, with team members on the couch in the background.",
          caption: "The four-motor TriggerFish frame — cut from a cut list and assembled in one session. Everything is on it now except the motors. Six weeks ago this was a box of pipe and fittings.",
          requiresConsent: false
        },

        recap:
          "Class 1.5 was the day the frame stopped being sketches on paper and became " +
          "something you can pick up with two hands. Nine of us were there — Trenton, " +
          "Rhylan, Rebecca, Liam, Maddox, Evan, Tyler, Isaac, and Trooper — and the " +
          "meeting ran 3:00 to 4:45. The night split three ways: cutting and building " +
          "the PVC frame, finishing the control board, and CAD. On the frame, we did " +
          "the talking before the cutting — cutter safety, what PVC we're using, and " +
          "the cut list — and then cut and assembled the full TriggerFish frame in the " +
          "four-motor configuration. It's fully built now, motors being the only thing " +
          "left to hang on it. The cutting taught us a few things the direct way: have " +
          "somebody hold both ends of the pipe so the offcut doesn't get flung, use the " +
          "first good piece as the template for every piece like it, mark every cut with " +
          "an Expo marker before the blade touches the pipe, and remember the PVC cutter " +
          "doesn't leave a flush edge — every piece needs a cleanup pass before it seats. " +
          "On the control board, we finished soldering the backboard. We still have to " +
          "screw in the tether wires, and we're short a few wires. We also hit a real " +
          "problem: the LED polarity is coming back reversed and we haven't figured out " +
          "why yet. Get a board like this wired wrong enough and it turns into a toxic " +
          "smoke machine — so instead of powering it up to see what happens, we checked " +
          "it with a multimeter, and we may contact the manufacturer to be sure. On CAD, " +
          "Trenton ran lessons for Rhylan, Tyler, Evan, and Maddox; the group built a " +
          "LEGO-block-style model in Onshape, and it's going into a shared \"Learning CAD\" " +
          "folder so everybody can learn from it. Goals for next time: mount the motors, " +
          "weigh the frame, test buoyancy, and finish the control board.",

        byNumbers: [
          { value: "4-motor",     label: "frame config, assembled minus motors" },
          { value: "4",           label: "kids taught CAD by a teammate" },
          { value: "1",           label: "wiring bug to solve (LED polarity)" },
          { value: "1 hr 45 min", label: "meeting duration" }
        ],

        safety: [
          "PVC cutting: have somebody hold both ends of the pipe so the offcut can't get flung across the bench when the cut finishes.",
          "Measure, mark with an Expo marker, then cut. The mark comes before the blade — never cut to an eyeballed line.",
          "Use the first good piece as the template for every identical piece after it. Copying a known-good cut beats re-measuring, which is just more chances to be wrong.",
          "Know the tool's limit: the PVC cutter doesn't leave a flush, square face, so every cut needs a cleanup pass before the pipe will seat fully into a fitting.",
          "On the control board — wire it right or don't power it. A miswired board isn't just dead, it's a \"toxic smoke machine.\" That's why the board gets a multimeter check before power ever touches it."
        ],

        decisions: [
          "Build the frame in the four-motor TriggerFish configuration. Assemble the full PVC skeleton first; motors go on last.",
          "Cut discipline is fixed: talk through the cut list and safety first, mark with an Expo marker, cut, then template every identical piece off the first good one.",
          "Don't power the control board until the wiring is verified. The LED polarity came back reversed with no obvious cause, so the board gets a multimeter trace — and we contact the manufacturer before any smoke test.",
          "CAD gets taught peer-to-peer. Trenton runs the lessons, and every practice model lives in a shared \"Learning CAD\" folder so the whole team can see and copy the work."
        ],

        actionItems: [
          { item: "Trace why the LED polarity reads reversed on the control board — multimeter check, and contact the manufacturer if the board is otherwise correct", owner: "Control-board group", due: "by 1.6" },
          { item: "Screw in the tether wires and source the missing wires to finish the backboard",                                                                    owner: "Control-board group", due: "by 1.6" },
          { item: "Mount the four motors onto the assembled PVC frame",                                                                                                owner: "Frame group",        due: "1.6" },
          { item: "Weigh the completed frame and run a first buoyancy test",                                                                                           owner: "Sunday cohort",      due: "1.6" },
          { item: "Keep the \"Learning CAD\" folder going — every kid uploads their practice Onshape model",                                                            owner: "CAD group (Trenton lead)", due: "ongoing" },
          { item: "Start the plan to move from analog to digital control and pick a code editor",                                                                      owner: "Advisor + team",     due: "by Aug 15" }
        ],

        learned: [
          "A PVC cutter is fast but not precise. It won't leave a flush, square face, so every cut needs a cleanup pass before the pipe seats fully. Knowing a tool's limits is part of using it well.",
          "The template trick beats re-measuring. Cut one piece right, then use it as the master for every identical piece — re-measuring each cut is just more chances to introduce an error.",
          "A control board is one of the few parts on the ROV that can fail dangerously. \"Working\" isn't the bar — verified is. Reversed LED polarity is a signal to stop, meter the board, and call the manufacturer, not to power up and hope.",
          "Teaching is how you find out whether you actually understand something. Trenton didn't just do the CAD — he taught four teammates to build a model from scratch, which is a harder skill than drawing it himself."
        ],

        studentOutcomes: [
          "First full ROV frame in hand — the four-motor TriggerFish PVC skeleton, cut from a cut list and assembled in one session, with only the motors left to mount.",
          "Real shop technique on the PVC cutters: hold both ends, mark before cutting, template off the first piece, and account for the non-flush cut.",
          "Finished the backboard soldering and met a genuine debugging problem — a reversed LED polarity with no obvious cause — and learned the right first move is to meter it, not to power it.",
          "Peer-taught CAD: four kids built their first Onshape \"LEGO-block\" model with a teammate teaching, and the work is saved where the whole team can learn from it."
        ],

        nextWeek:
          "Next session is about turning the skeleton into a robot that can float. The four motors get " +
          "mounted onto the PVC frame, then we weigh the whole thing and run a first buoyancy test to see " +
          "how close we are to neutral. The control-board group keeps chasing the LED-polarity bug, screws " +
          "in the tether wires, and finishes the backboard. Looking further out, the team wants to move the " +
          "ROV from analog to digital control and settle on a code editor by August 15 — the first real step " +
          "toward writing the software that flies this thing.",

        photos: [
          { src: "assets/meetings/1.5/01-vector-rov-frame-reference.jpg", caption: "The MATE \"Vector\" ROV kit on screen (materovcompetition.org/rov-kits) — the reference geometry behind the team's PVC frame: a low box frame with four thrusters." },
          { src: "assets/meetings/1.5/02-control-board-wattmeter.jpg",    caption: "The TriggerFish control board mid-debug, watt meter reading 13.63 V on the bench. The backboard soldering is done; the reversed-LED-polarity mystery is not." },
          { src: "assets/meetings/1.5/03-cad-onshape-lesson.jpg",         caption: "Onshape on the big screen — a first solid model (a cylinder on a rounded box) during the CAD lesson. Learning the tool the team will design every custom part in." },
          { src: "assets/meetings/1.5/04-cad-lego-block-models.jpg",      caption: "Two laptops, two \"LEGO-block\" practice models — Trenton teaching teammates to build in CAD from scratch. The models go in the shared \"Learning CAD\" folder." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.5/meeting-note.pdf"
      },
      {
        week:  "1.4",
        date:  "Sunday, July 5, 2026",
        time:  "3:00 – 5:30 PM",
        theme: "First Frame Sketches — Motors, Frame, CAD",

        recap:
          "Class 1.4 was the day the ROV started to look like a machine, not a pile " +
          "of parts. Eleven kids showed up — Trenton, Rhylan, Eli, Oliver, Luke, " +
          "Frankie, Rebecca, Liam, Maddox, Evan, and Carter. Meeting ran 3:00 to " +
          "5:30. The night moved on three parallel tracks: the control board kept " +
          "getting soldered (with a wrinkle we're still working through), the " +
          "motors got propellers assembled onto them for the first time, and the " +
          "team started sketching frame ideas on paper and in CAD. On the control " +
          "board — soldering continued from 1.3's list, but the wider iron tip we " +
          "swapped in last week is causing temperature-regulation issues. The " +
          "setpoint that worked at 720°F isn't holding steady, which makes joints " +
          "inconsistent. Coach John's call: order the original tips. Sometimes the " +
          "right answer to a tool problem is not to work around it. On the motors " +
          "— propellers went onto the motor shafts. That sounds small but it's the " +
          "moment the drivetrain stops being a line item on the BoM and becomes a " +
          "thing you can hold. We also reviewed the Sabertooth motor controller " +
          "and spent time on how a modulator and a potentiometer actually work in " +
          "that circuit, so the kids can trace the signal through when we power " +
          "up. On the frame — the team brainstormed geometry and motor positions " +
          "on paper first. Several kids drew concepts from top, side, front, and " +
          "bottom views with a key marking PVC, tether, thrusters, and thrust " +
          "direction. Then Coach John moved the discussion into CAD and started " +
          "the first Onshape design. A CAD tutorial is on its way so the students " +
          "can self-learn Onshape between meetings — that self-study track is what " +
          "turns Phase 1's exit gate into a Phase 2 outcome.",

        byNumbers: [
          { value: "11",         label: "students" },
          { value: "5",          label: "frame sketches" },
          { value: "1",          label: "Onshape design started" },
          { value: "2 hr 30 min",label: "meeting duration" }
        ],

        decisions: [
          "Order the original iron tips. The wider tip fixed 1.3's oxidation problem but introduced a temperature-regulation problem. Sometimes the answer to a tool problem is to un-do the previous fix.",
          "Frame design starts on paper. Top / side / front / bottom views with a symbol key, before any CAD is opened. The paper version catches proportion problems the CAD version won't tell you about.",
          "Onshape is the team's CAD tool. Between-meeting self-study is on the roster — a CAD tutorial goes out to the students this week.",
          "Officer elections still deferred until the summer TriggerFish build is wrapped. Same rule as 1.3 — roles get assigned based on what the team does well during the build."
        ],

        actionItems: [
          { item: "Order the original iron tips for the soldering stations",                      owner: "Coach John",     due: "by 1.5" },
          { item: "Send the Onshape CAD tutorial to every student for between-meeting self-study", owner: "Coach John",     due: "this week" },
          { item: "Continue the TriggerFish control-box build once the correct tips arrive",       owner: "Sunday cohort",  due: "1.5" },
          { item: "Refine the frame sketches into a shortlist of concepts to CAD next week",       owner: "Frame group",    due: "by 1.5" },
          { item: "Photograph the paper sketches and upload to the team folder",                   owner: "Photographer",   due: "by 1.5" }
        ],

        learned: [
          "When a workaround isn't working, name it and replace the tool. The wider tip solved 1.3's oxidation but introduced temperature instability. We reverted; we didn't paper over it.",
          "Frame design starts on paper. Sketch top, side, front, and bottom views with a symbol key. Proportions and motor placements get sanity-checked at the paper stage before any CAD gets drawn.",
          "Motors + propellers + a controller = the ROV's drivetrain. Understanding how the Sabertooth motor controller, the modulator, and the potentiometer interact is what lets you diagnose a bad run instead of guessing at it.",
          "CAD is a skill the team owns individually, not just a thing Coach John does. Between-meeting self-study on Onshape is how every student gets fluent enough to design and modify parts by Phase 2."
        ],

        studentOutcomes: [
          "First hardware-in-hand moment for the drivetrain — propellers seated on motor shafts, not just on a slide.",
          "First real drawings of the robot: top, side, front, and bottom views on paper, with the team's first shared symbol key (PVC, tether, thruster, cross-tether, thrust direction).",
          "Introduction to Onshape — the CAD tool the team will use through Phase 2 and beyond. Self-study track begins this week.",
          "A working mental model of the Sabertooth motor controller and how a modulator and potentiometer shape the signal that ends up at the motor."
        ],

        nextWeek:
          "Class 1.5 continues the TriggerFish control-box build once the original tips arrive, and the frame group " +
          "narrows the sketches down to a shortlist to CAD in Onshape. Meanwhile everyone is expected to have watched " +
          "the CAD tutorial that goes out this week — Phase 2 doesn't wait for us to catch up.",

        photos: [
          { src: "assets/meetings/1.4/01-frame-concept-a.jpg",             caption: "First frame concept — a stretched hexagonal top view with tether attachment noted, plus a second smaller top view sketch, a labeled front elevation, a small oval concept, and a base plate detail." },
          { src: "assets/meetings/1.4/02-frame-top-side-bottom-key.jpg",   caption: "Top / Side / Bottom views of a boxier frame with the team's first shared symbol legend — PVC, tether, thruster, cross-tether, and direction of thrust. The key is the point." },
          { src: "assets/meetings/1.4/03-frame-side-top-front.jpg",        caption: "Perspective sketch — Side, Top, Front views — with motor placement and dimension studies. The crown and the flowers in the corner are unrelated." },
          { src: "assets/meetings/1.4/04-frame-top-front-motors.jpg",      caption: "Top and Front views of a rectangular frame with motors marked at each corner. Motor positions first, everything else later." },
          { src: "assets/meetings/1.4/05-frame-single-view.jpg",           caption: "Trapezoidal frame from a four-view orientation (top, left, right, bottom) — a fifth kid's concept alongside the others." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.4/meeting-note.pdf"
      },
      {
        week:  "1.3",
        date:  "Sunday, June 28, 2026",
        time:  "3:00 – 5:15 PM",
        theme: "TriggerFish Build Begins — Working vs. Crafted",

        heroPhoto: {
          src:     "assets/meetings/1.3/00-hero-triggerfish-board.jpg",
          alt:     "Bare MATE TriggerFish ROV control board, Rev 4 (2019), unpopulated on a granite counter with flush cutters nearby.",
          caption: "Bare MATE TriggerFish control board, Rev 4 (2019), out of the kit — the first thing the team meets when the box opens. The actual ROV starts here.",
          requiresConsent: false
        },

        recap:
          "Lesson 1.3 was the start of the actual TriggerFish build. The SpaceWings " +
          "practice kit from 1.2 is behind us; the real ROV control board sat on the " +
          "granite counter today, out of the kit, waiting. That's a different feeling " +
          "than a practice board — when you slip on this one, you slip on the boat. " +
          "Eight kids showed up — Maddox, Frankie, Rebecca, Isaac, Liam, Luke, Tyler, " +
          "and Trenton (Trenton stepped out at 3:45). Meeting ran 3:00 to 5:15. The " +
          "day's work: kit opened, ten to fifteen components soldered onto the board " +
          "per the SeaMATE TriggerFish ROV Guide (the two 1000µF / 16V capacitors with " +
          "polarity verified, the fuse holder, the 3 A fuse, and the next block from " +
          "the slide), ribbon wires soldered to the joysticks, and the 150A " +
          "high-precision watt meter and power analyzer added to the bench with " +
          "extended leads. One process note worth keeping: the existing iron tip was " +
          "oxidized to the point that the standard 650°F wasn't flowing solder " +
          "cleanly. We swapped to a slightly wider tip and bumped the temperature to " +
          "720°F to compensate. Both stay until the next oxidization. The lesson of " +
          "the day wasn't a technique; it was a frame. The team explicitly " +
          "distinguished a \"working\" build from a \"crafted\" build, and named the " +
          "connection between craftsmanship and reliability. The four bullets in " +
          "What We Learned have the specifics. Last call of the day: officer " +
          "elections deferred until the summer 1.01 TriggerFish build is wrapped. " +
          "Roles get assigned based on what the team actually does well during the " +
          "build, not on day-one guesses.",

        byNumbers: [
          { value: "8",          label: "students" },
          { value: "10–15",      label: "components soldered" },
          { value: "650 → 720°F",label: "iron temp (new tip)" },
          { value: "150 A",      label: "watt meter on bench" }
        ],

        decisions: [
          "Officer elections deferred until the summer 1.01 TriggerFish build is complete. Roles get assigned based on what the team actually does well during the build, not on day-one guesses.",
          "Polarity gets verified before any electrolytic cap touches the board. Tuition for getting it wrong on a 1000µF cap is high — they fail open and they fail loud.",
          "The SeaMATE TriggerFish ROV Guide is the team's procedural reference of record for Phase 1. Every build step gets verified against the relevant slide before any iron touches the board.",
          "When the iron tip oxidizes past the point of flowing solder cleanly at the standard 650°F, swap the tip and bump the temperature until the new tip flows cleanly. Document both the swap and the new setpoint. Tonight: wider tip, 720°F."
        ],

        actionItems: [
          { item: "Continue the TriggerFish control-board build at Lesson 1.4 — next block of components per the SeaMATE Guide", owner: "Sunday cohort", due: "7/5" },
          { item: "Nominate a photographer for the rest of the summer build. Documented build-progression photos matter for the engineering presentation and the team photo log", owner: "Advisor (until CEO is elected)", due: "by 1.4" },
          { item: "Start a parts-inventory tracker for the TriggerFish kit — every component counted, every consumable logged", owner: "Advisor (until CFO is elected)", due: "by 1.4" }
        ],

        learned: [
          "Working and crafted both pass a multimeter check. Only crafted survives vibration, heat, water ingress, and the trip from the hotel to the pool deck. Reliability is a function of craftsmanship, not luck.",
          "Craftsmanship has a specific checklist on this board: polarity verified before commit, joints clean and shiny (not dull or grainy), components seated flush against the PCB, leads clipped flush after soldering, heatshrink covering every exposed conductor with strain relief at both ends.",
          "If you're not sure a joint is crafted, ask whether you'd ship it to the regional pool and bet a season on it. If the answer is \"probably,\" redo it. The standard isn't \"good enough today\" — it's \"good in April when it counts.\"",
          "Iron tips don't last forever. When solder won't flow cleanly at the standard temp, the tip is the variable — not the operator. Change it, document the swap, and bump the setpoint until the new tip flows cleanly. Tonight's bump was 650 → 720°F."
        ],

        studentOutcomes: [
          "A working definition of \"craftsmanship\" that isn't vague effort — it's a specific habit list: polarity check, clean joints, flush seating, clipped leads, heatshrink with strain relief. Habits the team can grade itself against.",
          "First time handling live ROV-grade components — the actual control board, the 1000µF capacitors that will move thrusters, the watt meter that will read real current. The practice phase ended when the box opened.",
          "The discipline of working against a printed-and-projected reference (the SeaMATE Guide). Build steps don't get done from memory; they get done from the page.",
          "Equipment care is part of the engineering, not background noise. Tonight the iron tip degraded mid-build; the response was to notice, document, change the tip, and adjust the temp — not to push through and hope."
        ],

        nextWeek:
          "Class 1.4 continues the TriggerFish build — next blocks of components on " +
          "the control board, working toward a powered-up smoke test later in Phase 1. " +
          "SeaMATE Guide stays open on the iPad. The watt meter joins us for the first " +
          "powered tests when those come.",

        photos: [
          { src: "assets/meetings/1.3/00-hero-triggerfish-board.jpg",         caption: "Bare MATE TriggerFish control board, Rev 4 (2019), out of the kit. The real ROV starts here." },
          { src: "assets/meetings/1.3/03-ipad-guide-fuse-capacitors.jpg",     caption: "Slide 20 of the SeaMATE TriggerFish ROV Guide on the iPad — fuse holder and the two 1000µF / 16V caps, with the polarity warning called out before any iron touches the board." },
          { src: "assets/meetings/1.3/04-heat-gun-work.jpg",                  caption: "Heat gun on the power leads — heatshrink seated over the conductor and shrunk down." },
          { src: "assets/meetings/1.3/01-watt-meter-in-hand.jpg",             caption: "150A high-precision watt meter and power analyzer joining the bench. Current draw stops being a guess." },
          { src: "assets/meetings/1.3/02-watt-meter-box.jpg",                 caption: "The watt meter, still in the box, for scale. Real instrumentation for a real build." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.3/meeting-note.pdf"
      },
      {
        week:  "1.2",
        date:  "June 19 – 21, 2026",
        time:  "Three sub-sessions  ·  Fri / Sat / Sun",
        theme: "Soldering Bootcamp",

        heroPhoto: {
          src:     "assets/meetings/1.2/00-soldering-in-action.jpg",
          alt:     "Two team members soldering the SpaceWings Lucky Wheel kit during Lesson 1.2 — laptop open, soldering iron and handheld fume extractor in use, kit on the work surface.",
          caption: "Two of the team mid-build. Laptop alongside for reference, fume extractor in hand, the Lucky Wheel on the counter, red flush cutters within reach.",
          requiresConsent: true
        },

        recap:
          "Lesson 1.2 was soldering bootcamp — the team's first weekend " +
          "with hot irons in their hands. It ran as three sub-sessions " +
          "across three days because workstations were the bottleneck and " +
          "the kids' schedules were uneven. Before any of the new kids " +
          "touched a kit, Coach John ran Trenton — who had prior soldering " +
          "experience — through a full test build on Thursday June 18, the " +
          "day before the live class. That prep session is where the four " +
          "soldering rules below actually came from. Use an experienced " +
          "student to surface lessons before the new ones make them: that's " +
          "the mentor pattern, and it kept the rest of the weekend clean. " +
          "Friday June 19 brought the first live cohort — Rebecca, Isaac, " +
          "Liam, Maddox, and Tyler — through the full sequence: safety " +
          "brief, general soldering instruction, then practice board on " +
          "the SpaceWings DIY Lucky Wheel (an NE555 + CD4017 spinner that " +
          "lights ten LEDs in sequence). About an hour per board. Iron at " +
          "650°F. Saturday June 20 was a two-person makeup — Evan and " +
          "Rhylan — who split one practice board between them, half the " +
          "components each. Worked fine; it's a viable fallback when " +
          "boards are short, and both walked away able to tell a cold " +
          "joint from a good one, which is the actual point of the " +
          "practice board anyway. Sunday June 21, 3:00–5:15 PM, was the " +
          "full Sunday cohort — Maddox, Frankie, Trenton, Adrian, Isaac, " +
          "Liam, and Luke — seven kids, with three repeaters back for a " +
          "second pass. Sunday added a new block: splicing two wires and " +
          "waterproofing the joint with hot glue and heatshrink, then " +
          "dunking the joints in salt water to test them. We built nine " +
          "joints. Two passed. Seven leaked. The waterproofing-test " +
          "section below has the method, the failure analysis, and the " +
          "four fixes that come out of a 22% first-try pass rate — which " +
          "is exactly what early-season failure is for.",

        byNumbers: [
          { value: "3",      label: "sub-sessions"      },
          { value: "11/12",  label: "unique students"   },
          { value: "~1 hr",  label: "per board"         },
          { value: "2 / 9",  label: "waterproof joints" }
        ],

        safety: [
          "Solder is lead-based. Don't inhale the fumes; wash hands when you're done.",
          "Place a fan to extract or blow fumes away from the student. Direction matters — away, not toward.",
          "The iron tip burns. So do the back of the board and the component leads. Treat both as hot.",
          "Safety glasses on whenever you're snipping leads. Small metal clippings fly off the cutters."
        ],

        decisions: [
          "Coach John runs the safety brief and the general soldering instruction at each session — the standing pattern.",
          "Trenton handles pre-class test builds on new kits, to surface lessons before the rest of the team touches an iron.",
          "Iron temperature standardized at 650°F for the team's practice kits.",
          "Split the class across multiple sessions when workstations or schedules are the bottleneck.",
          "Splitting one practice board between two students works as a fallback when boards are short — Evan and Rhylan did it Saturday.",
          "Salt-water + multimeter is the team's standard waterproof test going forward. Infinite resistance means sealed; anything finite is a leak path.",
          "Safety brief at the start of every soldering session. No exceptions."
        ],

        actionItems: [
          { item: "Rebuild the seven failed waterproof joints with the new technique; re-run the salt-water test", owner: "Sunday cohort", due: "by 1.3" },
          { item: "Bring kits and components to next class (Lesson 1.3)",                                          owner: "Advisor",        due: "6/28"  },
          { item: "Set the date for officer elections (deferred from 1.1, discussed Sunday)",                      owner: "Advisor",        due: "by 1.3" },
          { item: "Practice soldering at home if a station is available",                                          owner: "Every student",  due: "ongoing" },
          { item: "Add Saturday + Sunday session photos to the photo log once parent releases are returned",       owner: "Photographer",   due: "when consent is in" }
        ],

        learned: [
          "Work from the inside of the board outward. Anything you've already soldered is a vertical obstacle to whatever you solder next. Building outward keeps your iron's path open.",
          "Small components before big ones. Resistors and low-profile caps first; headers and tall connectors last. Same reasoning — don't build a wall you have to reach over.",
          "Right-handed solderers do multi-pin parts left to right. Left-handed, right to left. Your hand and iron drag across joints you just made if you go the other direction, and heat plus motion is exactly how a clean joint becomes a smeared one.",
          "Solder the battery pack last. The pack hangs off the PCB and blocks access to every joint underneath it. Mount it after everything else is on the board and your workspace stays clean to the end."
        ],

        waterproofing: [
          "Test method: 2 cups of warm water with 2 tablespoons of sea salt dissolved in. Multimeter set to 2000k ohms. One probe in the water, one on the open end of the wire. Submerge the joint. Infinite resistance means it's sealed. Anything finite is a leak path.",
          "Result on the first try: 2 of 9 joints passed. 22 percent. Most leaked.",
          "Root cause: water seeped in through improperly heatshrunk wires — wires poking out the ends, the heatshrink not tight enough, the seal not continuous.",
          "Fix 1 — Use longer heatshrinks so the seal extends past the joint on both sides.",
          "Fix 2 — Hot-glue underneath the heatshrink before shrinking. The glue fills voids the heatshrink can't close on its own.",
          "Fix 3 — Clip the poking wires flush before sealing. A poking wire is a leak path.",
          "Fix 4 — If the heatshrink is too big, layer a smaller one underneath to tighten the seal."
        ],

        studentOutcomes: [
          "The importance of polarity in certain components — diodes, electrolytic caps, transistors — and the habit of slowing down to check it before you commit the joint.",
          "Soldering technique, equipment care, and the safety habits that go with hot tools and lead-based material. Including the visual and tactile difference between a cold joint and a good one — dull versus shiny, rough versus smooth.",
          "Waterproofing is iteration. The 2-of-9 first-try pass rate isn't a failure of the team — it's how you find out where the real seal-points are. The four fixes above become the standard procedure going forward."
        ],

        nextWeek:
          "Class 1.3 — Kit Unboxing and First Electronics — is Sunday June 28. Kits get opened, " +
          "components get identified, and we move from practice joints to circuits that actually " +
          "do something. The Sunday cohort also owes a rebuild of the seven failed waterproof " +
          "joints with the new technique and a re-run of the salt-water test. Closed-toe shoes " +
          "still required.",

        photos: [
          { src: "assets/meetings/1.2/01-spacewings-lucky-wheel-kit.jpg",      caption: "The SpaceWings DIY Lucky Wheel kit — the weekend's project, in the bag." },
          { src: "assets/meetings/1.2/02-schematic-and-instructions.jpg",     caption: "The included instruction sheet — circuit schematic, parameters, and how the spinner plays." }
        ],

        photoConsentPending: false,

        pdfUrl: "assets/meetings/1.2/meeting-note.pdf"
      },
      {
        week:  "1.1",
        date:  "Sunday, June 14, 2026",
        time:  "3:00 PM",
        theme: "Kickoff — Forming the Company",

        recap:
          "Eleven of us crammed into Mr. Holcombe's living room tonight for the " +
          "first meeting of the season — twelve on the roster, one absent. " +
          "We watched the slide deck on the TV with the family dog stretched " +
          "out on the rug like he was officially on the roster too. We learned " +
          "what the MATE ROV Competition actually is, what it means to be a " +
          "RANGER-class company (not a \"club\"), and that the season ends at " +
          "our 2027 MATE ROV regional next April — which regional we land at " +
          "gets sorted when registrations shake out. Not all of us " +
          "will be the six standing on the pool deck that day — but most of " +
          "the room came in wanting to do this, which is a good way to start. " +
          "We didn't elect officers tonight. We're each taking a week to think " +
          "about which role fits us and coming back with a first and second choice.",

        byNumbers: [
          { value: "2",      label: "hours"           },
          { value: "11/12",  label: "students"        },
          { value: "$0",     label: "spent"           },
          { value: "1",      label: "dog on the rug"  }
        ],

        todaysRoles: [
          { role: "Notetaker",      holder: "Mentor-led" },
          { role: "Safety Briefer", holder: "Mentor-led" },
          { role: "Photographer",   holder: "Mentor-led" },
          { role: "Timekeeper",     holder: "Mentor-led" }
        ],
        rolesNote: "Rotation starts at Meeting 1.2.",

        decisions: [
          "Meeting cadence: 3 PM on Sundays, with extra weekday meetings when the season calls for them.",
          "Officer elections deferred to Meeting 1.2.",
          "Mechanical Lead will be broken into sub-areas (frame, manipulator, payload).",
          "Considering Deputies for some officer roles — second-in-command and backup. Final structure to be decided once the officers are elected.",
          "Software Lead starts studying prior teams' open-source code right away.",
          "Spiral development is our build philosophy. We build, test, fix, repeat — we don't wait for a perfect plan and then build once.",
          "The team Drive is set up with a project notebook and a photo log.",
          "Parent photo-consent forms are required before any team photo goes on the public site."
        ],

        actionItems: [
          { item: "Distribute parent photo-consent forms",                                 owner: "Advisor",                       due: "by 1.2" },
          { item: "Bring first + second choice for officer role",                          owner: "Every student",                 due: "1.2"     },
          { item: "Watch MATE pre-watch: \"Using Tools and Soldering & Waterproofing\"",   owner: "Every student",                 due: "by 1.2" },
          { item: "Bring closed-toe shoes (soldering irons on the table)",                 owner: "Every student",                 due: "1.2"     },
          { item: "Update team document links on the website",                             owner: "Advisor",                       due: "by 1.2" },
          { item: "Define Mechanical Lead sub-roles",                                      owner: "CEO + Mech Lead (post-election)", due: "by 1.3" },
          { item: "Define Deputy structure across all officer roles",                      owner: "CEO (post-election)",           due: "by 1.3" }
        ],

        learned: [
          "A RANGER company is bigger than \"a school club.\" It has a budget, a schedule, deputies, and people who own real jobs.",
          "Spiral development beats waterfall. We're going to build, test, fix, repeat — not draft a perfect plan and then build once.",
          "Safety briefs aren't theater. Real engineering and dive teams do them before every job, so we do them before every meeting. We start the habit now, while the irons are still cold."
        ],

        nextWeek:
          "Next Sunday at 3 PM is Class 1.2 — Soldering Bootcamp. Closed-toe " +
          "shoes required — soldering irons are on the table for the first " +
          "time. Officer elections happen at the top of the meeting, so we " +
          "each show up with a first and second choice ready.",

        photos: [
          { src: "assets/meetings/1.1/01-the-cast-assembles.jpg",      caption: "Meeting 1, slide 1. The cast assembles." },
          { src: "assets/meetings/1.1/02-room-ran-out-of-couch.jpg",   caption: "Twelve students showed up. The room ran out of couch." }
        ],

        photoConsentPending: true,

        /* One-page printable PDF version of this entry — generated by
           the build_meeting_note_pdf.py script and committed to the repo.
           Renders as a small "Download PDF" link in the corner of the
           field-note card. */
        pdfUrl: "assets/meetings/1.1/meeting-note.pdf"
      }
    ],

    /* ---- 5c. WEEKLY ROTATING DUTIES ----
       Four jobs every meeting that rotate across the team — not elected
       positions, just assignments made at the start of each meeting so
       every student touches every duty. Render as small chips below the
       elected officer cards. */
    weeklyDuties: [
      {
        role:   "Notetaker / Scribe",
        detail: "Captures meeting minutes — decisions, action items, blockers — and files them with the CFO for the engineering notebook."
      },
      {
        role:   "Safety Briefer",
        detail: "Delivers the standing four-question safety brief at the start of the meeting."
      },
      {
        role:   "Photographer",
        detail: "Captures photos and short videos of the meeting for the engineering notebook and the marketing display."
      },
      {
        role:   "Timekeeper",
        detail: "Keeps the meeting on the agenda's clock — calls the time at each block change."
      }
    ],

    /* ---- 7. FUNDING — the sponsor meter & wish list ----
       • raised / goal / asOf drive the progress meter.
       • Update "raised" and "asOf" as money comes in.
       • Set an item's funded: to true once it's covered (it gets
         a "Funded" check on the site). */
    funding: {
      raised: 3500,                 // ← update as money comes in
      goal:   10150,
      asOf:   "June 2026",          // ← date the raised figure is current as of

      intro:
        "We've raised $3,500 toward a $10,150 season. Here's the thing about " +
        "that gap — it isn't abstract. Every dollar maps to a specific piece of " +
        "equipment or a specific cost, and the full list is right here. You can " +
        "see exactly what you'd be funding and why it moves the team forward. " +
        "That's the deal: no vague ask, just the real list.",

      cta:
        "Want to back the team? Sponsor a single thruster, cover the trip, or " +
        "take on a whole tier — every level is listed, and every dollar is " +
        "accounted for.",

      taxNote:
        "Say Watt Robotics is a registered 501(c)(3) non-profit — every " +
        "sponsorship is fully tax-deductible.",

      contactEmail: "saywattrobotics2022@gmail.com",   // ← CONFIRM the real sponsor contact

      thankYou:
        "To everyone who's already chipped in — thank you. You're the reason " +
        "these teams exist. The students are doing the engineering; you're " +
        "making the engineering possible.",

      tiers: [
        {
          label: "Tier 1 — Gets the team to the competition  ·  $1,650",
          items: [
            {
              name: "RANGER competition registration", cost: "$250", unit: "",
              funded: true,
              rationale:
                "The team's entry fee for our 2027 MATE ROV regional. " +
                "No registration, no competition — this is the first dollar the " +
                "season needs."
            },
            {
              name: "Regional travel & lodging", cost: "$1,400", unit: "",
              funded: true,
              rationale:
                "Covers transport, two nights' lodging, and meals for the " +
                "students and chaperones to wherever our 2027 MATE ROV " +
                "regional is assigned. Every other item on this list builds " +
                "the robot. This is the one that gets the robot, and the team, " +
                "to the water. Without it, a season of work never gets scored."
            }
          ]
        },
        {
          label: "Tier 2 — Propulsion, frame & power  ·  $2,800",
          items: [
            {
              name: "Competition thruster system", cost: "$1,750",
              unit: "$290 per thruster — six total", funded: false,
              rationale:
                "Six brushless thrusters and their controllers. They produce " +
                "roughly five times the thrust of the budget motors a new team " +
                "would otherwise hand-build, and they don't wear out mid-" +
                "competition. They also carry forward — buy them once, the " +
                "program uses them for years. Sponsor one thruster for $290, or " +
                "the full set for $1,750."
            },
            {
              name: "Spare thruster & printed propellers", cost: "$300", unit: "",
              funded: true,
              rationale:
                "A backup thruster and a stock of spare props. Thrusters take the " +
                "most abuse on the robot, and a dead one mid-competition ends the " +
                "run. The spare turns a season-ender into a five-minute swap."
            },
            {
              name: "ROV frame & structure", cost: "$450", unit: "",
              funded: true,
              rationale:
                "The aluminum extrusion, HDPE plate, and 316 stainless hardware " +
                "the whole robot is built on. Marine-grade stainless is non-" +
                "negotiable — ordinary steel rusts through in a single season of " +
                "pool water."
            },
            {
              name: "12 V battery system", cost: "$300", unit: "",
              funded: true,
              rationale:
                "The onboard battery, charger, approved enclosure, and power " +
                "distribution. Safety inspection requires the battery in a proper " +
                "enclosure with the main fuse correctly placed — this funds it " +
                "done right."
            }
          ]
        },
        {
          label: "Tier 3 — Electronics, control & payload  ·  $2,320",
          items: [
            {
              name: "Watertight electronics enclosure", cost: "$300", unit: "",
              funded: false,
              rationale:
                "A professional sealed housing — tube, end caps, clamp, and rails " +
                "— for the electronics. It replaces a hand-built one, protects the " +
                "most expensive parts on the robot, and saves the team weeks of " +
                "chasing leaks."
            },
            {
              name: "Penetrators & waterproof connectors", cost: "$300", unit: "",
              funded: false,
              rationale:
                "The sealed pass-throughs that get power and signal wires through " +
                "the enclosure wall without leaking — eight or more across " +
                "thrusters, cameras, sensors, and the tether. Each one is a " +
                "potential flood point; these are the parts that keep the water out."
            },
            {
              name: "Pre-terminated tether", cost: "$600", unit: "",
              funded: false,
              rationale:
                "The robot's lifeline — power and data down a single neutrally-" +
                "buoyant cable. Bad hand-made connections are a top-three way a new " +
                "team's run fails. A professionally terminated tether removes that " +
                "failure mode, and it gets reused every season."
            },
            {
              name: "Onboard compute & control electronics", cost: "$400", unit: "",
              funded: false,
              rationale:
                "The Raspberry Pi, microcontroller, and topside control box that " +
                "run the robot and stream video. This is the brain that turns the " +
                "pilot's commands into thruster motion."
            },
            {
              name: "Upgraded camera & vision system", cost: "$250", unit: "",
              funded: false,
              rationale:
                "The pilot flies the robot entirely through its cameras, and the " +
                "vision tasks are scored from the same feed. Better underwater " +
                "cameras mean more completed tasks — you can't grab what you can't " +
                "see."
            },
            {
              name: "Depth & orientation sensors", cost: "$170", unit: "",
              funded: false,
              rationale:
                "A pressure-depth sensor and an orientation sensor so the robot " +
                "knows how deep and how level it is. Several scored tasks depend on " +
                "holding a depth or flying a steady transect."
            },
            {
              name: "Pneumatic manipulator", cost: "$300", unit: "",
              funded: true,
              rationale:
                "The robot's gripper is the tool that does the scored tasks — " +
                "collecting samples, turning valves, recovering objects off the " +
                "seafloor. A precision pneumatic gripper instead of a fixed hook " +
                "is the difference between points earned and points missed."
            }
          ]
        },
        {
          label: "Tier 4 — Tools, safety & shop (carries forward every season)  ·  $1,400",
          items: [
            {
              name: "Soldering stations & irons", cost: "$300", unit: "",
              funded: false,
              rationale:
                "The team's bench soldering stations. Every electrical connection " +
                "on the robot is made here, and these outfit the workshop for " +
                "years of teams to come."
            },
            {
              name: "Hand tools & test equipment", cost: "$400", unit: "",
              funded: false,
              rationale:
                "Multimeters, a clamp meter, wire strippers, cutters, and pliers. " +
                "The clamp meter is required to measure current draw for the fuse " +
                "calculations the competition demands — and the whole set carries " +
                "forward."
            },
            {
              name: "Safety gear", cost: "$180", unit: "",
              funded: false,
              rationale:
                "A fume extractor, fire extinguisher, first-aid kit, heat-safe " +
                "mats, and safety glasses. Soldering and battery work happen every " +
                "week; this is the non-optional cost of doing it safely."
            },
            {
              name: "Adhesives, sealants & O-ring supplies", cost: "$200", unit: "",
              funded: false,
              rationale:
                "Marine-grade epoxy, the two adhesives that reliably bond plastics " +
                "underwater, and O-ring grease. The difference between a seal that " +
                "holds for a season and one that floods on the first dive."
            },
            {
              name: "Build consumables", cost: "$200", unit: "",
              funded: false,
              rationale:
                "Silicone wire, heat-shrink, solder, zip ties, fasteners, and " +
                "printed props — the steady stream of small parts a build burns " +
                "through from first prototype to competition."
            },
            {
              name: "Soldering & circuit practice kits", cost: "$120", unit: "",
              funded: false,
              rationale:
                "The practice boards every student learns to solder on before they " +
                "touch the real robot. Cheap insurance against a bad joint on a " +
                "$300 thruster cable."
            }
          ]
        },
        {
          label: "Tier 5 — Float, documentation & reliability  ·  $1,630",
          items: [
            {
              name: "Vertical profiling float build", cost: "$400", unit: "",
              funded: false,
              rationale:
                "The competition requires a second, non-ROV device — a float that " +
                "sinks, holds, and rises on its own and radios back its data. This " +
                "funds its buoyancy engine, pressure sensor, microcontroller, and " +
                "battery. Worth a full scored task on its own."
            },
            {
              name: "Notebooks, documentation & marketing display", cost: "$350",
              unit: "", funded: false,
              rationale:
                "Engineering & communication is roughly 40% of the score. This " +
                "covers the project notebooks, the printed technical documentation, " +
                "and the marketing display the team presents to judges. The robot " +
                "earns half the points; the documentation earns the other half."
            },
            {
              name: "Team jerseys", cost: "$160", unit: "", funded: false,
              rationale:
                "Competition uniforms with sponsor logos on them. A visible " +
                "thank-you that travels everywhere the team does."
            },
            {
              name: "Spares, replacement & reliability parts", cost: "$720",
              unit: "", funded: false,
              rationale:
                "Backup ESCs, seals, connectors, O-rings, and props — the parts " +
                "an underwater robot genuinely consumes across a season of testing " +
                "and on competition day. Something always breaks on the deck; this " +
                "is the difference between a five-minute fix and a forfeited run."
            }
          ]
        }
      ],

      aspirational: {
        name: "World Championship reserve", cost: "$3,000–$5,000",
        funded: false,
        rationale:
          "Win the regional, and the team qualifies for the MATE World " +
          "Championship. This reserve funds that trip. It's a stretch — but " +
          "it's the goal, and we'd rather tell you the truth about where we're " +
          "aiming."
      }
    }

  },


  /* =================================================================
     FIRST LEGO LEAGUE TEAM  —  the fll.html page
     ================================================================= */
  fll: {

    /* ---- 1. TEAM headline information ---- */
    team: {
      name:        "Say Watt Robotics — FIRST LEGO League",
      season:      "2026–2027 Season · BIOGLOW",
      heroHeadline:"Four seasons of LEGO robotics, and just getting started.",
      heroSub:     "Say Watt's founding team — designing, building, and programming LEGO robots while tackling the FIRST LEGO League Challenge.",
      facts: [
        "FIRST LEGO League Challenge",
        "BIOGLOW season",
        "Grades K–8",
        "Madison, AL"
      ]
    },

    curriculumLede:
      "Our FIRST LEGO League season runs in six phases from August through the " +
      "tournament. Here is roughly what the team is working on, and when. For " +
      "what actually happened in any given week, read the Field Log above.",

    /* ---- 2. CURRICULUM — phases, weeks, lessons ---- */
    phases: [
      {
        name:    "Phase 1 — Season Kickoff",
        dates:   "August 2026",
        status:  "current",
        summary: "Kits come open, the BIOGLOW challenge gets read together, and " +
                 "every builder gets their first robot on the table.",
        weeks: []
      },
      {
        name:    "Phase 2 — Innovation Project",
        dates:   "September 2026",
        status:  "upcoming",
        summary: "The team identifies a real-world problem connected to the season " +
                 "theme, researches it, and begins designing a solution.",
        weeks: []
      },
      {
        name:    "Phase 3 — Robot Design & Build",
        dates:   "September – October 2026",
        status:  "upcoming",
        summary: "Build the base robot and design mission attachments using the " +
                 "LEGO building system.",
        weeks: []
      },
      {
        name:    "Phase 4 — Programming & Missions",
        dates:   "October – November 2026",
        status:  "upcoming",
        summary: "Program the robot to complete the BIOGLOW missions and refine " +
                 "attachments through testing.",
        weeks: []
      },
      {
        name:    "Phase 5 — Practice & Core Values",
        dates:   "November – December 2026",
        status:  "upcoming",
        summary: "Rehearse robot runs, prepare the Innovation Project presentation, " +
                 "and practice presenting Core Values to judges.",
        weeks: []
      },
      {
        name:    "Phase 6 — Tournament",
        dates:   "December 2026 – February 2027",
        status:  "upcoming",
        summary: "Compete at the qualifier and, with a strong showing, advance to " +
                 "the regional championship.",
        weeks: []
      }
    ],

    /* ---- 3. CALENDAR ---- */
    /* ---- 3. RESOURCES ----
       The FLL page is deliberately lean: the Field Log at the top, one
       compact season schedule, and this. No week-by-week explorer, no
       dated calendar, no roster — these kids are young enough that the
       write-up and the shared drive are the whole story. */
    resources: [
      {
        category: "Team Documents",
        items: [
          { title: "Shared drive", description: "Photos, build notes, and working files",
            url: "https://drive.google.com/drive/folders/1y1XPm9H0SW-TL7OecOyukhcoSChW9iSz" }
        ]
      },
      {
        category: "FIRST LEGO League",
        items: [
          { title: "FIRST LEGO League", description: "Program home, season info, and resources",
            url: "https://www.firstinspires.org/programs/fll/" },
          { title: "Game & season", description: "The current BIOGLOW challenge",
            url: "https://www.firstinspires.org/programs/fll/game-and-season" },
          { title: "Core Values", description: "What FIRST teams are judged on",
            url: "https://www.firstinspires.org/about" },
          { title: "FIRST in Alabama", description: "FIRST Delivery Partner",
            url: "https://www.firstinalabama.org/" }
        ]
      }
    ],

    /* ---- 4. FIELD LOG — the rolling weekly write-up ----
       Same structure as the ROV team's field log, rendered by the same
       code. Keep it warm and plain — these are elementary and middle
       school builders. No names by request; "the team" and "one of our
       builders" do the work. Set photoConsentPending: true to hide the
       hero and gallery for any entry whose releases are not yet on file. */
    meetingNotes: [
      {
        week:  "1.14",
        date:  "Sunday, November 15, 2026",
        theme: "From Idea to App — Planning the Tool That Helps the Land Trust Find Invasive Plants",

        heroPhoto: {
          src:     "assets/meetings/fll/1.14/00-hero-pixel-art-for-the-app.jpg",
          alt:     "A Say Watt Robotics FLL builder, seen from behind, drawing a pixel-art character on an iPad in a sprite-painting app.",
          caption: "Drawing the app's art one pixel at a time. The plan: unlock pictures like this as a player's score goes up.",
          requiresConsent: false
        },

        recap:
          "Today was an app-design day. One of our builders walked the team through how real software " +
          "teams work: keep every version on GitHub, collect problems as support tickets inside Streamlit " +
          "(the Python tool the team plans to build with), and start with an MVP — a minimum viable " +
          "product, the simplest version that does the real job. For this project, that job is clear. The " +
          "app should help the Land Trust of North Alabama find invasive plants, and its first version has " +
          "to work with the Bugwood database, the invasive-species records the experts already use. The " +
          "team talked through three ways a new record could get made — by hand, semi-automatically, or " +
          "automatically — and planned a loop that fills in a plant's scientific name from its common name. " +
          "Then out came a printed page of sample records, and arrows went on every column the app will " +
          "need: the plant's names, whether it was found, the date, the county, and the map coordinates. " +
          "Three of our builders presented what they had found about how much of Alabama invasive plants " +
          "cover and what it costs per acre to clear them, and another started drawing the app's art in a " +
          "pixel-art editor. We're also catching up on photos from two earlier Sundays, October 25 and " +
          "November 1, when the robot work kept moving at the game table.",

        byNumbers: [
          { value: "4", label: "steps in the app's first web version — import, map, export, play" },
          { value: "3", label: "ways to make a new record — by hand, semi-auto, auto" },
          { value: "1", label: "database the app must work with — Bugwood" },
          { value: "2", label: "groups to contact next" }
        ],

        learned: [
          "Build the smallest thing that works first. An MVP is the simplest version that does the real job — and for this team, the real job means working with the records invasive-plant experts already keep.",
          "Track every version. GitHub keeps a history of every change, so when something breaks you can see what changed and go back.",
          "Let the computer do the boring part. A loop that fills in the scientific name from the common name means someone on a trail can type “Chinese privet” and the record still comes out right.",
          "Plan on paper before you code. Arrows on a printed page of sample data sorted out which columns the app needs before anyone wrote a line.",
          "The problem has a price tag. Looking at how much land invasive plants cover, and what each acre costs to clear, is a big part of why finding them early matters."
        ],

        nextWeek:
          "Homework: figure out how to test the app, then build its first web version in Streamlit — " +
          "import the data, show it on a map or dashboard, export it as a CSV file, and turn it into a " +
          "game. The pixel art keeps going, and the team reaches out to Wild Ones of North Alabama and " +
          "the Extension office.",

        photos: [
          { src: "assets/meetings/fll/1.14/01-app-planning-sheet.jpg", caption: "The planning sheet: sample invasive-plant records with an arrow on every column the app needs, plus notes on importing and exporting CSV files and showing GPS accuracy as a circle on the map." },
          { src: "assets/meetings/fll/1.14/02-oct-25-robot-game-table.jpg", caption: "October 25: everyone around the game table for a robot run on the BIOGLOW mat." },
          { src: "assets/meetings/fll/1.14/03-oct-25-coding-at-the-counter.jpg", caption: "October 25: coding at the kitchen counter, with mission sheets spread out beside the tablet." },
          { src: "assets/meetings/fll/1.14/04-oct-25-working-session-at-the-counter.jpg", caption: "October 25: a working session at the counter — laptops, a tablet, and printouts." },
          { src: "assets/meetings/fll/1.14/05-nov-1-programming-the-robot.jpg", caption: "November 1: programming the robot at the game table, with a numbered list of steps on a notepad beside the laptop." },
          { src: "assets/meetings/fll/1.14/06-nov-1-measuring-on-the-mat.jpg", caption: "November 1: measuring on the mat to set up a robot run." }
        ],

        photoConsentPending: false
      },
      {
        week:  "1.8",
        date:  "Saturday–Sunday, October 3–4, 2026",
        theme: "Out on the Trail — A Morning with the Land Trust of North Alabama, Then Back to the Robot",

        heroPhoto: {
          src:     "assets/meetings/fll/1.8/00-hero-on-the-trail.jpg",
          alt:     "Two Say Watt Robotics FLL builders on a wooded trail with Kate Gribbin of the Land Trust of North Alabama, who is holding a phone with a plant-identification app open.",
          caption: "On the trail with Kate Gribbin of the Land Trust of North Alabama — the people the team's Innovation Project is meant to help.",
          requiresConsent: false
        },

        recap:
          "A two-part weekend. On Saturday morning the team got exactly what it had been asking for " +
          "since the Innovation Project took shape: time with the people who actually manage the land. " +
          "Kate Gribbin of the Land Trust of North Alabama sat down with the builders — and a few " +
          "parents — in a living room first, then took everyone outside onto a trail. Out there the " +
          "conversation got concrete. She pulled out her phone and showed the team Seek by iNaturalist, " +
          "an app that identifies plants and animals through the camera, so you can stand in front of " +
          "something growing beside the trail and find out what it is. For a team whose project idea is " +
          "an app that helps kids spot invasive plants on a trail and tell the land trust where they " +
          "are, that was a field demonstration of the first half of their own idea, run by the person " +
          "the idea is meant to help. On Sunday it was back to the home table and the robot, with a " +
          "laptop open on the game mat, coaches leaning in, and code going in.",

        byNumbers: [
          { value: "8th", label: "meeting of the BIOGLOW season" },
          { value: "1",   label: "land trust in the room — the people the project is for" },
          { value: "1",   label: "plant-ID app tried on the trail" },
          { value: "2",   label: "days — a trail on Saturday, the robot on Sunday" }
        ],

        learned: [
          "Talk to the people you are designing for. The Innovation Project is meant to help a land trust find invasive plants on its trails, so the best research the team can do is ask someone from the land trust what that problem looks like from the inside.",
          "Part of the idea already exists, and that is good news. Seek by iNaturalist can already name a plant from a phone camera. The team doesn't have to build that part — which sharpens the real question: what does their app add? Getting what kids find back to the people who manage the land.",
          "Get outside. A trail, and a person whose job is to take care of it, teach things a screen can't — what the problem actually looks like where it happens.",
          "Both halves of the season keep moving. Saturday belonged to the Innovation Project; Sunday belonged to the robot."
        ],

        nextWeek:
          "The team takes what it saw on the trail back to the project — what the land trust needs to " +
          "know, and what an app would have to do to tell them — while the robot keeps getting code.",

        photos: [
          { src: "assets/meetings/fll/1.8/01-land-trust-talk.jpg", caption: "Kate Gribbin of the Land Trust of North Alabama talking with the team, and a few parents, before everyone headed outside." },
          { src: "assets/meetings/fll/1.8/02-seek-app-on-the-trail.jpg", caption: "Seek by iNaturalist open on her phone: point the camera at something growing beside the trail, and the app tells you what it is." },
          { src: "assets/meetings/fll/1.8/03-programming-at-the-table.jpg", caption: "Sunday, back at the home table: laptop on the mat, coaches looking over shoulders, code going into the robot." }
        ],

        photoConsentPending: false
      },
      {
        week:  "1.7",
        date:  "Saturday, September 26, 2026",
        theme: "The I in HIPPO — Biodiversity Threats, Three Teachers, and a Building Blitz at ASCTE",

        heroPhoto: {
          src:     "assets/meetings/fll/1.7/00-hero-build-blitz-ascte.jpg",
          alt:     "Two Say Watt Robotics FLL builders standing in the ASCTE auditorium in front of two projection screens that read BUILD!!!!",
          caption: "Two of our builders in the ASCTE auditorium, right as the talks ended and the screens switched to the only instruction that mattered for the rest of the afternoon.",
          requiresConsent: false
        },

        recap:
          "A field trip this week. Three of our builders spent Saturday at the FIRST LEGO League " +
          "building blitz at ASCTE — the Alabama School of Cyber Technology and Engineering in " +
          "Huntsville — and the day came in two halves. First, the auditorium. Three ASCTE instructors " +
          "gave talks on the science underneath this season's theme, and our builders filled a green " +
          "folder with notes. Kerri Watson laid out the five biggest threats to biodiversity with an " +
          "acronym that is easy to carry around: HIPPO. Habitat loss. Invasive species, which move in " +
          "with nothing to compete against them and take over. Pollution. Population growth — and " +
          "geese came up again, the same problem one of our builders brought to the table back at 1.2. " +
          "Overharvesting, which got a nod to the Lorax. The examples stuck. The ovenbird, a songbird " +
          "that loses its nesting ground when roads cut through the woods. Cloudy river water, which " +
          "blocks the light underwater plants need, so the plants stop growing and everything that " +
          "depends on them feels it next. That is the ripple effect, and it is why one loss is never " +
          "just one loss. Angela Pelle came at it as an engineer — wetlands, erosion reshaping " +
          "habitats, and floodplains that do their job by flooding. Jennifer Carden brought it home to " +
          "Alabama: the glades of Jackson County, a salamander that lives nowhere on Earth but here, " +
          "and the fact that Alabama is number one in the country for freshwater fish diversity. Then " +
          "the screens switched to one word — BUILD — and the second half was hands-on. Kits open on " +
          "long tables, parts sorted into trays, and a drive base coming together by the end of the " +
          "afternoon. The best moment of the day, though, is in the margin of one of those note pages. " +
          "Right next to the HIPPO lecture, one of our builders connected it back to the team's own " +
          "project: a QR code on the trail, a survey that reports the health of the plant population " +
          "back to the land trust, mark your trail, count the bugs. Invasive species are the I in " +
          "HIPPO. The team's project is already standing on one of the five.",

        byNumbers: [
          { value: "7th", label: "meeting of the BIOGLOW season" },
          { value: "3",   label: "ASCTE instructors on the science behind the theme" },
          { value: "5",   label: "threats to biodiversity — H, I, P, P, O" },
          { value: "1",   label: "margin note that tied it all back to our project" }
        ],

        learned: [
          "HIPPO is the short list of what drives biodiversity loss: Habitat loss, Invasive species, Pollution, Population growth, Overharvesting. Five letters you can remember standing on a trail.",
          "Invasive species win because nothing competes with them. They arrive without the predators, diseases, and rivals that kept them in check where they came from — which is why they take over, and why our project is aimed straight at them.",
          "Nothing in an ecosystem happens alone. Cloudy water blocks the light underwater plants need; lose the plants and you lose what eats them, and then what eats that. That is the ripple effect.",
          "Some biodiversity is hidden. You cannot always count species by looking. Scientists can test water or soil for environmental DNA — the traces living things leave behind — and learn what is there without ever seeing it.",
          "Some species hold the whole system up. Keystone species are often the top predators, and losing one sends effects all the way down the food chain.",
          "The biodiversity we are studying is not far away. Alabama is number one in the country for freshwater fish diversity and home to a salamander found nowhere else on Earth. The problem is in our own backyard, and so is the reason to care about it."
        ],

        nextWeek:
          "Back to the home table. The drive base keeps coming together, and the Innovation Project " +
          "picks up where that margin note left off — a QR code at the trailhead and a survey that " +
          "sends the health of the plant population back to the land trust. The team now has the " +
          "words to explain why it matters: invasive species are one of the five things driving " +
          "biodiversity loss, and the app is aimed right at it.",

        photos: [
          { src: "assets/meetings/fll/1.7/01-hippo-notes.jpg", caption: "Our builders' notes from the talks — HIPPO spelled out letter by letter, the ovenbird, the ripple effect, and, in the margin, the first sketch of how the team's trail app could report back to the land trust." },
          { src: "assets/meetings/fll/1.7/02-sorting-parts-at-ascte.jpg", caption: "Build time. Parts sorted into trays, the kit bin open, and a little help from someone in an ASCTE Sentinels jacket." },
          { src: "assets/meetings/fll/1.7/03-drive-base-coming-together.jpg", caption: "A drive base coming together on the table — hub mounted, wheels on, and the kit bin within reach for whatever it needs next." }
        ],

        photoConsentPending: false
      },
      {
        week:  "1.6",
        date:  "Sunday, September 20, 2026",
        theme: "Clean Water Is a Design Problem — Wastewater Treatment 101 with an Environmental Engineer",

        heroPhoto: {
          src:     "assets/meetings/fll/1.6/00-hero-wastewater-talk.jpg",
          alt:     "Justin Shelton, an environmental engineer, presenting a slide titled Designing Solutions for Cleaner Water to Say Watt Robotics FLL builders seated on couches in a living room.",
          caption: "Justin Shelton, an environmental engineer, opening with the question the whole talk answered: how do you design a solution for cleaner water?",
          requiresConsent: false
        },

        recap:
          "No notes were written for this one, but the slides were photographed, and they tell the " +
          "story. Our guest was Justin Shelton, an environmental engineer, and his talk was called " +
          "Designing Solutions for Cleaner Water — Wastewater Treatment 101. Water that goes down a " +
          "drain has to be cleaned before it goes back into rivers and lakes, and wastewater treatment " +
          "is how that happens. His takeaways, straight off the last slide: filtration cleans used " +
          "water so it is safe to return to the water cycle. It works in several steps, each one " +
          "removing something different — solids, germs, and pollutants. How well it works depends on " +
          "what is in the water and a lot of other factors. It costs real money, and the benefits to " +
          "health and the environment are huge. And the last one is aimed straight at a team like " +
          "ours: good project management and simple prototypes are how you design better filters. " +
          "That one lands close to home. Back at 1.2, one of our builders proposed building a filter " +
          "to clean water before it reaches Alabama's waterways. This was a working engineer showing " +
          "the team how the professionals actually do it.",

        byNumbers: [
          { value: "6th", label: "meeting of the BIOGLOW season" },
          { value: "1",   label: "guest environmental engineer" },
          { value: "5",   label: "takeaways on cleaner water" },
          { value: "3",   label: "things filtration removes — solids, germs, and pollutants" }
        ],

        learned: [
          "Wastewater treatment cleans used water so it is safe to go back into the water cycle. Nothing that goes down a drain just disappears — it goes somewhere, and somebody has to clean it.",
          "Cleaning water happens in steps. Each stage takes out something different — solids, germs, pollutants — and no single filter does it all.",
          "What is in the water changes how well the filter works. A design that does fine on one kind of water can struggle on another, which is why engineers test against the real thing.",
          "Clean water costs money, and it is worth it. Engineers weigh what a solution costs against what it protects — here, people's health and the environment.",
          "Good project management and simple prototypes make better filters. Build something small, test it, learn, and build it again — the same way the robot gets better."
        ],

        nextWeek:
          "Saturday, September 26: the FIRST LEGO League building blitz at ASCTE, with talks on " +
          "biodiversity and an afternoon of build time.",

        photos: [
          { src: "assets/meetings/fll/1.6/01-key-takeaways.jpg", caption: "The last slide: five takeaways on cleaner water, ending with the one aimed straight at a team like ours — good project management and simple prototypes design better filters." }
        ],

        photoConsentPending: false
      },
      {
        week:  "1.5",
        date:  "Sunday, September 13, 2026",
        theme: "Design for the Board You Have — Three Robot Bases, and an App for the Trail",

        heroPhoto: {
          src:     "assets/meetings/fll/1.5/00-hero-three-robot-bases.jpg",
          alt:     "Say Watt Robotics FLL builders gathered along the BIOGLOW competition table in the garage, looking at three candidate LEGO robot bases set out on the mat.",
          caption: "Three candidate robot bases on the table, and the whole team standing over them. Before anybody builds, the question is what the board actually asks the robot to do.",
          requiresConsent: false
        },

        recap:
          "Two threads this week, and both of them were about starting in the right place. First, the " +
          "Innovation Project has a shape. The idea on the table is an app for hiking trails — a kid " +
          "opens it on the trail, identifies an invasive plant, and marks where it is, so the land trust " +
          "that owns the property knows exactly where the invasives are taking hold and pushing the " +
          "native species out. The team wants it to feel like a game rather than a field guide: scan the " +
          "plant, find out what it is, and get something back for finding it — closer to a scavenger " +
          "hunt, or to Pokémon Go, than to homework. The part the coaches keep pushing on is the why. " +
          "Naming the plant is not enough. A kid who uses the app should come off the trail knowing why " +
          "that plant being there is a problem for the biodiversity of that particular stretch of woods. " +
          "We are working on getting somebody from the land trust in front of the team, so the problem " +
          "gets described by the people who actually manage the land. Then we turned to the robot, and " +
          "that is where the hour got good. Three candidate bases were sitting on the table, and instead " +
          "of voting for the one that looked coolest we went through what actually separates them. " +
          "Wheels close together pivot in a tight circle. Wheels far apart are more stable. That is a " +
          "real trade, and you do not settle it by preference — you settle it by looking at the board " +
          "and asking where the tightest turn you actually need is. The team looked, and could not find " +
          "one. So stability wins, because the environment is not asking for anything smaller. That is " +
          "the whole lesson: start with where the robot has to go, and design for that. Design a car " +
          "when the job is at the bottom of the ocean and you have made a very bad decision, no matter " +
          "how good the car is. We also talked about what the judges actually reward, which is not a " +
          "perfect first robot. It is the story of the second one — we built this, we tested it, we " +
          "found out it wobbled or the attachment kept popping off, so we changed it. Iteration is the " +
          "score. Homework came in as sketches, and they were good ones: a box-shaped base for balance, " +
          "the 62.4 mm wheels for speed and grip and accuracy, a note that the color sensor matters less " +
          "this year because there are fewer black lines to follow, and a line that gyro sensors are " +
          "pretty useful. By the end of the hour somebody had already started building.",

        byNumbers: [
          { value: "5th", label: "meeting of the BIOGLOW season" },
          { value: "3",   label: "candidate robot bases to choose from" },
          { value: "0",   label: "tight turns the board actually demands" },
          { value: "4",   label: "homework sketches on the table" }
        ],

        learned: [
          "Start with the environment, not the robot. Where does it have to go, and what does that place require of it? Design a car when the job is at the bottom of the ocean and you have made a bad decision, no matter how good the car is.",
          "Wheels close together turn tighter. Wheels far apart are more stable. Neither one is better on its own — it depends on whether the board ever asks you to pivot in a tight space. We looked, and it does not, so stability wins.",
          "The judges are not scoring your first robot. They are scoring the story of how it changed: we built this, we tested it, here is what we found, here is what we did about it. Iteration is the point, which means you do not have to get it right the first time.",
          "The best teams at Worlds are not driving all over the board. They go to one area with one attachment, solve a group of missions while they are there, come home, swap a piece, and go again. Fewer, more intentional trips beat a pile of little attachments.",
          "The homework showed up in the design conversation, which is the whole reason to do it. A box shape for balance, bigger wheels for speed and grip, a gyro because heading matters, and less weight on the color sensor this year because there are fewer black lines to follow — all of that came from builders who went and looked it up."
        ],

        nextWeek:
          "Pick a base and build it out. Once it drives, the attachments start, and that is when the " +
          "real testing begins — and when the first round of \"we noticed this, so we changed that\" " +
          "gets written down. On the project side, we are working to get somebody from the land trust " +
          "in front of the team so the invasive-plant problem comes straight from the people who " +
          "manage the land.",

        photos: [
          { src: "assets/meetings/fll/1.5/01-homework-design-sketches.jpg", caption: "Homework, laid out on the table: three robot concepts drawn from different angles, plus a written list of recommendations — box shape for balance, the 62.4 mm wheels, gyro sensors useful, color sensor less so this year." }
        ],

        photoConsentPending: false
      },
      {
        week:  "1.4",
        date:  "Sunday, September 6, 2026",
        time:  "1:30 – 2:30 PM",
        theme: "Mission Strategy, and a Guest Who Writes Software for a Living",

        heroPhoto: {
          src:     "assets/meetings/fll/1.4/00-hero-bioglow-table-complete.jpg",
          alt:     "The completed FIRST LEGO League BIOGLOW competition table, with every mission model built by hand and set in position on the printed field mat.",
          caption: "The BIOGLOW table, finished. Every mission model built by hand and set in its place — which is the moment the season stops being a rulebook and becomes a board you can look at.",
          requiresConsent: false
        },

        recap:
          "Six builders this week, and the table was finally finished — every mission model built and " +
          "standing in its place on the mat. That is the moment the season stops being a rulebook and " +
          "becomes a board you can actually look at, so that is what we did first: our first real go at " +
          "mission strategy. With all of it in front of you at once you can start asking the questions " +
          "that matter. Which missions does the robot go after? In what order? What does it have to be " +
          "able to do to get there? And what is worth leaving alone? Then we had a guest. Mr. Hart, a " +
          "software engineer at Northrop Grumman, came and taught the team a software lesson — a working " +
          "engineer in the room, showing kids what the job actually looks like. Homework went out on the " +
          "way out the door: go look into different robot designs, and find out who can make it Monday, " +
          "because Monday is when the robot base build starts.",

        byNumbers: [
          { value: "4th", label: "meeting of the BIOGLOW season" },
          { value: "6",   label: "builders at the table" },
          { value: "1st", label: "look at mission strategy" },
          { value: "1",   label: "guest software engineer from Northrop Grumman" }
        ],

        learned: [
          "You cannot plan a run until you can see the whole board. That is why building every mission model by hand was worth the hours — the missions are objects on a table now, not pictures in a rulebook.",
          "Strategy comes before programming. Deciding which missions the robot goes after, and in what order, is what tells you what the robot has to be able to do. Build the plan first and the robot second.",
          "You do not have to attempt everything. A match is two and a half minutes, which is not much time at all, so choosing what to skip is part of the plan and not a failure of it.",
          "Ask somebody who does it for a living. A software engineer came in and taught the lesson this week — the same instinct one of our builders had back at 1.2, when the answer to a hard problem was to go find an expert and ask.",
          "Every program is built from a few pieces: a main routine where it starts, variables that hold values, and decisions — if this, do that; if not, do something else. The robot's code is made of exactly the same parts."
        ],

        nextWeek:
          "The robot base build starts Monday for whoever can make it. Homework in the meantime is to " +
          "look into different robot designs — because before you build the right base, it helps to know " +
          "what other people have built, and why they built it that way.",

        photos: [
          { src: "assets/meetings/fll/1.4/01-mission-strategy-at-the-table.jpg", caption: "First go at mission strategy: the team around the finished table, working out which missions are worth the trip." },
          { src: "assets/meetings/fll/1.4/02-mr-hart-coding-lesson.jpg", caption: "Mr. Hart's software lesson. The slide covers the building blocks of every program — a main routine, variables, if statements, and if/else." }
        ],

        photoConsentPending: false
      },
      {
        week:  "1.3",
        date:  "Sunday, August 30, 2026",
        time:  "1:30 – 2:30 PM",
        theme: "Define It Before You Solve It",

        recap:
          "A smaller table this week — four builders for the hour. Two things on the plan and " +
          "both of them got done. First, we finished the mission model builds, the little LEGO " +
          "structures that go on the game table and give the robot something to actually do. " +
          "Every one of them has to be built right, because a model that falls apart on the " +
          "table costs points the robot already earned, and now every one of them is on the " +
          "table. Then we spent time on " +
          "something that sounds simple and isn't: how to define a problem well enough to " +
          "solve it. Last week the team came in with seven ideas. Every one of them is a real " +
          "problem, and not one of them is small enough yet to build a project around. That is " +
          "the work now — taking something big and true and cutting it down to something a " +
          "team of kids can actually do something about. To help with that, Mr. Pysh walked the " +
          "team through using AI as a research tool and five local ecosystems worth a closer " +
          "look: the karst caves and groundwater under Madison and Jackson counties, the Paint " +
          "Rock River, the creeks running through Huntsville's growth, the dammed Tennessee " +
          "River, and the limestone glades and prairie remnants of the Tennessee Valley. We " +
          "closed the hour with a Kahoot on biodiversity, which is the second one this season " +
          "and nobody has complained yet.",

        byNumbers: [
          { value: "3rd", label: "meeting of the BIOGLOW season" },
          { value: "4",   label: "builders at the table" },
          { value: "0",   label: "mission models left to build" },
          { value: "5",   label: "local ecosystems worth a closer look" }
        ],

        learned: [
          "A problem you cannot say in one sentence is a problem you cannot solve yet. If it takes a paragraph, it is still too big.",
          "\"Pollution is bad\" is not a problem statement. Who it hurts, what causes it, and where it happens are what turn a topic into a problem — and a problem is the thing you can build against.",
          "Narrow beats broad. A small problem you can actually fix makes a better project than a huge one you can only talk about.",
          "The mission models are how you learn the game. Building them by hand is the fastest way to understand what the robot is going to be asked to do on the table.",
          "AI is a fast way to find leads and a bad place to stop. The research the team looked at even corrected one of its own earlier numbers — which is exactly why every figure gets checked against the study it came from."
        ],

        nextWeek:
          "The seven ideas from last week get narrowed down. The team picks the problem it is " +
          "going to carry into the Innovation Project — the one we research properly, design a " +
          "solution for, and eventually present to judges. With every mission model built, the " +
          "table is ready for the robot.",

        photoConsentPending: false
      },
      {
        week:  "1.2",
        date:  "Sunday, August 23, 2026",
        time:  "1:30 – 2:30 PM",
        theme: "Bring Me a Problem — Seven Ideas for the Innovation Project",

        recap:
          "Homework was due this week, and it was a real one: come back with an ecosystem worth " +
          "researching. Everybody who brought something brought a genuine problem, and most of " +
          "them brought a fix to go with it. Geese came up first — they are aggressive, and the " +
          "mess they leave washes into the water and hurts the wildlife living there along with " +
          "the food those animals depend on. The proposed fix was to oil the eggs so they never " +
          "hatch, which turns out to be a real technique that wildlife managers actually use. " +
          "Then came something closer to home: Huntsville and Madison are building fast, and " +
          "wildlife is losing ground to it. The idea there was an app with self-guided hikes " +
          "written for different ages, so people actually use and care about the green space " +
          "that is left. Somebody else brought microplastics breaking down ocean ecosystems and " +
          "deforestation clearing land for development, and answered the solution question the " +
          "way a professional would — go find somebody who researches this for a living and ask " +
          "them. One builder took on cattle, which release a serious amount of greenhouse gas, " +
          "and proposed changing what they eat: seaweed in the feed. Another went after waste " +
          "running into Alabama waterways and wants to build a filter that cleans the water " +
          "before it ever gets there. And one named something big and honest — Alabama has an " +
          "enormous amount of biodiversity, and pieces of it are sliding toward endangerment — " +
          "and did not have a solution yet. That is allowed. Naming the right problem is the " +
          "harder half. We also ran a Kahoot on biodiversity, watched a short video on how " +
          "strong FLL teams approach the season, and kept working through the remaining mission " +
          "model builds.",

        byNumbers: [
          { value: "7",   label: "problems brought to the table" },
          { value: "2nd", label: "meeting of the BIOGLOW season" },
          { value: "1",   label: "problem still looking for a solution" }
        ],

        learned: [
          "A problem is not a project until you can say who it hurts. \"Geese are annoying\" is a complaint; \"their waste runs into the water and hurts the animals that live there\" is something you can work on.",
          "Two of our ideas are already real research. Feeding cattle seaweed to cut their greenhouse gas is something scientists are actively working on, and oiling eggs is a technique wildlife managers already use. Finding out somebody has started on your idea is good news, not bad — it means you were thinking about the right thing.",
          "\"Go ask somebody who does this for a living\" is the most professional answer anybody gave. Real engineers and scientists talk to experts before they design. That is not cheating, it is the job.",
          "Bringing a problem without a solution still counts. One of us named something true and hard and left the fix open, and that is honest work — you cannot solve what you have not named first.",
          "Local beats global for this kind of project. The building-boom problem in Huntsville and Madison is something we can go look at with our own eyes, and that is worth more than a problem we can only read about."
        ],

        nextWeek:
          "We learn how to define a problem tightly enough to actually solve it, and keep " +
          "finishing the mission model builds. Seven good ideas is a great place to start and a " +
          "terrible place to stay — the next step is picking one.",

        photoConsentPending: false
      },
      {
        week:  "1.1",
        date:  "Sunday, August 16, 2026",
        time:  "1:30 – 3:00 PM",
        theme: "Kickoff — The Boxes Come Open",

        heroPhoto: {
          src:     "assets/meetings/fll/1.1/00-hero-first-drive-base.jpg",
          alt:     "Two Say Watt Robotics FLL builders working at the dining table on the first day of the BIOGLOW season, with a completed drive base beside them — hub mounted and motors on.",
          caption: "Two of our builders at the dining table, with the first drive base of the season already sitting next to them — hub mounted, motors on. That is a robot, on day one.",
          requiresConsent: false
        },

        recap:
          "First meeting of the BIOGLOW season, and it was exactly the right kind of loud. " +
          "The coaches got the LEGO Education kits open at the kitchen island while the team " +
          "spread out across the house and claimed a spot — two groups at the dining table, " +
          "one at the coffee table, one more wherever there was room. Every builder had a " +
          "laptop open to the digital build instructions and a pile of elements in front of " +
          "them, and from there it was heads-down. Sorting. Finding the one piece the screen " +
          "is asking for. Getting the first sub-assemblies to click together. Everybody moved " +
          "at their own pace on their own screen, which is exactly how it should work — no " +
          "waiting on the group, nobody left behind. By the end of the afternoon there were real " +
          "builds on the table, including a drive base with the hub mounted and motors on. " +
          "We also watched the season rollout and the robot game video together — the verdict " +
          "was that this year looks harder — and got six of the mission models built. That is a " +
          "good first day: boxes open, screens on, and something that looks like a robot before " +
          "anyone went home.",

        byNumbers: [
          { value: "1st", label: "meeting of the BIOGLOW season" },
          { value: "4",   label: "build stations running at once" },
          { value: "1",   label: "drive base built — hub mounted, motors on" },
          { value: "6",   label: "mission models built on day one" }
        ],

        learned: [
          "Sort before you build. The step on the screen asks for one specific piece, and finding it in a pile is most of the work. The builders who spread their elements out first got further than the ones who dug through a bag every step.",
          "The digital instructions let everybody move at their own speed. Nobody had to wait for the group, and nobody got left behind — you just go to the next step when you're ready for it.",
          "A build that clicks together solidly stays together. Pieces that are only half-pressed fall apart the first time the robot moves, and you lose more time re-finding them than you saved.",
          "It's fine to ask the person next to you. Half the room was helping each other find pieces by the end, and that's the point of building in the same room instead of alone at home."
        ],

        nextWeek:
          "We keep building. The goal is to get every builder's base robot finished and driving, " +
          "and then read the BIOGLOW challenge together so everyone knows what the missions " +
          "actually ask the robot to do.",

        photos: [
          { src: "assets/meetings/fll/1.1/01-sorting-first-pieces.jpg", caption: "Sorting the first elements out of the bags at the dining table. Finding the piece the screen is asking for is most of the job on day one." },
          { src: "assets/meetings/fll/1.1/02-digital-build-instructions.jpg", caption: "The digital build instructions open on a Chromebook, elements laid out, a sub-assembly coming together by hand." },
          { src: "assets/meetings/fll/1.1/03-building-at-the-coffee-table.jpg", caption: "The coffee table became the fourth build station. Laptop open, pieces out, head down." },
          { src: "assets/meetings/fll/1.1/04-coaches-opening-the-kits.jpg", caption: "Meanwhile, at the kitchen island: coaches and parents getting the LEGO Education kits open and the hubs handed out." }
        ],

        photoConsentPending: false
      }
    ],

    /* ---- 7. FUNDING — placeholder for the FLL team ----
       This mirrors the ROV team's sponsor section. Replace the
       placeholder numbers and copy with the real FLL figures. */
    funding: {
      raised: 0,                    // ← update as money comes in
      goal:   3000,
      asOf:   "Update me",

      intro:
        "Our FIRST LEGO League team — the program Say Watt Robotics was " +
        "founded on — is heading into its fifth season on the BIOGLOW " +
        "challenge. Same deal as the ROV team: every dollar maps to a real " +
        "line item, and the full $3,000 season is itemized right here.",

      cta:
        "Want to back the FIRST LEGO League team? Cover the registration, the " +
        "robot kit, or the trip to the tournament — every level is listed, and " +
        "every dollar is accounted for.",

      taxNote:
        "Say Watt Robotics is a registered 501(c)(3) non-profit — every " +
        "sponsorship is fully tax-deductible.",

      contactEmail: "saywattrobotics2022@gmail.com",

      thankYou:
        "Thank you to everyone supporting our FIRST LEGO League team — the " +
        "program where this whole club began.",

      tiers: [
        {
          label: "Tier 1 — Gets the team to the table  ·  $600",
          items: [
            {
              name: "FIRST season team registration", cost: "$250", unit: "",
              funded: false,
              rationale:
                "The team's annual registration with FIRST. It's the first " +
                "requirement of the season — without it, the team isn't official " +
                "and can't compete."
            },
            {
              name: "Tournament registration", cost: "$175", unit: "",
              funded: false,
              rationale:
                "The entry fee for the qualifying and regional tournaments. " +
                "Registration with FIRST doesn't include the events themselves — " +
                "this is what puts the team on the competition floor."
            },
            {
              name: "BIOGLOW Challenge Set & mission models", cost: "$175",
              unit: "", funded: false,
              rationale:
                "The new season's mission models the robot has to complete on the " +
                "game table. A fresh set ships every year with the new challenge — " +
                "this is the season's playing field."
            }
          ]
        },
        {
          label: "Tier 2 — The robot  ·  $1,100",
          items: [
            {
              name: "SPIKE Prime robot set", cost: "$520", unit: "",
              funded: false,
              rationale:
                "The LEGO Education SPIKE Prime kit the team builds and programs " +
                "its robot from. 2026–2027 is the final season before the platform " +
                "retires, so this is the last chance to add a set the program keeps " +
                "for years."
            },
            {
              name: "Supplemental LEGO elements, motors & sensors", cost: "$260",
              unit: "", funded: false,
              rationale:
                "The extra beams, gears, motors, and sensors a competitive robot " +
                "needs beyond the base kit — for attachments that swap fast between " +
                "missions."
            },
            {
              name: "Competition practice mat & game-table refresh", cost: "$140",
              unit: "", funded: false,
              rationale:
                "An official mat and table materials so the team practices on the " +
                "real surface. Robots tuned only on the floor miss on competition " +
                "day; reps on the actual mat are where the points come from."
            },
            {
              name: "Rechargeable battery packs & chargers", cost: "$180",
              unit: "", funded: false,
              rationale:
                "Spare hub batteries and chargers so the robot never dies between " +
                "practice rounds or competition matches. Cheap insurance against a " +
                "dead robot at the worst possible moment."
            }
          ]
        },
        {
          label: "Tier 3 — Season & competition day  ·  $1,300",
          items: [
            {
              name: "Travel & lodging to the tournament", cost: "$700", unit: "",
              funded: false,
              rationale:
                "Transport and overnight lodging for the team and chaperones. Our " +
                "FLL team has traveled out of state to compete every year for the " +
                "past four seasons, so this is a real, recurring cost — and it's " +
                "the line that actually gets the kids and the robot to the event."
            },
            {
              name: "Innovation Project materials & display", cost: "$200",
              unit: "", funded: false,
              rationale:
                "FLL is judged as much on the Innovation Project as on the robot. " +
                "This funds the research materials, the prototype, and the display " +
                "board the team presents to judges."
            },
            {
              name: "Team t-shirts", cost: "$160", unit: "", funded: false,
              rationale:
                "Team uniforms with sponsor logos on them. A visible thank-you " +
                "that travels everywhere the team does."
            },
            {
              name: "Competition-day kit", cost: "$240", unit: "",
              funded: false,
              rationale:
                "Spare parts, batteries, tools, and the small-team essentials for " +
                "the pit — plus the goody-swap items that are part of the FLL " +
                "culture. The difference between a calm competition day and a " +
                "scramble."
            }
          ]
        }
      ],

      aspirational: {
        name: "FIRST LEGO League World Festival travel", cost: "$2,500–$3,500",
        funded: false,
        rationale:
          "Win at the regional, and the team can advance to the FIRST global " +
          "championship. This reserve would fund that trip — flights, lodging, " +
          "and registration. It's a stretch, but it's the dream, and we'd rather " +
          "tell you the truth about where we're aiming."
      }
    }

  }

};
