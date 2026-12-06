/**
 * ============================================================
 *  MINDHACK 2.0 — CINEMATIC OPENING ANIMATION
 *  "THE METRO ARRIVAL — THE METROVERSE REVEAL"
 *  6–7.2s coordinated sequence with WebGL/Canvas particles,
 *  sequential railway ignition, metro train title formation,
 *  three-logo reveal, dimensional portal & Skip Intro.
 * ============================================================
 */
(function () {
  "use strict";

  const TOTAL_DURATION_MS = 7200;
  const TRAIN_START_MS = 950;
  const TRAIN_END_MS = 3350;
  const INTRO_SEEN_KEY = "mh_metro_intro_seen";

  function markIntroSeen() {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch (_) {}
  }

  function shouldSkipIntro() {
    if (document.documentElement.classList.contains("mi-intro-skip")) return true;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return true;

    const navEntry =
      window.performance &&
      window.performance.getEntriesByType &&
      window.performance.getEntriesByType("navigation")[0];
    const navType = navEntry ? navEntry.type : "";
    const isBackForward =
      navType === "back_forward" ||
      (window.performance &&
        window.performance.navigation &&
        window.performance.navigation.type === 2);
    if (isBackForward) return true;

    try {
      if (sessionStorage.getItem(INTRO_SEEN_KEY) === "1" && navType !== "reload") {
        return true;
      }
    } catch (_) {}

    return false;
  }

  function bootMetroIntro() {
    const overlay = document.getElementById("metro-intro");
    function emitIntroComplete(skipped) {
      window.__MH_INTRO_STATE__ = { completed: true, skipped: !!skipped };
      try {
        window.dispatchEvent(
          new CustomEvent("mindhack:intro-complete", { detail: { skipped: !!skipped } })
        );
      } catch (_) {}
    }

    if (!overlay) {
      document.documentElement.classList.remove("mi-intro-active");
      emitIntroComplete(true);
      return;
    }

    function hideOverlayImmediately() {
      overlay.hidden = true;
      overlay.classList.add("mi-exiting");
      document.documentElement.classList.remove("mi-intro-active");
      document.documentElement.classList.add("mi-intro-skip");
      const lenis = window.MINDHACK_SCROLL && window.MINDHACK_SCROLL.lenis;
      if (lenis) lenis.start();
      window.MINDHACK_SCROLL && window.MINDHACK_SCROLL.refresh();
      emitIntroComplete(true);
    }

    if (shouldSkipIntro()) {
      markIntroSeen();
      hideOverlayImmediately();
      return;
    }

    markIntroSeen();

    const canvas = document.getElementById("mi-canvas");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const railTrack = document.getElementById("mi-rail-track");
    const railNodes = Array.from(overlay.querySelectorAll(".mi-rail-node"));
    const trainEl = document.getElementById("mi-train-runner");
    const energyTrailEl = document.getElementById("mi-energy-trail");
    const letters = Array.from(overlay.querySelectorAll(".mi-letter"));
    const skipBtn = document.getElementById("mi-skip-btn");
    const soundBtn = document.getElementById("mi-sound-btn");
    const soundLabel = document.getElementById("mi-sound-label");

    let rafId = null;
    let finished = false;
    let startTime = 0;
    let lastTime = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lenisLocked = false;

    // Pause Lenis while the intro covers the screen
    const syncLenisLock = (locked) => {
      const lenis = window.MINDHACK_SCROLL && window.MINDHACK_SCROLL.lenis;
      if (lenis) {
        if (locked) {
          lenis.stop();
          lenisLocked = true;
        } else {
          lenis.start();
          lenisLocked = false;
        }
      }
    };
    syncLenisLock(true);

    /* ── Synthesized Web Audio Futuristic Metro Sound ───────── */
    let audioCtx = null;
    let soundEnabled = false;
    let audioStarted = false;

    function startSynthAudio() {
      if (audioStarted || !soundEnabled) return;
      try {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        audioCtx = audioCtx || new AudioCtor();
        if (audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
        audioStarted = true;

        const now = audioCtx.currentTime;
        const master = audioCtx.createGain();
        master.gain.setValueAtTime(0.001, now);
        master.gain.exponentialRampToValueAtTime(0.18, now + 0.8);
        master.gain.exponentialRampToValueAtTime(0.001, now + 6.8);
        master.connect(audioCtx.destination);

        // Deep distant metro sub-bass drone
        const drone = audioCtx.createOscillator();
        drone.type = "sawtooth";
        drone.frequency.setValueAtTime(52, now);
        drone.frequency.exponentialRampToValueAtTime(76, now + 2.2);
        drone.frequency.exponentialRampToValueAtTime(46, now + 5.0);

        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(140, now);
        filter.frequency.exponentialRampToValueAtTime(920, now + 2.1);
        filter.frequency.exponentialRampToValueAtTime(220, now + 4.4);
        filter.frequency.exponentialRampToValueAtTime(1400, now + 6.1);

        drone.connect(filter);
        filter.connect(master);
        drone.start(now);
        drone.stop(now + 6.9);

        // High ethereal portal shimmer chord (Scene 4-6)
        [220, 329.63, 440].forEach((freq, idx) => {
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + 3.0);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.setValueAtTime(0.0001, now + 2.9);
          g.gain.exponentialRampToValueAtTime(0.035 / (idx + 1), now + 4.5);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 6.8);
          osc.connect(g);
          g.connect(audioCtx.destination);
          osc.start(now + 2.9);
          osc.stop(now + 6.9);
        });
      } catch (_) {
        // Ignore blocked audio gracefully
      }
    }

    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        if (soundLabel) soundLabel.textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";
        soundBtn.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
        if (soundEnabled) startSynthAudio();
        else if (audioCtx && audioCtx.state === "running") {
          audioCtx.suspend().catch(() => {});
        }
      });
    }

    /* ── Canvas Floating Motes + Train Energy Sparks ───────── */
    const particles = [];
    const sparks = [];

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 28 : 60;
      if (particles.length !== count) {
        particles.length = 0;
        for (let i = 0; i < count; i++) {
          const depth = Math.random();
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 0.8 + depth * 1.9,
            vy: -(10 + depth * 26),
            vx: (Math.random() - 0.5) * 6,
            alpha: 0.18 + depth * 0.5,
            cyan: Math.random() < 0.22,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    }

    function emitSparks(x, y, count) {
      for (let i = 0; i < count; i++) {
        if (sparks.length > 90) break;
        sparks.push({
          x: x + (Math.random() - 0.5) * 24,
          y: y + (Math.random() - 0.5) * 18,
          vx: -(60 + Math.random() * 160),
          vy: (Math.random() - 0.5) * 58,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.45,
          r: 1.2 + Math.random() * 2.2,
          cyan: Math.random() < 0.52,
        });
      }
    }

    function drawCanvas(dt, elapsed) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += dt * 1.5;
        p.x += (p.vx + Math.sin(p.phase) * 5) * dt;
        p.y += p.vy * dt;
        if (p.y < -12) p.y = height + 10;
        if (p.x < -12) p.x = width + 10;
        else if (p.x > width + 12) p.x = -10;

        const a = p.alpha * (0.7 + 0.3 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.cyan
          ? `rgba(22, 200, 255, ${a.toFixed(2)})`
          : `rgba(168, 85, 247, ${a.toFixed(2)})`;
        ctx.fill();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const t = 1 - s.life / s.maxLife;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * t, 0, Math.PI * 2);
        ctx.fillStyle = s.cyan
          ? `rgba(22, 200, 255, ${(t * 0.9).toFixed(2)})`
          : `rgba(217, 70, 239, ${(t * 0.9).toFixed(2)})`;
        ctx.fill();
      }
    }

    /* ── Pre-compute letter X triggers & lock train to rail Y ─ */
    let letterOffsets = [];
    let railCenterY = height * 0.54;

    function syncLayoutMetrics() {
      if (railTrack && trainEl) {
        const rr = railTrack.getBoundingClientRect();
        if (rr.height > 0) {
          railCenterY = rr.top + rr.height * 0.5;
          // Align train underbody hover strip slightly above the glowing rail beam
          trainEl.style.top = `${(railCenterY - 12).toFixed(1)}px`;
        }
      }
      letterOffsets = letters.map((el) => {
        const r = el.getBoundingClientRect();
        return {
          el,
          centerX: r.left + r.width * 0.5,
          formed: el.classList.contains("is-formed"),
        };
      });
    }

    function onViewportResize() {
      resizeCanvas();
      syncLayoutMetrics();
    }

    resizeCanvas();
    syncLayoutMetrics();
    window.addEventListener("resize", onViewportResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncLayoutMetrics);
    }

    let currentScene = 0;
    function setScene(n) {
      if (currentScene !== n) {
        currentScene = n;
        overlay.setAttribute("data-scene", String(n));
      }
    }

    function finishImmediately(wasSkipped) {
      if (finished) return;
      finished = true;
      markIntroSeen();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onViewportResize);
      window.removeEventListener("keydown", onKeyDown);
      overlay.removeEventListener("click", onOverlayClick);
      overlay.classList.add("mi-exiting");
      document.documentElement.classList.remove("mi-intro-active");
      syncLenisLock(false);
      if (audioCtx && audioCtx.state === "running") {
        audioCtx.suspend().catch(() => {});
      }
      window.MINDHACK_SCROLL && window.MINDHACK_SCROLL.refresh();
      setTimeout(() => {
        overlay.hidden = true;
        document.documentElement.classList.add("mi-intro-skip");
        emitIntroComplete(!!wasSkipped);
      }, 650);
    }

    // If restored from browser bfcache (Back/Forward), ensure intro stays hidden
    window.addEventListener("pageshow", (e) => {
      if (e.persisted) {
        finished = true;
        if (rafId) cancelAnimationFrame(rafId);
        clearTimeout(failsafeTimer);
        if (audioCtx && audioCtx.state === "running") {
          audioCtx.suspend().catch(() => {});
        }
        hideOverlayImmediately();
      }
    });

    function onKeyDown(e) {
      if (e.key === "Escape") finishImmediately(true);
    }
    window.addEventListener("keydown", onKeyDown);

    function onOverlayClick(e) {
      if (soundBtn && soundBtn.contains(e.target)) return;
      finishImmediately(true);
    }
    overlay.addEventListener("click", onOverlayClick);

    if (skipBtn) {
      skipBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        finishImmediately(true);
      });
    }

    // Fail-safe ceiling so homepage can never remain covered
    const failsafeTimer = setTimeout(() => finishImmediately(false), TOTAL_DURATION_MS + 1400);

    function tick(now) {
      if (finished) return;
      if (!lenisLocked) syncLenisLock(true);
      if (!startTime) {
        startTime = now;
        lastTime = now;
        syncLayoutMetrics();
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now - startTime;

      // Scene transitions
      if (elapsed < 1000) setScene(1);
      else if (elapsed < 1650) setScene(2);
      else if (elapsed < 3150) setScene(3);
      else if (elapsed < 4550) setScene(4);
      else if (elapsed < 5950) setScene(5);
      else setScene(6);

      // Scene 1: Ignite railway beam & sequential nodes (220ms -> 980ms)
      if (railTrack && elapsed >= 180) {
        railTrack.classList.add("mi-rail-lit");
      }
      for (let i = 0; i < railNodes.length; i++) {
        const trigger = 240 + i * 58;
        if (elapsed >= trigger && !railNodes[i].classList.contains("is-on")) {
          railNodes[i].classList.add("is-on");
        }
      }

      // Scene 2 & 3: Metro train glide + letter formation
      if (trainEl) {
        if (elapsed >= TRAIN_START_MS && elapsed <= TRAIN_END_MS) {
          const rawP = (elapsed - TRAIN_START_MS) / (TRAIN_END_MS - TRAIN_START_MS);
          // Smooth cinematic ease-in-out curve
          const ease = rawP < 0.5
            ? 2 * rawP * rawP
            : 1 - Math.pow(-2 * rawP + 2, 2) / 2;

          const trainW = trainEl.offsetWidth || 480;
          const startX = -trainW - 220;
          const endX = width + 420;
          const trainLeft = startX + (endX - startX) * ease;
          const trainTailX = trainLeft + 18; // rear edge where energy trail emanates

          trainEl.style.opacity = "1";
          trainEl.style.transform = `translate3d(${trainLeft.toFixed(1)}px, -50%, 0)`;

          // Flowing energy trail along the rail behind the train
          if (energyTrailEl) {
            const trailScale = Math.max(0, Math.min(1, trainTailX / Math.max(1, width)));
            energyTrailEl.style.opacity = String(Math.sin(Math.min(1, rawP) * Math.PI) * 0.95);
            energyTrailEl.style.transform = `translateY(-50%) scaleX(${trailScale.toFixed(4)})`;
          }

          // Emit glowing plasma sparks from train tail
          if (trainTailX > -40 && trainTailX < width + 40) {
            emitSparks(trainTailX, railCenterY, 2);
          }

          // Sequentially form each METROVERSE letter as the train's wake crosses it
          const wakeFrontX = trainLeft + trainW * 0.45;
          for (let i = 0; i < letterOffsets.length; i++) {
            const entry = letterOffsets[i];
            if (!entry.formed && wakeFrontX >= entry.centerX) {
              entry.formed = true;
              entry.el.classList.add("is-formed", "is-glitch");
              emitSparks(entry.centerX, height * 0.48, 5);
            }
          }
        } else if (elapsed > TRAIN_END_MS) {
          trainEl.style.opacity = "0";
          if (energyTrailEl) energyTrailEl.style.opacity = "0";
          // Ensure all letters formed
          for (let i = 0; i < letterOffsets.length; i++) {
            if (!letterOffsets[i].formed) {
              letterOffsets[i].formed = true;
              letterOffsets[i].el.classList.add("is-formed");
            }
          }
        }
      }

      drawCanvas(dt, elapsed);

      if (elapsed >= TOTAL_DURATION_MS) {
        clearTimeout(failsafeTimer);
        finishImmediately(false);
        return;
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootMetroIntro);
  } else {
    bootMetroIntro();
  }
})();
