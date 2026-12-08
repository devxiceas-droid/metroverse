/**
 * ============================================================
 *  METROVERSE — THE NEXUS (#about Intelligence Dashboard)
 *  Coordinated GSAP ScrollTrigger + SplitText Choreography,
 *  Dynamic SVG Energy Network, Unique Visualizations & Cursor FX
 *  Classic script, zero build tools, Lenis & file:// compatible.
 * ============================================================
 */
(function () {
  "use strict";

  function bootNexus() {
    var section = document.getElementById("about");
    if (!section || section.dataset.nxInit === "1") return;
    section.dataset.nxInit = "1";

    var gsap = window.gsap || null;
    var ScrollTrigger = window.ScrollTrigger || null;
    var SplitText = window.SplitText || null;

    if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    if (gsap && SplitText) gsap.registerPlugin(SplitText);

    var reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var isFinePointer =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: fine)").matches;

    /* ── Elements ──────────────────────────────────────────── */
    var edgeLine = section.querySelector(".nx-edge-line");
    var cornerTL = section.querySelector(".nx-corner-mark--tl");
    var cornerTR = section.querySelector(".nx-corner-mark--tr");
    var exitPathway = section.querySelector(".nx-exit-pathway");

    var titleEl = document.getElementById("about-title");
    var titleGhost = section.querySelector(".nx-title-ghost");
    var titleScan = section.querySelector(".nx-title-scan");
    var titleRule = section.querySelector(".nx-title-rule");

    var dossier = section.querySelector(".nx-dossier");
    var dossierBeam = section.querySelector(".nx-dossier-beam");
    var dossierItems = Array.prototype.slice.call(section.querySelectorAll(".nx-dossier-item"));

    var dashboard = document.getElementById("nx-dashboard");
    var circuitSvg = document.getElementById("nx-circuit-svg");
    var nexusCore = document.getElementById("nx-core");
    var modules = Array.prototype.slice.call(section.querySelectorAll(".nx-module"));

    var statHoursEl = document.getElementById("stat-hours");
    var statDomainsEl = document.getElementById("stat-domains");
    var statPrizeEl = document.getElementById("stat-prize");
    var statMembersEl = document.getElementById("stat-members");

    var circuitLinks = []; // { index, basePath, flowPath, pulseDot, length }

    /* ── 1. Viewport Observer (Pauses decorative CSS when offscreen) ── */
    if ("IntersectionObserver" in window) {
      var viewObs = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            section.classList.toggle("is-in-view", entries[i].isIntersecting);
          }
        },
        { threshold: 0.05 }
      );
      viewObs.observe(section);
    } else {
      section.classList.add("is-in-view");
    }

    /* ── 2. Dynamic Inline SVG Energy Network Geometry ───────── */
    function ensureCircuitElements() {
      if (!circuitSvg || circuitLinks.length === modules.length) return;
      var defs = circuitSvg.querySelector("defs");
      if (!defs) {
        defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
        defs.innerHTML =
          '<linearGradient id="nx-circuit-grad" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#22d3ee" />' +
            '<stop offset="55%" stop-color="#873bff" />' +
            '<stop offset="100%" stop-color="#d946ef" />' +
          '</linearGradient>';
        circuitSvg.appendChild(defs);
      }

      for (var i = 0; i < modules.length; i++) {
        var basePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        basePath.setAttribute("class", "nx-circuit-base");

        var flowPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        flowPath.setAttribute("class", "nx-circuit-flow");
        flowPath.setAttribute("data-module-idx", String(i));

        var pulseDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        pulseDot.setAttribute("class", "nx-pulse-dot");
        pulseDot.setAttribute("r", "3.2");

        circuitSvg.appendChild(basePath);
        circuitSvg.appendChild(flowPath);
        circuitSvg.appendChild(pulseDot);

        circuitLinks.push({
          index: i,
          basePath: basePath,
          flowPath: flowPath,
          pulseDot: pulseDot,
          length: 160
        });
      }
    }

    function updateCircuitGeometry() {
      if (!dashboard || !circuitSvg || !modules.length) return;
      ensureCircuitElements();

      var dashRect = dashboard.getBoundingClientRect();
      if (!dashRect.width || !dashRect.height) return;

      var w = dashRect.width;
      var h = dashRect.height;
      circuitSvg.setAttribute("viewBox", "0 0 " + w.toFixed(1) + " " + h.toFixed(1));

      var isMobile = window.innerWidth <= 640;
      var coreRect = nexusCore ? nexusCore.getBoundingClientRect() : null;
      var cx = coreRect && coreRect.width ? coreRect.left - dashRect.left + coreRect.width * 0.5 : w * 0.5;
      var cy = coreRect && coreRect.height ? coreRect.top - dashRect.top + coreRect.height * 0.5 : h * 0.5;

      for (var i = 0; i < modules.length; i++) {
        var link = circuitLinks[i];
        var mr = modules[i].getBoundingClientRect();
        var mx = mr.left - dashRect.left + mr.width * 0.5;
        var my = mr.top - dashRect.top + mr.height * 0.5;
        var dStr = "";

        if (isMobile) {
          var startY = Math.min(cy, mr.top - dashRect.top - 10);
          dStr = "M " + cx.toFixed(1) + " " + Math.max(8, startY).toFixed(1) +
            " L " + cx.toFixed(1) + " " + my.toFixed(1);
        } else {
          var dx = mx - cx;
          var dy = my - cy;
          var midX = cx + dx * 0.48;
          dStr =
            "M " + cx.toFixed(1) + " " + cy.toFixed(1) +
            " L " + midX.toFixed(1) + " " + cy.toFixed(1) +
            " L " + (midX + (dx >= 0 ? 16 : -16)).toFixed(1) + " " + (cy + (dy >= 0 ? 16 : -16)).toFixed(1) +
            " L " + mx.toFixed(1) + " " + my.toFixed(1);
        }

        link.basePath.setAttribute("d", dStr);
        link.flowPath.setAttribute("d", dStr);

        var len = typeof link.flowPath.getTotalLength === "function" ? link.flowPath.getTotalLength() : 160;
        link.length = len;
        link.flowPath.style.strokeDasharray = len.toFixed(1);
        if (section.dataset.nxActivated === "1" || reducedMotion) {
          link.flowPath.style.strokeDashoffset = "0";
        } else if (!section.dataset.nxAnimating) {
          link.flowPath.style.strokeDashoffset = len.toFixed(1);
        }
      }
    }

    updateCircuitGeometry();

    var resizeTimer = null;
    function scheduleGeometryRebuild() {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        updateCircuitGeometry();
        if (ScrollTrigger && typeof ScrollTrigger.refresh === "function") {
          ScrollTrigger.refresh();
        }
      }, 140);
    }

    window.addEventListener("resize", scheduleGeometryRebuild, { passive: true });
    if (typeof ResizeObserver === "function" && dashboard) {
      var ro = new ResizeObserver(scheduleGeometryRebuild);
      ro.observe(dashboard);
    }

    /* ── 3. Statistic Visualizations & Number Tickers ────────── */
    function animateStatisticVisuals(tl, startAt) {
      // Module 01: 24 Hours Chronometer + 0 -> 24 count-up
      var clockArc = document.getElementById("nx-clock-arc");
      var clockHand = document.getElementById("nx-clock-hand");
      if (clockArc) {
        var arcLen = typeof clockArc.getTotalLength === "function" ? clockArc.getTotalLength() : 138;
        gsap.set(clockArc, { strokeDasharray: arcLen, strokeDashoffset: arcLen });
        tl.to(clockArc, { strokeDashoffset: 0, duration: 0.9, ease: "power2.out" }, startAt);
      }
      if (clockHand) {
        gsap.set(clockHand, { transformOrigin: "50% 50%" });
        tl.fromTo(
          clockHand,
          { rotation: -90 },
          { rotation: 270, duration: 1.0, ease: "power2.out" },
          startAt
        );
      }
      if (statHoursEl) {
        var hObj = { val: 0 };
        tl.to(
          hObj,
          {
            val: 24,
            duration: 0.95,
            ease: "power2.out",
            onUpdate: function () {
              statHoursEl.textContent = String(Math.round(hObj.val));
            }
          },
          startAt
        );
      }

      // Module 02: 6+ Domains Neural Network + 0 -> 6+ count-up
      var netLinks = section.querySelectorAll(".nx-net-link");
      var netNodes = section.querySelectorAll(".nx-net-node");
      if (netLinks.length) {
        gsap.set(netLinks, { opacity: 0.15 });
        tl.to(netLinks, { opacity: 0.9, duration: 0.35, stagger: 0.05, ease: "power1.out" }, startAt + 0.08);
      }
      if (netNodes.length) {
        gsap.set(netNodes, { scale: 0.4, opacity: 0.3, transformOrigin: "50% 50%" });
        tl.to(netNodes, { scale: 1, opacity: 1, duration: 0.35, stagger: 0.06, ease: "back.out(1.8)" }, startAt + 0.1);
      }
      if (statDomainsEl) {
        var dObj = { val: 0 };
        tl.to(
          dObj,
          {
            val: 6,
            duration: 0.85,
            ease: "power2.out",
            onUpdate: function () {
              statDomainsEl.textContent = Math.round(dObj.val) + "+";
            }
          },
          startAt + 0.08
        );
      }

      // Module 03: ₹1.5L Energy Crystal + smooth ₹0.0L -> ₹1.5L count-up
      var crystalCore = document.getElementById("nx-crystal-core");
      var crystalAura = document.getElementById("nx-crystal-aura");
      if (crystalCore) {
        gsap.set(crystalCore, { scale: 0.72, opacity: 0.35, transformOrigin: "50% 50%" });
        tl.to(crystalCore, { scale: 1, opacity: 1, duration: 0.65, ease: "back.out(1.6)" }, startAt + 0.16);
      }
      if (crystalAura) {
        gsap.set(crystalAura, { scale: 0.5, opacity: 0, transformOrigin: "50% 50%" });
        tl.to(crystalAura, { scale: 1, opacity: 0.85, duration: 0.6, ease: "power2.out" }, startAt + 0.22);
      }
      if (statPrizeEl) {
        var pObj = { val: 0 };
        tl.to(
          pObj,
          {
            val: 1.5,
            duration: 0.95,
            ease: "power2.out",
            onUpdate: function () {
              statPrizeEl.textContent = "₹" + pObj.val.toFixed(1) + "L";
            }
          },
          startAt + 0.16
        );
      }

      // Module 04: 2–5 Members Progressive Squad Nodes
      var squadLinks = section.querySelectorAll(".nx-squad-link");
      var squadNodes = section.querySelectorAll(".nx-squad-node");
      if (squadLinks.length) {
        gsap.set(squadLinks, { opacity: 0.15 });
        tl.to(squadLinks, { opacity: 0.85, duration: 0.35, stagger: 0.07 }, startAt + 0.24);
      }
      if (squadNodes.length) {
        gsap.set(squadNodes, { scale: 0.35, opacity: 0.25, transformOrigin: "50% 50%" });
        tl.to(squadNodes, { scale: 1, opacity: 1, duration: 0.32, stagger: 0.08, ease: "back.out(1.8)" }, startAt + 0.24);
      }
      if (statMembersEl) {
        gsap.set(statMembersEl, { opacity: 0.2, y: 6 });
        tl.to(statMembersEl, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, startAt + 0.32);
      }
    }

    /* ── 4. Coordinated GSAP ScrollTrigger Choreography ──────── */
    function initScrollChoreography() {
      // Ensure accessible static values & active dossier states under reduced motion
      if (reducedMotion || !gsap || !ScrollTrigger) {
        section.dataset.nxActivated = "1";
        for (var i = 0; i < dossierItems.length; i++) dossierItems[i].classList.add("is-active");
        for (var j = 0; j < circuitLinks.length; j++) {
          circuitLinks[j].flowPath.style.strokeDashoffset = "0";
        }
        return;
      }

      // Split heading safely while preserving accessibility
      var split = null;
      var chars = [];
      if (SplitText && titleEl) {
        split = new SplitText(titleEl, {
          type: "chars,words",
          charsClass: "nx-char",
          aria: "auto"
        });
        chars = split.chars || [];
      }

      // Initial non-intrusive pre-entry states
      if (edgeLine) gsap.set(edgeLine, { scaleX: 0, opacity: 0.2 });
      if (cornerTL) gsap.set(cornerTL, { x: -12, y: -12, opacity: 0 });
      if (cornerTR) gsap.set(cornerTR, { x: 12, y: -12, opacity: 0 });
      if (exitPathway) gsap.set(exitPathway, { scaleY: 0, opacity: 0.2 });

      if (chars.length) gsap.set(chars, { y: 20, rotationX: -32, opacity: 0 });
      if (titleRule) gsap.set(titleRule, { scaleX: 0 });
      if (dossier) gsap.set(dossier, { x: -24, opacity: 0 });
      if (nexusCore) gsap.set(nexusCore, { scale: 0.45, opacity: 0.2 });
      if (modules.length) {
        gsap.set(modules, {
          opacity: 0,
          y: 26,
          rotationX: 8,
          rotationY: function (idx) { return idx % 2 === 0 ? -6 : 6; }
        });
      }

      // Master Assembly Timeline triggered smoothly on viewport entry
      var master = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true
        },
        onStart: function () {
          section.dataset.nxAnimating = "1";
          updateCircuitGeometry();
        },
        onComplete: function () {
          section.dataset.nxAnimating = "";
          section.dataset.nxActivated = "1";
          for (var doneIdx = 0; doneIdx < circuitLinks.length; doneIdx++) {
            circuitLinks[doneIdx].flowPath.style.strokeDashoffset = "0";
          }
        }
      });

      // Entry borders & corner markers
      if (edgeLine) master.to(edgeLine, { scaleX: 1, opacity: 1, duration: 0.55, ease: "power2.out" }, 0);
      if (cornerTL || cornerTR) {
        master.to([cornerTL, cornerTR], { x: 0, y: 0, opacity: 0.85, duration: 0.45, ease: "power2.out" }, 0.05);
      }

      // Heading holographic assembly + ghost trail + cyan scan sweep
      if (titleGhost) {
        master
          .to(titleGhost, { opacity: 0.65, x: 4, duration: 0.28, ease: "power2.out" }, 0.08)
          .to(titleGhost, { opacity: 0, x: 0, duration: 0.48, ease: "power2.inOut" }, 0.42);
      }
      if (chars.length) {
        master.to(
          chars,
          { y: 0, rotationX: 0, opacity: 1, duration: 0.52, stagger: 0.022, ease: "power3.out" },
          0.1
        );
      }
      if (titleScan) {
        master
          .set(titleScan, { opacity: 0.9, x: -60 }, 0.14)
          .to(titleScan, { x: 520, opacity: 0, duration: 0.72, ease: "power2.inOut" }, 0.16);
      }
      if (titleRule) {
        master.to(titleRule, { scaleX: 1, duration: 0.58, ease: "power2.out" }, 0.34);
      }

      // Mission Overview slides into place
      if (dossier) {
        master.to(dossier, { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.22);
      }

      // Central Core powers on -> Circuit paths draw -> Pulses fire -> 3D Cards align -> Visualizations reveal
      if (nexusCore) {
        master.to(nexusCore, { scale: 1, opacity: 1, duration: 0.42, ease: "back.out(1.7)" }, 0.32);
      }

      for (var c = 0; c < circuitLinks.length; c++) {
        (function (link, idx) {
          var tAt = 0.42 + idx * 0.07;
          master.to(
            link.flowPath,
            { strokeDashoffset: 0, duration: 0.52, ease: "power2.inOut" },
            tAt
          );

          // Travel pulse dot along the computed circuit path
          var pState = { p: 0 };
          master.to(
            pState,
            {
              p: 1,
              duration: 0.48,
              ease: "power1.inOut",
              onStart: function () {
                link.pulseDot.style.opacity = "0.95";
              },
              onUpdate: function () {
                if (typeof link.flowPath.getPointAtLength === "function") {
                  var pt = link.flowPath.getPointAtLength(link.length * pState.p);
                  link.pulseDot.setAttribute("cx", pt.x.toFixed(1));
                  link.pulseDot.setAttribute("cy", pt.y.toFixed(1));
                }
              },
              onComplete: function () {
                link.pulseDot.style.opacity = "0";
              }
            },
            tAt + 0.06
          );
        })(circuitLinks[c], c);
      }

      // 3D Module cards emerge & align cleanly
      if (modules.length) {
        master.to(
          modules,
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            duration: 0.62,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform"
          },
          0.48
        );
      }

      // Trigger all 4 unique stat visualizations + count-ups
      animateStatisticVisuals(master, 0.58);

      // Scroll-linked Mission Overview vertical energy pathway & node activation
      if (dossierBeam && dossierItems.length) {
        gsap.set(dossierBeam, { scaleY: 0.14 });
        dossierItems[0].classList.add("is-active");

        ScrollTrigger.create({
          trigger: dossier,
          start: "top 74%",
          end: "bottom 56%",
          scrub: 0.35,
          onUpdate: function (self) {
            var p = self.progress;
            gsap.set(dossierBeam, { scaleY: Math.max(0.14, p) });
            dossierItems[0].classList.toggle("is-active", p >= 0.02);
            if (dossierItems[1]) dossierItems[1].classList.toggle("is-active", p >= 0.34);
            if (dossierItems[2]) dossierItems[2].classList.toggle("is-active", p >= 0.68);
          }
        });
      }

      // Exit directional pathway towards #highlights
      if (exitPathway) {
        gsap.to(exitPathway, {
          scaleY: 1,
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "bottom 88%",
            end: "bottom 65%",
            scrub: true
          }
        });
      }
    }

    initScrollChoreography();

    /* ── 5. Shared Cursor-Reactive Lighting, Tilt & Circuit Pulse ─ */
    if (!reducedMotion && isFinePointer && dashboard) {
      var pointerRaf = 0;
      var clientX = 0;
      var clientY = 0;
      var insideSection = false;
      var hoveredIdx = -1;

      var updateCursorEffects = function () {
        pointerRaf = 0;
        if (!insideSection) return;

        var secRect = section.getBoundingClientRect();
        section.style.setProperty("--nx-gx", (clientX - secRect.left).toFixed(1) + "px");
        section.style.setProperty("--nx-gy", (clientY - secRect.top).toFixed(1) + "px");
        section.style.setProperty("--nx-bg-active", "1");

        var nextHovered = -1;
        for (var i = 0; i < modules.length; i++) {
          var card = modules[i];
          var r = card.getBoundingClientRect();
          var lx = clientX - r.left;
          var ly = clientY - r.top;

          card.style.setProperty("--nx-cx", lx.toFixed(1) + "px");
          card.style.setProperty("--nx-cy", ly.toFixed(1) + "px");

          var cx = r.left + r.width * 0.5;
          var cy = r.top + r.height * 0.5;
          var dist = Math.hypot(clientX - cx, clientY - cy);
          var prox = Math.max(0, 1 - dist / 280);
          card.style.setProperty("--nx-border-op", prox.toFixed(3));

          var isOver =
            clientX >= r.left &&
            clientX <= r.right &&
            clientY >= r.top &&
            clientY <= r.bottom;

          if (isOver) {
            nextHovered = i;
            var nx = (lx / r.width - 0.5) * 2;
            var ny = (ly / r.height - 0.5) * 2;
            card.style.setProperty("--nx-spot", "1");
            card.style.setProperty("--nx-rx", (-ny * 5.2).toFixed(2) + "deg");
            card.style.setProperty("--nx-ry", (nx * 5.2).toFixed(2) + "deg");
            card.style.setProperty("--nx-px", (nx * 5).toFixed(2) + "px");
            card.style.setProperty("--nx-py", (ny * 4).toFixed(2) + "px");
          } else {
            card.style.setProperty("--nx-spot", "0");
            card.style.setProperty("--nx-rx", "0deg");
            card.style.setProperty("--nx-ry", "0deg");
            card.style.setProperty("--nx-px", "0px");
            card.style.setProperty("--nx-py", "0px");
          }
        }

        if (nextHovered !== hoveredIdx) {
          hoveredIdx = nextHovered;
          for (var j = 0; j < circuitLinks.length; j++) {
            circuitLinks[j].flowPath.classList.toggle("is-boosted", j === hoveredIdx);
          }
          if (nexusCore) nexusCore.classList.toggle("is-pulsing", hoveredIdx !== -1);
        }
      };

      section.addEventListener(
        "pointermove",
        function (ev) {
          if (ev.pointerType && ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;
          insideSection = true;
          clientX = ev.clientX;
          clientY = ev.clientY;
          if (!pointerRaf) pointerRaf = window.requestAnimationFrame(updateCursorEffects);
        },
        { passive: true }
      );

      section.addEventListener("pointerleave", function () {
        insideSection = false;
        hoveredIdx = -1;
        section.style.setProperty("--nx-bg-active", "0");
        for (var i = 0; i < modules.length; i++) {
          var card = modules[i];
          card.style.setProperty("--nx-spot", "0");
          card.style.setProperty("--nx-border-op", "0");
          card.style.setProperty("--nx-rx", "0deg");
          card.style.setProperty("--nx-ry", "0deg");
          card.style.setProperty("--nx-px", "0px");
          card.style.setProperty("--nx-py", "0px");
        }
        for (var j = 0; j < circuitLinks.length; j++) {
          circuitLinks[j].flowPath.classList.remove("is-boosted");
        }
        if (nexusCore) nexusCore.classList.remove("is-pulsing");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootNexus);
  } else {
    bootNexus();
  }
})();
