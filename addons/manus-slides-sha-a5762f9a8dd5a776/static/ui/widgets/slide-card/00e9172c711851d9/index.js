import { w as m } from "../../chunks/widgetTag-eqiR3RxC.js";
const p = m("manus-slides--slide-card", import.meta.url), h = 1280, g = 720;
class x extends HTMLElement {
  _props = {};
  root;
  resizeObserver;
  /**
   * 已写进 iframe 的 HTML：同一 HTML 不重复加载 srcdoc。
   * 不做流式节流：#18（2026-07-14）起没有工具把参数流式推给本卡，props 只在回放旧会话时
   * 一次给出完整 HTML。以后若重新绑定 tool_streaming，再按增量频率给 srcdoc 写入加节流。
   */
  renderedHtml = "";
  constructor() {
    super(), this.root = this.attachShadow({ mode: "open" });
  }
  set props(e) {
    this._props = e ?? {}, this.render();
  }
  get props() {
    return this._props;
  }
  connectedCallback() {
    this.render();
  }
  disconnectedCallback() {
    this.resizeObserver?.disconnect();
  }
  // 宿主用 Element.moveBefore 移动消息流卡片时只调用本回调（mono#3793），不走上面的断开 /
  // 重连重建。空实现：卡片始终在文档中，ResizeObserver 继续有效；卡内没有视口浮层。
  connectedMoveCallback() {
  }
  render() {
    const e = f(this._props.state), r = f(e?.arguments), s = i(e, "html") ?? i(r, "text_html_code") ?? "", o = i(e, "slideId") ?? i(r, "slide_id") ?? u(e?.slideNumber) ?? u(r?.slide_number), n = this._props.status ?? i(e, "status") ?? "streaming", b = n === "start" || n === "streaming" || n === "argumentsFinished";
    this.ensureShell();
    const a = this.root.querySelector(".title-text");
    a && (a.textContent = o ? `Slide ${o}` : this._props.title ?? "Slide draft");
    const d = this.root.querySelector(".status");
    d && (d.hidden = !b);
    const l = this.root.querySelector(".empty");
    l && (l.hidden = !!s);
    const c = this.root.querySelector(".slide-render");
    c && s !== this.renderedHtml && (this.renderedHtml = s, c.srcdoc = s), this.observeStage();
  }
  // 外壳（样式、标题、状态、iframe）只建一次，之后只更新文本和 srcdoc：
  // 重建外壳会把 iframe 摘下重挂，流式写入期间每个增量都会重新加载。
  ensureShell() {
    if (this.root.querySelector(".card"))
      return;
    this.root.innerHTML = `
      <style>
        :host { display: block; font-family: inherit; color: var(--text-primary, #1f2328); }
        .card {
          width: min(100%, 640px);
          overflow: hidden;
          border: 1px solid var(--border-dark, rgba(127, 127, 127, 0.24));
          border-radius: 12px;
          background: var(--background-menu-white, #ffffff);
        }
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          min-height: 48px;
          padding: 10px 14px;
          border-bottom: 1px solid var(--border-main, rgba(127, 127, 127, 0.16));
          box-sizing: border-box;
        }
        .title {
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 650;
        }
        .title-text {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .icon {
          width: 18px;
          height: 18px;
          border-radius: 5px;
          border: 1.5px solid currentColor;
          position: relative;
          flex: 0 0 auto;
        }
        .icon::before {
          content: "";
          position: absolute;
          left: 4px;
          right: 4px;
          top: 5px;
          height: 1.5px;
          background: currentColor;
          box-shadow: 0 4px 0 currentColor;
        }
        .status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--text-tertiary, #7b7f87);
          font-size: 13px;
          font-weight: 500;
          white-space: nowrap;
        }
        .status[hidden], .empty[hidden] { display: none; }
        .dot {
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: #2563eb;
          animation: pulse 1.1s ease-in-out infinite;
        }
        .stage {
          position: relative;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #f4f4f5;
        }
        .slide-render {
          position: absolute;
          top: 0;
          left: 0;
          width: ${h}px;
          height: ${g}px;
          border: none;
          transform-origin: top left;
          transform: scale(var(--slide-scale, 0.5));
          background: #ffffff;
          pointer-events: none;
        }
        .empty {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-tertiary, #7b7f87);
          font-size: 13px;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.35; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1); }
        }
      </style>
      <section class="card">
        <header class="header">
          <div class="title">
            <span class="icon" aria-hidden="true"></span>
            <span class="title-text"></span>
          </div>
          <div class="status" hidden><span class="dot"></span><span>Writing</span></div>
        </header>
        <div class="stage">
          <div class="empty">Waiting for slide HTML...</div>
        </div>
      </section>
    `;
    const e = document.createElement("iframe");
    e.className = "slide-render", e.setAttribute("sandbox", ""), e.setAttribute("scrolling", "no"), e.setAttribute("tabindex", "-1"), e.setAttribute("aria-hidden", "true"), this.root.querySelector(".stage")?.prepend(e), this.renderedHtml = "";
  }
  observeStage() {
    this.resizeObserver?.disconnect();
    const e = this.root.querySelector(".stage"), r = this.root.querySelector(".slide-render");
    if (!e || !r)
      return;
    const s = () => {
      const o = e.clientWidth / h;
      r.style.setProperty("--slide-scale", String(o));
    };
    s(), typeof ResizeObserver < "u" && (this.resizeObserver = new ResizeObserver(s), this.resizeObserver.observe(e));
  }
}
function f(t) {
  return y(t) ? t : void 0;
}
function y(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function i(t, e) {
  const r = t?.[e];
  return typeof r == "string" ? r : void 0;
}
function u(t) {
  return typeof t == "number" && Number.isFinite(t) ? String(t) : void 0;
}
customElements.get(p) || customElements.define(p, x);
export {
  x as SlideHTMLCard
};
