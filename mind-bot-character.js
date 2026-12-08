/**
 * ============================================================
 *  MIND BOT 2.0 — METRO SCOUT ("Guide")
 *  Centralized Behaviour State Machine & Interaction Controller
 * ============================================================
 */
(function (global) {
  "use strict";

  var STATES = {
    ENTERING: "ENTERING",
    DOCKED: "DOCKED",
    IDLE: "IDLE",
    CURIOUS: "CURIOUS",
    GREETING: "GREETING",
    PANEL_OPEN: "PANEL_OPEN",
    THINKING: "THINKING",
    NAVIGATING: "NAVIGATING",
    SUCCESS: "SUCCESS",
    CONFUSED: "CONFUSED",
    SLEEPING: "SLEEPING",
    WAKING: "WAKING"
  };

  function createCharacter(opts) {
    var anim = opts.animator;
    var rig = opts.rig;
    var root = opts.root;
    var reducedMotion = !!opts.reducedMotion;

    var state = STATES.DOCKED;
    var isHovered = false;
    var lastIdlePick = "";

    var blinkTimer = null;
    var idleTimer = null;
    var sleepTimer = null;
    var revertTimer = null;

    var isFinePointer =
      typeof global.matchMedia === "function" &&
      global.matchMedia("(pointer: fine)").matches;

    function clearTimers() {
      if (blinkTimer) { global.clearTimeout(blinkTimer); blinkTimer = null; }
      if (idleTimer) { global.clearTimeout(idleTimer); idleTimer = null; }
      if (sleepTimer) { global.clearTimeout(sleepTimer); sleepTimer = null; }
      if (revertTimer) { global.clearTimeout(revertTimer); revertTimer = null; }
    }

    function clearRevert() {
      if (revertTimer) {
        global.clearTimeout(revertTimer);
        revertTimer = null;
      }
    }

    function scheduleBlink() {
      if (blinkTimer) global.clearTimeout(blinkTimer);
      if (reducedMotion || document.hidden) return;
      blinkTimer = global.setTimeout(function () {
        if (
          !document.hidden &&
          state !== STATES.ENTERING &&
          state !== STATES.SLEEPING &&
          state !== STATES.SUCCESS
        ) {
          anim.blink(Math.random() < 0.25);
        }
        scheduleBlink();
      }, 2800 + Math.random() * 2800);
    }

    function scheduleIdleAction() {
      if (idleTimer) global.clearTimeout(idleTimer);
      if (reducedMotion || document.hidden) return;
      idleTimer = global.setTimeout(function () {
        if (!document.hidden && state === STATES.IDLE && !isHovered) {
          var pool = ["look-around", "head-tilt", "arm-adjust", "inspect"];
          var filtered = pool.filter(function (a) { return a !== lastIdlePick; });
          var pick = filtered[Math.floor(Math.random() * filtered.length)];
          lastIdlePick = pick;
          anim.playIdleMicroAction(pick);
        }
        scheduleIdleAction();
      }, 4600 + Math.random() * 3800);
    }

    function resetSleepTimer() {
      if (sleepTimer) global.clearTimeout(sleepTimer);
      if (reducedMotion) return;
      sleepTimer = global.setTimeout(function () {
        if (!document.hidden && state === STATES.IDLE && !isHovered) {
          transition(STATES.SLEEPING);
        }
      }, 24000);
    }

    function wakeIfSleeping() {
      resetSleepTimer();
      if (state === STATES.SLEEPING) {
        transition(STATES.WAKING);
        revertTimer = global.setTimeout(function () {
          if (state === STATES.WAKING) {
            transition(isHovered ? STATES.GREETING : STATES.IDLE);
          }
        }, 320);
      }
    }

    function transition(nextState, payload) {
      if (!STATES[nextState]) return;
      clearRevert();
      state = nextState;
      if (rig.btn) rig.btn.setAttribute("data-state", state);

      // User-priority states cancel any idle micro-behaviors immediately
      if (
        state !== STATES.IDLE &&
        state !== STATES.DOCKED &&
        state !== STATES.CURIOUS
      ) {
        anim.killActionTimelines();
      }

      switch (state) {
        case STATES.ENTERING:
          anim.stopHoverWave();
          break;

        case STATES.DOCKED:
          anim.startAmbient();
          anim.setExpression("happy");
          scheduleBlink();
          scheduleIdleAction();
          resetSleepTimer();
          revertTimer = global.setTimeout(function () {
            if (state === STATES.DOCKED) {
              transition(isHovered ? STATES.GREETING : STATES.IDLE);
            }
          }, 950);
          break;

        case STATES.IDLE:
          anim.stopHoverWave();
          anim.resetBodyPose();
          anim.setExpression("neutral");
          resetSleepTimer();
          break;

        case STATES.CURIOUS:
          anim.setExpression("curious");
          if (payload && payload.autoRevertMs) {
            revertTimer = global.setTimeout(function () {
              if (state === STATES.CURIOUS) {
                transition(isHovered ? STATES.GREETING : STATES.IDLE);
              }
            }, payload.autoRevertMs);
          }
          break;

        case STATES.GREETING:
          anim.setExpression("excited");
          anim.startHoverWave();
          break;

        case STATES.PANEL_OPEN:
          anim.stopHoverWave();
          anim.resetCursorLook();
          anim.setExpression("focused");
          break;

        case STATES.THINKING:
          anim.setExpression("thinking");
          break;

        case STATES.NAVIGATING:
          anim.setExpression("happy");
          anim.playPointingGesture();
          break;

        case STATES.SUCCESS:
          anim.setExpression("success");
          anim.playPointingGesture();
          break;

        case STATES.CONFUSED:
          anim.setExpression("confused");
          break;

        case STATES.SLEEPING:
          anim.stopHoverWave();
          anim.resetCursorLook();
          anim.setExpression("sleepy");
          break;

        case STATES.WAKING:
          anim.setExpression("curious");
          anim.blink(false);
          break;
      }
    }

    /* ── Fine-Pointer 3-Stage Cursor Tracking & Hover Waving ─── */
    var pointerRaf = 0;
    var pointerX = 0;
    var pointerY = 0;
    var trackingActive = false;

    function handlePointerFrame() {
      pointerRaf = 0;
      if (
        document.hidden ||
        state === STATES.ENTERING ||
        state === STATES.PANEL_OPEN ||
        state === STATES.THINKING ||
        state === STATES.NAVIGATING ||
        state === STATES.SUCCESS ||
        state === STATES.CONFUSED
      ) {
        if (trackingActive) {
          trackingActive = false;
          anim.resetCursorLook();
        }
        return;
      }

      if (!rig.btn) return;
      var rect = rig.btn.getBoundingClientRect();
      if (!rect.width) return;

      var headCx = rect.left + rect.width * 0.5;
      var headCy = rect.top + rect.height * 0.34;
      var dx = pointerX - headCx;
      var dy = pointerY - headCy;
      var dist = Math.hypot(dx, dy);

      if (dist < 260) {
        wakeIfSleeping();
        var strength = Math.min(1, dist / 145);
        var nx = dist > 1 ? (dx / dist) * strength : 0;
        var ny = dist > 1 ? (dy / dist) * strength : 0;
        anim.setCursorLook(nx, ny);
        trackingActive = true;
      } else if (trackingActive) {
        trackingActive = false;
        anim.resetCursorLook();
      }
    }

    function onWindowPointerMove(ev) {
      if (ev.pointerType && ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;
      pointerX = ev.clientX;
      pointerY = ev.clientY;
      if (!pointerRaf) pointerRaf = global.requestAnimationFrame(handlePointerFrame);
    }

    function onDocPointerLeave() {
      if (trackingActive) {
        trackingActive = false;
        anim.resetCursorLook();
      }
    }

    if (!reducedMotion && isFinePointer) {
      global.addEventListener("pointermove", onWindowPointerMove, { passive: true });
      document.addEventListener("pointerleave", onDocPointerLeave);
    }

    function onBotEnter(ev) {
      if (ev && ev.pointerType === "touch") return;
      isHovered = true;
      wakeIfSleeping();
      if (
        state === STATES.IDLE ||
        state === STATES.DOCKED ||
        state === STATES.CURIOUS ||
        state === STATES.WAKING
      ) {
        transition(STATES.GREETING);
      }
    }

    function onBotLeave(ev) {
      if (ev && ev.pointerType === "touch") return;
      isHovered = false;
      if (state === STATES.GREETING) {
        transition(STATES.IDLE);
      }
    }

    if (rig.btn) {
      rig.btn.addEventListener("pointerenter", onBotEnter);
      rig.btn.addEventListener("pointerleave", onBotLeave);
    }

    function onVisibilityChange() {
      var hidden = !!document.hidden;
      if (root) root.classList.toggle("is-tab-hidden", hidden);
      if (hidden) {
        clearTimers();
        anim.pauseAmbient();
      } else {
        anim.resumeAmbient();
        if (state !== STATES.ENTERING) {
          scheduleBlink();
          scheduleIdleAction();
          resetSleepTimer();
        }
      }
    }

    document.addEventListener("visibilitychange", onVisibilityChange);

    function destroy() {
      clearTimers();
      if (pointerRaf) global.cancelAnimationFrame(pointerRaf);
      if (!reducedMotion && isFinePointer) {
        global.removeEventListener("pointermove", onWindowPointerMove);
        document.removeEventListener("pointerleave", onDocPointerLeave);
      }
      if (rig.btn) {
        rig.btn.removeEventListener("pointerenter", onBotEnter);
        rig.btn.removeEventListener("pointerleave", onBotLeave);
      }
      document.removeEventListener("visibilitychange", onVisibilityChange);
      anim.destroy();
    }

    return {
      STATES: STATES,
      getState: function () { return state; },
      isHovered: function () { return isHovered; },
      transition: transition,
      wakeIfSleeping: wakeIfSleeping,
      startIdleLoops: function () {
        anim.startAmbient();
        scheduleBlink();
        scheduleIdleAction();
        resetSleepTimer();
      },
      destroy: destroy
    };
  }

  global.MindBotCharacter = {
    STATES: STATES,
    createCharacter: createCharacter
  };
})(window);
