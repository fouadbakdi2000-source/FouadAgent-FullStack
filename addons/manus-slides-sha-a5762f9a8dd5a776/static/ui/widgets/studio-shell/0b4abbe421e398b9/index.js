import { M as f, c as P, a as F, b as D, d as O, e as b, f as w, g as N, h as H, i as W, j as G, k as B, l as y, m as V } from "../../chunks/shellShared-dYAehq_d.js";
import { c as _ } from "../../chunks/hostSurface-DyLQqBF-.js";
import { w as q } from "../../chunks/widgetTag-eqiR3RxC.js";
const Y = "manus-addon:hostFullscreen", K = "manus-addon:hostFullscreenChanged", T = q("manus-slides--studio-shell", import.meta.url), j = 500, X = 12, L = 30 * 1e3, C = 300 * 1e3, z = 2e3, A = 3, $ = 30 * 1e3, J = 3, Q = 300 * 1e3;
function E(o) {
  return typeof o == "object" && o !== null && !Array.isArray(o);
}
function u(o) {
  return E(o) ? o : {};
}
function c(o, e) {
  const t = o[e];
  return typeof t == "string" ? t : void 0;
}
function g(o) {
  if (!o)
    return "";
  const e = u(o.resource);
  return c(e, "uri") ?? c(e, "resourceUri") ?? c(u(o), "resourceUri") ?? o.uri ?? "";
}
function k(o) {
  return c(u(o?.frontend), "url") ?? "";
}
function Z(o) {
  const e = u(o?.events), t = u(o?.api);
  return c(e, "stream") ?? c(t, "eventStreamUrl") ?? c(t, "event_stream_url") ?? "";
}
function m(o) {
  const e = Z(o);
  if (!e)
    return "";
  let t;
  try {
    t = new URL(e);
  } catch {
    return "";
  }
  if (t.protocol !== "http:" && t.protocol !== "https:" || t.username || t.password)
    return "";
  const r = u(o?.auth), i = c(r, "type"), s = c(r, "token")?.trim();
  if (s && (i === void 0 || i === "bearer") && t.searchParams.set("addon_token", s), "sessionUid" in r) {
    const h = c(r, "sessionUid")?.trim();
    h ? t.searchParams.set("session_uid", h) : t.searchParams.delete("session_uid");
  }
  return t.toString();
}
function S(o) {
  const e = u(o?.auth);
  return `${c(e, "type") ?? ""}:${c(e, "token") ?? ""}`;
}
function M(o) {
  return c(u(o?.auth), "token")?.trim() ?? "";
}
function I(o) {
  return [m(o), S(o)].join("\0");
}
function ee(o, e) {
  const t = u(o?.auth), r = t.expiresAt, i = t.expiresInSeconds, s = typeof i == "number" && Number.isFinite(i) && i > 0 ? i * 1e3 : C * 2, h = typeof r == "number" && Number.isFinite(r) && r > 0 ? r * 1e3 : typeof i == "number" && Number.isFinite(i) && i > 0 ? e + s : void 0;
  if (h !== void 0)
    return h - Math.min(C, s / 2);
}
function te(o, e) {
  const t = u(o?.auth), r = t.expiresAt, i = t.expiresInSeconds;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? r * 1e3 : typeof i == "number" && Number.isFinite(i) && i > 0 ? e + i * 1e3 : 0;
}
function re(o) {
  return o === "initial" ? { action: "retry", stage: "same_url_retry" } : o === "same_url_retry" ? { action: "refresh_auth", stage: "refreshed_auth" } : { action: "stop", stage: "exhausted" };
}
function U(o) {
  const e = u(o), { x: t, y: r, width: i, height: s } = e;
  if (!(typeof t != "number" || typeof r != "number" || typeof i != "number" || typeof s != "number" || ![t, r, i, s].every(Number.isFinite)))
    return { x: t, y: r, width: i, height: s };
}
function ie(o) {
  return o === "sidebar" || o === "center" || o === "full_page" ? o : void 0;
}
function x(o, e = 0) {
  const t = [];
  for (const r of o) {
    const i = u(r), s = c(i, "id"), h = c(i, "label");
    if (!s || !h)
      continue;
    const l = e === 0 && Array.isArray(i.children) ? x(i.children, 1) : [];
    t.push({
      id: s,
      label: h,
      ...c(i, "role") ? { role: c(i, "role") } : {},
      ...c(i, "icon") ? { icon: c(i, "icon") } : {},
      ...i.disabled === !0 ? { disabled: !0 } : {},
      ...i.destructive === !0 ? { destructive: !0 } : {},
      ...l.length > 0 ? { children: l } : {}
    });
  }
  return t;
}
function se(o) {
  return E(o) && typeof o.type == "string";
}
const p = {
  locale: "en",
  mobile: !1,
  theme: "light",
  viewer: "user",
  share: null
}, ne = [
  "allow-forms",
  "allow-popups",
  "allow-downloads",
  "allow-modals",
  "allow-orientation-lock",
  "allow-pointer-lock",
  "allow-presentation",
  "allow-top-navigation-by-user-activation",
  "allow-scripts",
  "allow-popups-to-escape-sandbox"
].join(" "), oe = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; geolocation; microphone; camera; fullscreen *;";
class ae extends HTMLElement {
  root;
  iframe = null;
  // iframe 可见性观察（预热架构，webapp mono#557 打开性能批）：宿主关侧栏时 iframe
  // 隐藏保活（visibility:hidden + inert，焦点被 inert 踢出），重开只翻可见性、不再
  // 触发 load——focus-on-load 不会重放。这里观察布局可见性，从 hidden 恢复时把焦点
  // 交还 iframe（同一守卫：宿主输入中不抢）。IO 只响应布局可见性，切浏览器 tab 不误触。
  iframeLoaded = !1;
  // 收到展示信号时 iframe 还没 load 完：挂起，load 后补聚焦。
  pendingKeyboardFocus = !1;
  currentProps = {};
  connected = !1;
  // widget 握手状态（语义同 AddonWidgetHost 的同名 ref）。
  widgetReady = !1;
  widgetSubscribed = !1;
  contentRevealTimer;
  // 代 widget 在顶层文档对 iframe 元素全屏（Chrome 148+ OOPIF 内请求会挂起）。
  // 状态变化（含浏览器 ESC/系统退出）经 changed 消息回推 widget。
  hostFullscreenActive = !1;
  fullscreenChangeListener;
  postHostFullscreenChanged(e) {
    this.postToWidget({
      protocol: f,
      type: K,
      active: e
    });
  }
  notifyHostFullscreen() {
    const e = this.iframe !== null && this.root.fullscreenElement === this.iframe;
    e !== this.hostFullscreenActive && (this.hostFullscreenActive = e, this.postHostFullscreenChanged(e));
  }
  handleHostFullscreenRequest(e) {
    if (e === "exit") {
      this.iframe && this.root.fullscreenElement === this.iframe && document.exitFullscreen().catch(() => {
      });
      return;
    }
    if (e === "enter") {
      if (this.iframe && this.root.fullscreenElement === this.iframe) {
        this.postHostFullscreenChanged(!0);
        return;
      }
      if (!this.iframe || typeof this.iframe.requestFullscreen != "function") {
        this.postHostFullscreenChanged(!1);
        return;
      }
      try {
        this.iframe.requestFullscreen().catch((t) => {
          console.warn("[studio-shell] iframe requestFullscreen failed", t), this.postHostFullscreenChanged(!1);
        });
      } catch (t) {
        console.warn("[studio-shell] iframe requestFullscreen threw", t), this.postHostFullscreenChanged(!1);
      }
    }
  }
  lastReportedStatus;
  activeDescriptor;
  activeResourceUri = "";
  resourceGeneration = 0;
  initResendTimer;
  messageListener;
  hostSurface = P(this, {
    protocol: f,
    moduleBaseUrl: import.meta.url,
    getFrameWindow: () => this.iframe?.contentWindow
  });
  commandListener = (e) => {
    !(e instanceof CustomEvent) || !E(e.detail) || typeof e.detail.name != "string" || this.postToWidget({
      protocol: f,
      type: "command",
      resourceUri: this.activeResourceUri,
      command: e.detail
    });
  };
  eventSource = null;
  eventSourceGeneration = 0;
  eventSourceRecoveryTimer;
  eventStreamRecoveryStage = "initial";
  eventStreamConsecutiveFailures = 0;
  eventStreamExhaustedAtMs;
  eventStreamExhaustedAuthToken = "";
  eventStreamCooldownProbes = 0;
  activeEventStreamUrl = "";
  authRefreshTimer;
  authRefreshInFlight = null;
  authRefreshing = !1;
  nextAuthRefreshAtMs;
  authExpiresAtMs = 0;
  pageResumeListener;
  preparedOpenLink = null;
  preparedOpenLinkTimer;
  constructor() {
    super(), this.root = this.attachShadow({ mode: "open" });
  }
  set props(e) {
    const t = this.currentProps;
    this.currentProps = e ?? {}, this.connected && this.applyPropsDiff(t, this.currentProps);
  }
  get props() {
    return this.currentProps;
  }
  connectedCallback() {
    this.connected = !0, this.renderFrame(), this.messageListener = (e) => {
      !this.iframe || e.source !== this.iframe.contentWindow || this.handleWidgetMessage(u(e.data));
    }, window.addEventListener("message", this.messageListener), this.fullscreenChangeListener = () => this.notifyHostFullscreen(), document.addEventListener("fullscreenchange", this.fullscreenChangeListener), this.addEventListener(_, this.commandListener), this.hostSurface.connect(), this.pageResumeListener = () => {
      if (document.visibilityState === "hidden")
        return;
      if (!!this.currentProps.onRefreshAuth && this.nextAuthRefreshAtMs !== void 0 && Date.now() >= this.nextAuthRefreshAtMs) {
        this.runAuthRefresh();
        return;
      }
      this.widgetSubscribed && m(this.activeDescriptor) && this.canProbeExhaustedEventStream({ requireNewToken: !1 }) && this.probeExhaustedEventStream();
    }, window.addEventListener("focus", this.pageResumeListener), document.addEventListener("visibilitychange", this.pageResumeListener), this.adoptDescriptor(this.currentProps.descriptor, { initial: !0 });
  }
  disconnectedCallback() {
    this.connected = !1, this.stopInitResendLoop(), this.closeEventSource(), this.resetEventStreamRecovery(), this.clearAuthRefreshTimer(), this.closePreparedOpenLink(), this.clearContentRevealTimer(), this.widgetSubscribed = !1, this.messageListener && (window.removeEventListener("message", this.messageListener), this.messageListener = void 0), this.fullscreenChangeListener && (document.removeEventListener("fullscreenchange", this.fullscreenChangeListener), this.fullscreenChangeListener = void 0), this.hostFullscreenActive = !1, this.pageResumeListener && (window.removeEventListener("focus", this.pageResumeListener), document.removeEventListener("visibilitychange", this.pageResumeListener), this.pageResumeListener = void 0), this.removeEventListener(_, this.commandListener), this.hostSurface.disconnect(), this.pendingKeyboardFocus = !1, this.iframe = null, this.root.replaceChildren();
  }
  /** props 重赋值时的推送：资源面走 adoptDescriptor,可变状态一律全量 stateChanged
   * （宿主 Renderer 已浅比较拦截无变化重设;iframe SDK 按订阅 key diff,重复帧无害）。 */
  applyPropsDiff(e, t) {
    if (this.syncLoadingTheme(), t.descriptor !== e.descriptor && this.adoptDescriptor(t.descriptor, { initial: !1 }), this.iframe && !this.contentRevealed && t.hostContext && t.hostContext.locale !== (e.hostContext ?? p).locale) {
      const r = k(this.activeDescriptor);
      r && (this.widgetReady = !1, this.widgetSubscribed = !1, this.reportStatus("loading"), this.ensureIframe(r), this.startInitResendLoop());
    }
    if (t.viewContext?.visible && e.viewContext?.visible === !1 && this.requestKeyboardFocus(), this.widgetReady && this.hostCapabilities(t).join(" ") !== this.hostCapabilities(e).join(" ")) {
      this.sendInit();
      return;
    }
    this.postStateChanged();
  }
  /** 全量轻量 state（协议 AddonWidgetState 五域中 widget 链的四域）。visible 随
   * viewContext 下发：Studio 的预览埋点按它判断面板是否对用户可见（预热实例不计打开）。 */
  buildState() {
    const e = this.currentProps, t = {
      hostContext: e.hostContext ?? p
    };
    return e.viewContext && (t.viewContext = { ...e.viewContext }), e.favoriteState && (t.favoriteState = { isFavorite: e.favoriteState.isFavorite }), e.sessionOngoing !== void 0 && (t.sessionState = { ongoing: e.sessionOngoing }), t;
  }
  postStateChanged() {
    this.widgetReady && this.postToWidget({
      protocol: f,
      type: "stateChanged",
      resourceUri: this.activeResourceUri,
      state: this.buildState()
    });
  }
  /** descriptor 采纳（初装/替换）：资源切换重置握手门并重开 init 循环；同资源换发
   * （auth/SSE 连接签名变化）只重启受影响面（对齐 applyActiveDescriptor + mono#833）。 */
  adoptDescriptor(e, t) {
    const r = this.activeDescriptor, i = this.activeResourceUri, s = I(r);
    this.activeDescriptor = e, this.activeResourceUri = g(e);
    const h = k(e);
    if (!h) {
      this.stopInitResendLoop(), this.closeEventSource(), this.resetEventStreamRecovery(), this.clearAuthRefreshTimer(), this.widgetReady = !1, this.widgetSubscribed = !1, this.revealContent(), this.reportStatus("error");
      return;
    }
    const l = i !== this.activeResourceUri;
    l && (this.resourceGeneration += 1), t.initial || l ? (this.closeEventSource(), this.resetEventStreamRecovery(), this.widgetReady = !1, this.widgetSubscribed = !1, this.reportStatus("loading"), this.ensureIframe(h), this.startInitResendLoop()) : t.resubscribeEvents !== !1 && this.widgetSubscribed && s !== I(e) && (m(e) ? this.eventStreamRecoveryStage !== "exhausted" && this.eventStreamConsecutiveFailures < A ? this.subscribeAddonEvents(void 0) : this.canProbeExhaustedEventStream({ requireNewToken: !0, descriptor: e }) && this.probeExhaustedEventStream() : this.closeEventSource()), this.scheduleAuthRefresh(e, { fromAuthRefresh: t.fromAuthRefresh });
  }
  renderFrame() {
    const e = document.createElement("style");
    e.textContent = `
      :host { display: block; width: 100%; height: 100%; }
      .shell { position: relative; width: 100%; height: 100%; overflow: hidden;
        --loading-background: #f8f8f7; --loading-color: #34322d; }
      .shell[data-theme="dark"] { --loading-background: #1a1a19; --loading-color: #dadada; }
      iframe { display: block; width: 100%; height: 100%; border: 0; opacity: 0; pointer-events: none; }
      .loading { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
        background: var(--background-gray-main, var(--loading-background));
        color: var(--icon-primary, var(--loading-color)); }
      .spinner { box-sizing: border-box; width: 24px; height: 24px; border: 3px solid;
        border-color: color-mix(in srgb, currentColor 20%, transparent); border-top-color: currentColor;
        border-radius: 50%; animation: spin 1s linear infinite; }
      .shell[data-content-ready] iframe { opacity: 1; pointer-events: auto; }
      .shell[data-content-ready] .loading { display: none; }
      @keyframes spin { to { transform: rotate(360deg); } }
    `;
    const t = document.createElement("div");
    t.className = "shell";
    const r = document.createElement("div");
    r.className = "loading";
    const i = document.createElement("div");
    i.className = "spinner", r.append(i), t.append(r), this.root.replaceChildren(e, t), this.syncLoadingTheme();
  }
  syncLoadingTheme() {
    const e = this.root.querySelector(".shell");
    e && (e.dataset.theme = (this.currentProps.hostContext ?? p).theme);
  }
  clearContentRevealTimer() {
    this.contentRevealTimer !== void 0 && (window.clearTimeout(this.contentRevealTimer), this.contentRevealTimer = void 0);
  }
  get contentRevealed() {
    return this.root.querySelector(".shell")?.hasAttribute("data-content-ready") ?? !1;
  }
  revealContent() {
    if (this.clearContentRevealTimer(), this.contentRevealed) return;
    const e = this.root.querySelector(".shell");
    e && (e.setAttribute("data-content-ready", ""), this.currentProps.onContentReveal?.());
  }
  ensureIframe(e) {
    const t = this.root.querySelector(".shell");
    if (!t)
      return;
    this.currentProps.hostContext || console.warn(
      "[studio-shell] hostContext missing at iframe creation, falling back to locale",
      p.locale
    );
    const r = F(
      e,
      (this.currentProps.hostContext ?? p).locale
    );
    if (this.iframe && this.iframe.src === r)
      return;
    t.removeAttribute("data-content-ready"), this.clearContentRevealTimer(), this.contentRevealTimer = window.setTimeout(() => this.revealContent(), 2e4), this.iframe?.remove();
    const i = document.createElement("iframe");
    i.title = this.activeDescriptor?.title ?? "Slides studio", i.setAttribute("sandbox", ne), i.setAttribute("allow", oe), i.setAttribute("allowfullscreen", ""), i.addEventListener("load", () => {
      this.iframeLoaded = !0, this.sendInit();
      const s = this.pendingKeyboardFocus || this.currentProps.viewContext?.visible !== !1;
      this.pendingKeyboardFocus = !1, s && this.focusIframeForKeyboard(i);
    }), i.src = r, this.iframe = i, this.iframeLoaded = !1, t.append(i);
  }
  /**
   * 宿主声明面板转为展示态时收回键盘焦点。iframe 尚未 load（首开要先拉 widget）时
   * 挂起，由 load 回调补上——宿主无需感知 iframe 生命周期。
   */
  requestKeyboardFocus() {
    if (this.iframe && this.iframeLoaded) {
      this.focusIframeForKeyboard(this.iframe);
      return;
    }
    this.pendingKeyboardFocus = !0;
  }
  focusIframeForKeyboard(e) {
    const t = document.activeElement;
    t instanceof HTMLElement && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable) || e.focus();
  }
  postToWidget(e) {
    const t = this.iframe?.contentWindow;
    t && t.postMessage(e, "*");
  }
  hostCapabilities(e = this.currentProps) {
    const t = e.hostContext?.client?.productName === "manus-agents";
    return [
      ...e.onRequestClose ? [D] : [],
      ...e.onHostMenuChange ? [O] : [],
      ...!t && e.onOpenShareMenu ? [b] : [],
      ...!t && e.onOpenShareMenu && e.onShareMenuHover ? [w] : [],
      ...e.onRequestPreviewView ? [N] : [],
      ...e.onSetDefaultPreviewView ? [H] : [],
      ...e.onRefreshAuth ? [W] : [],
      ...e.onLocateInTask ? [G] : [],
      ...e.favoriteState && e.onToggleFavorite ? [B] : [],
      ...!t && e.onStartConnectorDelivery ? [y] : [],
      ...e.onSendUserMessage ? [V] : []
    ];
  }
  sendInit(e = this.activeDescriptor) {
    e && this.postToWidget({
      protocol: f,
      type: "init",
      resourceUri: g(e),
      descriptor: e,
      renderData: e.renderData,
      state: this.buildState(),
      hostCapabilities: this.hostCapabilities()
    });
  }
  /** init 重发循环（对齐 AddonWidgetHost：500ms × 12，直到 widget subscribe）。 */
  startInitResendLoop() {
    this.stopInitResendLoop(), this.sendInit();
    let e = 0;
    this.initResendTimer = window.setInterval(() => {
      if (this.widgetSubscribed || e >= X) {
        this.stopInitResendLoop();
        return;
      }
      e += 1, this.sendInit();
    }, j);
  }
  stopInitResendLoop() {
    this.initResendTimer !== void 0 && (window.clearInterval(this.initResendTimer), this.initResendTimer = void 0);
  }
  reportStatus(e) {
    e !== this.lastReportedStatus && (this.lastReportedStatus = e, this.currentProps.onStatusChange?.(e));
  }
  ack(e, t, r = this.activeResourceUri) {
    e && this.postToWidget({
      protocol: f,
      type: "ack",
      requestId: e,
      resourceUri: r,
      result: t
    });
  }
  fail(e, t, r = this.activeResourceUri) {
    e && this.postToWidget({
      protocol: f,
      type: "error",
      requestId: e,
      resourceUri: r,
      error: t
    });
  }
  async handleWidgetMessage(e) {
    if (c(e, "protocol") !== f)
      return;
    const t = c(e, "type"), r = c(e, "requestId"), i = c(e, "resourceUri"), s = this.currentProps;
    if (t === "ready") {
      const n = !this.widgetReady;
      this.widgetReady = !0, n && this.sendInit();
      return;
    }
    if (t === "contentReady") {
      (!i || i === this.activeResourceUri) && (this.revealContent(), this.reportStatus("ready"));
      return;
    }
    if (t === Y) {
      this.handleHostFullscreenRequest(c(e, "action") ?? "");
      return;
    }
    if (this.hostSurface.handleFrameMessage(e))
      return;
    if (t === "subscribeAddonEvents") {
      if (i && i !== this.activeResourceUri) {
        this.ack(r, { subscribed: !1 }, i);
        return;
      }
      const n = m(this.activeDescriptor), a = this.widgetSubscribed;
      if (this.widgetSubscribed = !0, this.widgetReady = !0, a) {
        if (this.eventStreamRecoveryStage === "exhausted") {
          this.ack(r, { subscribed: !1 }, this.activeResourceUri);
          return;
        }
        if (n && n === this.activeEventStreamUrl && (this.eventSource !== null && this.eventSource.readyState !== EventSource.CLOSED || this.eventSourceRecoveryTimer !== void 0)) {
          this.ack(r, { subscribed: !0 }, this.activeResourceUri);
          return;
        }
      }
      a || this.resetEventStreamRecovery(), this.subscribeAddonEvents(r);
      return;
    }
    if (t === "authRefresh") {
      if (!r || !s.onRefreshAuth || !i || i !== this.activeResourceUri) {
        this.fail(r, "auth_refresh_failed");
        return;
      }
      try {
        const n = await this.refreshAuth();
        this.adoptDescriptor(n, { initial: !1, fromAuthRefresh: !0 }), this.ack(r, { descriptor: n }, i);
      } catch {
        this.fail(r, "auth_refresh_failed");
      }
      return;
    }
    if (t === "requestClose") {
      this.ack(r, { closed: !!s.onRequestClose }), s.onRequestClose?.();
      return;
    }
    if (t === "locateInTask") {
      this.ack(r, { located: !!s.onLocateInTask }), s.onLocateInTask?.();
      return;
    }
    if (t === "toggleFavorite") {
      this.ack(r, { applied: !!(s.favoriteState && s.onToggleFavorite) }), s.onToggleFavorite?.();
      return;
    }
    if (t === "requestPreviewView" || t === "setDefaultPreviewView") {
      const n = t === "requestPreviewView" ? s.onRequestPreviewView : s.onSetDefaultPreviewView, a = ie(e.view ?? u(e.data).view), d = !i || i === this.activeResourceUri;
      if (!n || !a || !d || !r) {
        this.fail(r, "preview_view_request_invalid");
        return;
      }
      n(a), this.ack(r, { applied: !0 });
      return;
    }
    if (t === "openShareMenu") {
      const n = u(e.data).anchor ?? e.anchor, a = U(n);
      if (!this.hostCapabilities().includes(b) || !s.onOpenShareMenu || n !== void 0 && !a) {
        this.fail(r, "Share menu is unavailable");
        return;
      }
      const d = this.iframe?.getBoundingClientRect();
      s.onOpenShareMenu(
        a ? {
          x: a.x + (d?.left ?? 0),
          y: a.y + (d?.top ?? 0),
          width: a.width,
          height: a.height
        } : void 0
      ), this.ack(r, { opened: !0 });
      return;
    }
    if (t === "setShareMenuHover") {
      const n = u(e.data), a = "anchor" in n ? n.anchor : e.anchor, d = a === null ? null : U(a);
      if (!this.hostCapabilities().includes(w) || !s.onShareMenuHover || d === void 0) {
        this.fail(r, "Share menu is unavailable");
        return;
      }
      const v = this.iframe?.getBoundingClientRect();
      s.onShareMenuHover(
        d && {
          x: d.x + (v?.left ?? 0),
          y: d.y + (v?.top ?? 0),
          width: d.width,
          height: d.height
        }
      ), this.ack(r, { applied: !0 });
      return;
    }
    if (t === "setHostMenu") {
      const n = u(e.data).items ?? e.items;
      if (!s.onHostMenuChange || !Array.isArray(n)) {
        this.fail(r, "host_menu_unavailable");
        return;
      }
      s.onHostMenuChange(x(n)), this.ack(r, { applied: !0 });
      return;
    }
    if (t === "startConnectorDelivery") {
      const n = u(e.data), a = c(n, "destination");
      if (!this.hostCapabilities().includes(y) || !s.onStartConnectorDelivery || !a) {
        this.fail(r, "connector_delivery_unavailable");
        return;
      }
      this.ack(r, { accepted: !0 }), s.onStartConnectorDelivery({
        resourceUri: i ?? this.activeResourceUri,
        destination: a,
        versionId: c(n, "versionId"),
        source: c(n, "source"),
        attemptId: c(n, "attemptId")
      });
      return;
    }
    if (t === "openLink") {
      await this.handleOpenLink(r, i, u(e.data));
      return;
    }
    if (t === "sendUserMessage") {
      const n = u(u(e.data).message ?? e.message), a = n.mode, d = c(n, "text");
      if (a !== "submit" && a !== "queue" && a !== "auto") {
        this.fail(r, "user_message_invalid");
        return;
      }
      if (!s.onSendUserMessage || !d) {
        this.fail(r, "user_message_unavailable");
        return;
      }
      const v = u(n.resource);
      try {
        const R = await s.onSendUserMessage({
          resourceUri: c(v, "uri") ?? i ?? this.activeResourceUri,
          versionId: c(v, "versionId"),
          mode: a,
          text: d,
          ...E(n.extData) ? { extData: n.extData } : {},
          ...Array.isArray(n.annotations) ? { annotations: n.annotations.filter(se) } : {}
        });
        this.ack(r, R);
      } catch (R) {
        this.fail(r, R instanceof Error ? R.message : "user_message_failed");
      }
      return;
    }
    if (t !== "action")
      return;
    const h = c(e, "actionName");
    if (!r || !h)
      return;
    if (!s.onAction) {
      this.fail(r, "Widget action is unavailable");
      return;
    }
    const l = e.prepareOpenLink === !0 || u(e.data).prepareOpenLink === !0;
    l && this.prepareOpenLink();
    try {
      const n = await s.onAction({
        resourceUri: i ?? this.activeResourceUri,
        actionName: h,
        arguments: u(e.arguments)
      });
      n.descriptor && this.adoptDescriptor(n.descriptor, { initial: !1 }), this.postToWidget({
        protocol: f,
        type: "ack",
        requestId: r,
        resourceUri: this.activeResourceUri,
        descriptor: n.descriptor,
        result: n.result
      });
    } catch (n) {
      l && this.closePreparedOpenLink(), this.fail(r, n instanceof Error ? n.message : "Widget action failed");
    }
  }
  // ---- openLink（薄壳跑在宿主 origin，行为对齐 addonWidgetOpenLinkUtils） ----
  prepareOpenLink() {
    this.closePreparedOpenLink();
    const e = window.open("about:blank", "_blank");
    e && (e.opener = null, this.preparedOpenLink = {
      get closed() {
        return e.closed;
      },
      navigate(t) {
        e.location.replace(t);
      },
      close() {
        e.close();
      }
    }, this.preparedOpenLinkTimer = window.setTimeout(() => {
      this.closePreparedOpenLink();
    }, Q));
  }
  takePreparedOpenLink() {
    this.preparedOpenLinkTimer !== void 0 && (window.clearTimeout(this.preparedOpenLinkTimer), this.preparedOpenLinkTimer = void 0);
    const e = this.preparedOpenLink;
    return this.preparedOpenLink = null, e;
  }
  closePreparedOpenLink() {
    this.takePreparedOpenLink()?.close();
  }
  async handleOpenLink(e, t, r) {
    const i = c(r, "url"), s = r.target ?? "_blank", h = typeof r.download == "string" && r.download.trim() ? r.download.trim() : void 0;
    let l;
    try {
      l = i ? new URL(i) : void 0;
    } catch {
      l = void 0;
    }
    if (!e || !t || t !== this.activeResourceUri || !l || l.protocol !== "http:" && l.protocol !== "https:" || s !== "_blank" && s !== "_self") {
      this.closePreparedOpenLink(), this.fail(e, "open_link_request_invalid");
      return;
    }
    if (this.currentProps.onOpenLink)
      try {
        if ((await this.currentProps.onOpenLink({
          url: l.toString(),
          target: s,
          download: h
        })).handled) {
          this.closePreparedOpenLink(), this.ack(e, { opened: !0 });
          return;
        }
      } catch {
      }
    const n = this.takePreparedOpenLink();
    if (n && !n.closed) {
      if (!h && s === "_blank") {
        n.navigate(l.toString()), this.ack(e, { opened: !0 });
        return;
      }
      n.close();
    }
    const a = document.createElement("a");
    a.href = l.toString(), a.target = h ? "_self" : s, a.rel = "noopener noreferrer", h && (a.download = h), a.click(), this.ack(e, { opened: !0 });
  }
  // ---- SSE（薄壳持有 EventSource，错误恢复阶梯同 addonEventStreamRecovery） ----
  resetEventStreamRecovery() {
    this.eventStreamRecoveryStage = "initial", this.eventStreamConsecutiveFailures = 0, this.eventStreamExhaustedAtMs = void 0, this.eventStreamExhaustedAuthToken = "", this.eventStreamCooldownProbes = 0;
  }
  markEventStreamExhausted(e) {
    this.eventStreamRecoveryStage = "exhausted", this.eventStreamExhaustedAtMs = Date.now(), this.eventStreamExhaustedAuthToken = M(this.activeDescriptor), console.warn("[studio-shell] event stream recovery exhausted", {
      resourceUri: e,
      consecutiveFailures: this.eventStreamConsecutiveFailures,
      cooldownProbesUsed: this.eventStreamCooldownProbes
    });
  }
  canProbeExhaustedEventStream(e) {
    if (this.eventStreamRecoveryStage !== "exhausted" || this.eventStreamExhaustedAtMs === void 0 || this.eventStreamCooldownProbes >= J)
      return !1;
    const t = $ * 2 ** this.eventStreamCooldownProbes;
    if (Date.now() - this.eventStreamExhaustedAtMs < t)
      return !1;
    if (e.requireNewToken) {
      const r = M(e.descriptor ?? this.activeDescriptor);
      if (!r || r === this.eventStreamExhaustedAuthToken)
        return !1;
    }
    return !0;
  }
  probeExhaustedEventStream() {
    this.eventStreamCooldownProbes += 1, this.eventStreamRecoveryStage = "refreshed_auth", this.eventStreamConsecutiveFailures = A - 1, this.subscribeAddonEvents(void 0);
  }
  closeEventSource() {
    this.eventSourceRecoveryTimer !== void 0 && (window.clearTimeout(this.eventSourceRecoveryTimer), this.eventSourceRecoveryTimer = void 0), this.eventSourceGeneration += 1, this.eventSource?.close(), this.eventSource = null, this.activeEventStreamUrl = "";
  }
  subscribeAddonEvents(e) {
    this.closeEventSource();
    const t = this.activeDescriptor, r = g(t), i = m(t);
    if (!i || typeof EventSource > "u") {
      this.ack(e, { subscribed: !1 }, r);
      return;
    }
    const s = new EventSource(i), h = this.eventSourceGeneration;
    let l = !1;
    this.eventSource = s, this.activeEventStreamUrl = i;
    const n = (a) => {
      if (!(this.eventSource !== s || this.eventSourceGeneration !== h || !(a instanceof MessageEvent)))
        try {
          const d = JSON.parse(a.data);
          this.postToWidget({
            protocol: f,
            type: "addonEvents",
            resourceUri: r,
            events: [d]
          });
        } catch {
        }
    };
    s.addEventListener("addonEvents", n), s.onmessage = n, s.onopen = () => {
      this.eventSource === s && this.eventSourceGeneration === h && this.resetEventStreamRecovery();
    }, s.onerror = () => {
      if (l || this.eventSource !== s || this.eventSourceGeneration !== h || s.readyState !== EventSource.CLOSED)
        return;
      l = !0, this.postToWidget({
        protocol: f,
        type: "addonEvents",
        resourceUri: r,
        events: [{ type: "manus.widget.event_stream_error", target: r }]
      }), this.eventStreamConsecutiveFailures += 1;
      const a = this.eventStreamConsecutiveFailures >= A ? { action: "stop", stage: "exhausted" } : re(this.eventStreamRecoveryStage);
      if (a.action === "stop") {
        this.markEventStreamExhausted(r);
        return;
      }
      this.eventSourceRecoveryTimer === void 0 && (this.eventStreamRecoveryStage = a.stage, this.eventSourceRecoveryTimer = window.setTimeout(() => {
        if (this.eventSourceRecoveryTimer = void 0, !(this.eventSource !== s || this.eventSourceGeneration !== h)) {
          if (a.action === "retry") {
            this.subscribeAddonEvents(void 0);
            return;
          }
          this.refreshAuth().then((d) => {
            !this.connected || !this.widgetSubscribed || this.eventSource !== s || this.eventSourceGeneration !== h || (this.adoptDescriptor(d, {
              initial: !1,
              resubscribeEvents: !1,
              fromAuthRefresh: !0
            }), this.subscribeAddonEvents(void 0));
          }).catch(() => {
            this.eventSource === s && this.eventSourceGeneration === h && this.markEventStreamExhausted(r);
          });
        }
      }, z));
    }, this.ack(e, { subscribed: !0 }, r);
  }
  // ---- auth 刷新（被动 authRefresh + 主动到期前刷新，语义同 AddonWidgetHost） ----
  refreshAuth() {
    const e = this.currentProps.onRefreshAuth;
    if (!e)
      return Promise.reject(new Error("auth_refresh_unavailable"));
    const t = this.activeResourceUri;
    if (!t)
      return Promise.reject(new Error("auth_refresh_resource_missing"));
    if (this.authRefreshInFlight)
      return this.authRefreshInFlight;
    const r = this.resourceGeneration, i = S(this.activeDescriptor), s = Promise.resolve().then(() => e(t)).then((h) => {
      if (r !== this.resourceGeneration || this.activeResourceUri !== t)
        throw new Error("auth_refresh_resource_changed");
      if (g(h) !== t)
        throw new Error("auth_refresh_resource_mismatch");
      return S(this.activeDescriptor) !== i ? this.activeDescriptor : h;
    });
    return this.authRefreshInFlight = s, s.finally(() => {
      this.authRefreshInFlight === s && (this.authRefreshInFlight = null);
    });
  }
  clearAuthRefreshTimer() {
    this.authRefreshTimer !== void 0 && (window.clearTimeout(this.authRefreshTimer), this.authRefreshTimer = void 0);
  }
  scheduleAuthRefresh(e = this.activeDescriptor, t = {}) {
    this.clearAuthRefreshTimer();
    const r = Date.now();
    if (this.authExpiresAtMs = te(e, r), this.nextAuthRefreshAtMs = ee(e, r), !this.currentProps.onRefreshAuth || this.nextAuthRefreshAtMs === void 0 || !this.connected)
      return;
    const i = this.nextAuthRefreshAtMs - r;
    if (i <= 0 && t.fromAuthRefresh) {
      const s = this.authExpiresAtMs - r;
      if (s <= 0)
        return;
      this.authRefreshTimer = window.setTimeout(
        () => this.runAuthRefresh(),
        Math.min(L, s)
      );
      return;
    }
    this.authRefreshTimer = window.setTimeout(
      () => this.runAuthRefresh(),
      Math.max(0, i)
    );
  }
  runAuthRefresh() {
    if (!this.currentProps.onRefreshAuth || !this.connected || this.authRefreshing)
      return;
    this.clearAuthRefreshTimer();
    const e = this.resourceGeneration, t = S(this.activeDescriptor);
    this.authRefreshing = !0, this.refreshAuth().then((r) => {
      this.connected && (this.adoptDescriptor(r, { initial: !1, fromAuthRefresh: !0 }), this.sendInit(r));
    }).catch(() => {
      if (!this.connected || !this.currentProps.onRefreshAuth || e !== this.resourceGeneration || S(this.activeDescriptor) !== t)
        return;
      const r = this.authExpiresAtMs - Date.now();
      r > 0 && (this.clearAuthRefreshTimer(), this.authRefreshTimer = window.setTimeout(
        () => this.runAuthRefresh(),
        Math.min(L, r)
      ));
    }).finally(() => {
      this.authRefreshing = !1;
    });
  }
}
customElements.get(T) || customElements.define(T, ae);
export {
  ae as StudioShell
};
