/**
 * ============================================================
 *  MIND BOT 2.0 — METRO SCOUT ("Guide")
 *  Layered Industrial-Sci-Fi SVG Rig & Holographic Platform
 *  Classic script, zero dependencies, file:// & HTTP ready.
 * ============================================================
 */
(function (global) {
  "use strict";

  /* ── 9 OLED Digital Eye Shapes (Centered at 0,0 for MorphSVG) ── */
  var EYE_SHAPES = {
    neutral: {
      l: "M-6.2,-7.6 C-6.2,-10.2 6.2,-10.2 6.2,-7.6 L6.5,6.6 C6.5,9.4 -6.5,9.4 -6.5,6.6 Z",
      r: "M-6.2,-7.6 C-6.2,-10.2 6.2,-10.2 6.2,-7.6 L6.5,6.6 C6.5,9.4 -6.5,9.4 -6.5,6.6 Z",
      color: "#22d3ee",
      glowOpacity: 0.62,
      pupilScale: 1
    },
    happy: {
      l: "M-8.5,2.6 C-5.4,-6.2 5.4,-6.2 8.5,2.6 C6.6,4.2 5.2,3.4 4.2,1.6 C2.2,-1.6 -2.2,-1.6 -4.2,1.6 C-5.2,3.4 -6.6,4.2 -8.5,2.6 Z",
      r: "M-8.5,2.6 C-5.4,-6.2 5.4,-6.2 8.5,2.6 C6.6,4.2 5.2,3.4 4.2,1.6 C2.2,-1.6 -2.2,-1.6 -4.2,1.6 C-5.2,3.4 -6.6,4.2 -8.5,2.6 Z",
      color: "#38f2ff",
      glowOpacity: 0.78,
      pupilScale: 0
    },
    curious: {
      l: "M-7.6,-9.2 C-7.6,-12.2 7.6,-12.2 7.6,-9.2 L7.8,7.8 C7.8,11.2 -7.8,11.2 -7.8,7.8 Z",
      r: "M-5.8,-4.6 C-5.8,-6.6 5.8,-6.6 5.8,-4.6 L5.9,4.2 C5.9,6.2 -5.9,6.2 -5.9,4.2 Z",
      color: "#22d3ee",
      glowOpacity: 0.72,
      pupilScale: 1.08
    },
    excited: {
      l: "M-7.8,-8.8 C-4.2,-11.6 4.2,-11.6 7.8,-8.8 C9.4,-3.8 9.4,3.8 7.8,8.8 C4.2,11.6 -4.2,11.6 -7.8,8.8 C-9.4,3.8 -9.4,-3.8 -7.8,-8.8 Z",
      r: "M-7.8,-8.8 C-4.2,-11.6 4.2,-11.6 7.8,-8.8 C9.4,-3.8 9.4,3.8 7.8,8.8 C4.2,11.6 -4.2,11.6 -7.8,8.8 C-9.4,3.8 -9.4,-3.8 -7.8,-8.8 Z",
      color: "#7bf6ff",
      glowOpacity: 0.92,
      pupilScale: 1.18
    },
    thinking: {
      l: "M-7.4,-2.6 C-7.4,-4.4 7.4,-4.4 7.4,-2.6 L7.4,2.6 C7.4,4.4 -7.4,4.4 -7.4,2.6 Z",
      r: "M-7.4,-2.6 C-7.4,-4.4 7.4,-4.4 7.4,-2.6 L7.4,2.6 C7.4,4.4 -7.4,4.4 -7.4,2.6 Z",
      color: "#5eead4",
      glowOpacity: 0.56,
      pupilScale: 0.72
    },
    confused: {
      l: "M-6.4,-3.0 C-3.2,-5.4 3.4,-2.4 6.6,-0.4 L6.4,3.6 C2.8,4.6 -3.8,4.4 -6.6,2.4 Z",
      r: "M-7.2,-9.2 C-7.2,-12.0 7.2,-12.0 7.2,-9.2 L7.4,7.4 C7.4,10.6 -7.4,10.6 -7.4,7.4 Z",
      color: "#38bdf8",
      glowOpacity: 0.68,
      pupilScale: 0.95
    },
    focused: {
      l: "M-7.8,-4.2 C-3.0,-5.4 4.2,-4.8 7.6,-2.4 L7.4,3.8 C3.6,5.6 -4.2,5.6 -7.8,3.6 Z",
      r: "M-7.6,-2.4 C-4.2,-4.8 3.0,-5.4 7.8,-4.2 L7.8,3.6 C4.2,5.6 -3.6,5.6 -7.4,3.8 Z",
      color: "#22d3ee",
      glowOpacity: 0.85,
      pupilScale: 0.85
    },
    sleepy: {
      l: "M-7.8,0.8 C-4.5,3.2 4.5,3.2 7.8,0.8 C6.8,4.2 3.8,5.6 0,5.6 C-3.8,5.6 -6.8,4.2 -7.8,0.8 Z",
      r: "M-7.8,0.8 C-4.5,3.2 4.5,3.2 7.8,0.8 C6.8,4.2 3.8,5.6 0,5.6 C-3.8,5.6 -6.8,4.2 -7.8,0.8 Z",
      color: "#38bdf8",
      glowOpacity: 0.34,
      pupilScale: 0
    },
    success: {
      l: "M-8.5,2.6 C-5.4,-6.2 5.4,-6.2 8.5,2.6 C6.6,4.2 5.2,3.4 4.2,1.6 C2.2,-1.6 -2.2,-1.6 -4.2,1.6 C-5.2,3.4 -6.6,4.2 -8.5,2.6 Z",
      r: "M-8.5,2.6 C-5.4,-6.2 5.4,-6.2 8.5,2.6 C6.6,4.2 5.2,3.4 4.2,1.6 C2.2,-1.6 -2.2,-1.6 -4.2,1.6 C-5.2,3.4 -6.6,4.2 -8.5,2.6 Z",
      color: "#34f5c5",
      glowOpacity: 0.9,
      pupilScale: 0
    }
  };

  function buildMarkup() {
    return (
      '<svg class="mindai-scout-svg" viewBox="0 0 144 168" fill="none" aria-hidden="true">' +
        '<defs>' +
          /* Ceramic white multi-stop directional metallic shading */
          '<radialGradient id="ms-ceramic" cx="32%" cy="22%" r="78%">' +
            '<stop offset="0%" stop-color="#ffffff" />' +
            '<stop offset="38%" stop-color="#e8effc" />' +
            '<stop offset="76%" stop-color="#b7c6e0" />' +
            '<stop offset="100%" stop-color="#7c8dad" />' +
          '</radialGradient>' +
          /* Layered titanium armor */
          '<linearGradient id="ms-titanium" x1="12%" y1="0%" x2="88%" y2="100%">' +
            '<stop offset="0%" stop-color="#5d6b89" />' +
            '<stop offset="48%" stop-color="#313b54" />' +
            '<stop offset="100%" stop-color="#191f30" />' +
          '</linearGradient>' +
          /* Dark graphite mechanical joint & chassis */
          '<linearGradient id="ms-graphite" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#2c334a" />' +
            '<stop offset="52%" stop-color="#151928" />' +
            '<stop offset="100%" stop-color="#080a12" />' +
          '</linearGradient>' +
          /* Glossy curved OLED visor glass */
          '<linearGradient id="ms-visor" x1="15%" y1="0%" x2="85%" y2="100%">' +
            '<stop offset="0%" stop-color="#131b38" />' +
            '<stop offset="45%" stop-color="#04060e" />' +
            '<stop offset="100%" stop-color="#09071d" />' +
          '</linearGradient>' +
          /* Ambient chin/neck occlusion shadow */
          '<linearGradient id="ms-ao-down" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#04050c" stop-opacity="0.68" />' +
            '<stop offset="100%" stop-color="#04050c" stop-opacity="0" />' +
          '</linearGradient>' +
          /* Cyan & violet rim light gradients */
          '<linearGradient id="ms-rim-cyan-violet" x1="0%" y1="0%" x2="100%" y2="0%">' +
            '<stop offset="0%" stop-color="#22d3ee" stop-opacity="0.72" />' +
            '<stop offset="50%" stop-color="#ffffff" stop-opacity="0.25" />' +
            '<stop offset="100%" stop-color="#a855f7" stop-opacity="0.72" />' +
          '</linearGradient>' +
          /* Violet chest reactor radial core */
          '<radialGradient id="ms-reactor-core" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#f5e9ff" />' +
            '<stop offset="35%" stop-color="#d946ef" />' +
            '<stop offset="72%" stop-color="#873bff" />' +
            '<stop offset="100%" stop-color="#22d3ee" stop-opacity="0.35" />' +
          '</radialGradient>' +
          /* Anti-gravity thruster plasma exhaust */
          '<linearGradient id="ms-exhaust-grad" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#ecfeff" stop-opacity="0.98" />' +
            '<stop offset="32%" stop-color="#22d3ee" stop-opacity="0.88" />' +
            '<stop offset="76%" stop-color="#873bff" stop-opacity="0.44" />' +
            '<stop offset="100%" stop-color="#873bff" stop-opacity="0" />' +
          '</linearGradient>' +
          /* Docking platform ground glow */
          '<radialGradient id="ms-plat-glow" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#22d3ee" stop-opacity="0.62" />' +
            '<stop offset="48%" stop-color="#873bff" stop-opacity="0.28" />' +
            '<stop offset="100%" stop-color="#873bff" stop-opacity="0" />' +
          '</radialGradient>' +
          /* Soft ground shadow */
          '<radialGradient id="ms-ground-shadow" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#020108" stop-opacity="0.85" />' +
            '<stop offset="65%" stop-color="#040212" stop-opacity="0.45" />' +
            '<stop offset="100%" stop-color="#040212" stop-opacity="0" />' +
          '</radialGradient>' +
          /* OLED eye ambient glow */
          '<radialGradient id="ms-eye-aura" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#22d3ee" stop-opacity="0.72" />' +
            '<stop offset="100%" stop-color="#22d3ee" stop-opacity="0" />' +
          '</radialGradient>' +
          /* Reactor projection tether gradient */
          '<linearGradient id="ms-tether-grad" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#22d3ee" stop-opacity="0.05" />' +
            '<stop offset="50%" stop-color="#22d3ee" stop-opacity="0.58" />' +
            '<stop offset="100%" stop-color="#a855f7" stop-opacity="0.15" />' +
          '</linearGradient>' +
        '</defs>' +

        /* ── Layer A: Holographic Docking Platform & Ground Shadow ─ */
        '<g class="ms-platform" id="ms-platform">' +
          '<ellipse class="ms-ground-shadow" id="ms-ground-shadow" cx="72" cy="148" rx="34" ry="8.5" fill="url(#ms-ground-shadow)" />' +
          '<ellipse class="ms-plat-glow" id="ms-plat-glow" cx="72" cy="148" rx="38" ry="11" fill="url(#ms-plat-glow)" />' +
          '<g class="ms-plat-rings" id="ms-plat-rings">' +
            '<ellipse class="ms-plat-ring-outer" id="ms-plat-ring-outer" cx="72" cy="148" rx="36" ry="10.5" stroke="#22d3ee" stroke-opacity="0.65" stroke-width="1.1" stroke-dasharray="18 6 8 6" />' +
            '<ellipse class="ms-plat-ring-mid" id="ms-plat-ring-mid" cx="72" cy="148" rx="26" ry="7.4" stroke="#a855f7" stroke-opacity="0.72" stroke-width="1" stroke-dasharray="10 5" />' +
            '<ellipse class="ms-plat-ring-inner" id="ms-plat-ring-inner" cx="72" cy="148" rx="14" ry="4" stroke="#7bf6ff" stroke-opacity="0.85" stroke-width="1.1" />' +
            /* Segmented indicator ticks */
            '<circle cx="36" cy="148" r="1.4" fill="#22d3ee" opacity="0.9" />' +
            '<circle cx="108" cy="148" r="1.4" fill="#a855f7" opacity="0.9" />' +
            '<circle cx="72" cy="158.5" r="1.3" fill="#22d3ee" opacity="0.85" />' +
          '</g>' +
          /* Miniature energy tether connecting platform pad to robot */
          '<g class="ms-plat-tether" id="ms-plat-tether">' +
            '<line x1="56" y1="126" x2="52" y2="147" stroke="url(#ms-tether-grad)" stroke-width="1" stroke-dasharray="2.5 2.5" />' +
            '<line x1="72" y1="124" x2="72" y2="148" stroke="url(#ms-tether-grad)" stroke-width="1.2" stroke-dasharray="3 2" />' +
            '<line x1="88" y1="126" x2="92" y2="147" stroke="url(#ms-tether-grad)" stroke-width="1" stroke-dasharray="2.5 2.5" />' +
          '</g>' +
        '</g>' +

        /* ── Layer B: Body Levitation & Motion Group ───────────── */
        '<g class="ms-body-motion" id="ms-body-motion">' +
          /* Twin Anti-Gravity Thrusters + Plasma Exhaust */
          '<g class="ms-thrusters" id="ms-thrusters">' +
            '<g class="ms-exhaust" id="ms-exhaust">' +
              '<path class="ms-exhaust-l" id="ms-exhaust-l" d="M47 121 L57 121 L53.8 141 Q52 145 50.2 141 Z" fill="url(#ms-exhaust-grad)" />' +
              '<path class="ms-exhaust-r" id="ms-exhaust-r" d="M87 121 L97 121 L93.8 141 Q92 145 90.2 141 Z" fill="url(#ms-exhaust-grad)" />' +
            '</g>' +
            /* Left thruster nacelle */
            '<g transform="translate(52, 117) rotate(8)">' +
              '<rect x="-7" y="-5" width="14" height="10" rx="3.2" fill="url(#ms-titanium)" stroke="rgba(34,211,238,0.52)" stroke-width="0.75" />' +
              '<rect x="-5" y="2.5" width="10" height="3.2" rx="1.2" fill="url(#ms-graphite)" />' +
              '<line x1="-3.5" y1="-1.5" x2="3.5" y2="-1.5" stroke="#22d3ee" stroke-width="1" stroke-linecap="round" opacity="0.8" />' +
            '</g>' +
            /* Right thruster nacelle */
            '<g transform="translate(92, 117) rotate(-8)">' +
              '<rect x="-7" y="-5" width="14" height="10" rx="3.2" fill="url(#ms-titanium)" stroke="rgba(168,85,247,0.52)" stroke-width="0.75" />' +
              '<rect x="-5" y="2.5" width="10" height="3.2" rx="1.2" fill="url(#ms-graphite)" />' +
              '<line x1="-3.5" y1="-1.5" x2="3.5" y2="-1.5" stroke="#a855f7" stroke-width="1" stroke-linecap="round" opacity="0.8" />' +
            '</g>' +
          '</g>' +

          /* Torso Armor & Central Violet Energy Reactor */
          '<g class="ms-torso" id="ms-torso">' +
            /* Lower graphite pelvis & stabilizer core */
            '<path d="M51 110 Q72 117 93 110 L89 120 Q72 125 55 120 Z" fill="url(#ms-graphite)" stroke="rgba(168,85,247,0.34)" stroke-width="0.7" />' +
            /* Main ceramic/titanium armored torso shell */
            '<path d="M47 83 Q72 77 97 83 Q102 98 94 112 Q72 118 50 112 Q42 98 47 83 Z" fill="url(#ms-ceramic)" stroke="url(#ms-rim-cyan-violet)" stroke-width="0.95" />' +
            /* Layered titanium chest plate & seams */
            '<path d="M52 86 Q72 82 92 86 L90 107 Q72 112 54 107 Z" fill="url(#ms-titanium)" stroke="rgba(255,255,255,0.2)" stroke-width="0.65" />' +
            '<path d="M53 93 L62 96 M91 93 L82 96" stroke="#22d3ee" stroke-opacity="0.45" stroke-width="0.7" stroke-linecap="round" />' +
            '<path d="M56 104 Q72 108 88 104" stroke="#080a12" stroke-opacity="0.6" stroke-width="0.9" fill="none" />' +
            /* Ambient occlusion shadow cast by helmet */
            '<ellipse cx="72" cy="83" rx="19" ry="4.5" fill="url(#ms-ao-down)" />' +

            /* Central Violet Energy Reactor */
            '<g class="ms-reactor" id="ms-reactor" transform="translate(72, 98)">' +
              '<circle class="ms-reactor-halo" id="ms-reactor-halo" r="14" fill="url(#ms-reactor-core)" opacity="0.32" />' +
              '<polygon points="0,-9 8,-4.5 8,4.5 0,9 -8,4.5 -8,-4.5" fill="url(#ms-graphite)" stroke="rgba(168,85,247,0.72)" stroke-width="0.9" />' +
              '<circle class="ms-reactor-ring" id="ms-reactor-ring" r="6.2" stroke="#22d3ee" stroke-opacity="0.82" stroke-width="0.85" stroke-dasharray="3.5 2" />' +
              '<circle class="ms-reactor-core" id="ms-reactor-core" r="4.3" fill="url(#ms-reactor-core)" />' +
              '<circle cx="-1.3" cy="-1.3" r="1.3" fill="#ffffff" opacity="0.9" />' +
            '</g>' +
          '</g>' +

          /* Articulated Left Arm (Static shoulder anchor -> animatable shoulder -> static elbow -> animatable forearm) */
          '<g transform="translate(43, 88)">' +
            '<g class="ms-arm-l" id="ms-arm-l">' +
              '<rect x="-26" y="-26" width="52" height="52" fill="transparent" pointer-events="none" />' +
              /* Shoulder armor pauldron & joint */
              '<path d="M-4,-5 Q3,-8 7,-2 L5,5 Q-2,5 -5,0 Z" fill="url(#ms-titanium)" stroke="rgba(34,211,238,0.5)" stroke-width="0.75" />' +
              '<circle cx="0" cy="1" r="4.2" fill="url(#ms-graphite)" />' +
              /* Upper arm */
              '<path d="M-3.5,2 L-7.5,11 C-8,13 -4.5,14.5 -3,12.5 L1.2,4 Z" fill="url(#ms-ceramic)" stroke="rgba(255,255,255,0.45)" stroke-width="0.6" />' +
              /* Elbow anchor -> Forearm + Mechanical Hand */
              '<g transform="translate(-6, 12)">' +
                '<g class="ms-forearm-l" id="ms-forearm-l">' +
                  '<rect x="-20" y="-20" width="40" height="40" fill="transparent" pointer-events="none" />' +
                  '<circle cx="0" cy="0" r="3.4" fill="url(#ms-graphite)" stroke="#22d3ee" stroke-opacity="0.55" stroke-width="0.7" />' +
                  '<path d="M-2.8,1.5 L-4.8,11.5 C-5,14 0.8,14.5 1.8,12 L3,2 Z" fill="url(#ms-ceramic)" stroke="rgba(255,255,255,0.5)" stroke-width="0.6" />' +
                  '<rect x="-4.8" y="9.5" width="6.2" height="3.2" rx="1.4" fill="url(#ms-titanium)" />' +
                  '<g class="ms-hand-l" id="ms-hand-l" transform="translate(-2, 14.5)">' +
                    '<circle cx="0" cy="0" r="3.8" fill="url(#ms-graphite)" stroke="#22d3ee" stroke-width="0.9" />' +
                    '<circle cx="0" cy="0.4" r="1.6" fill="#22d3ee" />' +
                  '</g>' +
                '</g>' +
              '</g>' +
            '</g>' +
          '</g>' +

          /* Articulated Right Arm (Static shoulder anchor -> animatable shoulder -> static elbow -> animatable forearm) */
          '<g transform="translate(101, 88)">' +
            '<g class="ms-arm-r" id="ms-arm-r">' +
              '<rect x="-26" y="-26" width="52" height="52" fill="transparent" pointer-events="none" />' +
              '<path d="M4,-5 Q-3,-8 -7,-2 L-5,5 Q2,5 5,0 Z" fill="url(#ms-titanium)" stroke="rgba(168,85,247,0.5)" stroke-width="0.75" />' +
              '<circle cx="0" cy="1" r="4.2" fill="url(#ms-graphite)" />' +
              '<path d="M3.5,2 L7.5,11 C8,13 4.5,14.5 3,12.5 L-1.2,4 Z" fill="url(#ms-ceramic)" stroke="rgba(255,255,255,0.45)" stroke-width="0.6" />' +
              '<g transform="translate(6, 12)">' +
                '<g class="ms-forearm-r" id="ms-forearm-r">' +
                  '<rect x="-20" y="-20" width="40" height="40" fill="transparent" pointer-events="none" />' +
                  '<circle cx="0" cy="0" r="3.4" fill="url(#ms-graphite)" stroke="#a855f7" stroke-opacity="0.55" stroke-width="0.7" />' +
                  '<path d="M2.8,1.5 L4.8,11.5 C5,14 -0.8,14.5 -1.8,12 L-3,2 Z" fill="url(#ms-ceramic)" stroke="rgba(255,255,255,0.5)" stroke-width="0.6" />' +
                  '<rect x="-1.4" y="9.5" width="6.2" height="3.2" rx="1.4" fill="url(#ms-titanium)" />' +
                  '<g class="ms-hand-r" id="ms-hand-r" transform="translate(2, 14.5)">' +
                    '<circle cx="0" cy="0" r="3.8" fill="url(#ms-graphite)" stroke="#a855f7" stroke-width="0.9" />' +
                    '<circle cx="0" cy="0.4" r="1.6" fill="#a855f7" />' +
                  '</g>' +
                '</g>' +
              '</g>' +
            '</g>' +
          '</g>' +

          /* ── Neck Joint & Head Assembly (Static neck anchor at 72,78) ─ */
          '<g transform="translate(72, 78)">' +
            '<g class="ms-head-track" id="ms-head-track">' +
              '<rect x="-56" y="-66" width="112" height="132" fill="transparent" pointer-events="none" />' +
              '<g class="ms-head-pose" id="ms-head-pose">' +
                '<rect x="-56" y="-66" width="112" height="132" fill="transparent" pointer-events="none" />' +
              /* Neck hydraulic joint */
              '<g class="ms-neck" id="ms-neck">' +
                '<rect x="-9" y="-5" width="18" height="10" rx="4" fill="url(#ms-graphite)" stroke="rgba(34,211,238,0.3)" stroke-width="0.7" />' +
                '<line x1="-5" y1="-4" x2="-5" y2="4" stroke="#64748b" stroke-width="1.2" />' +
                '<line x1="5" y1="-4" x2="5" y2="4" stroke="#64748b" stroke-width="1.2" />' +
                '<line x1="-7" y1="0" x2="7" y2="0" stroke="#22d3ee" stroke-opacity="0.55" stroke-width="0.8" />' +
              '</g>' +

              /* Head + Helmet + Ear Modules (relative to neck pivot 72,78) */
              '<g class="ms-head" id="ms-head" transform="translate(0, -28)">' +
                /* Left Mechanical Illuminated Ear Module */
                '<g class="ms-ear-l" id="ms-ear-l" transform="translate(-45, 2)">' +
                  '<rect x="-6" y="-12" width="10" height="24" rx="4.5" fill="url(#ms-titanium)" stroke="rgba(34,211,238,0.55)" stroke-width="0.85" />' +
                  '<rect x="-3.5" y="-8" width="4" height="16" rx="2" fill="url(#ms-graphite)" />' +
                  '<rect x="-2.5" y="-5.5" width="2" height="5" rx="1" fill="#22d3ee" />' +
                  '<rect x="-2.5" y="1" width="2" height="4" rx="1" fill="#22d3ee" opacity="0.65" />' +
                '</g>' +

                /* Right Mechanical Illuminated Ear Module + Comms Scout Fin */
                '<g class="ms-ear-r" id="ms-ear-r" transform="translate(45, 2)">' +
                  /* Sleek angled comms antenna fin */
                  '<path d="M1,-9 L5.5,-24 L7.5,-24 L4.5,-8 Z" fill="url(#ms-titanium)" stroke="rgba(168,85,247,0.55)" stroke-width="0.7" />' +
                  '<circle class="ms-beacon" id="ms-beacon" cx="6.5" cy="-25.5" r="2.7" fill="#22d3ee" />' +
                  '<circle cx="5.7" cy="-26.3" r="0.9" fill="#ffffff" opacity="0.9" />' +
                  '<rect x="-4" y="-12" width="10" height="24" rx="4.5" fill="url(#ms-titanium)" stroke="rgba(168,85,247,0.55)" stroke-width="0.85" />' +
                  '<rect x="-0.5" y="-8" width="4" height="16" rx="2" fill="url(#ms-graphite)" />' +
                  '<rect x="0.5" y="-5.5" width="2" height="5" rx="1" fill="#a855f7" />' +
                  '<rect x="0.5" y="1" width="2" height="4" rx="1" fill="#22d3ee" opacity="0.75" />' +
                '</g>' +

                /* Large Rounded Helmet Shell (Sculpted silhouette) */
                '<path class="ms-helmet-shell" d="M-40,-8 C-41,-26 -24,-33 0,-33 C24,-33 41,-26 40,-8 C40,12 30,24 0,24 C-30,24 -40,12 -40,-8 Z" fill="url(#ms-ceramic)" stroke="url(#ms-rim-cyan-violet)" stroke-width="1" />' +
                /* Titanium brow crest & mechanical panel seams */
                '<path d="M-24,-29 Q0,-33 24,-29 L20,-22 Q0,-25 -20,-22 Z" fill="url(#ms-titanium)" stroke="rgba(255,255,255,0.28)" stroke-width="0.6" />' +
                '<path d="M-36,-10 Q-34,-21 -22,-25 M36,-10 Q34,-21 22,-25" stroke="rgba(30,41,59,0.42)" stroke-width="0.85" fill="none" />' +
                '<path d="M-19,-26 Q0,-29 19,-26" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.65" fill="none" />' +
                /* Lower titanium chin accent */
                '<path d="M-16,19 Q0,23 16,19 L12,23 Q0,25 -12,23 Z" fill="url(#ms-titanium)" />' +

                /* Curved Glossy OLED Face Visor */
                '<g class="ms-visor" id="ms-visor">' +
                  '<path d="M-33,-10 C-33,-21 -18,-23 0,-23 C18,-23 33,-21 33,-10 C33,8 25,16 0,16 C-25,16 -33,8 -33,-10 Z" fill="url(#ms-graphite)" />' +
                  '<path d="M-31,-9 C-31,-19 -17,-21 0,-21 C17,-21 31,-19 31,-9 C31,6.5 23.5,14 0,14 C-23.5,14 -31,6.5 -31,-9 Z" fill="url(#ms-visor)" stroke="rgba(34,211,238,0.48)" stroke-width="1" />' +
                  /* Visor glass sheen & micro HUD scanlines */
                  '<path d="M-25,-17 L-8,-17 L-19,11 L-27,10 Z" fill="rgba(255,255,255,0.065)" />' +
                  '<path d="M-24,-15 Q0,-19 24,-15" stroke="rgba(255,255,255,0.22)" stroke-width="0.9" stroke-linecap="round" fill="none" />' +

                  /* Left OLED Eye (origin at -14, -3) */
                  '<g class="ms-eye-anchor-l" transform="translate(-14, -3)">' +
                    '<g class="ms-eye-track" id="ms-eye-track-l">' +
                      '<g class="ms-eye-blink" id="ms-eye-blink-l">' +
                        '<circle class="ms-eye-aura" id="ms-eye-aura-l" r="12.5" fill="url(#ms-eye-aura)" opacity="0.62" />' +
                        '<path class="ms-eye-path" id="ms-eye-path-l" d="' + EYE_SHAPES.neutral.l + '" fill="#22d3ee" />' +
                        '<circle class="ms-eye-pupil" id="ms-eye-pupil-l" cx="-2" cy="-3" r="1.9" fill="#e6ffff" opacity="0.92" />' +
                      '</g>' +
                    '</g>' +
                  '</g>' +

                  /* Right OLED Eye (origin at +14, -3) */
                  '<g class="ms-eye-anchor-r" transform="translate(14, -3)">' +
                    '<g class="ms-eye-track" id="ms-eye-track-r">' +
                      '<g class="ms-eye-blink" id="ms-eye-blink-r">' +
                        '<circle class="ms-eye-aura" id="ms-eye-aura-r" r="12.5" fill="url(#ms-eye-aura)" opacity="0.62" />' +
                        '<path class="ms-eye-path" id="ms-eye-path-r" d="' + EYE_SHAPES.neutral.r + '" fill="#22d3ee" />' +
                        '<circle class="ms-eye-pupil" id="ms-eye-pupil-r" cx="-2" cy="-3" r="1.9" fill="#e6ffff" opacity="0.92" />' +
                      '</g>' +
                    '</g>' +
                  '</g>' +
                '</g>' +
                '</g>' +
              '</g>' +
            '</g>' +
          '</g>' +
        '</g>' +
      '</svg>'
    );
  }

  function getRigRefs(root) {
    return {
      flight: root.querySelector("#mindai-scout-flight"),
      btn: root.querySelector("#mindai-orb"),
      bodyMotion: root.querySelector("#ms-body-motion"),
      torso: root.querySelector("#ms-torso"),
      reactor: root.querySelector("#ms-reactor"),
      reactorHalo: root.querySelector("#ms-reactor-halo"),
      reactorRing: root.querySelector("#ms-reactor-ring"),
      reactorCore: root.querySelector("#ms-reactor-core"),
      armL: root.querySelector("#ms-arm-l"),
      forearmL: root.querySelector("#ms-forearm-l"),
      handL: root.querySelector("#ms-hand-l"),
      armR: root.querySelector("#ms-arm-r"),
      forearmR: root.querySelector("#ms-forearm-r"),
      handR: root.querySelector("#ms-hand-r"),
      headTrack: root.querySelector("#ms-head-track"),
      headPose: root.querySelector("#ms-head-pose"),
      head: root.querySelector("#ms-head"),
      beacon: root.querySelector("#ms-beacon"),
      eyeTrackL: root.querySelector("#ms-eye-track-l"),
      eyeTrackR: root.querySelector("#ms-eye-track-r"),
      eyeBlinkL: root.querySelector("#ms-eye-blink-l"),
      eyeBlinkR: root.querySelector("#ms-eye-blink-r"),
      eyePathL: root.querySelector("#ms-eye-path-l"),
      eyePathR: root.querySelector("#ms-eye-path-r"),
      eyeAuraL: root.querySelector("#ms-eye-aura-l"),
      eyeAuraR: root.querySelector("#ms-eye-aura-r"),
      eyePupilL: root.querySelector("#ms-eye-pupil-l"),
      eyePupilR: root.querySelector("#ms-eye-pupil-r"),
      exhaustL: root.querySelector("#ms-exhaust-l"),
      exhaustR: root.querySelector("#ms-exhaust-r"),
      platform: root.querySelector("#ms-platform"),
      platRings: root.querySelector("#ms-plat-rings"),
      platRingOuter: root.querySelector("#ms-plat-ring-outer"),
      platRingMid: root.querySelector("#ms-plat-ring-mid"),
      platRingInner: root.querySelector("#ms-plat-ring-inner"),
      platGlow: root.querySelector("#ms-plat-glow"),
      platTether: root.querySelector("#ms-plat-tether"),
      groundShadow: root.querySelector("#ms-ground-shadow")
    };
  }

  global.MindBotRig = {
    EYE_SHAPES: EYE_SHAPES,
    buildMarkup: buildMarkup,
    getRigRefs: getRigRefs
  };
})(window);
