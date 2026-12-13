// ─────────────────────────────────────────────────────────────
// All Foundation content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const MISSION =
  "We use soccer to build access, belonging, leadership and long-term opportunity, and we keep the game accessible and equitable for all, from first kick to last.";

export const ABOUT =
  "MegCity Foundation develops neighborhood and community-owned clubs, local soccer pyramids, and pro/rel league structures, creating pathways for players of all backgrounds. Through partnerships with schools, parks and community organizations, we build access, belonging, leadership and long-term opportunity across Chicago communities.";

export const PILLARS = [
  { name: "Community-owned clubs", text: "Neighborhood clubs that belong to the people who play in them." },
  { name: "Local pyramids and pro/rel", text: "League structures where every team has somewhere to move up to, and somewhere to start." },
  { name: "Pathways for everyone", text: "Players of every background, from a child's first kick to an adult's last match." },
  { name: "Partnerships and programs", text: "Schools, parks and community groups bring soccer to where people already are." },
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

export const FUNDING = [
  { name: "Grant-funded", text: "Programs backed by grants from foundations, public sources and community funders." },
  { name: "Self-funded", text: "Programs paid for by MegCity, the partner or program fees, with no outside grant needed." },
  { name: "Infrastructure-building", text: "Funding aimed at what lasts: fields, equipment, coach training and the systems that run a league." },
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
  { name: "Hunnids AC", logo: "hunnids-ac" },
  { name: "Beverly FC", area: "Beverly", logo: "beverly-fc" },
  { name: "CF Colonia", area: "Back of the Yards · Latina women", logo: "cf-colonia" },
  { name: "Nynam FC", area: "Homa Bay · Winam Gulf Region" },
  { name: "Omoche FC", area: "Rangwe · Winam Gulf Region" },
  { name: "Nyambare FC", area: "Rangwe · Winam Gulf Region" },
  { name: "Chicago Wit", area: "Greater Grand Crossing · Black women" },
];

// Our goals (About page).
export const GOALS = [
  { name: "Soccer as a change agent", text: "We use the game to open doors: access, belonging, leadership and long-term opportunity." },
  { name: "Growing soccer everywhere", text: "From Chicago to the Winam Gulf Region, we help soccer take root and grow in the places that want it." },
  { name: "Growing soccer in Black America", text: "Our roots. We are a South Side Chicago organization, and we build the game from here." },
  { name: "Soccer for communities not well represented", text: "We bring the game to communities that are left out of it, and help them run it for themselves." },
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
  steps: [
    { name: "Create your league, club or group", text: "Free to start. One login can run as many as you need." },
    { name: "Share your registration link", text: "Families fill in one form for every child, and you see them as they arrive." },
    { name: "Build rosters and the schedule", text: "Place players on teams, add games and practices, and invite everyone to the calendar." },
    { name: "Collect fees and run the season", text: "Parents pay online, teams report scores, and standings keep themselves up to date." },
  ],
  pricing: "Starting a league, club or group is free. For larger organizations and multi-league setups, tell us what you run and we'll put together a plan.",
  faq: [
    { q: "Who is FedOS for?", a: "Federations, leagues, clubs, schools and community groups that run youth and community sports, plus the players and parents who sign up with them." },
    { q: "Can one person run more than one league or club?", a: "Yes. One login can run as many leagues, clubs or groups as you need." },
    { q: "Do I have to change my website?", a: "No. Every league and club gets its own registration link. Put it on your current website, or just share the link." },
    { q: "What can a family change after registering?", a: "Families can update their details when something changes, so you do not have to chase corrections." },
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
