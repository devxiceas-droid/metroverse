/**
 * ============================================================
 *  MIND BOT 2.0 — METRO SCOUT ("Guide")
 *  GSAP 3.15 Animation Engine (Layers, MorphSVG, MotionPath,
 *  quickTo Cursor Tracking & Holographic Projection)
 * ============================================================
 */
(function (global) {
  "use strict";

  function createAnimator(deps) {
    var gsap = global.gsap;
    var rig = deps.rig;
    var eyeShapes = global.MindBotRig ? global.MindBotRig.EYE_SHAPES : {};
    var projectionRefs = deps.projectionRefs || {};
    var reducedMotion = !!deps.reducedMotion;

    if (gsap) {
      if (global.MotionPathPlugin) gsap.registerPlugin(global.MotionPathPlugin);
      if (global.MorphSVGPlugin) gsap.registerPlugin(global.MorphSVGPlugin);
    }

    var ambientTl = null;
    var waveTl = null;
    var actionTl = null;
    var entranceTl = null;
    var projectionTl = null;
    var thinkPulseTween = null;
    var currentExpr = "neutral";

    /* ── QuickTo Cursor Tracking (3-stage secondary motion) ──── */
    var qtEyeLX = null, qtEyeLY = null;
    var qtEyeRX = null, qtEyeRY = null;
    var qtHeadRot = null, qtHeadX = null, qtHeadY = null;
    var qtBodyRot = null;

    if (gsap && !reducedMotion && rig.eyeTrackL && rig.headTrack && rig.bodyMotion) {
      gsap.set(rig.headTrack, { transformOrigin: "50% 50%" });
      gsap.set(rig.headPose, { transformOrigin: "50% 50%" });
      gsap.set([rig.armL, rig.armR, rig.forearmL, rig.forearmR], { transformOrigin: "50% 50%" });
      gsap.set(rig.bodyMotion, { svgOrigin: "72 98" });

      qtEyeLX = gsap.quickTo(rig.eyeTrackL, "x", { duration: 0.13, ease: "power3.out" });
      qtEyeLY = gsap.quickTo(rig.eyeTrackL, "y", { duration: 0.13, ease: "power3.out" });
      qtEyeRX = gsap.quickTo(rig.eyeTrackR, "x", { duration: 0.13, ease: "power3.out" });
      qtEyeRY = gsap.quickTo(rig.eyeTrackR, "y", { duration: 0.13, ease: "power3.out" });

      qtHeadRot = gsap.quickTo(rig.headTrack, "rotation", { duration: 0.28, ease: "power2.out" });
      qtHeadX = gsap.quickTo(rig.headTrack, "x", { duration: 0.28, ease: "power2.out" });
      qtHeadY = gsap.quickTo(rig.headTrack, "y", { duration: 0.28, ease: "power2.out" });

      qtBodyRot = gsap.quickTo(rig.bodyMotion, "rotation", { duration: 0.46, ease: "power2.out" });
    }

    function setCursorLook(nx, ny) {
      if (reducedMotion || !qtEyeLX) return;
      var ex = Math.max(-1, Math.min(1, nx)) * 3.8;
      var ey = Math.max(-1, Math.min(1, ny)) * 2.5;
      var hr = Math.max(-1, Math.min(1, nx)) * 7.2;
      var hx = Math.max(-1, Math.min(1, nx)) * 2.2;
      var hy = Math.max(-1, Math.min(1, ny)) * 1.4;
      var br = Math.max(-1, Math.min(1, nx)) * 2.6;

      qtEyeLX(ex);
      qtEyeLY(ey);
      qtEyeRX(ex);
      qtEyeRY(ey);
      qtHeadRot(hr);
      qtHeadX(hx);
      qtHeadY(hy);
      qtBodyRot(br);
    }

    function resetCursorLook() {
      setCursorLook(0, 0);
    }

    /* ── Ambient Levitation & Docking Platform Loop ──────────── */
    function startAmbient() {
      if (reducedMotion || !gsap || ambientTl) return;

      ambientTl = gsap.timeline({ repeat: -1 });
      // Gentle synchronized float & thruster breath
      ambientTl.to(
        rig.bodyMotion,
        { y: -4.2, duration: 1.9, ease: "sine.inOut", yoyo: true, repeat: 1 },
        0
      );
      ambientTl.to(
        rig.groundShadow,
        { scaleX: 0.88, opacity: 0.62, transformOrigin: "50% 50%", duration: 1.9, ease: "sine.inOut", yoyo: true, repeat: 1 },
        0
      );
      ambientTl.to(
        [rig.exhaustL, rig.exhaustR],
        { scaleY: 1.12, opacity: 0.96, transformOrigin: "50% 0%", duration: 0.48, ease: "sine.inOut", yoyo: true, repeat: 7 },
        0
      );
      ambientTl.to(
        rig.reactorRing,
        { rotation: "+=360", transformOrigin: "50% 50%", duration: 3.8, ease: "none" },
        0
      );
      ambientTl.to(
        rig.platRingOuter,
        { strokeDashoffset: -38, duration: 3.8, ease: "none" },
        0
      );
      ambientTl.to(
        rig.platRingMid,
        { strokeDashoffset: 30, duration: 3.8, ease: "none" },
        0
      );
    }

    function pauseAmbient() {
      if (ambientTl) ambientTl.pause();
      if (waveTl) waveTl.pause();
      if (actionTl) actionTl.pause();
    }

    function resumeAmbient() {
      if (reducedMotion) return;
      if (ambientTl) ambientTl.resume();
      if (waveTl) waveTl.resume();
    }

    /* ── OLED Facial Expression Engine (MorphSVG) ────────────── */
    function setExpression(name) {
      var targetName = eyeShapes[name] ? name : "neutral";
      var cfg = eyeShapes[targetName];
      currentExpr = targetName;
      if (rig.btn) rig.btn.setAttribute("data-expression", targetName);

      if (thinkPulseTween) {
        thinkPulseTween.kill();
        thinkPulseTween = null;
      }

      if (!gsap || reducedMotion) {
        if (rig.eyePathL && cfg) rig.eyePathL.setAttribute("d", cfg.l);
        if (rig.eyePathR && cfg) rig.eyePathR.setAttribute("d", cfg.r);
        if (rig.eyePathL && cfg) rig.eyePathL.setAttribute("fill", cfg.color);
        if (rig.eyePathR && cfg) rig.eyePathR.setAttribute("fill", cfg.color);
        if (rig.eyePupilL) rig.eyePupilL.style.opacity = cfg.pupilScale ? "0.9" : "0";
        if (rig.eyePupilR) rig.eyePupilR.style.opacity = cfg.pupilScale ? "0.9" : "0";
        return;
      }

      var dur = 0.24;
      var hasMorph = !!(global.MorphSVGPlugin && gsap.plugins && gsap.plugins.morphSVG);

      if (hasMorph && rig.eyePathL && rig.eyePathR) {
        gsap.to(rig.eyePathL, {
          morphSVG: cfg.l,
          fill: cfg.color,
          duration: dur,
          ease: "power2.out",
          overwrite: "auto"
        });
        gsap.to(rig.eyePathR, {
          morphSVG: cfg.r,
          fill: cfg.color,
          duration: dur,
          ease: "power2.out",
          overwrite: "auto"
        });
      } else if (rig.eyePathL && rig.eyePathR) {
        rig.eyePathL.setAttribute("d", cfg.l);
        rig.eyePathR.setAttribute("d", cfg.r);
        gsap.to([rig.eyePathL, rig.eyePathR], { fill: cfg.color, duration: dur, overwrite: "auto" });
      }

      gsap.to([rig.eyeAuraL, rig.eyeAuraR], {
        opacity: cfg.glowOpacity,
        duration: dur,
        overwrite: "auto"
      });

      gsap.to([rig.eyePupilL, rig.eyePupilR], {
        scale: cfg.pupilScale,
        opacity: cfg.pupilScale > 0 ? 0.92 : 0,
        transformOrigin: "50% 50%",
        duration: 0.18,
        overwrite: "auto"
      });

      // Subtle head & reactor character accents per expression
      var headRot = 0;
      var headY = 0;
      if (targetName === "curious") headRot = -6;
      else if (targetName === "confused") headRot = 8;
      else if (targetName === "sleepy") {
        headRot = 3;
        headY = 2.2;
      }

      if (rig.headPose) {
        gsap.to(rig.headPose, {
          rotation: headRot,
          y: headY,
          transformOrigin: "50% 50%",
          duration: 0.28,
          ease: "power2.out",
          overwrite: "auto"
        });
      }

      if (targetName === "thinking") {
        thinkPulseTween = gsap.to([rig.eyePathL, rig.eyePathR, rig.beacon], {
          opacity: 0.52,
          duration: 0.55,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut"
        });
      } else {
        gsap.set([rig.eyePathL, rig.eyePathR, rig.beacon], { opacity: 1 });
      }

      if (targetName === "success") {
        gsap.to(rig.reactorCore, { fill: "#34f5c5", scale: 1.2, transformOrigin: "50% 50%", duration: 0.25 });
      } else {
        gsap.to(rig.reactorCore, { fill: "url(#ms-reactor-core)", scale: 1, transformOrigin: "50% 50%", duration: 0.28 });
      }
    }

    function blink(doubleBlink) {
      if (reducedMotion || !gsap || !rig.eyeBlinkL) return;
      if (currentExpr === "happy" || currentExpr === "success" || currentExpr === "sleepy") return;

      var tl = gsap.timeline();
      tl.to([rig.eyeBlinkL, rig.eyeBlinkR], {
        scaleY: 0.08,
        transformOrigin: "0 0",
        duration: 0.065,
        ease: "power2.in"
      }).to([rig.eyeBlinkL, rig.eyeBlinkR], {
        scaleY: 1,
        duration: 0.09,
        ease: "power2.out"
      });

      if (doubleBlink) {
        tl.to([rig.eyeBlinkL, rig.eyeBlinkR], {
          scaleY: 0.08,
          duration: 0.065,
          delay: 0.09,
          ease: "power2.in"
        }).to([rig.eyeBlinkL, rig.eyeBlinkR], {
          scaleY: 1,
          duration: 0.09,
          ease: "power2.out"
        });
      }
    }

    /* ── Arm Gestures (Wave, Point, Projection Pose, Reset) ───── */
    function startHoverWave() {
      if (reducedMotion || !gsap || !rig.armL || !rig.forearmL) return;
      if (waveTl) waveTl.kill();

      gsap.to(rig.armL, {
        rotation: 68,
        transformOrigin: "50% 50%",
        duration: 0.22,
        ease: "back.out(1.6)",
        overwrite: "auto"
      });
      gsap.to(rig.armR, {
        rotation: -12,
        transformOrigin: "50% 50%",
        duration: 0.24,
        ease: "power2.out",
        overwrite: "auto"
      });

      waveTl = gsap.timeline({ repeat: -1, delay: 0.16 });
      waveTl
        .to(rig.forearmL, { rotation: 54, transformOrigin: "50% 50%", duration: 0.26, ease: "sine.inOut" })
        .to(rig.forearmL, { rotation: 16, transformOrigin: "50% 50%", duration: 0.26, ease: "sine.inOut" });
    }

    function stopHoverWave() {
      if (waveTl) {
        waveTl.kill();
        waveTl = null;
      }
      if (!gsap) return;
      gsap.to([rig.armL, rig.forearmL, rig.armR, rig.forearmR], {
        rotation: 0,
        duration: 0.26,
        ease: "power2.out",
        overwrite: "auto"
      });
    }

    function playPointingGesture() {
      if (reducedMotion || !gsap) return;
      stopHoverWave();
      killActionTimelines();
      actionTl = gsap.timeline();
      actionTl
        .to(rig.armL, { rotation: 62, transformOrigin: "50% 50%", duration: 0.2, ease: "back.out(1.8)" }, 0)
        .to(rig.forearmL, { rotation: 14, transformOrigin: "50% 50%", duration: 0.2, ease: "power2.out" }, 0)
        .to(rig.armR, { rotation: -10, transformOrigin: "50% 50%", duration: 0.2 }, 0)
        .to(rig.bodyMotion, { rotation: -4, svgOrigin: "72 98", duration: 0.22, ease: "power2.out" }, 0);
    }

    function resetBodyPose() {
      if (!gsap) return;
      gsap.to([rig.armL, rig.forearmL, rig.armR, rig.forearmR], {
        rotation: 0,
        duration: 0.26,
        ease: "power2.out",
        overwrite: "auto"
      });
      gsap.to(rig.bodyMotion, {
        x: 0,
        rotation: 0,
        duration: 0.28,
        ease: "power2.out",
        overwrite: "auto"
      });
      gsap.to(rig.headPose, {
        rotation: 0,
        x: 0,
        y: 0,
        duration: 0.28,
        ease: "power2.out",
        overwrite: "auto"
      });
    }

    function killActionTimelines() {
      if (actionTl) {
        actionTl.kill();
        actionTl = null;
      }
    }

    /* ── Idle Micro-Personalities (Non-conflicting) ──────────── */
    function playIdleMicroAction(type) {
      if (reducedMotion || !gsap) return;
      killActionTimelines();
      actionTl = gsap.timeline({
        onComplete: function () {
          actionTl = null;
        }
      });

      if (type === "look-around") {
        var dir = Math.random() < 0.5 ? -1 : 1;
        actionTl
          .to(rig.headPose, { rotation: dir * 8, x: dir * 2.5, duration: 0.45, ease: "power2.inOut" })
          .to([rig.eyeTrackL, rig.eyeTrackR], { x: dir * 3.5, duration: 0.35, ease: "power2.out" }, "<")
          .to(rig.headPose, { rotation: -dir * 7, x: -dir * 2.2, duration: 0.65, delay: 0.25, ease: "power2.inOut" })
          .to([rig.eyeTrackL, rig.eyeTrackR], { x: -dir * 3.2, duration: 0.4, ease: "power2.out" }, "<")
          .to(rig.headPose, { rotation: 0, x: 0, duration: 0.45, delay: 0.2, ease: "power2.out" })
          .to([rig.eyeTrackL, rig.eyeTrackR], { x: 0, duration: 0.35, ease: "power2.out" }, "<");
      } else if (type === "head-tilt") {
        var tilt = Math.random() < 0.5 ? -9 : 9;
        actionTl
          .to(rig.headPose, { rotation: tilt, duration: 0.42, ease: "back.out(1.4)" })
          .to(rig.headPose, { rotation: 0, duration: 0.48, delay: 0.7, ease: "power2.out" });
      } else if (type === "arm-adjust") {
        actionTl
          .to(rig.armL, { rotation: 24, duration: 0.36, ease: "power2.out" }, 0)
          .to(rig.armR, { rotation: -24, duration: 0.36, ease: "power2.out" }, 0)
          .to([rig.forearmL, rig.forearmR], { rotation: function (i) { return i === 0 ? 18 : -18; }, duration: 0.36 }, 0)
          .to([rig.armL, rig.armR, rig.forearmL, rig.forearmR], { rotation: 0, duration: 0.45, delay: 0.35, ease: "power2.inOut" });
      } else if (type === "inspect") {
        actionTl
          .to(rig.headPose, { rotation: -5, y: -1.5, duration: 0.38, ease: "power2.out" })
          .to([rig.eyeTrackL, rig.eyeTrackR], { x: -3.2, y: -1.6, duration: 0.3 }, "<")
          .to(rig.headPose, { rotation: 0, y: 0, duration: 0.42, delay: 0.65, ease: "power2.out" })
          .to([rig.eyeTrackL, rig.eyeTrackR], { x: 0, y: 0, duration: 0.35 }, "<");
      }
    }

    /* ── Signature Holographic Interface Projection ──────────── */
    function playProjectionOpen(onReady) {
      var panel = projectionRefs.panel;
      var beam = projectionRefs.beam;
      var brackets = projectionRefs.brackets;
      var scanbeam = projectionRefs.scanbeam;

      if (reducedMotion || !gsap) {
        if (panel) {
          panel.style.opacity = "1";
          panel.style.visibility = "visible";
          panel.style.transform = "translateY(0) scale(1)";
        }
        if (onReady) onReady();
        return;
      }

      if (projectionTl) projectionTl.kill();
      stopHoverWave();
      killActionTimelines();
      setExpression("focused");

      projectionTl = gsap.timeline({
        onComplete: function () {
          if (onReady) onReady();
        }
      });

      // 1. Turn slightly toward projection space + illuminate chest reactor
      projectionTl
        .to(rig.bodyMotion, { rotation: -5.5, x: 4, svgOrigin: "72 98", duration: 0.22, ease: "power2.out" }, 0)
        .to(rig.headPose, { rotation: -4, x: -2, transformOrigin: "50% 50%", duration: 0.22, ease: "power2.out" }, 0)
        .to(rig.reactorHalo, { scale: 1.48, opacity: 0.92, transformOrigin: "50% 50%", duration: 0.22, ease: "power2.out" }, 0)
        .to(rig.reactorCore, { scale: 1.25, transformOrigin: "50% 50%", duration: 0.22 }, 0)
        // 2. Arms enter projection pose
        .to(rig.armL, { rotation: 54, transformOrigin: "50% 50%", duration: 0.24, ease: "back.out(1.5)" }, 0.03)
        .to(rig.forearmL, { rotation: 22, transformOrigin: "50% 50%", duration: 0.24, ease: "power2.out" }, 0.03)
        .to(rig.armR, { rotation: 22, transformOrigin: "50% 50%", duration: 0.24, ease: "power2.out" }, 0.03)
        .to(rig.forearmR, { rotation: -18, transformOrigin: "50% 50%", duration: 0.24, ease: "power2.out" }, 0.03);

      // 3. Cyan holographic projection beam extends from reactor
      if (beam) {
        projectionTl.fromTo(
          beam,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.92, duration: 0.2, ease: "power3.out" },
          0.07
        );
      }

      // 4. Four corner brackets lock in
      if (brackets && brackets.length) {
        projectionTl.fromTo(
          brackets,
          { opacity: 0, scale: 1.24 },
          { opacity: 1, scale: 1, duration: 0.22, stagger: 0.025, ease: "back.out(1.6)" },
          0.11
        );
      }

      // 5. Command panel materializes between brackets + scanline sweep
      if (panel) {
        projectionTl.set(panel, { visibility: "visible", pointerEvents: "auto" }, 0.12);
        projectionTl.fromTo(
          panel,
          { opacity: 0, scale: 0.91, y: 10 },
          { opacity: 1, scale: 1, y: 0, duration: 0.24, ease: "power3.out" },
          0.13
        );
      }

      if (scanbeam) {
        projectionTl.fromTo(
          scanbeam,
          { xPercent: -100, opacity: 0.9 },
          { xPercent: 100, opacity: 0, duration: 0.36, ease: "power2.inOut" },
          0.16
        );
      }
    }

    function playProjectionClose(onDone) {
      var panel = projectionRefs.panel;
      var beam = projectionRefs.beam;
      var brackets = projectionRefs.brackets;

      if (reducedMotion || !gsap) {
        if (panel) {
          panel.style.opacity = "0";
          panel.style.visibility = "hidden";
          panel.style.pointerEvents = "none";
        }
        if (onDone) onDone();
        return;
      }

      if (projectionTl) projectionTl.kill();
      projectionTl = gsap.timeline({
        onComplete: function () {
          if (panel) {
            gsap.set(panel, { visibility: "hidden", pointerEvents: "none" });
          }
          if (onDone) onDone();
        }
      });

      if (panel) {
        projectionTl.to(panel, { opacity: 0, scale: 0.93, y: 8, duration: 0.18, ease: "power2.in" }, 0);
      }
      if (brackets && brackets.length) {
        projectionTl.to(brackets, { opacity: 0, scale: 1.15, duration: 0.16, ease: "power2.in" }, 0.02);
      }
      if (beam) {
        projectionTl.to(beam, { scaleX: 0, opacity: 0, duration: 0.18, ease: "power2.in" }, 0.04);
      }

      projectionTl
        .to(rig.reactorHalo, { scale: 1, opacity: 0.32, duration: 0.2 }, 0.05)
        .to(rig.reactorCore, { scale: 1, duration: 0.2 }, 0.05)
        .to([rig.armL, rig.forearmL, rig.armR, rig.forearmR], { rotation: 0, duration: 0.24, ease: "power2.out" }, 0.05)
        .to(rig.bodyMotion, { rotation: 0, x: 0, duration: 0.24, ease: "power2.out" }, 0.05)
        .to(rig.headPose, { rotation: 0, x: 0, y: 0, duration: 0.24, ease: "power2.out" }, 0.05);
    }

    /* ── Autonomous Arrival Entrance (0–3600ms) ──────────────── */
    function playEntrance(isShortened, markerEl, callbacks) {
      if (reducedMotion || !gsap) {
        if (rig.flight) {
          rig.flight.style.opacity = "1";
          rig.flight.style.visibility = "visible";
          rig.flight.style.transform = "none";
        }
        if (rig.platform) rig.platform.style.opacity = "1";
        if (callbacks && callbacks.onComplete) callbacks.onComplete();
        return;
      }

      if (entranceTl) entranceTl.kill();
      var scaleT = isShortened ? 0.66 : 1;
      var isMobile = global.innerWidth <= 640;
      var vh = global.innerHeight;
      var hoverX = isMobile ? -44 : -84;
      var hoverY = -Math.max(125, Math.min(225, vh * 0.24));
      var startX = isMobile ? 115 : 156;
      var startY = hoverY - 36;

      // Hide docking platform until Phase 6 activation
      gsap.set(rig.platform, { opacity: 0 });
      gsap.set(rig.platRings, { scale: 0.35, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set(rig.platTether, { opacity: 0 });
      gsap.set(rig.flight, {
        visibility: "visible",
        opacity: 1,
        x: startX,
        y: startY,
        rotation: -14,
        scale: 0.92
      });

      entranceTl = gsap.timeline({
        onComplete: function () {
          entranceTl = null;
          if (callbacks && callbacks.onComplete) callbacks.onComplete();
        }
      });

      // Phase 1 (0–500ms): Scanning marker materializes near right viewport edge
      if (markerEl) {
        var dockRect = rig.btn ? rig.btn.getBoundingClientRect() : null;
        var markerX = (dockRect ? dockRect.left + dockRect.width * 0.5 : global.innerWidth - 76) + hoverX;
        var markerY = (dockRect ? dockRect.top + dockRect.height * 0.5 : vh - 76) + hoverY;
        gsap.set(markerEl, { left: markerX + "px", top: markerY + "px", opacity: 0, scale: 0.5 });
        entranceTl
          .to(markerEl, { opacity: 0.95, scale: 1, rotation: 90, duration: 0.38 * scaleT, ease: "back.out(1.7)" }, 0)
          .to(markerEl, { scale: 1.08, duration: 0.14 * scaleT, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.36 * scaleT);
      }

      // Phase 2 (500–1300ms): Curved thruster flight into screen
      var flyAt = 0.5 * scaleT;
      var flyDur = 0.8 * scaleT;
      setExpression("excited");

      if (global.MotionPathPlugin) {
        entranceTl.to(
          rig.flight,
          {
            motionPath: {
              path: [
                { x: startX, y: startY },
                { x: (startX + hoverX) * 0.45, y: hoverY - 48 },
                { x: hoverX, y: hoverY }
              ],
              curviness: 1.35
            },
            scale: 1,
            rotation: -7,
            duration: flyDur,
            ease: "power2.out"
          },
          flyAt
        );
      } else {
        entranceTl.to(
          rig.flight,
          { x: hoverX, y: hoverY, scale: 1, rotation: -7, duration: flyDur, ease: "power2.out" },
          flyAt
        );
      }

      entranceTl.to(
        [rig.exhaustL, rig.exhaustR],
        { scaleY: 1.48, opacity: 1, transformOrigin: "50% 0%", duration: flyDur * 0.6 },
        flyAt
      );

      // Phase 3 (1300–2000ms): Controlled aerial braking + head/body inertial follow-through
      var brakeAt = 1.3 * scaleT;
      var brakeDur = 0.7 * scaleT;
      entranceTl
        .to(rig.flight, { rotation: 6, duration: brakeDur * 0.42, ease: "power2.out" }, brakeAt)
        .to(rig.flight, { rotation: 0, duration: brakeDur * 0.58, ease: "power2.inOut" }, brakeAt + brakeDur * 0.42)
        // Independent head inertial follow-through & scan
        .to(rig.headPose, { rotation: -9, y: 2.5, duration: brakeDur * 0.35, ease: "power2.out" }, brakeAt)
        .to(rig.headPose, { rotation: 5, y: -1, duration: brakeDur * 0.35, ease: "sine.inOut" }, brakeAt + brakeDur * 0.35)
        .to(rig.headPose, { rotation: 0, y: 0, duration: brakeDur * 0.3, ease: "power2.out" }, brakeAt + brakeDur * 0.7)
        .to([rig.exhaustL, rig.exhaustR], { scaleY: 1, duration: brakeDur * 0.6 }, brakeAt)
        .call(function () { setExpression("curious"); }, null, brakeAt + 0.05 * scaleT);

      if (markerEl) {
        entranceTl.to(markerEl, { opacity: 0, scale: 1.45, duration: 0.32 * scaleT, ease: "power2.in" }, brakeAt + 0.1 * scaleT);
      }

      // Phase 4 (2000–2600ms): Turn toward visitor, blink, deploy arms & perform friendly wave
      var waveAt = 2.0 * scaleT;
      entranceTl
        .call(function () { setExpression("happy"); }, null, waveAt)
        .to(rig.armL, { rotation: 68, transformOrigin: "50% 50%", duration: 0.18 * scaleT, ease: "back.out(1.6)" }, waveAt)
        .to(rig.armR, { rotation: -12, transformOrigin: "50% 50%", duration: 0.18 * scaleT }, waveAt)
        .to(rig.forearmL, { rotation: 54, transformOrigin: "50% 50%", duration: 0.14 * scaleT, ease: "sine.inOut" }, waveAt + 0.12 * scaleT)
        .to(rig.forearmL, { rotation: 16, transformOrigin: "50% 50%", duration: 0.14 * scaleT, ease: "sine.inOut" }, waveAt + 0.26 * scaleT)
        .to(rig.forearmL, { rotation: 48, transformOrigin: "50% 50%", duration: 0.12 * scaleT, ease: "sine.inOut" }, waveAt + 0.4 * scaleT)
        .to([rig.armL, rig.forearmL, rig.armR], { rotation: 0, duration: 0.16 * scaleT, ease: "power2.out" }, waveAt + 0.52 * scaleT);

      // Phase 5 (2600–3200ms): Smooth curved descent into bottom-right docking station
      var descAt = 2.6 * scaleT;
      var descDur = 0.6 * scaleT;
      if (global.MotionPathPlugin) {
        entranceTl.to(
          rig.flight,
          {
            motionPath: {
              path: [
                { x: hoverX, y: hoverY },
                { x: hoverX * 0.45, y: hoverY * 0.36 },
                { x: 0, y: 0 }
              ],
              curviness: 1.2
            },
            duration: descDur,
            ease: "power2.inOut"
          },
          descAt
        );
      } else {
        entranceTl.to(rig.flight, { x: 0, y: 0, duration: descDur, ease: "power2.inOut" }, descAt);
      }
      entranceTl
        .to(rig.bodyMotion, { y: 4, duration: descDur * 0.2, ease: "power2.out" }, descAt + descDur * 0.8)
        .to(rig.bodyMotion, { y: 0, duration: 0.22 * scaleT, ease: "back.out(1.8)" }, descAt + descDur);

      // Phase 6 (3200–3600ms): Circular holographic docking platform activates underneath
      var platAt = 3.18 * scaleT;
      entranceTl
        .to(rig.platform, { opacity: 1, duration: 0.18 * scaleT }, platAt)
        .to(rig.platRings, { scale: 1, opacity: 1, duration: 0.38 * scaleT, ease: "back.out(1.5)" }, platAt)
        .to(rig.platTether, { opacity: 0.9, duration: 0.3 * scaleT, ease: "power2.out" }, platAt + 0.1 * scaleT);
    }

    function cancelEntrance() {
      if (entranceTl) {
        entranceTl.kill();
        entranceTl = null;
      }
      if (gsap) {
        gsap.set(rig.flight, { clearProps: "transform", opacity: 1, visibility: "visible" });
        gsap.set(rig.platform, { opacity: 1 });
        gsap.set(rig.platRings, { scale: 1, opacity: 1 });
        gsap.set(rig.platTether, { opacity: 0.9 });
      }
    }

    function destroy() {
      if (ambientTl) ambientTl.kill();
      if (waveTl) waveTl.kill();
      if (actionTl) actionTl.kill();
      if (entranceTl) entranceTl.kill();
      if (projectionTl) projectionTl.kill();
      if (thinkPulseTween) thinkPulseTween.kill();
    }

    return {
      startAmbient: startAmbient,
      pauseAmbient: pauseAmbient,
      resumeAmbient: resumeAmbient,
      setExpression: setExpression,
      blink: blink,
      setCursorLook: setCursorLook,
      resetCursorLook: resetCursorLook,
      startHoverWave: startHoverWave,
      stopHoverWave: stopHoverWave,
      playPointingGesture: playPointingGesture,
      resetBodyPose: resetBodyPose,
      killActionTimelines: killActionTimelines,
      playIdleMicroAction: playIdleMicroAction,
      playProjectionOpen: playProjectionOpen,
      playProjectionClose: playProjectionClose,
      playEntrance: playEntrance,
      cancelEntrance: cancelEntrance,
      destroy: destroy
    };
  }

  global.MindBotAnimations = {
    createAnimator: createAnimator
  };
})(window);
