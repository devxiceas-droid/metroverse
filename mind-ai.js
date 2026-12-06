/**
 * ============================================================
 *  MIND AI — Lightweight Client-Side Navigation Assistant
 *  Works across Metroverse, Hackathon, Techfest & all subpages.
 *  Zero external APIs, zero backend dependencies, file:// & HTTP ready.
 * ============================================================
 */
(function () {
  "use strict";

  if (window.__MIND_AI_INITIALIZED__) return;
  window.__MIND_AI_INITIALIZED__ = true;

  var REDUCED_MOTION =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Current Page Detection ──────────────────────────────── */
  function getCurrentPageFile() {
    var rawPath = (window.location.pathname || "").split("/").pop() || "";
    var clean = rawPath.split("?")[0].split("#")[0].toLowerCase();
    if (!clean || clean === "/") return "index.html";
    if (clean === "register") return "register.html";
    if (clean === "confirmation") return "confirmation.html";
    return clean;
  }

  var CURRENT_PAGE = getCurrentPageFile();

  /* ── Centralized Navigation Registry (Verified Project Routes) ── */
  var DESTINATIONS = [
    {
      id: "metroverse-home",
      title: "Metroverse Home",
      meta: "Main Landing · Hero",
      page: "index.html",
      hash: "#hero",
      badge: "Metroverse",
      group: "metroverse",
      aliases: ["home", "metroverse", "main", "landing", "start", "top", "welcome", "index"],
      keywords: ["metroverse", "mindhack", "iceas", "landing", "home", "hero", "start", "main page"],
      priority: 10
    },
    {
      id: "metroverse-about",
      title: "About Metroverse",
      meta: "What is Metroverse · Overview",
      page: "index.html",
      hash: "#about",
      badge: "Metroverse",
      group: "metroverse",
      aliases: ["about metroverse", "what is metroverse", "overview", "about"],
      keywords: ["about", "info", "information", "overview", "details", "metroverse", "mindhack"],
      priority: 7
    },
    {
      id: "metroverse-countdown",
      title: "Event Countdown",
      meta: "Event Starts In · Date & Timer",
      page: "index.html",
      hash: "#countdown",
      badge: "Metroverse",
      group: "metroverse",
      aliases: ["countdown", "timer", "event date", "event countdown", "when"],
      keywords: ["countdown", "timer", "date", "time", "march", "when", "days left", "event"],
      priority: 6
    },
    {
      id: "metroverse-stats",
      title: "Event Statistics",
      meta: "Registrations · Attendees · Colleges",
      page: "index.html",
      hash: "#event-stats",
      badge: "Metroverse",
      group: "metroverse",
      aliases: ["stats", "statistics", "event stats", "numbers", "event statistics"],
      keywords: ["stats", "statistics", "metrics", "numbers", "attendees", "colleges", "cities", "event"],
      priority: 5
    },
    {
      id: "metroverse-highlights",
      title: "Event Highlights",
      meta: "Hackathon & Techfest Showcase",
      page: "index.html",
      hash: "#highlights",
      badge: "Metroverse",
      group: "events",
      aliases: ["highlights", "event highlights", "all events", "showcase"],
      keywords: ["highlights", "events", "all events", "showcase", "featured", "overview"],
      priority: 9
    },
    {
      id: "metroverse-mentors",
      title: "Mentors & Jury",
      meta: "15 Industry Pioneers Flipbook",
      page: "index.html",
      hash: "#mentors",
      badge: "Metroverse",
      group: "metroverse",
      aliases: ["mentors", "jury", "judges", "advisors", "flipbook", "meet our mentors"],
      keywords: ["mentor", "mentors", "judge", "judges", "jury", "advisor", "advisors", "experts", "speakers", "flipbook"],
      priority: 8
    },
    {
      id: "metroverse-contact",
      title: "Contact & Venue",
      meta: "ICEAS Campus · Map & Email",
      page: "index.html",
      hash: "#contact",
      badge: "Metroverse",
      group: "metroverse",
      aliases: ["contact", "venue", "location", "map", "directions", "address", "reach us"],
      keywords: ["contact", "email", "phone", "whatsapp", "venue", "location", "map", "directions", "campus", "iceas", "bangalore", "where", "address"],
      priority: 8
    },
    {
      id: "hackathon-home",
      title: "MindHack Hackathon",
      meta: "24-Hour Intra-College Hackathon",
      page: "hackathon.html",
      hash: "#top",
      badge: "Hackathon",
      group: "events",
      aliases: ["hackathon", "mindhack hackathon", "hackathon home", "coding"],
      keywords: ["hackathon", "mindhack", "24 hour", "coding", "intra college", "sprint", "event"],
      priority: 10
    },
    {
      id: "hackathon-about",
      title: "About Hackathon",
      meta: "Format & 24-Hr Engineering Sprint",
      page: "hackathon.html",
      hash: "#about",
      badge: "Hackathon",
      group: "hackathon",
      aliases: ["about hackathon", "hackathon details", "hackathon info"],
      keywords: ["about", "hackathon", "squads", "rules", "format", "overview"],
      priority: 6
    },
    {
      id: "hackathon-domains",
      title: "Hackathon Domains",
      meta: "5 Innovation Tracks & Themes",
      page: "hackathon.html",
      hash: "#domains",
      badge: "Hackathon",
      group: "hackathon",
      aliases: ["domains", "tracks", "hackathon domains", "themes", "problem statements"],
      keywords: ["domain", "domains", "track", "tracks", "theme", "themes", "problem", "fullstack", "cybersecurity", "fintech", "agriculture", "ai", "artificial intelligence", "business"],
      priority: 9
    },
    {
      id: "hackathon-highlights",
      title: "Hackathon Highlights & Judging",
      meta: "Jury Evaluation Matrix & Perks",
      page: "hackathon.html",
      hash: "#highlights",
      badge: "Hackathon",
      group: "hackathon",
      aliases: ["hackathon highlights", "judging", "evaluation", "jury matrix"],
      keywords: ["highlights", "judging", "criteria", "evaluation", "score", "matrix", "mentor clinics", "event"],
      priority: 6
    },
    {
      id: "hackathon-timeline",
      title: "Event Schedule & Timeline",
      meta: "Interactive Investigation Board",
      page: "hackathon.html",
      hash: "#/timeline",
      badge: "Timeline",
      group: "schedule",
      aliases: ["timeline", "schedule", "event schedule", "itinerary", "agenda", "checkpoints"],
      keywords: ["timeline", "schedule", "event schedule", "itinerary", "agenda", "timing", "phases", "checkin", "demo day", "board"],
      priority: 9
    },
    {
      id: "hackathon-prizes",
      title: "Hackathon Prize Pool",
      meta: "Grand Champion & Runner-Up Awards",
      page: "hackathon.html",
      hash: "#prizes",
      badge: "Hackathon",
      group: "prizes",
      aliases: ["hackathon prizes", "hackathon rewards", "trophies", "champion"],
      keywords: ["prize", "prizes", "rewards", "trophy", "winner", "champion", "hackathon"],
      priority: 6
    },
    {
      id: "hackathon-register-modal",
      title: "Hackathon Squad Pass",
      meta: "Quick Intra-College Squad Modal",
      page: "hackathon.html",
      hash: "",
      query: "?action=register",
      action: "hackathon-register",
      badge: "Register",
      group: "register",
      aliases: ["squad pass", "quick register", "hackathon squad", "lock in squad", "register", "sign me up", "participate"],
      keywords: ["squad", "pass", "register", "hackathon", "sign up", "join", "participate"],
      priority: 7
    },
    {
      id: "techfest-home",
      title: "Techfest",
      meta: "Metroverse Line · 3 Competition Arenas",
      page: "techfest.html",
      hash: "#top",
      badge: "Techfest",
      group: "events",
      aliases: ["techfest", "tech fest", "techfest home", "metroverse techfest"],
      keywords: ["techfest", "tech", "fest", "technical", "arenas", "competitions", "events"],
      priority: 10
    },
    {
      id: "techfest-arenas",
      title: "Technical Events & Arenas",
      meta: "Prompt2Pixel · Formula X · Crickverse",
      page: "techfest.html",
      hash: "#arenas",
      badge: "Techfest",
      group: "events",
      aliases: ["technical events", "arenas", "techfest arenas", "tech events", "competitions"],
      keywords: ["technical events", "tech events", "arenas", "events", "competitions", "all events", "prompt2pixel", "formula x", "crickverse"],
      priority: 9
    },
    {
      id: "techfest-prompt2pixel",
      title: "Prompt2Pixel",
      meta: "Arena 01 · AI Poster Design",
      page: "techfest.html",
      hash: "#arena-prompt2pixel",
      badge: "Arena 01",
      group: "techfest",
      aliases: ["prompt2pixel", "prompt 2 pixel", "ai poster", "poster design"],
      keywords: ["prompt2pixel", "prompt", "pixel", "poster", "ai design", "art", "arena 1", "techfest"],
      priority: 9
    },
    {
      id: "techfest-formulax",
      title: "Formula X",
      meta: "Arena 02 · Robotics Race",
      page: "techfest.html",
      hash: "#arena-formulax",
      badge: "Arena 02",
      group: "techfest",
      aliases: ["formula x", "formulax", "robotics", "robot race"],
      keywords: ["formula", "formulax", "robotics", "robot", "bot", "race", "racing", "autonomous", "arena 2", "techfest"],
      priority: 9
    },
    {
      id: "techfest-crickverse",
      title: "Crickverse",
      meta: "Arena 03 · 3-Round Cricket Challenge",
      page: "techfest.html",
      hash: "#arena-crickverse",
      badge: "Arena 03",
      group: "techfest",
      aliases: ["crickverse", "cricket", "cricket challenge"],
      keywords: ["crickverse", "cricket", "sports", "rounds", "arena 3", "techfest"],
      priority: 9
    },
    {
      id: "techfest-how",
      title: "Techfest Boarding Pass & Steps",
      meta: "How It Works · Countdown",
      page: "techfest.html",
      hash: "#how",
      badge: "Techfest",
      group: "techfest",
      aliases: ["how it works", "boarding pass", "techfest steps", "techfest countdown"],
      keywords: ["how", "works", "steps", "boarding", "pass", "ticket", "countdown", "techfest"],
      priority: 6
    },
    {
      id: "techfest-register",
      title: "Techfest Registration",
      meta: "Register for Prompt2Pixel, Formula X or Crickverse",
      page: "techfest.html",
      hash: "#register",
      badge: "Register",
      group: "register",
      aliases: ["techfest registration", "register techfest", "join techfest", "register arena", "board now", "register", "sign me up", "participate"],
      keywords: ["register", "registration", "sign up", "signup", "participate", "join", "enroll", "techfest", "arena", "prompt2pixel", "formula x", "crickverse"],
      priority: 9
    },
    {
      id: "register-portal",
      title: "Hackathon Registration Portal",
      meta: "Official Team Registration & PPT Upload",
      page: "register.html",
      hash: "",
      badge: "Register",
      group: "register",
      aliases: ["register", "registration", "sign up", "sign me up", "participate", "join event", "register hackathon", "enroll"],
      keywords: ["register", "registration", "sign up", "signup", "participate", "join", "enroll", "apply", "team", "entry", "portal", "hackathon", "ppt"],
      priority: 10
    },
    {
      id: "prizes-page",
      title: "Prizes & Rewards",
      meta: "₹1,50,000 Total Prize Pool",
      page: "prizes.html",
      hash: "",
      badge: "Page",
      group: "prizes",
      aliases: ["prizes", "prize pool", "rewards", "bounties", "cash prize"],
      keywords: ["prize", "prizes", "pool", "reward", "rewards", "cash", "money", "bounty", "bounties", "win", "winning", "awards"],
      priority: 9
    },
    {
      id: "sponsors-page",
      title: "Sponsors & Partners",
      meta: "Google · AWS · Red Bull · Monster · Marvel",
      page: "sponsors.html",
      hash: "",
      badge: "Page",
      group: "sponsors",
      aliases: ["sponsors", "partners", "our sponsors"],
      keywords: ["sponsor", "sponsors", "partner", "partners", "google", "aws", "red bull", "monster", "marvel", "rockstar"],
      priority: 9
    },
    {
      id: "refreshments-page",
      title: "Food & Refreshments",
      meta: "24/7 Dining Schedule & Hospitality",
      page: "refreshments.html",
      hash: "",
      badge: "Page",
      group: "hospitality",
      aliases: ["food", "refreshments", "hospitality", "meals", "dining", "snacks"],
      keywords: ["food", "refreshments", "hospitality", "meal", "meals", "lunch", "dinner", "breakfast", "pizza", "coffee", "tea", "snacks", "eat", "drink", "rest", "lounge"],
      priority: 9
    }
  ];

  /* ── Natural-Language Synonyms & Stopwords ────────────────── */
  var STOPWORDS = {
    a: 1, an: 1, the: 1, to: 1, me: 1, for: 1, of: 1, in: 1, on: 1, at: 1,
    go: 1, going: 1, take: 1, taking: 1, bring: 1, bringing: 1, open: 1,
    show: 1, showing: 1, navigate: 1, visit: 1, find: 1, see: 1, view: 1,
    jump: 1, move: 1, head: 1, heading: 1, send: 1, direct: 1,
    please: 1, want: 1, need: 1, would: 1, like: 1, could: 1, should: 1,
    i: 1, can: 1, you: 1, where: 1, is: 1, are: 1, page: 1, section: 1,
    tab: 1, link: 1, my: 1, up: 1
  };

  var SYNONYMS = {
    signup: ["register", "registration"],
    sign: ["register"],
    participate: ["register", "registration", "join"],
    enroll: ["register", "registration"],
    apply: ["register", "registration"],
    join: ["register", "arenas", "techfest", "hackathon"],
    entry: ["register"],
    ticket: ["boarding", "pass", "register"],
    schedule: ["timeline", "countdown", "itinerary"],
    itinerary: ["timeline", "schedule"],
    agenda: ["timeline", "schedule"],
    timing: ["timeline", "countdown"],
    date: ["countdown", "timeline"],
    when: ["countdown", "timeline"],
    money: ["prizes", "rewards"],
    cash: ["prizes", "rewards"],
    reward: ["prizes", "rewards"],
    rewards: ["prizes"],
    award: ["prizes"],
    awards: ["prizes"],
    bounty: ["prizes"],
    win: ["prizes"],
    trophy: ["prizes"],
    eat: ["food", "refreshments"],
    meal: ["food", "refreshments"],
    meals: ["food", "refreshments"],
    dinner: ["food", "refreshments"],
    lunch: ["food", "refreshments"],
    breakfast: ["food", "refreshments"],
    pizza: ["food", "refreshments"],
    coffee: ["food", "refreshments"],
    snacks: ["food", "refreshments"],
    drink: ["food", "refreshments"],
    drinks: ["food", "refreshments"],
    hungry: ["food", "refreshments"],
    hospitality: ["food", "refreshments"],
    map: ["contact", "venue", "directions"],
    location: ["contact", "venue", "directions"],
    where: ["contact", "venue"],
    address: ["contact", "venue"],
    campus: ["contact", "venue"],
    directions: ["contact", "venue"],
    email: ["contact"],
    phone: ["contact"],
    judge: ["mentors", "judging"],
    judges: ["mentors", "judging"],
    jury: ["mentors", "judging"],
    advisor: ["mentors"],
    advisors: ["mentors"],
    expert: ["mentors"],
    experts: ["mentors"],
    track: ["domains", "tracks"],
    tracks: ["domains"],
    theme: ["domains"],
    themes: ["domains"],
    robot: ["formula", "formulax", "robotics"],
    robotics: ["formula", "formulax"],
    bot: ["formula", "formulax"],
    poster: ["prompt2pixel"],
    cricket: ["crickverse"],
    partner: ["sponsors"],
    partners: ["sponsors"],
    company: ["sponsors"],
    companies: ["sponsors"]
  };

  /* ── String Matching & Fuzzy Edit Distance ───────────────── */
  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s/-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenize(str) {
    var words = normalize(str).split(" ").filter(Boolean);
    var meaningful = [];
    for (var i = 0; i < words.length; i++) {
      if (!STOPWORDS[words[i]]) meaningful.push(words[i]);
    }
    return meaningful.length ? meaningful : words;
  }

  function expandTokens(tokens) {
    var out = tokens.slice();
    var seen = {};
    for (var i = 0; i < tokens.length; i++) seen[tokens[i]] = true;
    for (var j = 0; j < tokens.length; j++) {
      var syns = SYNONYMS[tokens[j]];
      if (!syns) continue;
      for (var k = 0; k < syns.length; k++) {
        if (!seen[syns[k]]) {
          seen[syns[k]] = true;
          out.push(syns[k]);
        }
      }
    }
    return out;
  }

  function levenshtein(a, b) {
    var m = a.length;
    var n = b.length;
    if (Math.abs(m - n) > 3) return 4;
    var prev = new Array(n + 1);
    var curr = new Array(n + 1);
    for (var j = 0; j <= n; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      curr[0] = i;
      var ca = a.charCodeAt(i - 1);
      for (var k = 1; k <= n; k++) {
        var cost = ca === b.charCodeAt(k - 1) ? 0 : 1;
        var del = prev[k] + 1;
        var ins = curr[k - 1] + 1;
        var sub = prev[k - 1] + cost;
        curr[k] = del < ins ? (del < sub ? del : sub) : (ins < sub ? ins : sub);
      }
      var tmp = prev;
      prev = curr;
      curr = tmp;
    }
    return prev[n];
  }

  function fuzzyWordScore(queryWord, targetWord) {
    if (!queryWord || !targetWord) return 0;
    if (queryWord === targetWord) return 1;
    if (targetWord.indexOf(queryWord) === 0) return 0.9;
    if (queryWord.length >= 3 && targetWord.indexOf(queryWord) !== -1) return 0.78;
    if (queryWord.length >= 4 && targetWord.length >= 4) {
      var maxDist = queryWord.length >= 7 ? 2 : 1;
      var dist = levenshtein(queryWord, targetWord);
      if (dist <= maxDist && (dist === 1 || queryWord.charCodeAt(0) === targetWord.charCodeAt(0))) {
        return 1 - dist / (Math.max(queryWord.length, targetWord.length) + 0.5);
      }
    }
    return 0;
  }

  function scoreDestination(dest, rawQuery) {
    var qNorm = normalize(rawQuery);
    if (!qNorm) return 0;

    var qTokens = tokenize(qNorm);
    var qExpanded = expandTokens(qTokens);
    var qJoined = qTokens.join(" ");

    var titleNorm = normalize(dest.title);
    var metaNorm = normalize(dest.meta);
    var titleWords = titleNorm.split(" ").filter(Boolean);
    var aliasList = dest.aliases || [];
    var keywordList = dest.keywords || [];

    var score = 0;

    // 1. Exact or prefix match on full title or aliases
    if (titleNorm === qNorm || titleNorm === qJoined) {
      score += 130;
    } else if (titleNorm.indexOf(qNorm) === 0 || (qJoined && titleNorm.indexOf(qJoined) === 0)) {
      score += 95;
    } else if (qNorm.length >= 3 && titleNorm.indexOf(qNorm) !== -1) {
      score += 75;
    }

    for (var a = 0; a < aliasList.length; a++) {
      var al = normalize(aliasList[a]);
      if (al === qNorm || (qJoined && al === qJoined)) {
        score = Math.max(score, 124);
      } else if (al.indexOf(qNorm) === 0 || (qJoined && al.indexOf(qJoined) === 0)) {
        score = Math.max(score, 88);
      } else if (qNorm.length >= 3 && al.indexOf(qNorm) !== -1) {
        score = Math.max(score, 68);
      }
    }

    // 1b. Fuzzy full-title / single-word alias bonus when query is a single token
    if (qTokens.length === 1) {
      if (titleWords.length === 1) {
        var singleSim = fuzzyWordScore(qTokens[0], titleWords[0]);
        if (singleSim >= 0.72) {
          score = Math.max(score, Math.round(singleSim * 124));
        }
      }
      for (var sa = 0; sa < aliasList.length; sa++) {
        var alWords = normalize(aliasList[sa]).split(" ").filter(Boolean);
        if (alWords.length === 1) {
          var alSim = fuzzyWordScore(qTokens[0], alWords[0]);
          if (alSim >= 0.72) {
            score = Math.max(score, Math.round(alSim * 118));
          }
        }
      }
    }

    // 2. Separate primary title/alias words from secondary keywords/meta
    var primaryWords = titleWords.slice();
    for (var i = 0; i < aliasList.length; i++) {
      var parts = normalize(aliasList[i]).split(" ");
      for (var p = 0; p < parts.length; p++) {
        if (parts[p]) primaryWords.push(parts[p]);
      }
    }

    var secondaryWords = metaNorm.split(" ").filter(Boolean);
    for (var k = 0; k < keywordList.length; k++) {
      var kParts = normalize(keywordList[k]).split(" ");
      for (var kp = 0; kp < kParts.length; kp++) {
        if (kParts[kp]) secondaryWords.push(kParts[kp]);
      }
    }

    var matchedTokens = 0;
    var maxPrimarySim = 0;
    for (var qt = 0; qt < qExpanded.length; qt++) {
      var qw = qExpanded[qt];
      var isOriginal = qt < qTokens.length;
      var bestPrimary = 0;
      for (var pw = 0; pw < primaryWords.length; pw++) {
        var pSim = fuzzyWordScore(qw, primaryWords[pw]);
        if (pSim > bestPrimary) bestPrimary = pSim;
        if (bestPrimary === 1) break;
      }
      if (bestPrimary > maxPrimarySim) {
        maxPrimarySim = bestPrimary;
      }
      var bestSecondary = 0;
      if (bestPrimary < 1) {
        for (var sw = 0; sw < secondaryWords.length; sw++) {
          var sSim = fuzzyWordScore(qw, secondaryWords[sw]);
          if (sSim > bestSecondary) bestSecondary = sSim;
          if (bestSecondary === 1) break;
        }
      }
      var weighted = Math.max(bestPrimary * (isOriginal ? 88 : 44), bestSecondary * (isOriginal ? 50 : 30));
      if (bestPrimary >= 0.58 || bestSecondary >= 0.58) {
        score += weighted;
        if (isOriginal) matchedTokens++;
      }
    }

    if (qTokens.length > 1 && matchedTokens === qTokens.length) {
      score += 24;
    }

    // 3. Context-aware boost when destination lives on the current page
    if (score > 30 && dest.page === CURRENT_PAGE) {
      score += maxPrimarySim >= 0.8 ? 125 : 20;
    }

    // Slight tie-breaker from curated priority
    if (score > 0) {
      score += (dest.priority || 0) * 0.4;
    }

    return Math.round(score * 10) / 10;
  }

  function searchDestinations(rawQuery) {
    var qNorm = normalize(rawQuery);
    if (!qNorm) return getDefaultSuggestions();

    var scored = [];
    for (var i = 0; i < DESTINATIONS.length; i++) {
      var d = DESTINATIONS[i];
      var s = scoreDestination(d, rawQuery);
      if (s >= 28) {
        scored.push({ dest: d, score: s });
      }
    }

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return (b.dest.priority || 0) - (a.dest.priority || 0);
    });

    return scored.slice(0, 5);
  }

  function getDefaultSuggestions() {
    var preferredIds =
      CURRENT_PAGE === "techfest.html"
        ? ["techfest-arenas", "techfest-prompt2pixel", "techfest-formulax", "techfest-crickverse", "techfest-register"]
        : CURRENT_PAGE === "hackathon.html"
          ? ["hackathon-domains", "hackathon-timeline", "hackathon-prizes", "hackathon-register-modal", "techfest-home"]
          : ["techfest-home", "hackathon-home", "hackathon-domains", "hackathon-timeline", "register-portal"];

    var out = [];
    for (var i = 0; i < preferredIds.length; i++) {
      for (var j = 0; j < DESTINATIONS.length; j++) {
        if (DESTINATIONS[j].id === preferredIds[i]) {
          out.push({ dest: DESTINATIONS[j], score: 100 - i });
          break;
        }
      }
    }
    return out;
  }

  function resolveCommand(rawQuery) {
    var qNorm = normalize(rawQuery);
    if (!qNorm) return { status: "empty", matches: getDefaultSuggestions() };

    var matches = searchDestinations(rawQuery);
    if (!matches.length || matches[0].score < 42) {
      return {
        status: "unknown",
        matches: matches.length ? matches.slice(0, 4) : getDefaultSuggestions().slice(0, 4)
      };
    }

    var top = matches[0];
    var second = matches[1];

    // Check if multiple genuinely distinct destinations tie closely
    var qTokens = tokenize(qNorm);
    var isSingleGenericIntent = qTokens.length <= 2;
    var samePageGroup = !!(
      second &&
      top.dest.page === second.dest.page &&
      (top.dest.hash === "#top" || top.dest.hash === "#hero" || top.dest.hash === "")
    );
    if (
      second &&
      second.score >= 52 &&
      top.score < 115 &&
      top.score - second.score < 14 &&
      isSingleGenericIntent &&
      top.dest.page !== CURRENT_PAGE &&
      !samePageGroup
    ) {
      return {
        status: "ambiguous",
        matches: matches.filter(function (m) {
          return top.score - m.score < 22;
        }).slice(0, 4)
      };
    }

    // Special disambiguation when user asks generically for "register" / "sign up" / "participate"
    // outside a specific Techfest or Hackathon registration page
    if (
      top.dest.group === "register" &&
      CURRENT_PAGE !== "techfest.html" &&
      CURRENT_PAGE !== "hackathon.html" &&
      qNorm.indexOf("hackathon") === -1 &&
      qNorm.indexOf("techfest") === -1 &&
      qNorm.indexOf("prompt") === -1 &&
      qNorm.indexOf("formula") === -1 &&
      qNorm.indexOf("crick") === -1 &&
      qNorm.indexOf("portal") === -1 &&
      qNorm.indexOf("squad") === -1
    ) {
      var regChoices = matches.filter(function (m) {
        return m.dest.id === "register-portal" || m.dest.id === "techfest-register";
      });
      if (regChoices.length >= 2) {
        return { status: "ambiguous", matches: regChoices };
      }
    }

    // Generic "events" query spans Metroverse Highlights, Techfest Arenas, and Hackathon
    if (qNorm === "events" || qTokens.join(" ") === "events") {
      var evChoices = [];
      var evIds = ["metroverse-highlights", "techfest-arenas", "hackathon-home", "hackathon-timeline"];
      for (var ei = 0; ei < evIds.length; ei++) {
        for (var ej = 0; ej < DESTINATIONS.length; ej++) {
          if (DESTINATIONS[ej].id === evIds[ei]) {
            evChoices.push({ dest: DESTINATIONS[ej], score: 100 - ei });
            break;
          }
        }
      }
      if (evChoices.length >= 2) {
        return { status: "ambiguous", matches: evChoices };
      }
    }

    return { status: "matched", dest: top.dest, matches: matches };
  }

  /* ── Smooth Scroll & Cross-Page Navigation ───────────────── */
  function scrollToElement(selectorOrId) {
    var id = selectorOrId.charAt(0) === "#" ? selectorOrId.slice(1) : selectorOrId;
    if (!id || id === "top" || id === "hero") {
      if (window.MINDHACK_SCROLL && typeof window.MINDHACK_SCROLL.scrollTo === "function") {
        window.MINDHACK_SCROLL.scrollTo(0);
      } else if (window.TF && window.TF.lenis) {
        window.TF.lenis.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" });
      }
      return true;
    }

    var el = document.getElementById(id);
    if (!el) return false;

    if (window.MINDHACK_SCROLL && typeof window.MINDHACK_SCROLL.scrollTo === "function") {
      window.MINDHACK_SCROLL.scrollTo("#" + id);
      return true;
    }
    if (window.TF && typeof window.TF.scrollToHash === "function") {
      return window.TF.scrollToHash("#" + id);
    }
    el.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" });
    return true;
  }

  function performNavigation(dest, queryContext) {
    var targetPage = dest.page;
    var targetHash = dest.hash || "";

    // Special arena pre-selection if user asked for a specific Techfest arena registration
    var arenaMatch = "";
    var qLow = normalize(queryContext || "");
    if (dest.id === "techfest-register") {
      if (qLow.indexOf("prompt") !== -1) arenaMatch = "prompt2pixel";
      else if (qLow.indexOf("formula") !== -1) arenaMatch = "formula-x";
      else if (qLow.indexOf("crick") !== -1) arenaMatch = "crickverse";
    }

    if (targetPage === CURRENT_PAGE) {
      if (dest.action === "hackathon-register") {
        var regTrigger = document.querySelector("[data-open-register]");
        if (regTrigger) regTrigger.click();
        return;
      }

      if (CURRENT_PAGE === "hackathon.html") {
        if (targetHash === "#/timeline") {
          if (window.location.hash !== "#/timeline") {
            window.location.hash = "#/timeline";
          }
          return;
        }
        // If returning from timeline board to a home-view section
        if (window.location.hash === "#/timeline" || window.location.hash === "#timeline") {
          window.location.hash = targetHash || "#top";
          window.setTimeout(function () {
            scrollToElement(targetHash || "#top");
          }, 80);
          return;
        }
      }

      if (CURRENT_PAGE === "techfest.html" && arenaMatch && window.TFArenaForm) {
        window.TFArenaForm.selectArena(arenaMatch);
      }

      if (targetHash) {
        scrollToElement(targetHash);
      } else {
        scrollToElement("#top");
      }
      return;
    }

    // Cross-page navigation (works on both HTTP and file://)
    var url = targetPage;
    if (dest.query) {
      url += dest.query;
    } else if (arenaMatch) {
      url += "?arena=" + encodeURIComponent(arenaMatch);
    }
    if (targetHash) url += targetHash;
    window.location.href = url;
  }

  /* ── Handle Cross-Page Arrival Actions (?arena= / ?action=register) ── */
  function handleArrivalParams() {
    var params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (_) {
      return;
    }

    if (CURRENT_PAGE === "techfest.html") {
      var arena = params.get("arena");
      if (arena && window.TFArenaForm && typeof window.TFArenaForm.selectArena === "function") {
        window.TFArenaForm.selectArena(arena);
      }
    }

    if (CURRENT_PAGE === "hackathon.html" && params.get("action") === "register") {
      window.setTimeout(function () {
        var regBtn = document.querySelector("[data-open-register]");
        if (regBtn) regBtn.click();
      }, 150);
    }
  }

  /* ── Build & Mount UI ─────────────────────────────────────── */
  function createUI() {
    if (document.getElementById("mindai-root")) return;
    document.body.classList.add("mindai-present");

    var isMac = /Mac|iPod|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || "");
    var shortcutText = isMac ? "⌘K" : "Ctrl+K";

    var root = document.createElement("div");
    root.id = "mindai-root";
    root.className = "mindai-root";
    root.setAttribute("data-lenis-prevent", "");

    root.innerHTML =
      '<div class="mindai-panel" id="mindai-panel" role="dialog" aria-modal="false" aria-label="MIND AI Navigation Command Centre" aria-hidden="true">' +
        '<div class="mindai-scanbeam" aria-hidden="true"></div>' +
        '<div class="mindai-header">' +
          '<div class="mindai-brand">' +
            '<span class="mindai-brand-dot" aria-hidden="true"></span>' +
            '<span class="mindai-brand-title">MIND AI</span>' +
            '<span class="mindai-brand-sub">NAV CORE</span>' +
          '</div>' +
          '<div class="mindai-header-actions">' +
            '<kbd class="mindai-kbd" aria-hidden="true">' + shortcutText + '</kbd>' +
            '<button type="button" class="mindai-close-btn" id="mindai-close" aria-label="Close MIND AI">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<form class="mindai-form" id="mindai-form" role="search">' +
          '<div class="mindai-input-wrap">' +
            '<input type="text" id="mindai-input" class="mindai-input" placeholder="Where would you like to go?" aria-label="Enter navigation command" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="mindai-list" aria-autocomplete="list" />' +
          '</div>' +
          '<button type="submit" class="mindai-send-btn" id="mindai-send" aria-label="Execute navigation command">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>' +
          '</button>' +
        '</form>' +
        '<div class="mindai-status" id="mindai-status" role="status" aria-live="polite"></div>' +
        '<div class="mindai-section-label" id="mindai-list-label">Quick Destinations</div>' +
        '<ul class="mindai-list" id="mindai-list" role="listbox" aria-label="Navigation destinations"></ul>' +
        '<div class="mindai-footer">' +
          '<span>↑↓ select · Enter go</span>' +
          '<span>Esc close</span>' +
        '</div>' +
      '</div>' +
      '<div class="mindai-orb-wrap">' +
        '<div class="mindai-orb-magnet" id="mindai-orb-magnet">' +
          '<button type="button" class="mindai-orb" id="mindai-orb" aria-label="Open MIND AI navigation assistant (' + shortcutText + ')" aria-expanded="false" aria-controls="mindai-panel">' +
            '<svg class="mindai-orb-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
              '<path d="M12 2.5L14.3 9.7L21.5 12L14.3 14.3L12 21.5L9.7 14.3L2.5 12L9.7 9.7L12 2.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="rgba(34,211,238,0.18)"/>' +
              '<circle cx="12" cy="12" r="2.2" fill="#22d3ee"/>' +
            '</svg>' +
          '</button>' +
        '</div>' +
        '<div class="mindai-tooltip" id="mindai-tooltip" role="tooltip">' +
          '<span class="mindai-tooltip-brand" id="mindai-tooltip-brand">&#9672; MIND AI</span>' +
          '<span class="mindai-tooltip-kicker" id="mindai-tooltip-kicker">' +
            '<span class="mindai-tooltip-dot" aria-hidden="true"></span>' +
            '<span id="mindai-tooltip-kicker-text">SYSTEM ONLINE</span>' +
          '</span>' +
          '<span class="mindai-tooltip-line" id="mindai-tooltip-line">Where would you like to go?</span>' +
        '</div>' +
      '</div>';

    document.body.appendChild(root);

    var orbMagnet = document.getElementById("mindai-orb-magnet");
    var orb = document.getElementById("mindai-orb");
    var tooltip = document.getElementById("mindai-tooltip");
    var tooltipBrand = document.getElementById("mindai-tooltip-brand");
    var tooltipKickerText = document.getElementById("mindai-tooltip-kicker-text");
    var tooltipLine = document.getElementById("mindai-tooltip-line");
    var panel = document.getElementById("mindai-panel");
    var closeBtn = document.getElementById("mindai-close");
    var form = document.getElementById("mindai-form");
    var input = document.getElementById("mindai-input");
    var statusEl = document.getElementById("mindai-status");
    var listLabel = document.getElementById("mindai-list-label");
    var listEl = document.getElementById("mindai-list");

    var isOpen = false;
    var activeIndex = -1;
    var userMovedSelection = false;
    var currentItems = [];
    var navTimeout = null;
    var isNavigating = false;
    var tooltipTimer = null;
    var decodeTimers = [];
    var breachActive = false;
    var breachCleanup = null;

    var DECODE_GLYPHS = "01◈◇░▒▓+";

    function clearDecodeTimers() {
      for (var i = 0; i < decodeTimers.length; i++) {
        window.clearInterval(decodeTimers[i]);
      }
      decodeTimers = [];
    }

    function decodeText(el, targetText, durationMs) {
      if (!el) return;
      if (REDUCED_MOTION) {
        el.textContent = targetText;
        return;
      }
      var len = targetText.length;
      var started = performance.now();
      var timer = window.setInterval(function () {
        var progress = Math.min(1, (performance.now() - started) / durationMs);
        var locked = Math.floor(progress * len);
        var out = "";
        for (var idx = 0; idx < len; idx++) {
          var ch = targetText.charAt(idx);
          if (idx < locked || ch === " " || ch === "?" || ch === "◈") {
            out += ch;
          } else {
            out += DECODE_GLYPHS.charAt((idx + Math.floor(progress * 18)) % DECODE_GLYPHS.length);
          }
        }
        el.textContent = out;
        if (progress >= 1) {
          el.textContent = targetText;
          window.clearInterval(timer);
        }
      }, 28);
      decodeTimers.push(timer);
    }

    function showActivationNotification(durationMs) {
      if (isOpen) return;
      if (tooltipTimer) window.clearTimeout(tooltipTimer);
      clearDecodeTimers();
      tooltip.classList.add("is-activation", "is-visible");
      decodeText(tooltipBrand, "◈ MIND AI", 220);
      decodeText(tooltipKickerText, "SYSTEM ONLINE", 260);
      decodeText(tooltipLine, "Where would you like to go?", 380);
      tooltipTimer = window.setTimeout(function () {
        tooltip.classList.remove("is-visible");
        tooltipTimer = window.setTimeout(function () {
          tooltip.classList.remove("is-activation");
          tooltipBrand.textContent = "◈ MIND AI";
          tooltipKickerText.textContent = "SYSTEM ONLINE";
          tooltipLine.textContent = "Where would you like to go?";
          tooltipTimer = null;
        }, 260);
      }, durationMs || 4000);
    }

    function hideWelcomeTooltip() {
      if (tooltipTimer) {
        window.clearTimeout(tooltipTimer);
        tooltipTimer = null;
      }
      clearDecodeTimers();
      tooltip.classList.remove("is-visible", "is-activation");
      tooltipBrand.textContent = "◈ MIND AI";
      tooltipKickerText.textContent = "SYSTEM ONLINE";
      tooltipLine.textContent = "Where would you like to go?";
    }

    function enablePermanentIdle() {
      if (!REDUCED_MOTION) {
        orb.classList.add("is-idle");
      }
    }

    // Subtle magnetic cursor attraction on fine-pointer desktop (compositor-only)
    if (
      !REDUCED_MOTION &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: fine)").matches
    ) {
      var magRaf = 0;
      var lastClientX = 0;
      var lastClientY = 0;
      var magPulled = false;

      var updateMagneticPull = function () {
        magRaf = 0;
        if (breachActive || isOpen || !orbMagnet) {
          if (magPulled) {
            magPulled = false;
            orbMagnet.style.setProperty("--mindai-mx", "0px");
            orbMagnet.style.setProperty("--mindai-my", "0px");
          }
          return;
        }
        var rect = orbMagnet.getBoundingClientRect();
        if (!rect.width) return;
        var cx = rect.left + rect.width * 0.5;
        var cy = rect.top + rect.height * 0.5;
        var dx = lastClientX - cx;
        var dy = lastClientY - cy;
        var dist = Math.hypot(dx, dy);
        if (dist < 96 && dist > 1) {
          var strength = (1 - dist / 96) * 5.2;
          var mx = ((dx / dist) * strength).toFixed(2);
          var my = ((dy / dist) * strength).toFixed(2);
          orbMagnet.style.setProperty("--mindai-mx", mx + "px");
          orbMagnet.style.setProperty("--mindai-my", my + "px");
          magPulled = true;
        } else if (magPulled) {
          magPulled = false;
          orbMagnet.style.setProperty("--mindai-mx", "0px");
          orbMagnet.style.setProperty("--mindai-my", "0px");
        }
      };

      window.addEventListener(
        "pointermove",
        function (ev) {
          lastClientX = ev.clientX;
          lastClientY = ev.clientY;
          if (!magRaf) magRaf = requestAnimationFrame(updateMagneticPull);
        },
        { passive: true }
      );

      document.addEventListener("pointerleave", function () {
        if (magPulled && orbMagnet) {
          magPulled = false;
          orbMagnet.style.setProperty("--mindai-mx", "0px");
          orbMagnet.style.setProperty("--mindai-my", "0px");
        }
      });
    }

    function syncHackathonTimelineOffset() {
      if (CURRENT_PAGE !== "hackathon.html") return;
      var tlView = document.getElementById("timeline-view");
      document.body.classList.toggle("mindai-timeline-open", !!(tlView && !tlView.hidden));
    }

    if (CURRENT_PAGE === "hackathon.html") {
      syncHackathonTimelineOffset();
      window.addEventListener("hashchange", function () {
        window.setTimeout(syncHackathonTimelineOffset, 30);
      });
    }

    /* ── SYSTEM BREACH — Dimensional AI Deployment ────────────── */
    var BREACH_KEY = "mindai_breach_seen";
    var isLandingPage = CURRENT_PAGE === "index.html";

    function hasSeenBreachIntro() {
      try {
        return sessionStorage.getItem(BREACH_KEY) === "1";
      } catch (_) {
        return false;
      }
    }

    function markBreachIntroSeen() {
      try {
        sessionStorage.setItem(BREACH_KEY, "1");
      } catch (_) {}
    }

    function settleBreachImmediately() {
      if (typeof breachCleanup === "function") {
        breachCleanup(false);
      } else {
        breachActive = false;
        orb.classList.remove("is-breach-hidden", "is-breach-flight", "is-breach-fadein");
        orb.style.transform = "";
        orb.style.opacity = "";
        orb.style.visibility = "";
        orb.style.filter = "";
        orb.style.clipPath = "";
        orb.style.webkitClipPath = "";
        enablePermanentIdle();
      }
    }

    function startSystemBreach(isShortened) {
      if (breachActive || hasSeenBreachIntro()) {
        settleBreachImmediately();
        return;
      }
      markBreachIntroSeen();

      if (REDUCED_MOTION) {
        orb.classList.remove("is-breach-hidden");
        orb.classList.add("is-breach-fadein");
        window.setTimeout(function () {
          orb.classList.remove("is-breach-fadein");
          showActivationNotification(4000);
        }, 280);
        return;
      }

      breachActive = true;

      var layer = document.createElement("div");
      layer.id = "mindai-breach-layer";
      layer.className = "mindai-breach-layer";
      layer.setAttribute("aria-hidden", "true");
      layer.innerHTML =
        '<div class="mindai-breach-gateway" id="mindai-breach-gateway">' +
          '<div class="mindai-breach-glow" id="mindai-breach-glow"></div>' +
          '<div class="mindai-breach-slit" id="mindai-breach-slit"></div>' +
          '<svg class="mindai-breach-svg" id="mindai-breach-svg" viewBox="0 0 56 136">' +
            '<path class="mindai-breach-line mindai-breach-line--chroma" id="mindai-line-chroma" d="M52 8 L40 34 L46 56 L34 78 L44 104 L52 128" />' +
            '<path class="mindai-breach-line mindai-breach-line--violet" id="mindai-line-violet" d="M54 10 L42 36 L48 56 L36 78 L46 102 L54 126" />' +
            '<path class="mindai-breach-line mindai-breach-line--cyan" id="mindai-line-cyan" d="M55 6 L45 34 L50 56 L39 78 L48 104 L55 130" />' +
          '</svg>' +
          '<div class="mindai-breach-shards" id="mindai-breach-shards"></div>' +
        '</div>' +
        '<div class="mindai-scan-ring" id="mindai-scan-ring"></div>' +
        '<div class="mindai-scan-hud" id="mindai-scan-hud">' +
          '<span class="mindai-scan-hud-dot"></span>' +
          '<span id="mindai-scan-hud-text">INITIALIZING...</span>' +
        '</div>' +
        '<div class="mindai-dock-target" id="mindai-dock-target"></div>' +
        '<div class="mindai-dock-ripple" id="mindai-dock-ripple"></div>';
      document.body.appendChild(layer);

      var gatewayEl = document.getElementById("mindai-breach-gateway");
      var glowEl = document.getElementById("mindai-breach-glow");
      var slitEl = document.getElementById("mindai-breach-slit");
      var lineCyan = document.getElementById("mindai-line-cyan");
      var lineViolet = document.getElementById("mindai-line-violet");
      var lineChroma = document.getElementById("mindai-line-chroma");
      var shardsWrap = document.getElementById("mindai-breach-shards");
      var scanRingEl = document.getElementById("mindai-scan-ring");
      var scanHudEl = document.getElementById("mindai-scan-hud");
      var scanHudText = document.getElementById("mindai-scan-hud-text");
      var targetEl = document.getElementById("mindai-dock-target");
      var rippleEl = document.getElementById("mindai-dock-ripple");

      // Create 5 compact holographic shards near the fracture seam
      var shards = [];
      var shardConfigs = [
        { x: 34, y: 34, vx: -28, vy: -14, rot: 22 },
        { x: 26, y: 58, vx: -36, vy: -4, rot: 45 },
        { x: 30, y: 82, vx: -32, vy: 12, rot: 18 },
        { x: 40, y: 46, vx: -22, vy: -18, rot: 62 },
        { x: 38, y: 98, vx: -24, vy: 18, rot: 35 }
      ];
      for (var si = 0; si < shardConfigs.length; si++) {
        var sc = shardConfigs[si];
        var sEl = document.createElement("span");
        sEl.className = "mindai-shard";
        sEl.style.left = sc.x + "px";
        sEl.style.top = sc.y + "px";
        shardsWrap.appendChild(sEl);
        shards.push({ el: sEl, cfg: sc });
      }

      var vw = window.innerWidth;
      var vh = window.innerHeight;
      var breachY = vh * 0.65;
      var hoverX = vw - 76;
      var dockAnchor = { x: vw - 44, y: vh - 44 };

      function measureAnchors() {
        vw = (document.documentElement && document.documentElement.clientWidth) || window.innerWidth;
        vh = window.innerHeight;
        // Approximately 35% above bottom of viewport, safely clear of top navbar and dock
        breachY = Math.max(108, Math.min(vh - 140, vh * 0.65));

        var rr = root.getBoundingClientRect();
        var orbSize = vw <= 640 ? 46 : 52;
        if (rr.width > 0 && rr.height > 0) {
          dockAnchor.x = rr.left + rr.width * 0.5;
          dockAnchor.y = rr.top + rr.height * 0.5;
        } else {
          dockAnchor.x = vw - (vw <= 640 ? 14 : 24) - orbSize * 0.5;
          dockAnchor.y = vh - (vw <= 640 ? 14 : 24) - orbSize * 0.5;
        }

        var hoverOffset = vw <= 640 ? 54 : Math.min(82, Math.max(60, vw * 0.065));
        hoverX = vw - hoverOffset;

        gatewayEl.style.top = breachY.toFixed(1) + "px";
        targetEl.style.left = dockAnchor.x.toFixed(1) + "px";
        targetEl.style.top = dockAnchor.y.toFixed(1) + "px";
        rippleEl.style.left = dockAnchor.x.toFixed(1) + "px";
        rippleEl.style.top = dockAnchor.y.toFixed(1) + "px";
      }

      measureAnchors();
      window.addEventListener("resize", measureAnchors, { passive: true });

      // Dynamic destination count retrieved from the centralized registry
      var destCount = DESTINATIONS.length;
      var statusSteps = [
        "INITIALIZING...",
        "NAVIGATION SYSTEM DETECTED",
        destCount + " DESTINATIONS LOADED",
        "SYSTEM READY"
      ];

      // Full ~3000ms timeline (or shortened ~1250ms when intro skipped)
      var T = isShortened
        ? { fracEnd: 160, openEnd: 320, emergeEnd: 560, scanEnd: 820, dockArrive: 1080, dockEnd: 1240, notifyAt: 1200 }
        : { fracEnd: 400, openEnd: 800, emergeEnd: 1300, scanEnd: 1800, dockArrive: 2260, dockEnd: 2450, notifyAt: 2420 };

      var dockRippleFired = false;
      var notifyFired = false;
      var lastStepIdx = -1;
      var rafId = null;
      var startTs = 0;

      function quadBezier(p0, p1, p2, u) {
        var inv = 1 - u;
        return inv * inv * p0 + 2 * inv * u * p1 + u * u * p2;
      }

      function cleanup(triggerNotify) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        window.removeEventListener("resize", measureAnchors);
        breachActive = false;
        breachCleanup = null;
        orb.classList.remove("is-breach-hidden", "is-breach-flight", "is-breach-fadein");
        orb.style.transform = "";
        orb.style.opacity = "";
        orb.style.visibility = "";
        orb.style.filter = "";
        orb.style.clipPath = "";
        orb.style.webkitClipPath = "";
        enablePermanentIdle();
        if (layer.parentNode) layer.parentNode.removeChild(layer);
        if (triggerNotify) showActivationNotification(4000);
      }

      breachCleanup = cleanup;

      function tick(now) {
        if (!breachActive) return;
        if (!startTs) startTs = now;
        var elapsed = now - startTs;

        // 1. Dimensional Fracture & Gateway Lifecycle (0 -> scanEnd)
        if (elapsed < T.fracEnd) {
          var fp = elapsed / T.fracEnd;
          var fEase = 1 - Math.pow(1 - fp, 2.5);
          var dashOffset = 180 * (1 - fEase);
          lineCyan.style.strokeDashoffset = dashOffset.toFixed(1);
          lineViolet.style.strokeDashoffset = dashOffset.toFixed(1);
          lineChroma.style.strokeDashoffset = dashOffset.toFixed(1);

          // Brief localized chromatic aberration flash mid-fracture
          var chromaAlpha = fp > 0.25 && fp < 0.85 ? Math.sin(((fp - 0.25) / 0.6) * Math.PI) * 0.78 : 0;
          lineChroma.style.opacity = chromaAlpha.toFixed(3);
          lineChroma.style.transform = "translateX(" + (-chromaAlpha * 3).toFixed(2) + "px)";
          glowEl.style.opacity = (fEase * 0.82).toFixed(3);
        } else if (elapsed < T.openEnd) {
          var op = (elapsed - T.fracEnd) / (T.openEnd - T.fracEnd);
          var oEase = 1 - Math.pow(1 - op, 3);
          lineCyan.style.strokeDashoffset = "0";
          lineViolet.style.strokeDashoffset = "0";
          lineChroma.style.opacity = "0";

          var slitW = oEase * 36;
          slitEl.style.opacity = Math.min(1, oEase * 1.4).toFixed(3);
          slitEl.style.width = slitW.toFixed(1) + "px";
          lineCyan.style.transform = "translateX(" + (-oEase * 18).toFixed(1) + "px)";
          lineViolet.style.transform = "translateX(" + (-oEase * 6).toFixed(1) + "px)";
          glowEl.style.opacity = (0.82 + oEase * 0.18).toFixed(3);

          // Small fragmented shards drift near opening
          for (var i = 0; i < shards.length; i++) {
            var sh = shards[i];
            sh.el.style.opacity = (Math.sin(op * Math.PI) * 0.85).toFixed(3);
            sh.el.style.transform =
              "translate3d(" + (sh.cfg.vx * 0.35 * oEase).toFixed(1) + "px, " + (sh.cfg.vy * 0.35 * oEase).toFixed(1) + "px, 0) rotate(" + sh.cfg.rot + "deg)";
          }
        } else if (elapsed < T.emergeEnd) {
          // Gateway held open while orb emerges; shards scatter & fade
          var ep0 = (elapsed - T.openEnd) / (T.emergeEnd - T.openEnd);
          slitEl.style.opacity = "1";
          slitEl.style.width = "36px";
          for (var j = 0; j < shards.length; j++) {
            var sh2 = shards[j];
            sh2.el.style.opacity = Math.max(0, (1 - ep0 * 1.4) * 0.8).toFixed(3);
            sh2.el.style.transform =
              "translate3d(" + (sh2.cfg.vx * (0.35 + ep0 * 0.9)).toFixed(1) + "px, " + (sh2.cfg.vy * (0.35 + ep0 * 0.9)).toFixed(1) + "px, 0) rotate(" + (sh2.cfg.rot + ep0 * 45).toFixed(1) + "deg)";
          }
        } else if (elapsed < T.scanEnd) {
          // Smooth gateway closure during environmental scan
          var cp = Math.min(1, (elapsed - T.emergeEnd) / Math.max(1, (T.scanEnd - T.emergeEnd) * 0.78));
          var cEase = cp * cp;
          slitEl.style.width = (36 * (1 - cEase)).toFixed(1) + "px";
          slitEl.style.opacity = (1 - cEase).toFixed(3);
          lineCyan.style.transform = "translateX(" + (-18 * (1 - cEase)).toFixed(1) + "px)";
          lineViolet.style.transform = "translateX(" + (-6 * (1 - cEase)).toFixed(1) + "px)";
          lineCyan.style.opacity = (1 - cEase).toFixed(3);
          lineViolet.style.opacity = (1 - cEase).toFixed(3);
          glowEl.style.opacity = (1 - cEase).toFixed(3);
          for (var k = 0; k < shards.length; k++) shards[k].el.style.opacity = "0";
        } else {
          gatewayEl.style.opacity = "0";
        }

        // 2. Orb Emergence -> Environmental Scan -> Curved Descent & Magnetic Docking
        var curX = dockAnchor.x;
        var curY = dockAnchor.y;
        var rotY = 0;
        var rotZ = 0;
        var scaleVal = 1;
        var brightness = 1;
        var clipPct = 0;

        if (elapsed >= T.openEnd) {
          if (orb.classList.contains("is-breach-hidden")) {
            orb.classList.remove("is-breach-hidden");
            orb.classList.add("is-breach-flight");
            orb.style.visibility = "visible";
          }

          if (elapsed < T.emergeEnd) {
            // Horizontal emergence from inside the dimensional slit with gradual clip-path reveal
            var ep = (elapsed - T.openEnd) / (T.emergeEnd - T.openEnd);
            var eEase = 1 - Math.pow(1 - ep, 3);
            curX = (vw + 18) + (hoverX - (vw + 18)) * eEase;
            curY = breachY + Math.sin(ep * Math.PI) * -4;
            clipPct = Math.max(0, 100 * (1 - Math.min(1, ep * 1.28)));
            rotY = (1 - eEase) * 46;
            rotZ = (1 - eEase) * -18;
            scaleVal = 0.88 + eEase * 0.12;
            brightness = 1.18;
            orb.style.opacity = Math.min(1, ep * 2.4).toFixed(3);

            // Thin holographic outer ring assembles around the emerging orb
            scanRingEl.style.left = curX.toFixed(1) + "px";
            scanRingEl.style.top = curY.toFixed(1) + "px";
            scanRingEl.style.opacity = Math.max(0, (ep - 0.25) / 0.75 * 0.88).toFixed(3);
            scanRingEl.style.transform =
              "translate(-50%, -50%) scale(" + (1.36 - eEase * 0.36).toFixed(3) + ") rotate(" + (ep * 140).toFixed(1) + "deg)";
          } else if (elapsed < T.scanEnd) {
            // Environmental scanning while hovering outside the closing gateway
            var sp = (elapsed - T.emergeEnd) / (T.scanEnd - T.emergeEnd);
            curX = hoverX;
            curY = breachY + Math.sin(sp * Math.PI * 2) * 3;
            rotY = Math.sin(sp * Math.PI * 2) * 10;
            orb.style.opacity = "1";

            scanRingEl.style.left = curX.toFixed(1) + "px";
            scanRingEl.style.top = curY.toFixed(1) + "px";
            scanRingEl.style.opacity = "0.92";
            scanRingEl.style.transform = "translate(-50%, -50%) scale(1) rotate(" + (140 + sp * 320).toFixed(1) + "deg)";

            // Cycle system-status text dynamically using registry count
            var stepIdx = Math.min(statusSteps.length - 1, Math.floor(sp * statusSteps.length));
            if (stepIdx !== lastStepIdx) {
              lastStepIdx = stepIdx;
              scanHudText.textContent = statusSteps[stepIdx];
            }
            var hudAlpha = sp < 0.12 ? sp / 0.12 : sp > 0.86 ? (1 - sp) / 0.14 : 1;
            scanHudEl.style.left = (curX - 44).toFixed(1) + "px";
            scanHudEl.style.top = curY.toFixed(1) + "px";
            scanHudEl.style.opacity = Math.max(0, Math.min(1, hudAlpha)).toFixed(3);
          } else if (elapsed < T.dockArrive) {
            // Curved descent toward bottom-right dock + holographic targeting reticle
            scanHudEl.style.opacity = "0";
            var dp = (elapsed - T.scanEnd) / (T.dockArrive - T.scanEnd);
            // Smooth acceleration into spring deceleration
            var u = dp < 0.5 ? 2 * dp * dp : 1 - Math.pow(-2 * dp + 2, 2.4) / 2;

            var ctrlX = hoverX - (vw <= 640 ? 22 : 36);
            var ctrlY = (breachY + dockAnchor.y) * 0.5 - 12;
            curX = quadBezier(hoverX, ctrlX, dockAnchor.x, u);
            curY = quadBezier(breachY, ctrlY, dockAnchor.y, u);
            rotZ = Math.sin(dp * Math.PI) * 14;
            scaleVal = 1 + Math.sin(dp * Math.PI) * 0.05;
            orb.style.opacity = "1";

            // Scan ring stays gently around descending orb & hands off to targeting reticle
            scanRingEl.style.left = curX.toFixed(1) + "px";
            scanRingEl.style.top = curY.toFixed(1) + "px";
            scanRingEl.style.opacity = Math.max(0, (1 - dp * 1.4) * 0.8).toFixed(3);
            scanRingEl.style.transform = "translate(-50%, -50%) scale(" + (1 - dp * 0.1).toFixed(3) + ") rotate(" + (460 + dp * 180).toFixed(1) + "deg)";

            // Show docking targeting reticle as orb approaches
            var targFade = dp > 0.15 ? Math.min(1, (dp - 0.15) / 0.45) : 0;
            targetEl.style.opacity = targFade.toFixed(3);
            targetEl.style.transform =
              "translate(-50%, -50%) scale(" + (1.35 - dp * 0.35).toFixed(3) + ") rotate(" + (dp * 120).toFixed(1) + "deg)";
          } else {
            // Magnetic lock & minimal damped spring-back settle
            scanHudEl.style.opacity = "0";
            scanRingEl.style.opacity = "0";
            var lp = Math.min(1, (elapsed - T.dockArrive) / Math.max(1, T.dockEnd - T.dockArrive));
            if (!dockRippleFired) {
              dockRippleFired = true;
              rippleEl.classList.add("is-active");
            }
            targetEl.style.opacity = Math.max(0, 1 - lp * 2.2).toFixed(3);
            targetEl.style.transform = "translate(-50%, -50%) scale(" + (1 - lp * 0.12).toFixed(3) + ") rotate(120deg)";

            var env = Math.exp(-lp * 7);
            var osc = Math.cos(lp * Math.PI * 2);
            curX = dockAnchor.x;
            curY = dockAnchor.y + 2.5 * env * osc;
            scaleVal = 1 + 0.03 * env * osc;
            brightness = 1 + 0.36 * (1 - lp);
            orb.style.opacity = "1";
          }

          var dx = curX - dockAnchor.x;
          var dy = curY - dockAnchor.y;
          orb.style.transform =
            "perspective(640px) translate3d(" + dx.toFixed(2) + "px, " + dy.toFixed(2) + "px, 0) " +
            "rotateY(" + rotY.toFixed(2) + "deg) rotateZ(" + rotZ.toFixed(2) + "deg) scale(" + scaleVal.toFixed(3) + ")";
          if (clipPct > 0.2) {
            var clipVal = "inset(0 0 0 " + clipPct.toFixed(1) + "% round 50%)";
            orb.style.clipPath = clipVal;
            orb.style.webkitClipPath = clipVal;
          } else {
            orb.style.clipPath = "";
            orb.style.webkitClipPath = "";
          }
          orb.style.filter = brightness > 1.01 ? "brightness(" + brightness.toFixed(2) + ")" : "";
        }

        // 3. Activation Notification (2400–3000ms)
        if (!notifyFired && elapsed >= T.notifyAt) {
          notifyFired = true;
          showActivationNotification(4000);
        }

        if (elapsed >= T.dockEnd + 460) {
          cleanup(!notifyFired);
          return;
        }

        rafId = requestAnimationFrame(tick);
      }

      rafId = requestAnimationFrame(tick);
    }

    if (isLandingPage && !hasSeenBreachIntro()) {
      orb.classList.add("is-breach-hidden");

      var introState = window.__MH_INTRO_STATE__;
      if (introState && introState.completed) {
        startSystemBreach(!!introState.skipped);
      } else {
        window.addEventListener(
          "mindhack:intro-complete",
          function (ev) {
            var skipped = !!(ev && ev.detail && ev.detail.skipped);
            startSystemBreach(skipped);
          },
          { once: true }
        );

        // Safety fallback if intro overlay was dismissed outside metro-intro.js
        if (!document.documentElement.classList.contains("mi-intro-active")) {
          window.setTimeout(function () {
            if (!breachActive && !hasSeenBreachIntro()) {
              startSystemBreach(true);
            }
          }, 120);
        }
      }

      window.addEventListener("pagehide", settleBreachImmediately);
    } else {
      enablePermanentIdle();
      if (!hasSeenBreachIntro()) {
        markBreachIntroSeen();
      }
    }

    function setStatus(kind, message) {
      statusEl.className = "mindai-status";
      if (!message) {
        statusEl.textContent = "";
        return;
      }
      statusEl.classList.add("is-visible", "mindai-status--" + kind);
      statusEl.innerHTML = '<span class="mindai-status-dot" aria-hidden="true"></span><span></span>';
      statusEl.lastChild.textContent = message;
    }

    function renderSuggestions(items, labelText) {
      currentItems = items || [];
      activeIndex = currentItems.length ? 0 : -1;
      userMovedSelection = false;
      listLabel.textContent = labelText || "Destinations";
      listEl.innerHTML = "";

      for (var i = 0; i < currentItems.length; i++) {
        var d = currentItems[i].dest;
        var li = document.createElement("li");
        li.setAttribute("role", "presentation");

        var btn = document.createElement("button");
        btn.type = "button";
        btn.id = "mindai-opt-" + i;
        btn.className = "mindai-item" + (i === activeIndex ? " is-active" : "");
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", i === activeIndex ? "true" : "false");
        btn.dataset.index = String(i);

        var badgeText = d.page === CURRENT_PAGE ? "Here" : d.badge;

        btn.innerHTML =
          '<span class="mindai-item-main">' +
            '<span class="mindai-item-title"></span>' +
            '<span class="mindai-item-meta"></span>' +
          '</span>' +
          '<span class="mindai-item-badge"></span>';

        btn.querySelector(".mindai-item-title").textContent = d.title;
        btn.querySelector(".mindai-item-meta").textContent = d.meta;
        btn.querySelector(".mindai-item-badge").textContent = badgeText;

        li.appendChild(btn);
        listEl.appendChild(li);
      }

      input.setAttribute("aria-expanded", currentItems.length ? "true" : "false");
      updateActiveDescendant();
    }

    function updateActiveDescendant() {
      var opts = listEl.querySelectorAll(".mindai-item");
      for (var i = 0; i < opts.length; i++) {
        var isCurr = i === activeIndex;
        opts[i].classList.toggle("is-active", isCurr);
        opts[i].setAttribute("aria-selected", isCurr ? "true" : "false");
      }
      if (activeIndex >= 0 && opts[activeIndex]) {
        input.setAttribute("aria-activedescendant", opts[activeIndex].id);
        opts[activeIndex].scrollIntoView({ block: "nearest" });
      } else {
        input.removeAttribute("aria-activedescendant");
      }
    }

    function openPanel() {
      if (isOpen) return;
      if (breachActive) settleBreachImmediately();
      isOpen = true;
      if (orbMagnet) {
        orbMagnet.style.setProperty("--mindai-mx", "0px");
        orbMagnet.style.setProperty("--mindai-my", "0px");
      }
      root.classList.add("is-open");
      orb.setAttribute("aria-expanded", "true");
      panel.setAttribute("aria-hidden", "false");
      hideWelcomeTooltip();
      setStatus("", "");
      refreshLiveSuggestions();
      try {
        input.focus({ preventScroll: true });
        input.select();
      } catch (_) {}
      window.setTimeout(function () {
        if (isOpen && document.activeElement !== input) {
          try {
            input.focus({ preventScroll: true });
            input.select();
          } catch (_) {}
        }
      }, REDUCED_MOTION ? 0 : 40);
    }

    function closePanel(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      root.classList.remove("is-open");
      orb.setAttribute("aria-expanded", "false");
      panel.setAttribute("aria-hidden", "true");
      panel.classList.remove("is-scanning");
      if (returnFocus) orb.focus();
    }

    function refreshLiveSuggestions() {
      var val = input.value.trim();
      setStatus("", "");
      if (!val) {
        renderSuggestions(getDefaultSuggestions(), "Quick Destinations");
        return;
      }
      var matches = searchDestinations(val);
      if (matches.length) {
        renderSuggestions(matches, "Suggested Destinations");
      } else {
        renderSuggestions(getDefaultSuggestions().slice(0, 4), "Available Destinations");
      }
    }

    function triggerNavigation(dest, queryContext) {
      if (!dest || isNavigating) return;
      isNavigating = true;
      if (navTimeout) window.clearTimeout(navTimeout);

      setStatus("nav", "Taking you to " + dest.title + "...");
      orb.classList.remove("is-navigating");
      panel.classList.remove("is-scanning");

      if (!REDUCED_MOTION) {
        // Trigger orb pulse & panel scan beam
        void orb.offsetWidth;
        orb.classList.add("is-navigating");
        panel.classList.add("is-scanning");
      }

      var delay = REDUCED_MOTION ? 0 : 420;
      navTimeout = window.setTimeout(function () {
        closePanel(false);
        panel.classList.remove("is-scanning");
        orb.classList.remove("is-navigating");
        input.value = "";
        isNavigating = false;
        performNavigation(dest, queryContext);
      }, delay);
    }

    function executeCommand() {
      var raw = input.value.trim();
      if (!raw) {
        if (activeIndex >= 0 && currentItems[activeIndex]) {
          triggerNavigation(currentItems[activeIndex].dest, "");
        }
        return;
      }

      var resolution = resolveCommand(raw);

      if (resolution.status === "matched") {
        triggerNavigation(resolution.dest, raw);
        return;
      }

      if (resolution.status === "ambiguous") {
        setStatus("choice", "Multiple destinations match — choose one:");
        renderSuggestions(resolution.matches, "Matching Destinations");
        return;
      }

      // Unknown command
      setStatus("error", "I couldn't find that destination. Try one of these.");
      renderSuggestions(resolution.matches, "Closest Destinations");
    }

    /* ── Event Bindings ─────────────────────────────────────── */
    orb.addEventListener("click", function () {
      if (!REDUCED_MOTION) {
        orb.classList.remove("is-clicked");
        void orb.offsetWidth;
        orb.classList.add("is-clicked");
      }
      if (isOpen) closePanel(false);
      else openPanel();
    });

    orb.addEventListener("animationend", function (e) {
      if (e.animationName === "mindaiSpringClick") {
        orb.classList.remove("is-clicked");
      }
    });

    closeBtn.addEventListener("click", function () {
      closePanel(true);
    });

    input.addEventListener("input", refreshLiveSuggestions);

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        if (!currentItems.length) return;
        e.preventDefault();
        activeIndex = (activeIndex + 1) % currentItems.length;
        userMovedSelection = true;
        updateActiveDescendant();
      } else if (e.key === "ArrowUp") {
        if (!currentItems.length) return;
        e.preventDefault();
        activeIndex = (activeIndex - 1 + currentItems.length) % currentItems.length;
        userMovedSelection = true;
        updateActiveDescendant();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closePanel(true);
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var raw = input.value.trim();
      if ((userMovedSelection || !raw) && activeIndex >= 0 && currentItems[activeIndex]) {
        triggerNavigation(currentItems[activeIndex].dest, raw);
        return;
      }
      executeCommand();
    });

    listEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".mindai-item");
      if (!btn) return;
      var idx = parseInt(btn.dataset.index, 10);
      if (!isNaN(idx) && currentItems[idx]) {
        triggerNavigation(currentItems[idx].dest, input.value.trim());
      }
    });

    listEl.addEventListener("mousemove", function (e) {
      var btn = e.target.closest(".mindai-item");
      if (!btn) return;
      var idx = parseInt(btn.dataset.index, 10);
      if (!isNaN(idx) && idx !== activeIndex) {
        activeIndex = idx;
        updateActiveDescendant();
      }
    });

    // Global keyboard shortcut: Ctrl+K / Cmd+K and Escape
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        if (isOpen) closePanel(true);
        else openPanel();
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        closePanel(true);
      }
    });

    // Click outside to minimize smoothly
    document.addEventListener("pointerdown", function (e) {
      if (isOpen && !root.contains(e.target)) {
        closePanel(false);
      }
    });

    // Expose safe read/debug API
    window.MIND_AI = {
      open: openPanel,
      close: function () { closePanel(false); },
      search: searchDestinations,
      resolve: resolveCommand,
      destinations: DESTINATIONS.slice()
    };
  }

  function boot() {
    createUI();
    handleArrivalParams();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
