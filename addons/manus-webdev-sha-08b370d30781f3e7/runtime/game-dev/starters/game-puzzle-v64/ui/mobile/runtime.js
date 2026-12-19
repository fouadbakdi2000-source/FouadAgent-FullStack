/* Device detection, safe areas and user-gesture portrait/fullscreen requests. */
(() => {
  const touch = () => Boolean(window.matchMedia && (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(any-hover: none)').matches));
  const handheld = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    || navigator.userAgentData?.mobile === true || touch();
  const state = window.MushiesDevice = {mobile: handheld, portraitBlocked: false, safeInsets: [0, 0, 0, 0], viewport: [innerWidth, innerHeight], visible: true};
  let pageHidden = false;
  let probe;
  let ready = false;
  let dismissed = false;
  let inMatch = false;
  function syncSafeInsets() {
    if (probe) {
      const style = getComputedStyle(probe);
      state.safeInsets = [style.paddingLeft, style.paddingTop, style.paddingRight, style.paddingBottom].map(value => parseFloat(value) || 0);
    }
    const canvas = document.getElementById('canvas');
    const rect = canvas?.getBoundingClientRect();
    const next = {left: state.safeInsets[0], top: state.safeInsets[1], right: state.safeInsets[2], bottom: state.safeInsets[3],
      cssWidth: rect?.width || window.innerWidth || innerWidth, cssHeight: rect?.height || window.innerHeight || innerHeight,
      dpr: window.devicePixelRatio || 1, touch: touch()};
    state.viewport = [next.cssWidth, next.cssHeight];
    if (JSON.stringify(next) !== JSON.stringify(window.__manusSafeInsets)) {
      window.__manusSafeInsets = next;
      window.dispatchEvent(new CustomEvent('manus-safe-insets-changed'));
    }
  }
  function viewport() {
    const visual = window.visualViewport;
    // Follow browser bars and keyboards without undoing a user's pinch zoom.
    const visible = visual && Math.abs(visual.scale - 1) < 0.01
      && Number.isFinite(visual.width) && visual.width > 0
      && Number.isFinite(visual.height) && visual.height > 0;
    return {
      width: Math.max(1, Math.round(visible ? visual.width : innerWidth)),
      height: Math.max(1, Math.round(visible ? visual.height : innerHeight)),
      left: visible && Number.isFinite(visual.offsetLeft) ? visual.offsetLeft : 0,
      top: visible && Number.isFinite(visual.offsetTop) ? visual.offsetTop : 0,
    };
  }

  function sync() {
    const previous = JSON.stringify(state);
    state.visible = !pageHidden && document.visibilityState !== 'hidden' && document.hidden !== true;
    const view = viewport();

    const root = document.documentElement;
    for (const key of ['width', 'height', 'left', 'top']) {
      root.style.setProperty(`--mushies-viewport-${key}`, `${view[key]}px`);
    }
    root.classList.toggle('mobile-device', state.mobile);
    root.classList.toggle('portrait-layout', view.width < view.height);
    syncSafeInsets();
    const guard = document.getElementById('portrait-guard');
    const landscape = screen.orientation?.type ? screen.orientation.type.startsWith('landscape')
      : Boolean(window.matchMedia && window.matchMedia('(orientation: landscape)').matches);
    const editing = Boolean(document.activeElement && /^(INPUT|TEXTAREA)$/i.test(document.activeElement.tagName));
    if (guard) guard.hidden = !ready || dismissed || inMatch || !state.mobile || !landscape || editing;
    // Orientation events can arrive after the canvas resize notification.
    if (previous !== JSON.stringify(state)) window.mushiesDeviceChanged?.();
  }

  window.mushiesEngineReady = () => { ready = true; sync(); };
  window.mushiesSetInMatch = (active) => { inMatch = Boolean(active); sync(); };
  document.addEventListener('focusin', sync);
  document.addEventListener('focusout', sync);
  window.addEventListener('orientationchange', sync);
  window.addEventListener('resize', sync);
  // BFCache and background tabs can suspend Godot without a canvas resize.
  // Publish visibility immediately so solo play pauses safely on return.
  window.addEventListener('pagehide', () => { pageHidden = true; sync(); });
  window.addEventListener('pageshow', () => { pageHidden = false; sync(); });
  document.addEventListener('visibilitychange', sync);
  // Godot Web treats touchcancel as touchend. Cancel gameplay ownership before
  // its canvas handler runs, while still letting Godot clean up its touch state.
  document.addEventListener('touchcancel', () => window.mushiesTouchCancelled?.(), {capture: true, passive: true});
  window.visualViewport?.addEventListener('resize', sync);
  window.visualViewport?.addEventListener('scroll', sync);
  screen.orientation?.addEventListener('change', sync);
  document.addEventListener('fullscreenchange', sync);
  document.addEventListener('DOMContentLoaded', () => {
    probe = document.createElement('div');
    probe.id = 'safe-area-probe';
    if (document.body) document.body.appendChild(probe);
    const button = document.getElementById('portrait-action');
    if (button) button.addEventListener('click', () => {
      dismissed = true;
      sync();
      const canvas = document.getElementById('canvas');
      if (canvas) canvas.focus();
    });
    sync();
  });
  sync();
})();
