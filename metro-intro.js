/**
 * ============================================================
 *  MINDHACK 2.0 — REFINED CINEMATIC OPENING (~3.5s)
 *  0.0–0.7s : Darkness + purple particles + rapid railway ignition
 *  0.7–1.8s : Metro enters + purple energy trail forms METROVERSE
 *  1.8–2.7s : Astronaut logo + purple glow + MINDHACK 2.0
 *  2.7–3.5s : Smooth purple light dissolve into homepage
 * ============================================================
 */
(function () {
  "use strict";

  const TOTAL_DURATION_MS = 3500;
  const TRAIN_START_MS = 680;
  const TRAIN_END_MS = 1850;

  function bootMetroIntro() {
    const overlay = document.getElementById("metro-intro");
    if (!overlay) {
      document.documentElement.classList.remove("mi-intro-active");
      return;
    }

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      finishImmediately();
      return;
    }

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

    /* ── Optional Web Audio Synth (3.5s duration) ──────────── */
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
        master.gain.exponentialRampToValueAtTime(0.16, now + 0.45);
        master.gain.exponentialRampToValueAtTime(0.001, now + 3.4);
        master.connect(audioCtx.destination);

        const drone = audioCtx.createOscillator();
        drone.type = "sawtooth";
        drone.frequency.setValueAtTime(55, now);
        drone.frequency.exponentialRampToValueAtTime(84, now + 1.4);
        drone.frequency.exponentialRampToValueAtTime(48, now + 3.3);

        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(160, now);
        filter.frequency.exponentialRampToValueAtTime(980, now + 1.35);
        filter.frequency.exponentialRampToValueAtTime(240, now + 3.3);

        drone.connect(filter);
        filter.connect(master);
        drone.start(now);
        drone.stop(now + 3.45);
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

    /* ── Pure Purple / Magenta / Lavender Particles & Sparks ─ */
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

      const count = width < 768 ? 24 : 52;
      if (particles.length !== count) {
        particles.length = 0;
        for (let i = 0; i < count; i++) {
          const depth = Math.random();
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 0.8 + depth * 1.8,
            vy: -(12 + depth * 26),
            vx: (Math.random() - 0.5) * 6,
            alpha: 0.2 + depth * 0.48,
            lavender: Math.random() < 0.28,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    }

    function emitSparks(x, y, count) {
      for (let i = 0; i < count; i++) {
        if (sparks.length > 80) break;
        sparks.push({
          x: x + (Math.random() - 0.5) * 20,
          y: y + (Math.random() - 0.5) * 16,
          vx: -(70 + Math.random() * 170),
          vy: (Math.random() - 0.5) * 52,
          life: 0,
          maxLife: 0.35 + Math.random() * 0.35,
          r: 1.2 + Math.random() * 2.1,
          bright: Math.random() < 0.45,
        });
      }
    }

    function drawCanvas(dt) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += dt * 1.6;
        p.x += (p.vx + Math.sin(p.phase) * 5) * dt;
        p.y += p.vy * dt;
        if (p.y < -12) p.y = height + 10;
        if (p.x < -12) p.x = width + 10;
        else if (p.x > width + 12) p.x = -10;

        const a = p.alpha * (0.7 + 0.3 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.lavender
          ? `rgba(216, 203, 255, ${a.toFixed(2)})`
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
        ctx.fillStyle = s.bright
          ? `rgba(248, 245, 255, ${(t * 0.85).toFixed(2)})`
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

    function finishImmediately() {
      if (finished) return;
      finished = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onViewportResize);
      window.removeEventListener("keydown", onKeyDown);
      overlay.classList.add("mi-exiting");
      document.documentElement.classList.remove("mi-intro-active");
      syncLenisLock(false);
      if (audioCtx && audioCtx.state === "running") {
        audioCtx.suspend().catch(() => {});
      }
      window.MINDHACK_SCROLL && window.MINDHACK_SCROLL.refresh();
      setTimeout(() => {
        overlay.hidden = true;
      }, 820);
    }

    function onKeyDown(e) {
      if (e.key === "Escape") finishImmediately();
    }
    window.addEventListener("keydown", onKeyDown);

    if (skipBtn) {
      skipBtn.addEventListener("click", finishImmediately);
    }

    const failsafeTimer = setTimeout(finishImmediately, TOTAL_DURATION_MS + 900);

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

      // 4 crisp phases totaling ~3.5s
      if (elapsed < 700) setScene(1);       // 0.0 - 0.7s: Darkness + particles + railway lights
      else if (elapsed < 1850) setScene(2); // 0.7 - 1.85s: Metro enters + forms METROVERSE
      else if (elapsed < 2700) setScene(3); // 1.85 - 2.7s: Astronaut + purple glow + MINDHACK 2.0
      else setScene(4);                     // 2.7 - 3.5s: Smooth purple light dissolve

      // 0.0–0.65s: Ignite railway beam & sequential lights rapidly
      if (railTrack && elapsed >= 100) {
        railTrack.classList.add("mi-rail-lit");
      }
      for (let i = 0; i < railNodes.length; i++) {
        const trigger = 120 + i * 42;
        if (elapsed >= trigger && !railNodes[i].classList.contains("is-on")) {
          railNodes[i].classList.add("is-on");
        }
      }

      // 0.68–1.85s: Metro train glide + quick title formation
      if (trainEl) {
        if (elapsed >= TRAIN_START_MS && elapsed <= TRAIN_END_MS) {
          const rawP = (elapsed - TRAIN_START_MS) / (TRAIN_END_MS - TRAIN_START_MS);
          const ease = rawP < 0.5
            ? 2 * rawP * rawP
            : 1 - Math.pow(-2 * rawP + 2, 2) / 2;

          const trainW = trainEl.offsetWidth || 480;
          const startX = -trainW - 180;
          const endX = width + 360;
          const trainLeft = startX + (endX - startX) * ease;
          const trainTailX = trainLeft + 18;

          trainEl.style.opacity = "1";
          trainEl.style.transform = `translate3d(${trainLeft.toFixed(1)}px, -50%, 0)`;

          if (energyTrailEl) {
            const trailScale = Math.max(0, Math.min(1, trainTailX / Math.max(1, width)));
            energyTrailEl.style.opacity = String(Math.sin(Math.min(1, rawP) * Math.PI) * 0.95);
            energyTrailEl.style.transform = `translateY(-50%) scaleX(${trailScale.toFixed(4)})`;
          }

          if (trainTailX > -40 && trainTailX < width + 40) {
            emitSparks(trainTailX, railCenterY, 2);
          }

          const wakeFrontX = trainLeft + trainW * 0.45;
          for (let i = 0; i < letterOffsets.length; i++) {
            const entry = letterOffsets[i];
            if (!entry.formed && wakeFrontX >= entry.centerX) {
              entry.formed = true;
              entry.el.classList.add("is-formed");
              emitSparks(entry.centerX, height * 0.48, 4);
            }
          }
        } else if (elapsed > TRAIN_END_MS) {
          trainEl.style.opacity = "0";
          if (energyTrailEl) energyTrailEl.style.opacity = "0";
          for (let i = 0; i < letterOffsets.length; i++) {
            if (!letterOffsets[i].formed) {
              letterOffsets[i].formed = true;
              letterOffsets[i].el.classList.add("is-formed");
            }
          }
        }
      }

      drawCanvas(dt);

      if (elapsed >= TOTAL_DURATION_MS) {
        clearTimeout(failsafeTimer);
        finishImmediately();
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
