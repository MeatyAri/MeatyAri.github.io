// Draws labeling arcs over a sentence from the live positions of its words.
// Arcs above (or right of) the sentence are opinion roles, arcs below (or left) are semantic roles.
const NS = "http://www.w3.org/2000/svg";
const STACK_BELOW = 861; // matches max-width: 860px in style.css

// Arc: [layer, from chunk, to chunk or [first, last], label, level]
const EXAMPLES = [
  {
    chunks: [["The committee", "holder, A0"], ["praised", "", 1], ["the quieter proposal", "target, A1"]],
    arcs: [["op", 1, 0, "holder", 1], ["op", 1, 2, "target", 1], ["srl", 1, 0, "A0", 1], ["srl", 1, 2, "A1", 1]],
    note: "The holder is also the one doing the praising (A0), and the target is the thing praised (A1). That overlap is why semantic role data can help a model learn opinion roles.",
  },
  {
    chunks: [["Critics", "holder, A0"], ["believe", "its target, A1: the clause below", 1], ["the minister", "holder, A0"], ["fears", "", 1], ["an early election", "target, A1"]],
    arcs: [["op", 1, 0, "holder", 1], ["op", 3, 2, "holder", 1], ["op", 3, 4, "target", 1], ["op", 1, [2, 4], "target", 2],
           ["srl", 1, 0, "A0", 1], ["srl", 3, 2, "A0", 1], ["srl", 3, 4, "A1", 1], ["srl", 1, [2, 4], "A1", 2]],
    note: "One opinion inside another. The critics’ target is the whole clause after “believe”, and the minister’s fear exists only in what they believe. Give the fear to the critics and every word is right while the meaning is wrong.",
  },
  {
    chunks: [["The new rules", "target, A1"], ["were", ""], ["condemned", "", 1]],
    arcs: [["op", 2, 0, "target", 1], ["srl", 2, 0, "A1", 1]],
    note: "Someone condemned the rules, and the sentence never says who. A good model leaves the holder empty instead of inventing one.",
  },
];
const LINEAGE = [["op", 0, 1, "2018 to 2026", 1]];
const HERO = [["op", 1, 0, "holder", 1], ["op", 1, 2, "target", 1.65]];

const el = (name, cls, attrs, n) => {
  const node = document.createElementNS(NS, name);
  node.setAttribute("class", cls);
  for (const k in attrs) node.setAttribute(k, attrs[k]);
  node.style.setProperty("--n", n);
  return node;
};

function draw(tree, arcs) {
  const stack = window.innerWidth < STACK_BELOW;
  tree.classList.toggle("stack", stack);
  tree.classList.toggle("wide", !stack);
  tree.classList.toggle("deep", tree === demo && arcs.some((a) => a[4] > 1)); // before measuring: it moves the words
  let svg = tree.querySelector("svg");
  if (!svg) {
    svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    tree.append(svg);
  }
  svg.replaceChildren();
  if (tree === lineage && stack) return;
  const base = tree.getBoundingClientRect();
  const boxes = [...tree.querySelectorAll(".chunk")].map((c) => {
    const rel = (r) => ({ l: r.left - base.left, r: r.right - base.left, t: r.top - base.top, b: r.bottom - base.top });
    const range = document.createRange();
    range.selectNode(c.firstChild);
    const lines = [...range.getClientRects()].filter((r) => r.width > 1).map(rel);
    return { ...rel((c.querySelector("mark") || c).getBoundingClientRect()), first: lines[0], last: lines.at(-1), edge: Math.max(...lines.map((r) => r.r)) };
  });
  const railR = Math.min(Math.max(...boxes.map((b) => b.edge)) + 34, base.width - 33);
  const add = (cls, d, n) => {
    svg.append(el("path", `line ${cls}`, { d, pathLength: 1 }, n));
  };
  const tip = (cls, d, n) => svg.append(el("path", `tip ${cls}`, { d }, n));

  arcs.forEach(([layer, from, to, label, level], n) => {
    const p = boxes[from];
    const group = Array.isArray(to);
    const q = group ? { l: boxes[to[0]].l, r: boxes[to[1]].r, t: boxes[to[0]].t, b: boxes[to[1]].b } : boxes[to];

    if (stack) {
      const right = layer === "op";
      const s = right ? 1 : -1;
      const py = (p.t + p.b) / 2;
      const up = Math.sign(q.t - p.t);
      const line = group ? q : up < 0 ? q.last : q.first; // the line of text nearest the predicate
      const qy = (line.t + line.b) / 2;
      const y0 = py + up * 9;
      const x0 = right ? p.r + 6 : p.l - 6;
      const rail = right ? railR + (group ? 30 : 0) : group ? 2 : 30;
      let x1 = right ? line.r + 8 : line.l - 8;
      const r = 12;
      if (group) {
        add(layer, right ? `M${railR + 10} ${q.t + 6}H${railR + 18}V${q.b - 6}H${railR + 10}` : `M22 ${q.t + 6}H14V${q.b - 6}H22`, n);
        x1 = right ? railR + 18 : 14;
      }
      add(layer, `M${x0} ${y0}H${rail - s * r}Q${rail} ${y0} ${rail} ${y0 + up * r}V${qy - up * r}Q${rail} ${qy} ${rail - s * r} ${qy}H${x1}`, n);
      if (!group) tip(layer, `M${x1 + s * 9} ${qy - 8}L${x1} ${qy}L${x1 + s * 9} ${qy + 8}`, n);
      return;
    }

    const s = layer === "op" ? -1 : 1; // direction away from the sentence
    const py = s < 0 ? p.t - 4 : p.b + 4;
    const qy = (s < 0 ? q.t - 6 : q.b + 8) + (group ? s * 112 : 0);
    const dir = Math.sign(q.l - p.l);
    const siblings = arcs.filter((a) => a[0] === layer && a[1] === from).length;
    const x0 = (p.l + p.r) / 2 + (siblings > 1 ? dir * (group ? 0 : 15) : 0);
    const x1 = (q.l + q.r) / 2;
    const unit = tree === hero ? Math.min(150, base.width * 0.098) : 62;
    const y = (s < 0 ? Math.min(p.t, q.t) : Math.max(p.b, q.b)) + s * unit * level + (group ? s * 48 : 0);
    const r = Math.min(tree === hero ? 60 : 32, Math.abs(x1 - x0) / 2);
    if (group) {
      add(layer, `M${q.l + 4} ${qy - s * 14}V${qy}H${q.r - 4}V${qy - s * 14}`, n);
    }
    const end = group ? qy + s * 4 : qy;
    add(layer, `M${x0} ${py}V${y - s * r}Q${x0} ${y} ${x0 + dir * r} ${y}H${x1 - dir * r}Q${x1} ${y} ${x1} ${y - s * r}V${end}`, n);
    if (!group) tip(layer, `M${x1 - 12} ${end + s * 14}L${x1} ${end}L${x1 + 12} ${end + s * 14}`, n);
    const text = el("text", layer, { x: (x0 + x1) / 2, y: s < 0 ? y - 14 : y + 30 }, n);
    text.textContent = label;
    svg.append(text);
  });

  if (tree === demo) {
    const [above, below] = tree.querySelectorAll(".key");
    above.style.top = stack ? "" : `${boxes[0].t - 92}px`;
    below.style.top = stack ? "" : `${boxes[0].b + 62}px`;
  }
  if (tree === hero && !stack) {
    const p = boxes[1];
    const text = el("text", "op", { x: (p.l + p.r) / 2, y: p.b + 36 }, 2);
    text.textContent = "expression";
    svg.append(text);
  }
}

function play(tree) {
  tree.classList.remove("play", "wait");
  void tree.offsetWidth;
  tree.classList.add("play");
  clearTimeout(tree.settle);
  tree.settle = setTimeout(() => tree.classList.remove("play"), 2400);
}

const hero = document.getElementById("hero-tree");
const demo = document.getElementById("demo-tree");
const lineage = document.getElementById("line-tree");
let current = 0;
const redraw = () => {
  draw(hero, HERO);
  draw(demo, EXAMPLES[current].arcs);
  draw(lineage, LINEAGE);
};

function show(i) {
  current = i;
  const ex = EXAMPLES[i];
  const sent = document.getElementById("demo-sent");
  sent.replaceChildren();
  ex.chunks.forEach(([text, role, pred], k) => {
    const chunk = document.createElement("span");
    chunk.className = pred ? "chunk pred" : "chunk";
    const word = pred ? document.createElement("mark") : document.createTextNode(text);
    if (pred) word.textContent = text;
    chunk.append(word);
    if (role) {
      const small = document.createElement("small");
      small.className = "role";
      small.setAttribute("aria-hidden", "true");
      small.textContent = role;
      chunk.append(small);
    }
    sent.append(k ? " " : "", chunk);
  });
  document.getElementById("demo-note").textContent = ex.note;
  document.querySelectorAll("[data-ex]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.ex === i)));
  redraw();
  play(demo);
}

document.querySelectorAll("[data-ex]").forEach((b) => b.addEventListener("click", () => show(+b.dataset.ex)));
redraw();
document.fonts.ready.then(() => { redraw(); play(hero); });
let width = 0;
new ResizeObserver(() => {
  if (width !== document.body.clientWidth) redraw();
  width = document.body.clientWidth;
}).observe(document.body);
// Arcs stay unpainted until their one entrance, so they never flash finished and then redraw.
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { play(e.target); seen.unobserve(e.target); }
}, { threshold: 0.4 });
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  hero.classList.add("wait");
  for (const tree of [demo, lineage]) { tree.classList.add("wait"); seen.observe(tree); }
}
window.addEventListener("beforeprint", () => [demo, lineage].forEach((t) => t.classList.remove("wait")));
