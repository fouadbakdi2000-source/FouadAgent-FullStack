const i = ["16:9", "4:3", "a4", "1:1", "3:4", "9:16"], c = "16:9", a = {
  "16:9": [1280, 720],
  "4:3": [960, 720],
  a4: [1040, 720],
  "1:1": [720, 720],
  "3:4": [720, 960],
  "9:16": [720, 1280]
};
function S(n) {
  return typeof n == "string" && i.includes(n);
}
function A(n) {
  const [t, s] = a[n];
  return [t, s];
}
function o(n, t) {
  return i.find((s) => {
    const [r, e] = a[s];
    return n === r && t === e;
  });
}
function u(n) {
  return Array.isArray(n) && n.length === 2 && o(n[0], n[1]) !== void 0;
}
export {
  c as D,
  i as S,
  S as a,
  u as i,
  A as s
};
