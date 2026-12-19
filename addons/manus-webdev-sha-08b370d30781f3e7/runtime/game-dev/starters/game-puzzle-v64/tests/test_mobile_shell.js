/* Pure Node VM contract tests; this does not launch a browser. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../ui/mobile/runtime.js'), 'utf8');
function target() {
  const events = new Map();
  return {
    addEventListener(name, callback, options) {
      const callbacks = events.get(name) || [];
      callbacks.push({callback, options}); events.set(name, callbacks);
    },
    fire(name, event) { for (const {callback} of events.get(name) || []) callback(event); },
    dispatchEvent(event) { this.fire(event.type, event); },
    listeners(name) { return events.get(name) || []; },
  };
}
function profile(options = {}) {
  const window = {...target(), matchMedia: query => ({matches: query === '(orientation: landscape)' ? (options.width || 390) > (options.height || 844) : options.coarse ?? true}), visualViewport: {...target(), scale:1, width:options.width || 390, height:options.height || 844, offsetLeft:0, offsetTop:0}, devicePixelRatio: options.dpr || 2};
  const document = target();
  const guard = {hidden:true};
  const button = target();
  const classes = new Set();
  const styles = new Map();
  const calls = {changed:0, safe:0, cancel:0, focus:0};
  document.documentElement = {classList:{toggle(key,on){ if(on) classes.add(key); else classes.delete(key); }},style:{setProperty(key,value){styles.set(key,value);}}};
  document.visibilityState = 'visible'; document.hidden = false;
  const elements = new Map();
  document.body = {appendChild(element){elements.set(element.id,element);}};
  document.createElement = () => ({});
  const canvas = {getBoundingClientRect: () => ({width:parseFloat(styles.get('--mushies-viewport-width')),height:parseFloat(styles.get('--mushies-viewport-height'))}),focus(){calls.focus++;}};
  document.getElementById = id => elements.get(id) || {'portrait-guard':guard,'portrait-action':button,canvas}[id] || null;
  window.mushiesDeviceChanged = () => calls.changed++;
  window.mushiesTouchCancelled = () => calls.cancel++;
  window.addEventListener('manus-safe-insets-changed',() => calls.safe++);
  const orientation = {...target(), type: options.orientation};
  vm.runInNewContext(source, {window,document,screen:{orientation},navigator:{userAgent:options.ua || 'iPhone',platform:'',maxTouchPoints:0},innerWidth:options.width || 390,innerHeight:options.height || 844,CustomEvent:class {constructor(type){this.type=type;}},getComputedStyle:()=>({paddingLeft:'0px',paddingTop:'44px',paddingRight:'0px',paddingBottom:'34px'})});
  document.fire('DOMContentLoaded');
  return {window,document,guard,button,canvas,calls,styles,state:window.MushiesDevice};
}
const phone = profile({width:844,height:390});
assert.equal(phone.guard.hidden,true,'Orientation advice stays hidden while loading');
phone.window.mushiesEngineReady();
assert.equal(phone.guard.hidden,false,'Ready landscape menus may suggest portrait');
phone.window.mushiesSetInMatch(true);
assert.equal(phone.guard.hidden,true,'Live solo and 2P matches never show orientation advice');
phone.window.fire('resize');
assert.equal(phone.guard.hidden,true,'Match resize never restores orientation advice');
phone.window.mushiesSetInMatch(false);
assert.equal(phone.guard.hidden,false,'Leaving a match restores menu advice');
for (const tagName of ['INPUT','TEXTAREA']) {
  phone.document.activeElement = {tagName};
  phone.document.fire('focusin');
  assert.equal(phone.guard.hidden,true,'Focused text entry suppresses advice');
}
phone.document.activeElement = null;
phone.document.fire('focusout');
assert.equal(phone.guard.hidden,false,'Blur restores non-match landscape advice');
const portrait = profile({orientation:'portrait-primary'});
portrait.window.mushiesEngineReady();
portrait.window.visualViewport.height = 200;
portrait.window.visualViewport.fire('resize');
assert.equal(portrait.guard.hidden,true,'Portrait soft keyboard viewport stays portrait');
const fallbackPortrait = profile();
fallbackPortrait.window.mushiesEngineReady();
fallbackPortrait.window.visualViewport.height = 200;
fallbackPortrait.window.visualViewport.fire('resize');
assert.equal(fallbackPortrait.guard.hidden,true,'Media orientation fallback ignores keyboard viewport');
assert.equal(phone.state.portraitBlocked,false,'The game never has a rotation wall');
phone.button.fire('click');
assert.equal(phone.guard.hidden,true,'Continue dismisses the advice');
phone.window.fire('orientationchange');
assert.equal(phone.guard.hidden,true,'Dismissal survives orientation changes');
assert.equal(phone.calls.focus,1,'Continue returns focus to play');
assert.equal(phone.window.mushiesSetResizeEnded,undefined,'Resize termination API is absent');
assert.deepEqual(Array.from(phone.state.safeInsets),[0,44,0,34]);
assert.equal(phone.window.__manusSafeInsets.cssWidth,844);
assert.equal(phone.window.__manusSafeInsets.cssHeight,390);
assert.equal(phone.window.__manusSafeInsets.dpr,2);
assert.equal(phone.window.__manusSafeInsets.touch,true);
const before = phone.calls.safe;
phone.window.fire('resize');
assert.equal(phone.calls.safe,before,'Unchanged safe metrics do not repeat notifications');
phone.window.visualViewport.height = 300;
phone.window.visualViewport.fire('resize');
assert.equal(phone.window.__manusSafeInsets.cssHeight,300,'Safe bridge uses actual canvas CSS size');
assert.equal(phone.state.viewport[1],300,'Godot follows browser bars and soft keyboard');
assert.equal(phone.calls.safe,before+1);
phone.window.visualViewport.scale = 2;
phone.window.visualViewport.height = 100;
phone.window.visualViewport.fire('resize');
assert.equal(phone.state.viewport[1],390,'Pinch zoom does not resize the playing area');
phone.document.hidden = true; phone.document.visibilityState = 'hidden';
phone.document.fire('visibilitychange');
assert.equal(phone.state.visible,false);
phone.document.hidden = false; phone.document.visibilityState = 'visible';
phone.window.fire('pagehide'); phone.window.fire('resize');
assert.equal(phone.state.visible,false,'BFCache hide remains authoritative');
phone.window.fire('pageshow');
assert.equal(phone.state.visible,true);
const cancel = phone.document.listeners('touchcancel')[0];
assert.equal(cancel.options.capture,true);
assert.equal(cancel.options.passive,true);
phone.document.fire('touchcancel');
assert.equal(phone.calls.cancel,1,'Cancellation clears fingers before Godot touchend');
const tablet = profile({ua:'Desktop Chrome',coarse:true});
assert.equal(tablet.state.mobile,true,'Coarse-pointer desktop-UA tablets receive touch mode');
const desktop = profile({ua:'Desktop Chrome',coarse:false,width:1440,height:900});
desktop.window.mushiesEngineReady();
assert.equal(desktop.state.mobile,false);
assert.equal(desktop.guard.hidden,true);
console.log('PASS: graceful resize, canvas safe insets, touch detection, ready-gated dismissible orientation, BFCache visibility and cancellation.');
