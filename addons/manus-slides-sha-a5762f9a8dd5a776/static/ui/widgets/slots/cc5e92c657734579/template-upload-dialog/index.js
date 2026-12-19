import { d } from "../../../chunks/hostSurface-DyLQqBF-.js";
import { c as n } from "../../../chunks/runtime.browser-BbxQFoV5.js";
const l = "manus-slides--template-upload-dialog", c = 50 * 1024 * 1024;
class p extends HTMLElement {
  _props = {};
  root;
  appliedLocale;
  l10n = n();
  constructor() {
    super(), this.root = this.attachShadow({ mode: "open" });
  }
  set props(e) {
    this._props = e && typeof e == "object" ? e : {};
    const t = this._props.hostContext?.locale;
    if (t !== this.appliedLocale) {
      this.appliedLocale = t;
      const a = n(t);
      this.l10n = a, a.ready?.then(() => {
        this.l10n === a && this.render();
      });
    }
    this.render();
  }
  get props() {
    return this._props;
  }
  connectedCallback() {
    this.render();
  }
  /** 把选中的文件交回宿主；宿主收窗后转发结果给发起方。 */
  submit(e) {
    const t = this._props.dialog_id;
    if (!t)
      return;
    const a = this.root.querySelector(".share-input"), r = {
      file: e,
      shareToTeam: !!a?.checked
    }, i = {
      id: t,
      action: "close",
      reason: "submit",
      data: r
    };
    this.dispatchEvent(
      new CustomEvent(d, {
        detail: i,
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    const e = (r) => this.l10n.t(r), t = this._props.feedback_url;
    this.root.innerHTML = `
      <style>
        :host {
          display: block; padding: 0 20px 20px;
          font-family: inherit; color: var(--text-primary, #34322d);
        }
        .share {
          display: flex; align-items: center; gap: 8px; margin-bottom: 12px;
          font-size: 14px; line-height: 20px; cursor: pointer;
        }
        .share-input { width: 16px; height: 16px; accent-color: var(--text-primary, #34322d); }
        /*
         * 虚线：1.5px Border/dark（2026-11-19 设计要求加粗，比 9.1 的 1px 粗），宽度超过 300 的区域用 3 / 3。
         * border-dashed 定不了长度，用 SVG 画。
         */
        .area {
          /* shadow DOM 不继承页面的 border-box：不写的话 24 的内边距会把 200 撑成 248。 */
          position: relative; box-sizing: border-box;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 8px; height: 200px; padding: 24px; cursor: pointer; text-align: center;
          border-radius: 12px; transition: background-color 150ms, color 150ms;
        }
        /* SVG 内缩 0.75px，rect 铺满它：1.5px 描边正好落在区域边缘内侧（几何属性不写进 CSS，Safari 不认）。 */
        .dash {
          position: absolute; inset: 0.75px; width: calc(100% - 1.5px); height: calc(100% - 1.5px);
          overflow: visible; pointer-events: none;
        }
        .dash rect {
          fill: none; stroke: var(--border-dark, #34322d29); stroke-width: 1.5; stroke-dasharray: 3 3;
          transition: stroke 150ms;
        }
        /*
         * 悬停、按下：铺一层 fill/tsp/white/light（同 Secondary 按钮的 Hover，13.3），虚线和文字不变，
         * 只在有鼠标的设备上生效（触屏的 :hover 会粘住）。写在拖入态前面，拖入时以拖入态为准。
         */
        @media (hover: hover) {
          .area:hover { background: var(--fill-tsp-white-light, #37352f0a); }
        }
        .area:active { background: var(--fill-tsp-white-light, #37352f0a); }
        /* 拖入时按 14.12：底色 fill/blue，虚线、图标和文字都换成 icon/blue，虚线长度不变。 */
        .area.dragging {
          background: var(--fill-blue, #4a5bd60f); color: var(--icon-blue, #4a5bd6);
        }
        .area.dragging .dash rect { stroke: var(--icon-blue, #4a5bd6); }
        .area.dragging .link { color: inherit; }
        .area p { margin: 0; font-size: 14px; line-height: 20px; letter-spacing: -0.154px; }
        .link { color: var(--text-blue, #4a5bd6); }
        @media (prefers-reduced-motion: reduce) {
          .area, .dash rect { transition: none; }
        }
        .feedback { margin-top: 12px; text-align: center; font-size: 13px; line-height: 18px; }
        .feedback a {
          text-decoration: underline;
          color: var(--text-secondary, #858481);
        }
      </style>
      ${this._props.team_account ? `<label class="share"><input type="checkbox" class="share-input" />${o(
      e("Share with my team")
    )}</label>` : ""}
      <div class="area">
        <svg class="dash" aria-hidden="true"><rect width="100%" height="100%" rx="11.25" /></svg>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
        <p><span>${o(e("Drag a pptx file or "))}</span><span class="link">${o(
      e("click to upload")
    )}</span></p>
      </div>
      <input type="file" class="file" accept=".ppt,.pptx" hidden />
      ${t ? `<div class="feedback"><a target="_blank" rel="noreferrer">${o(
      e("Share your feedback")
    )}</a></div>` : ""}
    `;
    const a = this.root.querySelector(".feedback a");
    a && t && (a.href = t), this.wireUpload();
  }
  /** 选文件（点击 / 拖放）；只做格式与大小校验，能否转换由服务端判定。 */
  wireUpload() {
    const e = this.root.querySelector(".area"), t = this.root.querySelector(".file");
    if (!e || !t)
      return;
    const a = (r) => {
      if (r) {
        if (!/\.pptx?$/i.test(r.name) || r.size > c) {
          const i = e.querySelector("p");
          i && (i.textContent = this.l10n.t(
            "Please upload a valid PowerPoint (.ppt, .pptx) file"
          ));
          return;
        }
        this.submit(r);
      }
    };
    e.addEventListener("click", () => t.click()), t.addEventListener("change", () => a(t.files?.[0]));
    for (const r of ["dragenter", "dragover"])
      e.addEventListener(r, (i) => {
        i.preventDefault(), e.classList.add("dragging");
      });
    e.addEventListener("dragleave", () => e.classList.remove("dragging")), e.addEventListener("drop", (r) => {
      r.preventDefault(), e.classList.remove("dragging"), a(r.dataTransfer?.files?.[0]);
    });
  }
}
function o(s) {
  return s.replace(
    /[&<>"']/g,
    (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : e === '"' ? "&quot;" : "&#39;"
  );
}
customElements.get(l) || customElements.define(l, p);
export {
  p as TemplateUploadDialog
};
