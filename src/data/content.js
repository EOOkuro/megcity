// ─────────────────────────────────────────────────────────────
// All Foundation content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const MISSION =
  "We use soccer to build access, belonging, leadership and long-term opportunity, and we keep the game accessible and equitable for all, from first kick to last.";

// The unified model: soccer as a change agent, powered by infrastructure and put to work through programs.
export const MODEL = {
  statement:
    "MegCity uses soccer as a change agent. We build the infrastructure that powers the change, and we run programs that put it to work.",
  infrastructure: [
    { name: "Leagues", text: "Local pyramids and pro/rel structures where every team has somewhere to move up to, and somewhere to start.", to: "/leagues", link: "See our leagues" },
    { name: "Clubs and teams", text: "Neighborhood clubs that belong to the people who play in them.", to: "/incubation", link: "See the clubs" },
    { name: "FedOS", text: "The system behind it: registration, schedules, results, fees and transfers for every league and club.", to: "/fedos", link: "See FedOS" },
  ],
  programs: [
    { name: "Partnerships", text: "Schools, parks and community groups bring soccer to where people already are.", to: "/partners", link: "See partnerships" },
    { name: "Incubation", text: "We build clubs, leagues and projects up until they can stand on their own.", to: "/incubation", link: "See incubation" },
  ],
};

// Entry paths on the home page: who you are -> where to go.
export const HOME_PATHS = [
  { name: "Teams and players", text: "Looking for a league? Register a team and see schedules.", links: [{ label: "See leagues", to: "/leagues" }] },
  { name: "Schools, clubs and organizations", text: "Run a program with us, or build a club, league or project that stands on its own.", links: [{ label: "Partners", to: "/partners" }, { label: "Incubation", to: "/incubation" }] },
  { name: "Leagues and federations", text: "Run registration, schedules, results, fees and transfers in one place.", links: [{ label: "See FedOS", to: "/fedos" }] },
  { name: "Brands and sponsors", text: "Put your brand in the game.", links: [{ label: "Sponsor with us", to: "/sponsors" }] },
];

export const STORY = [
  "Tekkerz began as a community activation: pick-up games, pop-ups and small events for fun and good vibes.",
  "People kept asking us to offer more. Ezra's sister pitched an idea she'd had for personal training, and it became MegCity Futbol Training.",
  "MegCity has since grown into an incubator. We carry the Tekkerz tradition forward with initiatives where soccer meets human good: partnerships, leagues and enrichment programs.",
  "FedOS is the system behind it: accounts, registration, schedules, results and payments for every league and club.",
];

export const LEAGUES = [
  {
    name: "Chicago Futsal League",
    logo: "/league-logos/futsal.png",
    url: "https://chicagofutsaleague.vercel.app",
    facts: "Futsal · Host venues across Chicago",
    blurb: "A network of futsal leagues joined by promotion and relegation.",
    action: "Find a futsal league",
  },
  {
    name: "Chicago Super League",
    logo: "/league-logos/csl.png",
    url: "https://chicagosuperleague.com",
    facts: "Ages 4 to adult · South Side",
    blurb: "South Side soccer leagues for every age.",
    action: "Register or see schedules",
  },
  {
    name: "SMESL at Tuley Park",
    logo: "/league-logos/smesl.png",
    url: "https://smesl.vercel.app",
    facts: "Pre-K to 8th grade · Tuley Park",
    blurb: "The Southside Middle & Elementary School Soccer League, with school teams playing at Tuley Park.",
    action: "See the season schedule",
  },
];

// ── PARTNERS (impact track) ─────────────────────────────────
// Add a partner by dropping its logo in /public/logos and adding a line here.
// `url` is optional: without it the card is not a link. `area` is optional.
export const PARTNERS_INTRO =
  "We work with schools, community groups and local organizations to run ongoing or one-off specialized programs that create direct community impact.";

// Two ways a partnership can go. Some stay as programming; others grow into something independent.
export const PARTNER_PATHS = [
  { name: "Ongoing or one-off programs", text: "Some partnerships stay focused on programming: a recurring program at your school or park, or a one-off specialized event." },
  { name: "Programs that grow", text: "Others can grow over time into an incubated club, league or project that stands on its own.", to: "/incubation", link: "See incubation" },
];

export const PARTNER_QUESTIONS = [
  "Could you run a program at our school, park or organization?",
  "We have an idea. Does it fit with MegCity?",
  "Could our program grow into a club or league?",
];

export const LEAGUE_QUESTIONS = [
  "Which league fits our team or club?",
  "Can our club join a league this season?",
];

export const INCUBATION_QUESTIONS = [
  "Can our club join incubation?",
  "We run a league, program or project. Can it be incubated?",
  "What would the first stage look like for us?",
];

export const PARTNERS = [
  { name: "St. Thomas the Apostle School", type: "School", area: "Hyde Park", logo: "st-thomas", url: "https://www.stthomashydepark.org/" },
  { name: "Cambridge Classical Academy", type: "School", area: "Bronzeville", logo: "cambridge-classical", url: "https://www.cambridgeclassicalacademy.com/" },
  { name: "The Ancona School", type: "School", logo: "ancona" },
  { name: "Chicago Collegiate", type: "School", logo: "chicago-collegiate" },
  { name: "St. Ethelreda School", type: "School", logo: "st-ethelreda" },
  { name: "Academy of St. Benedict the African", type: "School", logo: "st-benedict" },
  { name: "St. Ailbe School", type: "School", logo: "st-ailbe" },
  { name: "Hyde Park Neighborhood Club", type: "Community organization", area: "Hyde Park", logo: "hpnc" },
];

// ── INCUBATION (path to independence) ───────────────────────
export const INCUBATION = {
  statement: "We help soccer grow everywhere.",
  intro:
    "We take on clubs, programs, leagues and projects and build them up to become independent organizations that serve their own community, city or country.",
  steps: [
    { name: "Launch", text: "MegCity starts it with support: setup, coaches, fields, registration and a place in a league." },
    { name: "Build", text: "Local people take on coaching, scheduling and money, with MegCity alongside them." },
    { name: "Share the lead", text: "A local board and volunteers make the decisions. MegCity moves from running it to advising." },
    { name: "Stand alone", text: "The organization owns its name, books, people and future, and serves its own community." },
  ],
  places: [
    { name: "Chicago, IL", role: "Where the model is built", text: "Clubs, a pyramid of leagues and school programs, tested in neighborhoods across the city." },
    { name: "Winam Gulf Region, Kenya", role: "Same model, locally owned", text: "Soccer incubation run by and for the communities of the Winam Gulf region." },
  ],
  connect:
    "Chicago and the Winam Gulf Region share one set of incubation principles, and each is owned locally. They learn from each other's clubs, coaches and leagues, and players can find pathways across borders.",
};

// Clubs in incubation. `area` and `logo` are optional (no logo shows initials).
export const CLUBS = [
  { name: "Hyde Park Rangers FC", area: "Hyde Park", logo: "hyde-park-rangers" },
  { name: "Englewood Athletic Club", area: "Englewood", logo: "englewood-ac" },
  { name: "Bronzeville Athletic Club", area: "Bronzeville", logo: "bronzeville-ac" },
  { name: "South Shore Sports Club", area: "South Shore", logo: "south-shore-sc" },
  { name: "Midway FC", area: "Chicago", logo: "midway-fc" },
  { name: "Club de Fútbol de Pilsen", area: "Pilsen", logo: "pilsen" },
  { name: "Pico FC", area: "Senegambian community", logo: "pico-fc" },
  { name: "Al Farooq", area: "Faith community", logo: "al-farooq" },
  { name: "Hunnids AC", area: "Chicago", logo: "hunnids-ac" },
  { name: "Beverly FC", area: "Beverly", logo: "beverly-fc" },
  { name: "CF Colonia", area: "Back of the Yards · Latina women", logo: "cf-colonia" },
  { name: "Nynam FC", mono: "NY", area: "Homa Bay · Winam Gulf Region" },
  { name: "Omoche FC", mono: "OM", area: "Rangwe · Winam Gulf Region" },
  { name: "Nyambare FC", mono: "NB", area: "Rangwe · Winam Gulf Region" },
  { name: "Chicago Wit", mono: "CW", area: "Greater Grand Crossing · Black women" },
];

// Our goals (About page).
export const GOALS = [
  { name: "Soccer as a change agent", text: "We use the game to open doors: access, belonging, leadership and long-term opportunity." },
  { name: "Growing soccer everywhere", text: "From Chicago to the Winam Gulf Region, we help soccer take root and grow in the places that want it." },
  { name: "Growing soccer in Black America", text: "Our roots. We are a South Side Chicago organization, and we build the game from here." },
  { name: "Soccer for underrepresented communities", text: "We bring the game to communities left out of it, and help them run it for themselves." },
];

// Photos. Files live in /public/photos.
export const PHOTOS = {
  courtyard: { src: "school-courtyard", alt: "Students playing a small-sided game in a school courtyard", caption: "St. Ailbe students at play" },
  park: { src: "school-park", alt: "Young players from St. Ailbe and HPNC posing on a park field", caption: "St. Ailbe and HPNC players" },
  coaches: { src: "coaches-kids", alt: "Coaches and young players smiling on a Chicago field", caption: "Coaches and players" },
  team: { src: "team", pos: "50% 25%", alt: "A club team in blue striped kits lined up on a turf field", caption: "Club soccer in Chicago" },
};

// FedOS: the platform behind the leagues. Copy follows thefedos.com.
export const FEDOS = {
  url: "https://www.thefedos.com",
  signup: "https://www.thefedos.com/signup",
  login: "https://www.thefedos.com/login",
  demo: "mailto:eookuro@tekkerz.co?subject=FedOS%20demo",
  headline: "Run your whole season from one place.",
  intro: "FedOS automates the work a federation does: registration, rosters, schedules, results, fees and transfers. We built it so that running organized soccer stops depending on who can afford to.",
  why: {
    heading: "Why we built FedOS",
    lede: "Organized soccer runs on federations, and federations run on paperwork, money and staff. Where those are scarce, the game closes up and pay to play fills the gap. FedOS exists to change that.",
    points: [
      { name: "Crush pay to play", text: "When every league has to rebuild its own admin from scratch, the cost lands on families. We automate what a federation does so the cost of running a league drops, and the game stays accessible to every kid who wants to play." },
      { name: "One system, real independence", text: "A unified system means players, clubs, leagues and federations share one record. Each league and club still runs itself, with its own link, its own rules and its own fees." },
      { name: "Level up the smaller federations", text: "Many federations, including local and country-level bodies like those in Kenya, do not have the staff or software the big ones have. FedOS gives them the same tools from day one, so resources stop deciding who can organize." },
      { name: "Transfers and the rest of the federation job", text: "Registration, rosters, schedules, results and fees are the start. FedOS also handles player transfers between clubs and is built to take on more of what a federation does, so the work no longer sits in spreadsheets and inboxes." },
    ],
  },
  running: ["Chicago Futsal League", "SMESL", "Hyde Park Rangers"],
  features: [
    { name: "Registration that lands in the right place", text: "Every league and club gets its own sign-up form and its own link. Put it on your website, or share the link. Each sign-up goes straight into that league's or club's list." },
    { name: "Rosters and divisions", text: "Set up divisions by age and gender, approve team entries, and manage rosters and join requests without a spreadsheet." },
    { name: "Schedules people actually check", text: "Build the season, post practices and games, collect RSVPs, and share a link so families see the same schedule you do." },
    { name: "Fees and payments", text: "Set the registration fee for your league or club and let parents pay online. Say whether the player or the club covers it." },
    { name: "Results and standings", text: "Teams submit scores, the other side confirms, and standings update. Disputes get flagged for you." },
    { name: "Messages", text: "Players and parents can write to a team directly. Only the family and the club's admins can see the conversation." },
  ],
  audiences: [
    { name: "Federations", text: "Automate the core of what you do, from registration and transfers to competitions and fees, without needing a large team or a large budget." },
    { name: "Leagues", text: "Run divisions, teams, schedules, results and fees for every club that plays with you." },
    { name: "Clubs, schools and groups", text: "Keep your players, teams and calendar in one place, and join the leagues you play in." },
    { name: "Players and parents", text: "Register once, find a team, see the schedule, pay the fee, and update your details when something changes." },
  ],
  faq: [
    { q: "Who is FedOS for?", a: "Federations, leagues, clubs, schools and community groups that run soccer, plus the players and parents who sign up with them." },
    { q: "Can one person run more than one league or club?", a: "Yes. One login can run as many leagues, clubs or groups as you need." },
    { q: "Do I have to change my website?", a: "No. Every league and club gets its own registration link. Put it on your current website, or just share the link." },
    { q: "What can a family change after registering?", a: "Families can update their own details when something changes, so you do not have to chase corrections." },
    { q: "How much does it cost?", a: "Starting a league, club or group is free. For larger organizations and multi-league setups, get in touch and we'll put together a plan." },
  ],
};

// Older MegCity league pages from the WordPress site, still available.
export const LEGACY = [
  { label: "MegCity Futsal League registration", to: "/register-megcity-futsal-league" },
  { label: "Winter Indoor Soccer League", to: "/winter-indoor-soccer-league" },
  { label: "April Mini Soccer Leagues", to: "/april-mini-soccer-leagues" },
  { label: "Summer Soccer League", to: "/summer-soccer-league" },
  { label: "Membership", to: "/membership" },
];

// Commercial brands: sponsorships and brand partnerships (separate from nonprofit/community Partners).
export const SPONSORS = {
  headline: "Put your brand in the game.",
  intro: "Brands that back MegCity back a game that stays open to everyone. There are several ways in, from a single ad to a title sponsorship.",
  ways: [
    { name: "Advertising", text: "Reach players, families and fans across our leagues and channels." },
    { name: "Title sponsorships", text: "Put your name on a league, division or tournament." },
    { name: "Shirt and kit deals", text: "Your brand on team kits, from youth sides to adult clubs." },
    { name: "Brand partnerships", text: "Build events, activations and campaigns with us." },
    { name: "Live streams", text: "Sponsor live match coverage." },
    { name: "Wing and channel partnerships", text: "Partner with a specific wing of MegCity, or with one of our channels." },
  ],
  questions: [
    "Which sponsorship fits our brand?",
    "Can we sponsor a league, division or tournament?",
    "What would a shirt or kit deal look like?",
    "We have a campaign idea. Can we build it with you?",
  ],
};

// ── TEAM (Team page) ────────────────────────────────────────
// `photo` is a key in people-images.js; leave it out to show initials until there is a picture.
// `url` is optional: without it no link shows. `link` is the link label.
export const LEADERSHIP = [
  { name: "Ezra Okuro", role: "Program Director", org: "MegCity Foundation", photo: "ezra", url: "", link: "LinkedIn" },
  { name: "Laura Arias", role: "Operations Consultant", org: "MegCity Foundation", photo: "laura", url: "", link: "LinkedIn" },
];

export const COACHES = [
  { name: "Barbara Diamond", role: "Coach", org: "St. Thomas · Hyde Park Rangers FC", photo: "barbara" },
  { name: "Em Rooney", role: "Coach", org: "Hyde Park Rangers FC" },
  { name: "Carlos Velasco", role: "Coach", org: "Hyde Park Neighborhood Club" },
];
