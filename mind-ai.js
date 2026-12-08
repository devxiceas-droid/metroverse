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

    var botMarkup = window.MindBotRig && typeof window.MindBotRig.buildMarkup === "function"
      ? window.MindBotRig.buildMarkup()
      : "";

    var root = document.createElement("div");
    root.id = "mindai-root";
    root.className = "mindai-root";
    root.setAttribute("data-lenis-prevent", "");

    root.innerHTML =
      '<div class="mindai-proj-stage" id="mindai-proj-stage">' +
        '<div class="mindai-proj-beam" id="mindai-proj-beam" aria-hidden="true"></div>' +
        '<span class="mindai-bracket mindai-bracket--tl" aria-hidden="true"></span>' +
        '<span class="mindai-bracket mindai-bracket--tr" aria-hidden="true"></span>' +
        '<span class="mindai-bracket mindai-bracket--bl" aria-hidden="true"></span>' +
        '<span class="mindai-bracket mindai-bracket--br" aria-hidden="true"></span>' +
        '<div class="mindai-panel" id="mindai-panel" role="dialog" aria-modal="false" aria-label="Guide Navigation Command Centre" aria-hidden="true">' +
          '<div class="mindai-scanbeam" id="mindai-scanbeam" aria-hidden="true"></div>' +
          '<div class="mindai-header">' +
            '<div class="mindai-brand">' +
              '<span class="mindai-brand-dot" aria-hidden="true"></span>' +
              '<span class="mindai-brand-title">GUIDE</span>' +
              '<span class="mindai-brand-sub">METRO SCOUT</span>' +
            '</div>' +
            '<div class="mindai-header-actions">' +
              '<kbd class="mindai-kbd" aria-hidden="true">' + shortcutText + '</kbd>' +
              '<button type="button" class="mindai-close-btn" id="mindai-close" aria-label="Close Guide">' +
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
      '</div>' +
      '<div class="mindai-bot-wrap">' +
        '<div class="mindai-scout-flight" id="mindai-scout-flight">' +
          '<button type="button" class="mindai-bot-btn" id="mindai-orb" data-expression="neutral" data-state="DOCKED" aria-label="Open Guide navigation assistant (' + shortcutText + ')" aria-expanded="false" aria-controls="mindai-panel">' +
            botMarkup +
          '</button>' +
        '</div>' +
        '<div class="mindai-bubble" id="mindai-bubble" role="status" aria-live="polite">' +
          '<span class="mindai-bubble-tag">' +
            '<span class="mindai-bubble-dot" aria-hidden="true"></span>' +
            '<span id="mindai-bubble-tag-text">GUIDE · METRO SCOUT</span>' +
          '</span>' +
          '<span class="mindai-bubble-line" id="mindai-bubble-line-1">Hey! I\'m Guide.</span>' +
          '<span class="mindai-bubble-line mindai-bubble-line--sub" id="mindai-bubble-line-2">Where would you like to go?</span>' +
        '</div>' +
      '</div>';

    document.body.appendChild(root);

    var flightEl = document.getElementById("mindai-scout-flight");
    var orb = document.getElementById("mindai-orb");
    var bubble = document.getElementById("mindai-bubble");
    var bubbleTagText = document.getElementById("mindai-bubble-tag-text");
    var bubbleLine1 = document.getElementById("mindai-bubble-line-1");
    var bubbleLine2 = document.getElementById("mindai-bubble-line-2");
    var projBeam = document.getElementById("mindai-proj-beam");
    var brackets = root.querySelectorAll(".mindai-bracket");
    var scanbeam = document.getElementById("mindai-scanbeam");
    var panel = document.getElementById("mindai-panel");
    var closeBtn = document.getElementById("mindai-close");
    var form = document.getElementById("mindai-form");
    var input = document.getElementById("mindai-input");
    var statusEl = document.getElementById("mindai-status");
    var listLabel = document.getElementById("mindai-list-label");
    var listEl = document.getElementById("mindai-list");

    var rig = window.MindBotRig ? window.MindBotRig.getRigRefs(root) : { btn: orb, flight: flightEl };
    var animator = window.MindBotAnimations
      ? window.MindBotAnimations.createAnimator({
          rig: rig,
          reducedMotion: REDUCED_MOTION,
          projectionRefs: {
            panel: panel,
            beam: projBeam,
            brackets: brackets,
            scanbeam: scanbeam
          }
        })
      : {
          startAmbient: function () {},
          pauseAmbient: function () {},
          resumeAmbient: function () {},
          setExpression: function () {},
          blink: function () {},
          setCursorLook: function () {},
          resetCursorLook: function () {},
          startHoverWave: function () {},
          stopHoverWave: function () {},
          playPointingGesture: function () {},
          resetBodyPose: function () {},
          killActionTimelines: function () {},
          playIdleMicroAction: function () {},
          playProjectionOpen: function (cb) { if (cb) cb(); },
          playProjectionClose: function (cb) { if (cb) cb(); },
          playEntrance: function (_s, _m, cb) { if (cb && cb.onComplete) cb.onComplete(); },
          cancelEntrance: function () {},
          destroy: function () {}
        };

    var character = window.MindBotCharacter
      ? window.MindBotCharacter.createCharacter({
          animator: animator,
          rig: rig,
          root: root,
          reducedMotion: REDUCED_MOTION
        })
      : null;
    var STATES = character ? character.STATES : {};

    var isOpen = false;
    var activeIndex = -1;
    var userMovedSelection = false;
    var currentItems = [];
    var navTimeout = null;
    var isNavigating = false;
    var bubbleTimer = null;
    var thinkTypingTimer = null;
    var entranceActive = false;
    var arrivalMarkerEl = null;

    /* ── Holographic Speech Bubble ───────────────────────────── */
    function showSpeechBubble(line1, line2, tagText, durationMs) {
      if (isOpen) return;
      if (bubbleTimer) window.clearTimeout(bubbleTimer);
      bubbleTagText.textContent = tagText || "GUIDE · METRO SCOUT";
      bubbleLine1.textContent = line1 || "Hey! I'm Guide.";
      if (line2) {
        bubbleLine2.textContent = line2;
        bubbleLine2.style.display = "";
      } else {
        bubbleLine2.textContent = "";
        bubbleLine2.style.display = "none";
      }
      bubble.classList.add("is-visible");
      if (durationMs && durationMs > 0) {
        bubbleTimer = window.setTimeout(function () {
          bubble.classList.remove("is-visible");
          bubbleTimer = null;
        }, durationMs);
      }
    }

    function hideSpeechBubble() {
      if (bubbleTimer) {
        window.clearTimeout(bubbleTimer);
        bubbleTimer = null;
      }
      bubble.classList.remove("is-visible");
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

    /* ── Autonomous Arrival Entrance (index.html, 1x/session) ── */
    var GUIDE_SEEN_KEY = "mindai_guide_seen";
    var isLandingPage = CURRENT_PAGE === "index.html";

    function hasSeenGuideEntrance() {
      try {
        return sessionStorage.getItem(GUIDE_SEEN_KEY) === "1";
      } catch (_) {
        return false;
      }
    }

    function markGuideEntranceSeen() {
      try {
        sessionStorage.setItem(GUIDE_SEEN_KEY, "1");
      } catch (_) {}
    }

    function removeArrivalMarker() {
      if (arrivalMarkerEl && arrivalMarkerEl.parentNode) {
        arrivalMarkerEl.parentNode.removeChild(arrivalMarkerEl);
      }
      arrivalMarkerEl = null;
    }

    function settleEntranceImmediately() {
      entranceActive = false;
      flightEl.classList.remove("is-entrance-hidden");
      animator.cancelEntrance();
      removeArrivalMarker();
      if (character) {
        character.transition(STATES.DOCKED);
      } else {
        animator.startAmbient();
      }
    }

    function startScoutEntrance(isShortened) {
      if (entranceActive || hasSeenGuideEntrance()) {
        settleEntranceImmediately();
        return;
      }
      markGuideEntranceSeen();

      if (REDUCED_MOTION) {
        flightEl.classList.remove("is-entrance-hidden");
        if (character) character.transition(STATES.DOCKED);
        showSpeechBubble("Hey! I'm Guide.", "Where would you like to go?", "GUIDE · METRO SCOUT", 4000);
        return;
      }

      entranceActive = true;
      flightEl.classList.remove("is-entrance-hidden");
      if (character) character.transition(STATES.ENTERING);

      arrivalMarkerEl = document.createElement("div");
      arrivalMarkerEl.className = "mindai-arrival-marker";
      arrivalMarkerEl.setAttribute("aria-hidden", "true");
      document.body.appendChild(arrivalMarkerEl);

      animator.playEntrance(isShortened, arrivalMarkerEl, {
        onComplete: function () {
          entranceActive = false;
          removeArrivalMarker();
          if (character) {
            character.transition(STATES.DOCKED);
          } else {
            animator.startAmbient();
          }
          if (!isOpen) {
            showSpeechBubble("Hey! I'm Guide.", "Where would you like to go?", "GUIDE · METRO SCOUT", 4000);
          }
        }
      });
    }

    if (isLandingPage && !hasSeenGuideEntrance()) {
      flightEl.classList.add("is-entrance-hidden");

      var introState = window.__MH_INTRO_STATE__;
      if (introState && introState.completed) {
        startScoutEntrance(!!introState.skipped);
      } else {
        window.addEventListener(
          "mindhack:intro-complete",
          function (ev) {
            var skipped = !!(ev && ev.detail && ev.detail.skipped);
            startScoutEntrance(skipped);
          },
          { once: true }
        );

        if (!document.documentElement.classList.contains("mi-intro-active")) {
          window.setTimeout(function () {
            if (!entranceActive && !hasSeenGuideEntrance()) {
              startScoutEntrance(true);
            }
          }, 120);
        }
      }

      window.addEventListener("pagehide", function () {
        if (entranceActive) settleEntranceImmediately();
      });
    } else {
      if (character) {
        character.startIdleLoops();
        character.transition(STATES.IDLE);
      } else {
        animator.startAmbient();
      }
      if (!hasSeenGuideEntrance()) {
        markGuideEntranceSeen();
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
      if (entranceActive) settleEntranceImmediately();
      if (character) character.wakeIfSleeping();
      isOpen = true;
      root.classList.add("is-open");
      orb.setAttribute("aria-expanded", "true");
      panel.setAttribute("aria-hidden", "false");
      hideSpeechBubble();
      setStatus("", "");
      refreshLiveSuggestions();

      if (character) character.transition(STATES.PANEL_OPEN);
      animator.playProjectionOpen(function () {
        if (!isOpen) return;
        try {
          input.focus({ preventScroll: true });
          input.select();
        } catch (_) {}
      });
    }

    function closePanel(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      if (thinkTypingTimer) {
        window.clearTimeout(thinkTypingTimer);
        thinkTypingTimer = null;
      }
      root.classList.remove("is-open");
      orb.setAttribute("aria-expanded", "false");
      panel.setAttribute("aria-hidden", "true");
      panel.classList.remove("is-scanning");

      animator.playProjectionClose(function () {
        if (!isOpen && !isNavigating && character) {
          character.transition(character.isHovered() ? STATES.GREETING : STATES.IDLE);
        }
      });
      if (returnFocus) orb.focus();
    }

    function refreshLiveSuggestions() {
      var val = input.value.trim();
      setStatus("", "");
      if (!val) {
        renderSuggestions(getDefaultSuggestions(), "Quick Destinations");
        if (isOpen && !isNavigating && character) character.transition(STATES.PANEL_OPEN);
        return;
      }
      if (isOpen && !isNavigating && character) {
        character.transition(STATES.THINKING);
        if (thinkTypingTimer) window.clearTimeout(thinkTypingTimer);
        thinkTypingTimer = window.setTimeout(function () {
          thinkTypingTimer = null;
          if (isOpen && !isNavigating && character && character.getState() === STATES.THINKING) {
            character.transition(STATES.CURIOUS);
          }
        }, 620);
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
      if (thinkTypingTimer) {
        window.clearTimeout(thinkTypingTimer);
        thinkTypingTimer = null;
      }

      setStatus("nav", dest.title + " located. Follow me!");
      if (character) character.transition(STATES.SUCCESS);
      panel.classList.remove("is-scanning");

      if (!REDUCED_MOTION) {
        void orb.offsetWidth;
        panel.classList.add("is-scanning");
      }

      var delay = REDUCED_MOTION ? 0 : 540;
      navTimeout = window.setTimeout(function () {
        closePanel(false);
        panel.classList.remove("is-scanning");
        input.value = "";
        isNavigating = false;
        showSpeechBubble(dest.title + " located.", "Follow me!", "GUIDE · NAVIGATING", 1800);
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

      if (character) character.transition(STATES.THINKING);
      var resolution = resolveCommand(raw);

      if (resolution.status === "matched") {
        triggerNavigation(resolution.dest, raw);
        return;
      }

      if (resolution.status === "ambiguous") {
        if (character) character.transition(STATES.CURIOUS);
        setStatus("choice", "Multiple destinations match — choose one:");
        renderSuggestions(resolution.matches, "Matching Destinations");
        return;
      }

      if (character) character.transition(STATES.CONFUSED);
      setStatus("error", "I couldn't find that destination. Try one of these.");
      renderSuggestions(resolution.matches, "Closest Destinations");
    }

    /* ── Event Bindings ─────────────────────────────────────── */
    orb.addEventListener("click", function () {
      if (character) character.wakeIfSleeping();
      if (isOpen) closePanel(false);
      else openPanel();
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

    document.addEventListener("pointerdown", function (e) {
      if (isOpen && !root.contains(e.target)) {
        closePanel(false);
      }
    });

    window.MIND_AI = {
      open: openPanel,
      close: function () { closePanel(false); },
      search: searchDestinations,
      resolve: resolveCommand,
      setExpression: function (expr) { animator.setExpression(expr); },
      getState: function () { return character ? character.getState() : "DOCKED"; },
      transitionState: function (next, payload) { if (character) character.transition(next, payload); },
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
