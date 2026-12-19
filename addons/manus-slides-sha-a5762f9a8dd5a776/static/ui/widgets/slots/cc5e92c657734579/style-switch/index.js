import { b as X, a as Y } from "../../../chunks/hostSurface-DyLQqBF-.js";
import { S as A, s as R, D as J, a as C } from "../../../chunks/slideAspectRatios-DEwaVB3Y.js";
const Q = [
  A.filter((i) => !D(i)),
  A.filter((i) => D(i))
];
function D(i) {
  const [t, e] = R(i);
  return t <= e;
}
function T(i) {
  return i === "a4" ? "A4" : i;
}
function tt(i) {
  const t = i && typeof i == "object" && "supportedAspectRatios" in i ? i.supportedAspectRatios : void 0, e = Array.isArray(t) ? A.filter((r) => t.includes(r)) : [];
  return e.length ? e : [J];
}
function et(i) {
  const [t, e] = R(i);
  return `${t} × ${e}`;
}
function it(i, t = 20) {
  const [e, r] = R(i), p = t - 2, s = p / Math.sqrt(16 / 9), n = Math.sqrt(e / r), d = (m) => Math.max(2, Math.round(Math.min(p, m) / 2) * 2), h = d(s * n), f = d(s / n);
  return {
    x: (t - h) / 2 + 0.75,
    y: (t - f) / 2 + 0.75,
    width: h - 1.5,
    height: f - 1.5
  };
}
const N = { rx: 2.5, strokeWidth: 1.5 }, G = [
  { value: "4-8", label: "4 - 8", isPro: !1 },
  { value: "8-12", label: "8 - 12", isPro: !1 },
  { value: "12-16", label: "12 - 16", isPro: !0 },
  { value: "16-20", label: "16 - 20", isPro: !0 },
  { value: "20-24", label: "20 - 24", isPro: !0 }
], nt = null;
function ot(i, t) {
  const e = Array.isArray(i?.aspect_ratios) ? i.aspect_ratios.filter(C) : [];
  if (!e.length)
    return { disabled: !0, tooltip: i?.aspect_ratio_tooltip, allowed: [], current: null };
  const r = t.launch_data?.template, p = r ? tt(r).filter((f) => e.includes(f)) : e, s = t.launch_data?.aspectRatio, n = C(s) && p.includes(s) ? s : null, d = t.aspect_ratio?.template_toast, h = r && typeof d == "string" ? d.replaceAll("{ratios}", p.map(T).join(", ")) : void 0;
  return { disabled: !1, current: n, allowed: p, notice: h };
}
function K(i) {
  return G.some((t) => t.value === i);
}
function st(i) {
  const t = i.launch_data?.pageNum;
  return K(t) ? t : nt;
}
function H(i) {
  return i.replace("-", "–");
}
function O(i, t) {
  return i ? i.disabled ? !0 : !!t && !!i.disabled_when_quality_mode?.includes(t) : !1;
}
const q = "manus-slides--style-switch", g = (i, t, e, r) => `<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${i}" viewBox="0 0 ${t} ${t}" fill="none" stroke="currentColor" stroke-width="${r}" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`, at = {
  document: (i) => g(i, 24, '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/>', "2"),
  image: (i) => g(i, 24, '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>', "2"),
  presentation: (i) => g(i, 16, '<path d="M1.33325 2H14.6666"/><path d="M14 2V9.33333C14 9.68696 13.8595 10.0261 13.6095 10.2761C13.3594 10.5262 13.0203 10.6667 12.6667 10.6667H3.33333C2.97971 10.6667 2.64057 10.5262 2.39052 10.2761C2.14048 10.0261 2 9.68696 2 9.33333V2"/><path d="M4.66675 14.0013L8.00008 10.668L11.3334 14.0013"/><path d="M10.6666 4.66797L8.33325 7.0013L6.99992 5.66797L5.33325 7.33464"/>', "1.33333")
}, rt = g(16, 24, '<path d="m6 9 6 6 6-6"/>', "2"), I = g(16, 24, '<path d="m9 18 6-6-6-6"/>', "2"), lt = g(18, 24, '<path d="M20 6 9 17l-5-5"/>', "2"), j = g(16, 24, '<path d="M20 6 9 17l-5-5"/>', "2"), ct = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"><g clip-path="url(#slides-pages-icon-clip)"><path d="M11.8889 5H4.11111C3.49746 5 3 5.44772 3 6V10C3 10.5523 3.49746 11 4.11111 11H11.8889C12.5025 11 13 10.5523 13 10V6C13 5.44772 12.5025 5 11.8889 5Z"/><path d="M11.8889 -4H4.11111C3.49746 -4 3 -3.55228 3 -3V1C3 1.55229 3.49746 2 4.11111 2H11.8889C12.5025 2 13 1.55229 13 1V-3C13 -3.55228 12.5025 -4 11.8889 -4Z"/><path d="M11.8889 14H4.11111C3.49746 14 3 14.4477 3 15V19C3 19.5523 3.49746 20 4.11111 20H11.8889C12.5025 20 13 19.5523 13 19V15C13 14.4477 12.5025 14 11.8889 14Z"/></g><defs><clipPath id="slides-pages-icon-clip"><rect width="16" height="16" fill="white"/></clipPath></defs></svg>', pt = "Pro", dt = g(16, 24, '<rect width="20" height="12" x="2" y="6" rx="2"/>', "2"), ut = g(
  16,
  24,
  '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>',
  "2"
), w = "auto", z = 232, V = 4, E = 12, B = "manus-slides:aspect-ratio-seen";
function U(i, t) {
  const e = i ? at[i] : void 0;
  return e ? e(t) : "";
}
function ht(i) {
  const e = it(i, 20);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="${e.x}" y="${e.y}" width="${e.width}" height="${e.height}" rx="${N.rx}" stroke="currentColor" stroke-width="${N.strokeWidth}"/></svg>`;
}
class mt extends HTMLElement {
  _props = {};
  open = !1;
  ratioSeen = !1;
  showRatioNew = !1;
  submenu;
  submenuCloseTimer;
  previousRatio = null;
  clearingConflict = !1;
  root;
  onDocumentPointerDown = (t) => {
    this.open && !t.composedPath().includes(this) && (this.open = !1, this.submenu = void 0, this.render());
  };
  onDocumentKeyDown = (t) => {
    this.open && t.key === "Escape" && (t.preventDefault(), this.submenu ? this.closeSubmenu() : this.closeMenu());
  };
  closeMenu() {
    this.open = !1, this.submenu = void 0, this.render(), this.root.querySelector(".trigger")?.focus();
  }
  closeSubmenu() {
    const t = this.submenu === "pages" ? ".page-entry" : ".ratio-entry:not(.page-entry)";
    this.submenu = void 0, this.render(), this.root.querySelector(t)?.focus();
  }
  onKeyDown = (t) => {
    const e = t.target;
    if (!(t instanceof KeyboardEvent) || !(e instanceof HTMLButtonElement)) return;
    if (this.open && t.key === "Tab") {
      this.closeMenu();
      return;
    }
    const r = getComputedStyle(this).direction === "rtl";
    if (t.key === (r ? "ArrowLeft" : "ArrowRight") && e.matches(".ratio-entry")) {
      t.preventDefault(), e.click();
      return;
    }
    if (t.key === (r ? "ArrowRight" : "ArrowLeft") && this.submenu) {
      t.preventDefault(), this.closeSubmenu();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(t.key)) return;
    if (t.preventDefault(), this.cancelSubmenuClose(), e.matches(".trigger")) {
      this.open || e.click(), this.root.querySelector(".option.selected:not(:disabled), .ratio-entry.expanded")?.focus();
      return;
    }
    const p = e.closest(".menu");
    if (!p) return;
    const s = Array.from(p.querySelectorAll("button:not(:disabled)")), n = t.key === "ArrowDown" ? 1 : -1, d = (s.indexOf(e) + n + s.length) % s.length;
    s[t.key === "Home" ? 0 : t.key === "End" ? s.length - 1 : d]?.focus();
  };
  constructor() {
    super(), this.root = this.attachShadow({ mode: "open" }), this.root.addEventListener("keydown", this.onKeyDown);
  }
  set props(t) {
    const e = this.root.activeElement?.matches(".trigger");
    this._props = t ?? {}, this.render(), e && this.root.querySelector(".trigger")?.focus();
  }
  get props() {
    return this._props;
  }
  connectedCallback() {
    document.addEventListener("pointerdown", this.onDocumentPointerDown), document.addEventListener("keydown", this.onDocumentKeyDown), this.render();
  }
  disconnectedCallback() {
    document.removeEventListener("pointerdown", this.onDocumentPointerDown), document.removeEventListener("keydown", this.onDocumentKeyDown), this.cancelSubmenuClose();
  }
  cancelSubmenuClose = () => {
    this.submenuCloseTimer !== void 0 && (clearTimeout(this.submenuCloseTimer), this.submenuCloseTimer = void 0);
  };
  scheduleSubmenuClose = () => {
    !this.submenu || this.submenuCloseTimer !== void 0 || (this.submenuCloseTimer = setTimeout(() => {
      this.submenuCloseTimer = void 0, this.submenu = void 0, this.render();
    }, 150));
  };
  render() {
    this.cancelSubmenuClose();
    const t = this._props.value, e = this._props.options ?? [], r = e.find((o) => o.value === t) ?? e[0], p = this._props.launch_data ? this._props.aspect_ratio : void 0, s = this._props.launch_data ? this._props.page_num : void 0, n = p ? ot(r, this._props) : void 0, d = st(this._props);
    (this.submenu === "ratio" && (!n || n.disabled) || this.submenu === "pages" && !s) && (this.submenu = void 0);
    const h = p?.auto_label ?? "Auto";
    this.root.innerHTML = `
      <style>
        :host { display: inline-block; position: relative; font-family: inherit; }
        button { font-family: inherit; }
        .trigger {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          height: var(--ui-density-small-row-height, 32px);
          border: 1px solid var(--border-main, #0000001f);
          cursor: pointer;
          padding-inline: 7px 8px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 400;
          line-height: 20px;
          letter-spacing: -0.15px;
          color: var(--text-secondary, #535350);
          background: transparent;
          transition: background 120ms ease;
        }
        .trigger:hover { background: var(--fill-tsp-white-main, rgba(0, 0, 0, 0.04)); }
        .trigger-icon {
          display: inline-flex;
          width: 16px;
          height: 16px;
          align-items: center;
          justify-content: center;
          color: var(--icon-tertiary, #8f8f8c);
        }
        .chevron {
          display: inline-flex;
          color: var(--icon-tertiary, #8f8f8c);
          transition: transform 120ms ease;
        }
        .chevron.open { transform: rotate(180deg); }
        .menu {
          position: fixed;
          inset: auto;
          margin: 0;
          z-index: 1000;
          box-sizing: border-box;
          width: 302px;
          max-height: calc(100dvh - 24px);
          overflow-y: auto;
          overscroll-behavior: contain;
          max-width: calc(100vw - 32px);
          display: flex;
          flex-direction: column;
          padding: 4px;
          border: none;
          border-radius: 12px;
          background: var(--background-menu-white, #ffffff);
          outline: 0.5px solid var(--slide-mode-menu-border, #00000024);
          outline-offset: -0.5px;
          box-shadow: 0 4px 11px 0 var(--slide-mode-menu-shadow, #00000026);
          backdrop-filter: blur(40px);
        }
        .option {
          display: flex;
          align-items: flex-start;
          min-height: 36px;
          width: 100%;
          border: none;
          cursor: pointer;
          text-align: start;
          padding: 8px;
          padding-inline-start: 11px;
          line-height: 20px;
          border-radius: 8px;
          background: transparent;
          color: var(--text-primary, #34322d);
        }
        .option[data-value] .label { font-weight: 500; }
        .option:hover { background: var(--fill-tsp-white-light, rgba(0, 0, 0, 0.03)); }
        .option.selected { background: var(--fill-tsp-white-light, rgba(0, 0, 0, 0.03)); }
        /* 压暗打在子元素而不是按钮本体：::after tooltip 不能跟着半透明。 */
        .option[disabled], .menu [aria-disabled='true'] { cursor: not-allowed; position: relative; }
        .option[disabled] > * { opacity: 0.5; }
        .ratio-entry[aria-disabled='true'] > * { opacity: 0.45; }
        .option[disabled]:hover, .menu [aria-disabled='true']:hover { background: transparent; }
        /* 禁用态 hover tooltip（样式对齐主站 Tooltip black variant：暗底白字圆角）。
           disabled 按钮不派发 JS 鼠标事件但 CSS :hover 仍然命中，纯 CSS 实现。 */
        .option[data-tooltip]::after {
          content: attr(data-tooltip);
          position: absolute;
          bottom: calc(100% + 4px);
          left: 50%;
          transform: translateX(-50%);
          width: max-content;
          box-sizing: border-box;
          max-width: 100%;
          padding: 4px 8px;
          border-radius: 8px;
          background: var(--background-menu-tooltips, black);
          color: var(--text-white, #ffffff);
          font-size: 12px;
          line-height: 16px;
          font-weight: 400;
          white-space: normal;
          text-align: center;
          pointer-events: none;
          opacity: 0;
          visibility: hidden;
          transition: opacity 120ms ease 0ms, visibility 0ms 120ms;
          z-index: 1;
        }
        .option[data-tooltip]:hover::after, .option[data-tooltip]:focus-visible::after {
          opacity: 1;
          visibility: visible;
          transition: opacity 120ms ease 100ms, visibility 0ms 100ms;
        }
        .option-icon {
          display: flex;
          width: 16px;
          height: 20px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          color: var(--icon-secondary, #535350);
        }
        .body {
          margin-inline-start: 8px;
          display: flex;
          flex: 1;
          min-width: 0;
          gap: 2px;
          flex-direction: column;
          align-items: flex-start;
        }
        .label-row {
          display: flex;
          height: 20px;
          width: 100%;
          align-items: center;
          gap: 6px;
        }
        .label {
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-size: 14px;
          font-weight: 400;
          color: var(--text-primary, #34322d);
        }
        .badge {
          display: flex;
          height: 18px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          align-self: flex-start;
          border: 1px solid var(--border-dark, #00000029);
          border-start-start-radius: 8px;
          border-start-end-radius: 10px;
          border-end-end-radius: 10px;
          border-end-start-radius: 0;
          padding-inline: 6px;
          font-size: 12px;
          font-weight: 500;
          line-height: 16px;
          color: var(--text-tertiary, #8f8f8c);
        }
        .description {
          width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          font-size: 12px;
          font-weight: 400;
          color: var(--text-tertiary, #8f8f8c);
        }
        .check {
          margin-inline-start: 8px;
          display: flex;
          width: 22px;
          height: 20px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          align-self: flex-start;
          color: var(--icon-primary, #34322d);
          visibility: hidden;
        }
        .check.active { visibility: visible; }
        /* 分隔线（DESIGN.md 菜单）：1px border/main，上下 4px，左右缩进 12px。 */
        .divider { flex-shrink: 0; height: 1px; margin: 4px 12px; background: var(--border-main); }
        /* Aspect ratio 入口行：图标 20 格子里 16，标题 14/20，当前值 12/16 text/tertiary，
           ChevronRight 16 icon/tertiary，间距 4；展开时底色 fill/tsp/white/main。 */
        .ratio-entry { align-items: center; gap: 8px; padding-inline-start: 10px; }
        .ratio-entry .mark {
          flex: none;
          display: inline-flex;
          align-items: center;
          height: 20px;
          padding-inline: 5px;
          border-radius: 4px;
          background: var(--fill-blue);
          color: var(--text-blue);
          font-size: 12px;
          line-height: 16px;
          font-weight: 400;
        }
        .ratio-entry .label { white-space: normal; overflow-wrap: anywhere; }
        .ratio-entry:dir(rtl) .chev { transform: scaleX(-1); }
        .ratio-entry:hover, .ratio-entry.expanded { background: var(--fill-tsp-white-main); }
        .ratio-entry .option-icon { width: 20px; height: 20px; }
        .ratio-entry .body { flex-direction: row; align-items: center; flex-wrap: wrap; gap: 8px; margin-inline-start: 0; }
        .ratio-value {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          line-height: 16px;
          font-variant-numeric: tabular-nums;
          color: var(--text-tertiary);
        }
        .ratio-value .chev { display: inline-flex; color: var(--icon-tertiary); }
        /* 二级菜单：外层同一级菜单，宽 232。项 p-8、圆角 8、hover fill/tsp/white/main，
           打勾 16 放在 20 格子里。 */
        .submenu { width: ${z}px; }
        .submenu:not(.page-sub) .sub-option { padding-block: 7px; }
        .sub-option {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          border: none;
          cursor: pointer;
          text-align: start;
          padding: 8px;
          border-radius: 8px;
          background: transparent;
          font-size: 14px;
          color: var(--text-primary);
        }
        .sub-option:hover { background: var(--fill-tsp-white-main); }
        .sub-option .text { flex: 1; display: flex; align-items: center; gap: 8px; min-width: 0; }
        .sub-option .shape {
          display: flex;
          height: 20px;
          width: 20px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          color: var(--icon-secondary);
        }
        .sub-option .lines { display: flex; flex-direction: column; gap: 1px; }
        .sub-option .name { font-size: 14px; line-height: 20px; color: var(--text-primary); }
        .sub-option .px {
          font-size: 12px;
          line-height: 16px;
          font-variant-numeric: tabular-nums;
          color: var(--text-tertiary);
        }
        .sub-option .sub-check {
          display: flex;
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          color: var(--icon-primary);
          visibility: hidden;
        }
        .sub-option .sub-check.active { visibility: visible; }
        .sub-option[data-ratio][aria-checked="true"]:not([data-ratio="auto"]) {
          background: var(--fill-blue);
          outline: 1px solid var(--border-blue);
          outline-offset: -1px;
        }
        .sub-option[data-ratio][aria-checked="true"]:not([data-ratio="auto"]) :is(.shape, .sub-check) { color: var(--icon-blue); }
        .sub-option.supported .name { font-weight: 500; }
        .sub-option.supported .shape { color: var(--icon-primary); }
        .sub-option[aria-disabled="true"] > * { opacity: 0.34; }
        .sub-option[data-ratio="auto"][aria-checked="true"] { background: var(--fill-tsp-white-light); }
        .menu button:focus-visible, .menu .sub-option[data-ratio][aria-checked]:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: -2px;
        }
        /* Pro Tag：照主站视频模型菜单的 Pro 标签（VideoEntryQuickStarts / VideoGenerationPromptPopover
           的 proTagClassName）：圆角 5，fill/tsp/white/main 底，text/primary 字，12/16 · 700 衬线，
           上下 1、左右 6。字体栈同主站 .font-serif（LibreBaskerville 由宿主页面的 @font-face 提供）。 */
        .sub-option .pro-tag {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          padding: 1px 6px;
          border-radius: 5px;
          background: var(--fill-tsp-white-main);
          font-family: LibreBaskerville, Georgia, Cambria, ui-serif, 'Times New Roman', Times, serif;
          font-size: 12px;
          line-height: 16px;
          font-weight: 700;
          color: var(--text-primary);
        }
        .page-sub .sub-option .text { align-items: center; gap: 4px; }
        .page-sub .sub-option .name { font-variant-numeric: tabular-nums; }
      </style>
      <button type="button" class="trigger" aria-haspopup="menu" aria-expanded="${this.open}">
        <span class="trigger-icon">${U(r?.icon, 16)}</span>
        <span>${r ? b(r.label) : ""}</span>
        <span class="chevron ${this.open ? "open" : ""}">${rt}</span>
      </button>
      ${this.open ? `<div class="menu" role="menu" aria-label="Slides style" popover="manual">
              ${e.map((o) => {
      const l = o.value === (t ?? r?.value), a = O(o, this._props.quality_mode), c = a && o.disabled_tooltip ? ` data-tooltip="${x(o.disabled_tooltip)}"` : "";
      return `<button type="button" class="option ${l ? "selected" : ""}" role="menuitemradio" aria-checked="${l}" ${a ? "disabled" : ""}${c} data-value="${x(o.value)}">
                    <span class="option-icon">${U(o.icon, 16)}</span>
                    <span class="body">
                      <span class="label-row">
                        <span class="label">${b(o.label)}</span>
                        ${o.badge ? `<span class="badge">${b(o.badge)}</span>` : ""}
                      </span>
                      ${o.description ? `<span class="description">${b(o.description)}</span>` : ""}
                    </span>
                    <span class="check ${l ? "active" : ""}">${lt}</span>
                  </button>`;
    }).join("")}
              ${n || s ? '<div class="divider" role="separator"></div>' : ""}
              ${n ? this.renderRatioEntry(n, p, h) : ""}
              ${s ? this.renderPageEntry(s, d) : ""}
            </div>
            ${n && this.submenu === "ratio" ? this.renderRatioMenu(n, p, h) : ""}
            ${s && this.submenu === "pages" ? this.renderPageMenu(s, d) : ""}` : ""}
    `;
    const f = this.root.querySelector(".trigger"), m = this.root.querySelector(".menu:not(.submenu)");
    if (this.isConnected && f && m && typeof m.showPopover == "function") {
      m.showPopover();
      const o = f.getBoundingClientRect(), l = m.getBoundingClientRect(), a = E, c = 8, u = getComputedStyle(this).direction === "rtl" ? o.right - l.width : o.left, k = Math.min(
        Math.max(u, a),
        window.innerWidth - l.width - a
      ), y = window.innerHeight - o.bottom >= l.height + c ? o.bottom + c : Math.max(a, o.top - l.height - c);
      m.style.left = `${k}px`, m.style.top = `${y}px`;
    }
    const _ = this.root.querySelector(".ratio-entry:not(.page-entry)"), $ = this.root.querySelector(".page-entry"), v = this.root.querySelector(".submenu"), M = this.submenu === "pages" ? $ : _;
    if (this.isConnected && m && M && v && typeof v.showPopover == "function") {
      v.showPopover();
      const o = m.getBoundingClientRect(), l = M.getBoundingClientRect(), a = v.getBoundingClientRect(), c = E, u = V, k = o.right + u, y = o.left - u - a.width, S = k + a.width <= window.innerWidth - c, L = y >= c, W = getComputedStyle(this).direction === "rtl", Z = L && (W || !S) ? y : S ? k : o.left;
      !L && !S && (m.style.visibility = "hidden");
      const F = Math.max(
        c,
        Math.min(l.top - 4, window.innerHeight - a.height - c)
      );
      v.style.left = `${Z}px`, v.style.top = `${F}px`;
    }
    f?.addEventListener("click", (o) => {
      if (this.open) return this.closeMenu();
      try {
        this.ratioSeen ||= localStorage.getItem(B) === "1";
      } catch {
      }
      this.showRatioNew = !this.ratioSeen, this.open = !0, this.render(), o.detail || this.root.querySelector(".option.selected:not(:disabled)")?.focus();
    });
    const P = (o, l) => {
      if (!o) return;
      if (o.getAttribute("aria-disabled") === "true") {
        o.addEventListener("pointerenter", this.scheduleSubmenuClose);
        return;
      }
      const a = () => {
        if (this.cancelSubmenuClose(), this.submenu !== l && (this.submenu = l, this.render(), this.submenu === "ratio" && !this.ratioSeen && this._props.aspect_ratio?.new_label)) {
          this.ratioSeen = !0;
          try {
            localStorage.setItem(B, "1");
          } catch {
          }
        }
      };
      o.addEventListener("pointerenter", (c) => {
        const u = m?.getBoundingClientRect();
        c.pointerType === "touch" || u && Math.max(u.left, window.innerWidth - u.right) < z + V + E || a();
      }), o.addEventListener("click", (c) => {
        a(), c.detail || this.root.querySelector('.sub-option[aria-checked="true"]')?.focus();
      });
    };
    if (P(_, "ratio"), P($, "pages"), v?.addEventListener("pointerenter", this.cancelSubmenuClose), this.root.querySelectorAll(".option[data-value]").forEach((o) => {
      o.addEventListener("pointerenter", this.scheduleSubmenuClose), o.addEventListener("click", () => {
        const l = e.find((a) => a.value === o.dataset.value);
        !l || O(l, this._props.quality_mode) || (l.value !== t && this.emitChange(l.value, l.data), this.closeMenu());
      });
    }), this.root.querySelectorAll(".sub-option").forEach((o) => {
      o.addEventListener("click", (l) => {
        const { ratio: a, pageNum: c } = o.dataset;
        if (a && n && !n.disabled) {
          if (a !== w && !C(a)) return;
          if (a !== w && !n.allowed.includes(a)) {
            this.showTemplateToast(n.notice);
            return;
          }
          const u = a === w ? null : a;
          u !== n.current && (this.emitChange(r?.value, { aspectRatio: u }), l.isTrusted && this.trackChoice({ event: "slides_aspect_ratio_click", params: { aspect_ratio: a } }));
        } else if (c === w || K(c)) {
          const u = c === w ? null : c;
          u !== d && (this.emitChange(r?.value, { pageNum: u }), l.isTrusted && this.trackChoice({ event: "slides_template_page_num_click", params: { page_num: c } }));
        }
        this.closeMenu();
      });
    }), this.isConnected) {
      const o = this._props.launch_data?.aspectRatio, l = this._props.launch_data?.template, a = (y) => !!(l && n && !n.disabled && C(y) && !n.allowed.includes(y)), c = a(o), u = a(this.previousRatio), k = c && !this.clearingConflict;
      this.clearingConflict = c, this.previousRatio = n?.current ?? null, k && this.emitChange(r?.value, { aspectRatio: null }), u && this.showTemplateToast(n?.notice);
    }
  }
  trackChoice(t) {
    this.dispatchEvent(new CustomEvent(X, { detail: t, bubbles: !0, composed: !0 }));
  }
  emitChange(t, e) {
    this.dispatchEvent(new CustomEvent("slides-style-change", {
      detail: { value: t, data: e },
      bubbles: !0,
      composed: !0
    }));
  }
  showTemplateToast(t) {
    t && this.emitToast({ id: "aspect-ratio-template", action: "show", variant: "info", title: t });
  }
  /** 发一条宿主 toast 指令（fire-and-forget，协议见 @manus/addon-kit/protocol）。 */
  emitToast(t) {
    try {
      this.dispatchEvent(
        new CustomEvent(Y, { detail: t, bubbles: !0, composed: !0 })
      );
    } catch (e) {
      console.error("[style-switch] toast command failed", e);
    }
  }
  renderRatioEntry(t, e, r) {
    const p = e?.label ?? "Aspect ratio", s = t.current ? T(t.current) : r, n = t.disabled && t.tooltip ? ` data-tooltip="${x(t.tooltip)}" aria-description="${x(t.tooltip)}"` : "", d = this.submenu === "ratio", h = t.disabled ? 'aria-disabled="true"' : `aria-haspopup="menu" aria-expanded="${d}"`, f = this.showRatioNew && !t.disabled && e?.new_label ? `<span class="mark">${b(e.new_label)}</span>` : "";
    return `<button type="button" role="menuitem" class="option ratio-entry ${d ? "expanded" : ""}" ${h}${n}>
        <span class="option-icon">${dt}</span>
        <span class="body"><span class="label">${b(p)}</span>${f}</span>
        <span class="ratio-value">${b(s)}${t.disabled ? "" : `<span class="chev">${I}</span>`}</span>
      </button>`;
  }
  /** Pages 入口行：样式和 Aspect ratio 入口行相同，左边「Pages」，右边当前区间或 Auto。 */
  renderPageEntry(t, e) {
    return `<button type="button" role="menuitem" class="option ratio-entry page-entry ${this.submenu === "pages" ? "expanded" : ""}" aria-haspopup="menu" aria-expanded="${this.submenu === "pages"}">
        <span class="option-icon">${ct}</span>
        <span class="body"><span class="label">${b(t.label ?? "Pages")}</span></span>
        <span class="ratio-value">${b(e ? H(e) : t.auto_label ?? "Auto")}<span class="chev">${I}</span></span>
      </button>`;
  }
  /** Pages 二级菜单：Auto + 5 个区间，Pro 档只标 Tag，当前项右边打勾。 */
  renderPageMenu(t, e) {
    const p = [
      { value: null, label: t.auto_label ?? "Auto", isPro: !1 },
      ...G.map((s) => ({ ...s, label: H(s.value) }))
    ].map(({ value: s, label: n, isPro: d }) => {
      const h = s === e;
      return `<button type="button" class="sub-option" role="menuitemradio" aria-checked="${h}" data-page-num="${x(s ?? w)}">
        <span class="text"><span class="name">${b(n)}</span>${d ? `<span class="pro-tag">${pt}</span>` : ""}</span>
        <span class="sub-check ${h ? "active" : ""}">${j}</span>
      </button>`;
    });
    return `<div class="menu submenu page-sub" role="menu" aria-label="${x(t.label ?? "Pages")}" popover="manual">
      ${p.join("")}
    </div>`;
  }
  renderRatioMenu(t, e, r) {
    const p = (n) => {
      const d = n === t.current, h = n !== null && !t.allowed.includes(n), f = n && !h && this._props.launch_data?.template, m = n ? ht(n) : ut, _ = n ? T(n) : r, $ = n ? `<span class="px">${b(et(n))}</span>` : "";
      return `<button type="button" class="sub-option ${f ? "supported" : ""}" role="menuitemradio" aria-checked="${d}"${h ? ' aria-disabled="true"' : ""} data-ratio="${x(n ?? w)}">
        <span class="text"><span class="shape">${m}</span><span class="lines"><span class="name">${b(_)}</span>${$}</span></span>
        <span class="sub-check ${d ? "active" : ""}">${j}</span>
      </button>`;
    }, s = Q.map((n) => n.map(p).join(""));
    return `<div class="menu submenu" role="menu" aria-label="${x(e?.label ?? "Aspect ratio")}" popover="manual">
      ${p(null)}${s.join('<div class="divider" role="separator"></div>')}
    </div>`;
  }
}
function b(i) {
  return i.replace(/[&<>]/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[t] ?? t);
}
function x(i) {
  return b(i).replace(/"/g, "&quot;");
}
customElements.get(q) || customElements.define(q, mt);
export {
  mt as SlidesStyleSwitch
};
