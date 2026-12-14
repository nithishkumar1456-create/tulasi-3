"use client";

/* Signal-led crowd hero adapted for Tulasi Healthcare (Open Peeps crowd + canvas arcs).
   A crowd walks past; a care concern pops over a person, a warm reassuring response is
   typed below the Tulasi beacon, a message arcs across the canvas, and a calm reply returns. */
import { useEffect, useRef } from "react";
import { animate, stagger } from "motion";
import { Phone, MessageCircle } from "lucide-react";

/* Open Peeps (CC0) crowd illustrations */
const ASSET = (id: string) =>
  `https://wbarljqnwyapytycfglm.supabase.co/storage/v1/object/public/canvas_assets/c5b084d7-d978-4942-8775-19c92226e9c1/${id}.svg`;

const PEEPS = [
  "9df39fca-20db-4273-bf7e-488d04a13321",
  "3c8ee64a-67b3-4a2c-84d5-c665c725e7c5",
  "735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0",
  "3f775475-8920-4f55-b7c1-16bf192a0b1f",
  "b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca",
  "4bd0452d-b321-4488-b57a-0c52dc73ceb1",
  "742a5c0b-c77f-4ab3-96eb-dbca387f5ff8",
  "da0b3073-d6fd-46d2-a1f6-747fbfedf2b1",
  "d9738cd5-9685-47c4-9eab-e004c4d83776",
  "706557e0-8408-4b07-bcab-2968cf4c493e",
  "45a054f3-181d-4746-983d-12be5078e2f0",
  "6a165ed6-e6e5-4695-9aff-bd2cd51c4b1e",
  "c5d7e55b-3899-4297-8632-a5f6a186ac05",
].map(ASSET);

export type Reach = {
  tag: string;
  tc: "caution" | "route" | "plain";
  signal: string;
  lab: string;
  line: string;
  rtag: string;
  rc: "caution" | "route" | "plain";
  reply: string;
};

export const TULASI_CARE_SIGNALS: Reach[] = [
  {
    tag: "Family",
    tc: "caution",
    signal: "Looking for a gentle psychiatrist for my parent",
    lab: "JP Nagar · Care Desk",
    line: "Private clinic or online slot with Dr Anu Yadav —",
    rtag: "Booked",
    rc: "route",
    reply: "Thank you — can we visit together tomorrow?",
  },
  {
    tag: "Sleep",
    tc: "plain",
    signal: "Struggling with racing thoughts at night",
    lab: "100% Confidential",
    line: "Unhurried first visit, listening first —",
    rtag: "Online",
    rc: "route",
    reply: "Can I book a private video consultation today?",
  },
  {
    tag: "Anxiety",
    tc: "caution",
    signal: "Comparing quiet clinics near JP Nagar",
    lab: "Dr Anu Yadav",
    line: "Clinic or online visit · First visit ₹1,000 —",
    rtag: "Relieved",
    rc: "route",
    reply: "Good to know it’s completely private. Let’s book.",
  },
  {
    tag: "Burnout",
    tc: "plain",
    signal: "Work exhaustion & persistent low mood",
    lab: "Personalised Plan",
    line: "Clear guidance — medication only if needed —",
    rtag: "Confirmed",
    rc: "route",
    reply: "That feels reassuring. Thursday afternoon works.",
  },
];

const CSS = `
.rch{
  --base: var(--offwhite, #F6F8FC);
  --c1: var(--lavender, #E6EEF9);
  --c2: var(--magenta, #4A74D1);
  --c3: var(--lavender, #E6EEF9);
  --c4: var(--offwhite, #F6F8FC);
  --ac: 28, 60, 140;
  --route2: var(--plum, #142D6B);
  --tint: var(--lavender, #E6EEF9);
  --rline: #D6E4FA;
  --route: rgb(var(--ac));
  --panel: var(--white, #FFFFFF);
  --ink: var(--text, #16213E);
  --ink2: var(--plum, #142D6B);
  --rch-muted: #52607A;
}
body.theme-urgent .rch{
  --ac: 179, 69, 47;
}
.rch, .rch *{box-sizing:border-box}
.rch{
  position:relative;
  width:100%;
  min-height:740px;
  overflow:hidden;
  background:var(--base);
  color:var(--ink);
  font-family:var(--font-body, Inter, ui-sans-serif, system-ui, sans-serif);
  -webkit-font-smoothing:antialiased;
  border-bottom:1px solid var(--border, #D8E1EE);
}
.rch .bg{position:absolute;inset:0;overflow:hidden;background:var(--base)}
.rch .bg i{position:absolute;border-radius:50%;filter:blur(80px);opacity:.26;will-change:transform}
.rch .b1{left:-14%;top:48%;width:58%;height:84%;background:var(--c1);animation:rch-d1 24s ease-in-out infinite alternate}
.rch .b2{left:24%;top:58%;width:54%;height:76%;background:var(--c2);opacity:.14;animation:rch-d2 28s ease-in-out infinite alternate}
.rch .b3{right:-16%;top:42%;width:56%;height:88%;background:var(--c3);animation:rch-d3 26s ease-in-out infinite alternate}
.rch .b4{left:52%;top:52%;width:26%;height:36%;background:var(--c4);animation:rch-d2 20s ease-in-out infinite alternate-reverse}
.rch .dome{position:absolute;left:-28%;right:-28%;top:-52%;height:112%;border-radius:50%;background:radial-gradient(closest-side,#fff 64%,rgba(255,255,255,.88) 78%,rgba(255,255,255,0) 100%)}
.rch .grain{position:absolute;inset:0;width:100%;height:100%;opacity:.045;pointer-events:none}
@keyframes rch-d1{to{transform:translate(9%,-7%) scale(1.08)}}
@keyframes rch-d2{to{transform:translate(-8%,-5%) scale(1.1)}}
@keyframes rch-d3{to{transform:translate(-7%,6%) scale(1.06)}}
.rch .fx{position:absolute;z-index:4;left:0;top:0;width:100%;height:100%;pointer-events:none}

.rch .hero-inner{
  position:relative;
  z-index:6;
  max-width:100%;
  margin:0 auto;
  padding:48px 20px 0;
  text-align:center;
  display:flex;
  flex-direction:column;
  align-items:center;
}
.rch h1{
  margin:0;
  font-family:var(--font-heading, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size:clamp(22px, 2.35vw, 40px);
  line-height:1.18;
  letter-spacing:-0.025em;
  font-weight:700;
  color:var(--plum, #142D6B);
  max-width:none;
  white-space:nowrap;
}
.rch h1 .w{display:inline-block}
.rch h1 em{font-style:normal;color:var(--route)}
.rch .ph{position:relative;display:inline}
.rch .ph::after{
  content:"";
  position:absolute;
  z-index:-1;
  left:-.04em;
  right:-.04em;
  bottom:.06em;
  height:.28em;
  border-radius:.08em;
  background:var(--rline);
  transform:scaleX(0);
  transform-origin:0 50%;
  opacity:0;
}
.rch .ph.hit::after{animation:rch-mark 1.8s cubic-bezier(.5,0,.2,1)}
.rch .ph.lit::after{transform:none;opacity:1}
@keyframes rch-mark{
  0%{transform:scaleX(0);opacity:1}
  28%{transform:scaleX(1);opacity:1}
  76%{transform:scaleX(1);opacity:1}
  100%{transform:scaleX(1);opacity:0}
}
.rch .lead{
  max-width:none;
  margin:14px auto 0;
  font-size:var(--text-body, 1rem);
  line-height:1.6;
  color:var(--ink);
}
.rch .doc-badge{
  margin-top:18px;
  display:inline-flex;
  align-items:center;
  gap:12px;
  padding:8px 16px 8px 8px;
  border-radius:999px;
  background:var(--white, #FFFFFF);
  border:1px solid var(--border, #D8E1EE);
  box-shadow:0 6px 20px rgba(22,51,122,.08);
  text-align:left;
}
.rch .doc-badge img{
  width:42px;
  height:42px;
  border-radius:50%;
  object-fit:cover;
  object-position:center top;
  flex-shrink:0;
}
.rch .doc-badge__name{
  display:block;
  font-family:var(--font-heading, 'Fraunces', Georgia, serif);
  font-size:15px;
  font-weight:600;
  color:var(--plum, #142D6B);
  line-height:1.2;
}
.rch .doc-badge__meta{
  display:block;
  font-size:13px;
  color:var(--muted, #52607A);
  font-variant-numeric:tabular-nums;
}
.rch .ctas{
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  gap:10px;
  margin-top:20px;
  width:100%;
}
.rch .ctas .rch-btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:8px;
  min-height:52px;
  padding:0 24px;
  border-radius:999px;
  border:2px solid transparent;
  font-size:15.5px;
  font-weight:600;
  text-decoration:none;
  white-space:nowrap;
  transition:background-color 180ms ease, border-color 180ms ease, transform 180ms ease, box-shadow 180ms ease;
}
.rch .ctas .rch-btn:focus-visible{
  outline:3px solid var(--purple, #1C3C8C);
  outline-offset:2px;
}
.rch .ctas .rch-btn.pri{
  background:var(--route);
  color:#fff;
  box-shadow:0 10px 24px -10px rgba(var(--ac),.7);
}
.rch .ctas .rch-btn.pri:hover{
  background:var(--route2);
  color:#fff;
  transform:translateY(-1px);
}
.rch .ctas .rch-btn.wa{
  background:#fff;
  border-color:var(--purple, #1C3C8C);
  color:var(--purple, #1C3C8C);
}
.rch .ctas .rch-btn.wa:hover{
  background:var(--lavender, #E6EEF9);
  border-color:var(--plum, #142D6B);
  color:var(--plum, #142D6B);
  transform:translateY(-1px);
}
.rch .ctas .rch-btn.sec{
  background:#fff;
  border-color:var(--purple, #1C3C8C);
  color:var(--plum, #142D6B);
}
.rch .ctas .rch-btn.sec:hover{
  background:var(--offwhite, #F6F8FC);
  border-color:var(--plum, #142D6B);
  transform:translateY(-1px);
}

.rch .beacon-wrap{
  position:relative;
  z-index:6;
  margin-top:24px;
  display:flex;
  flex-direction:column;
  align-items:center;
}
.rch .beacon{width:68px;height:68px}
.rch .btile{
  width:100%;
  height:100%;
  padding:7px;
  border-radius:18px;
  background:#fff;
  border:1.5px solid rgba(var(--ac),.28);
  display:grid;
  place-items:center;
  box-shadow:0 0 0 6px rgba(255,255,255,.78),0 0 0 7px rgba(var(--ac),.18),0 16px 32px -12px rgba(var(--ac),.55);
}
.rch .btile img{
  width:50px;
  height:50px;
  object-fit:contain;
  display:block;
}
.rch .compose{
  position:relative;
  height:36px;
  margin-top:12px;
  pointer-events:none;
}
.rch .cen{position:absolute;left:50%;top:0;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 24px)}
.rch .cbox{
  display:flex;
  align-items:center;
  gap:8px;
  height:32px;
  padding:0 13px 0 6px;
  border-radius:999px;
  background:rgba(255,255,255,.95);
  border:1px solid var(--border, #D8E1EE);
  box-shadow:0 12px 28px -12px rgba(16,36,92,.28);
  font-size:13px;
  color:var(--ink);
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
  max-width:calc(100vw - 28px);
  transform:scale(0);
  transform-origin:50% 0;
}
.rch .cbox .lab{
  height:20px;
  padding:0 8px;
  border-radius:999px;
  background:var(--tint);
  color:var(--plum, #142D6B);
  font-size:11px;
  font-weight:600;
  line-height:20px;
  flex-shrink:0;
}
.rch .caret{width:1.5px;height:14px;margin-left:-4px;background:var(--route);animation:rch-blink 1s steps(1) infinite;flex-shrink:0}
@keyframes rch-blink{50%{opacity:0}}

.rch .crowd{
  position:relative;
  z-index:2;
  width:100%;
  height:320px;
  margin-top:12px;
  pointer-events:none;
}
.rch .pw{position:absolute;left:0}
.rch .pe{width:100%;height:100%;will-change:transform;transform-origin:50% 88%}
.rch .hp{position:relative;width:100%;height:100%}
.rch .pw img{display:block;width:100%;height:100%;max-width:none;object-fit:contain;transition:filter .45s,transform .5s cubic-bezier(.3,1.6,.5,1)}
.rch .ok{
  position:absolute;
  left:64%;
  top:8%;
  width:24px;
  height:24px;
  border-radius:50%;
  background:var(--route);
  box-shadow:0 0 0 2.5px #fff,0 6px 12px -4px rgba(var(--ac),.6);
  display:grid;
  place-items:center;
  transform:scale(0);
  transition:transform .45s cubic-bezier(.3,1.7,.5,1);
}
.rch .ok svg{width:13px;height:13px}
.rch .pw.done .ok{transform:scale(1)}

.rch .tip{position:absolute;z-index:5;left:0;top:0;pointer-events:none;will-change:transform}
.rch .tip .cen{top:auto;bottom:0;left:0;transform:translateX(-50%)}
.rch .tbox{
  position:relative;
  display:flex;
  align-items:center;
  gap:8px;
  height:36px;
  padding:0 13px 0 7px;
  border-radius:12px;
  background:var(--panel);
  border:1px solid var(--border, #D8E1EE);
  box-shadow:0 16px 36px -14px rgba(16,36,92,.28),0 2px 6px -2px rgba(16,36,92,.1);
  font-size:13px;
  font-weight:600;
  color:var(--ink);
  white-space:nowrap;
  transform:scale(0);
  transform-origin:50% 100%;
}
.rch .tbox::after{
  content:"";
  position:absolute;
  left:50%;
  bottom:-5px;
  width:9px;
  height:9px;
  margin-left:-5px;
  background:var(--panel);
  border-right:1px solid var(--border, #D8E1EE);
  border-bottom:1px solid var(--border, #D8E1EE);
  transform:rotate(45deg);
}
.rch .tbox.reply{font-weight:500}
.rch .tg{display:inline-flex;align-items:center;height:22px;padding:0 7px;border-radius:6px;font-size:12px;font-weight:600}
.rch .tg.caution{color:var(--plum, #142D6B);background:var(--lavender, #E6EEF9)}
.rch .tg.route{color:#FFFFFF;background:var(--purple, #1C3C8C)}
.rch .tg.plain{color:var(--text, #16213E);background:var(--offwhite, #F6F8FC);border:1px solid var(--border, #D8E1EE)}

@media (max-width: 767px){
  .rch{min-height:660px}
  .rch .hero-inner{padding:36px 16px 0}
  .rch .ctas{flex-direction:column}
  .rch .ctas .rch-btn{width:100%}
  .rch .crowd{height:240px}
  .rch .tbox{font-size:12px;height:32px;padding:0 10px 0 6px}
}
@media (max-width: 520px){
  .rch h1{
    white-space:normal;
    font-size:clamp(20px, 5.4vw, 25px);
    line-height:1.22;
  }
}
@media (min-width: 1024px){
  .rch{min-height:760px}
  .rch .hero-inner{padding:56px 24px 0}
  .rch .crowd{height:350px}
}
@media (prefers-reduced-motion:reduce){.rch *{animation:none!important;transition:none!important}}
`;

export interface ColdEmailCrowdHeroProps {
  brand?: string;
  eyebrow?: string;
  fee?: string;
  phoneHref?: string;
  whatsappHref?: string;
  callbackHref?: string;
  data?: Reach[];
  className?: string;
}

export function ColdEmailCrowdHero({
  brand = "Tulasi Healthcare",
  phoneHref = "tel:+91XXXXXXXXXX",
  whatsappHref = "https://wa.me/91XXXXXXXXXX?text=Hello%2C%20I%20would%20like%20to%20book%20a%20confidential%20consultation%20with%20Dr%20Anu%20Yadav%20at%20Tulasi%20Healthcare%2C%20JP%20Nagar.",
  data = TULASI_CARE_SIGNALS,
  className = "",
}: ColdEmailCrowdHeroProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const $ = (s: string) => root.querySelector(s) as HTMLElement;
    const frozen =
      !!navigator.webdriver ||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    const A: typeof animate | null = frozen ? null : animate;

    let seed = frozen ? 11 : (Math.random() * 1e9) | 0;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const ease = (k: number) =>
      k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

    const fx = $(".fx") as HTMLCanvasElement;
    const g = fx.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const beacon = $(".beacon");
    const btile = $(".btile");
    const crowd = $(".crowd");

    let W = root.clientWidth;
    let H = root.clientHeight;
    let BY = 420;
    let TOP = 500;
    let BH = 340;

    const measure = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      fx.width = W * dpr;
      fx.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rr = root.getBoundingClientRect();
      const br = beacon.getBoundingClientRect();
      const cr = crowd.getBoundingClientRect();
      BY = br.top - rr.top + br.height / 2;
      TOP = cr.top - rr.top;
      BH = cr.height || 320;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    document.fonts?.ready.then(measure);

    const AC = getComputedStyle(root).getPropertyValue("--ac").trim() || "28, 60, 140";
    const COL = `rgb(${AC})`;
    const al = (o: number) => `rgba(${AC}, ${o})`;

    const P: any[] = [];
    crowd.innerHTML = "";
    const fade = (p: any) =>
      `blur(${Math.max(0, (66 - p.t) * 0.028).toFixed(2)}px) contrast(${(0.54 + 0.34 * p.depth).toFixed(2)}) brightness(${(1 / (0.76 + 0.14 * p.depth)).toFixed(2)})`;

    let peepIdx = (rnd() * PEEPS.length) | 0;
    const nextPeep = () => PEEPS[peepIdx++ % PEEPS.length];

    const crowdCount = W < 640 ? 5 : 6;
    const depthSlots =
      crowdCount === 5 ? [40, 52, 64, 74, 58] : [38, 48, 58, 68, 76, 52];

    function place(p: any, anywhere: boolean, slotIndex?: number) {
      const scale = W < 640 ? 0.72 : 1;
      const baseT =
        slotIndex !== undefined
          ? depthSlots[slotIndex % depthSlots.length]
          : 38 + rnd() * 40;
      p.t = Math.min(82, Math.max(36, baseT + (rnd() - 0.5) * 6));
      p.depth = (p.t - 36) / 46;
      p.w = (154 + (p.t - 36) * 2.35) * scale;
      p.h = p.w * 1.35;
      p.dir =
        slotIndex !== undefined
          ? slotIndex % 2 === 0
            ? 1
            : -1
          : rnd() < 0.5
            ? 1
            : -1;
      p.speed = 78 / (14 + rnd() * 18);
      if (anywhere && slotIndex !== undefined) {
        const lane = (slotIndex + 0.5) / crowdCount;
        p.x = 8 + lane * 84 + (rnd() - 0.5) * 9;
      } else {
        p.x = anywhere ? 8 + rnd() * 84 : p.dir > 0 ? -6 : 106;
      }
      p.v = 1;
      p.state = "walk";
      p.reached = false;
      p.reachedAt = -99;
      p.ph = rnd() * 6.283;
      p.f = 1.45 + p.speed * 0.2;
      p.bob = 0;
      p.px = (p.x / 100) * W;
      p.el.className = "pw";
      p.el.style.cssText = `top:${p.t.toFixed(2)}%;width:${p.w.toFixed(1)}px;height:${p.h.toFixed(1)}px;z-index:${p.t | 0}`;
      p.img.src = nextPeep();
      p.img.style.filter = fade(p);
      p.img.style.transform = `scaleX(${p.dir})`;
    }

    for (let i = 0; i < crowdCount; i++) {
      const el = document.createElement("div");
      el.innerHTML =
        '<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok"><svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div></div>';
      crowd.appendChild(el);
      const p = {
        el,
        pe: el.firstChild as HTMLElement,
        hp: el.firstChild!.firstChild as HTMLElement,
        img: el.querySelector("img")!,
      };
      place(p, true, i);
      P.push(p);
    }

    const head = (p: any) => [
      p.px,
      TOP + (BH * p.t) / 100 - p.h / 2 + p.h * 0.3 + p.bob,
    ];

    const slotCount = W < 640 ? 1 : 2;
    const S: any[] = Array.from({ length: slotCount }, () => {
      const tip = document.createElement("div");
      tip.className = "tip";
      tip.innerHTML = '<div class="cen"><div class="tbox"></div></div>';
      root.appendChild(tip);
      return { tip, box: tip.querySelector(".tbox"), p: null };
    });

    const cbox = $(".cbox");
    const clab = $(".cbox .lab");
    const ctxt = $(".cbox .txt");
    let comp: any = null;

    const pop = (el: HTMLElement, on: boolean) => {
      if (A)
        A(
          el,
          { scale: on ? [0, 1] : [1, 0], opacity: on ? [0, 1] : [1, 0] },
          on
            ? { type: "spring", stiffness: 420, damping: 22 }
            : { duration: 0.2 }
        );
      else {
        el.style.transform = `scale(${on ? 1 : 0})`;
        el.style.opacity = on ? "1" : "0";
      }
    };

    const flip = (s: any) => {
      const d = s.d;
      const set = () => {
        s.box.className = "tbox reply";
        s.box.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span>“${d.reply}”`;
      };
      if (A)
        A(s.box, { rotateX: [0, 90] }, { duration: 0.14, ease: "easeIn" }).then(
          () => {
            set();
            A(
              s.box,
              { rotateX: [-90, 0] },
              { type: "spring", stiffness: 480, damping: 20 }
            );
          }
        );
      else set();
    };

    const hop = (p: any) => {
      if (A)
        A(
          p.hp,
          { y: [0, -24, 0], scale: [1, 1.06, 1] },
          { duration: 0.6, ease: [0.3, 0, 0.3, 1] }
        );
    };
    const bump = (k: number) => {
      if (A)
        A(btile, { scale: [1, k, 1] }, { duration: 0.45, ease: [0.3, 0, 0.2, 1] });
    };
    const hit = (c: string) => {
      if (frozen) return;
      const e = $("." + c);
      if (!e) return;
      e.classList.remove("hit");
      void e.offsetWidth;
      e.classList.add("hit");
    };

    let side = 1;
    let di = 0;
    let nextAt = 0.6;

    function pick(now: number) {
      const act = S.filter((s) => s.p).map((s) => s.p.px);
      const cx = W / 2;
      const minGap = W < 640 ? 140 : 260;
      const cxPad = W < 640 ? 28 : 80;
      const eligible = (p: any, allowReached: boolean) => {
        if (p.state !== "walk" || p.t < 34) return false;
        if (!allowReached && p.reached) return false;
        if (allowReached && now - p.reachedAt < 9) return false;
        const f = p.px + ((p.dir * p.speed) / 100) * W * 2.0;
        return (
          p.px > W * 0.14 &&
          p.px < W * 0.86 &&
          f > W * 0.1 &&
          f < W * 0.9 &&
          Math.abs(p.px - cx) > cxPad &&
          act.every((a) => Math.abs(a - p.px) > minGap)
        );
      };
      let c = P.filter((p) => eligible(p, false));
      if (!c.length) c = P.filter((p) => eligible(p, true));
      const pref = c.filter((p) => (p.px - cx) * side > 0);
      if (pref.length) c = pref;
      if (!c.length) return null;
      side = -side;
      const chosen = c[(rnd() * c.length) | 0];
      chosen.reached = false;
      chosen.el.classList.remove("done");
      return chosen;
    }

    function start(now: number) {
      const s = S.find((slot) => !slot.p);
      if (!s) {
        nextAt = now + 0.25;
        return;
      }
      const p = pick(now);
      if (!p) {
        nextAt = now + 0.35;
        return;
      }
      s.p = p;
      s.d = data[di++ % data.length];
      s.t0 = now;
      s.st = 0;
      s.ly = 0;
      nextAt = now + (W < 640 ? 3.2 : 2.8);
      p.state = "locked";
      p.el.style.zIndex = 200;
      p.img.style.filter = "none";
      p.img.style.transform = `scaleX(${p.dir}) scale(1.07)`;
    }

    const envelope = (x: number, y: number, rot: number, sc: number) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.scale(sc, sc);
      g.globalAlpha = 1;
      g.setLineDash([]);
      g.shadowColor = al(0.55);
      g.shadowBlur = 16;
      g.fillStyle = "#fff";
      g.strokeStyle = COL;
      g.lineWidth = 2;
      g.lineJoin = "round";
      g.beginPath();
      g.roundRect(-15, -10.5, 30, 21, 4);
      g.fill();
      g.shadowBlur = 0;
      g.stroke();
      g.beginPath();
      g.moveTo(-12.5, -7.5);
      g.lineTo(0, 2.5);
      g.lineTo(12.5, -7.5);
      g.stroke();
      g.restore();
    };

    function drawReach(s: any, a: number, now: number, hx: number, hy: number) {
      const p = s.p;
      const P0 = [W / 2, BY];
      const P1 = [
        (P0[0] + hx) / 2,
        Math.min(BY, hy) - (24 + Math.abs(hx - P0[0]) * 0.07),
      ];
      const B = (u: number) => {
        const v = 1 - u;
        return [
          v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
          v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy,
        ];
      };
      const seg = (u0: number, u1: number, n: number) => {
        g.beginPath();
        for (let i = 0; i <= n; i++) {
          const q = B(u0 + ((u1 - u0) * i) / n);
          i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]);
        }
        g.stroke();
      };

      g.strokeStyle = COL;
      g.lineCap = "round";

      if (a < 3.75) {
        const R = p.w * 0.27;
        const k = Math.min(1, a / 0.5);
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.translate(hx, hy);
        g.rotate(now * 1.2);
        g.globalAlpha = 0.9 * k;
        g.lineWidth = 2;
        g.setLineDash([R * 0.5, R * 0.285]);
        g.beginPath();
        g.arc(0, 0, R * (2.2 - 1.2 * e), 0, 6.2832);
        g.stroke();
        g.restore();
      }

      if (a < 6.2) {
        g.save();
        g.lineWidth = 1.2;
        if (a < 3.75) {
          g.globalAlpha = 0.55;
          g.setLineDash([3, 6]);
          g.lineDashOffset = -now * 24;
          seg(0, Math.min(1, a / 0.6), 28);
        } else {
          g.globalAlpha = 0.35 * Math.min(1, (6.2 - a) / 0.4);
          seg(0, 1, 28);
        }
        g.restore();
      }

      if (a >= 2.9 && a < 3.75) {
        const u = ease((a - 2.9) / 0.85);
        g.save();
        g.shadowColor = al(0.8);
        g.shadowBlur = 14;
        for (let i = 0; i < 14; i++) {
          const u1 = u - (0.46 * i) / 14;
          const u0 = u - (0.46 * (i + 1)) / 14;
          if (u1 <= 0) break;
          const f = 1 - i / 14;
          g.globalAlpha = f * 0.22;
          g.lineWidth = 16 * f;
          seg(Math.max(0, u0), u1, 3);
          g.globalAlpha = f * 0.95;
          g.lineWidth = 6 * f + 1;
          seg(Math.max(0, u0), u1, 3);
        }
        g.restore();
        const q = B(u);
        const q2 = B(Math.min(1, u + 0.02));
        const dx = q2[0] - q[0];
        envelope(
          q[0],
          q[1],
          Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) *
            (dx >= 0 ? 1 : -1) *
            0.6,
          Math.min(1, (a - 2.9) / 0.15)
        );
      }

      if (a >= 3.75 && a < 4.4) {
        const k = (a - 3.75) / 0.65;
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.globalAlpha = 1 - k;
        g.lineWidth = 2.5;
        g.beginPath();
        g.arc(hx, hy, p.w * 0.2 + e * p.w * 0.32, 0, 6.2832);
        g.stroke();
        g.lineWidth = 2;
        for (let i = 0; i < 10; i++) {
          const an = (i / 10) * 6.2832 + s.t0;
          const r0 = p.w * 0.3 + e * p.w * 0.22;
          const r1 = r0 + 12 * (1 - k);
          g.beginPath();
          g.moveTo(hx + Math.cos(an) * r0, hy + Math.sin(an) * r0);
          g.lineTo(hx + Math.cos(an) * r1, hy + Math.sin(an) * r1);
          g.stroke();
        }
        g.restore();
      }

      if (a >= 5.3 && a < 6) {
        const u = 1 - ease((a - 5.3) / 0.7);
        g.save();
        for (let i = 0; i < 8; i++) {
          const u0 = u + (0.22 * i) / 8;
          const u1 = u + (0.22 * (i + 1)) / 8;
          if (u0 >= 1) break;
          g.globalAlpha = (1 - i / 8) * 0.7;
          g.lineWidth = 3 * (1 - i / 10);
          seg(u0, Math.min(1, u1), 3);
        }
        const q = B(u);
        g.globalAlpha = 1;
        g.shadowColor = al(0.8);
        g.shadowBlur = 12;
        g.fillStyle = COL;
        g.beginPath();
        g.arc(q[0], q[1], 6, 0, 6.2832);
        g.fill();
        g.shadowBlur = 0;
        g.fillStyle = "#fff";
        g.beginPath();
        g.arc(q[0], q[1], 2.4, 0, 6.2832);
        g.fill();
        g.restore();
      }
    }

    let mx = 0;
    let tmx = 0;
    const onMove = (e: PointerEvent) => {
      tmx = (e.clientX - root.getBoundingClientRect().left) / (W || 1) - 0.5;
    };
    addEventListener("pointermove", onMove);

    function tick(now: number, dt: number, draw: boolean) {
      mx += (tmx - mx) * Math.min(1, dt * 4);
      for (const p of P) {
        const tv = p.state === "walk" ? 1 : p.state === "locked" ? 0.45 : 0;
        p.v += (tv - p.v) * Math.min(1, dt * 5);
        p.x += p.dir * p.speed * p.v * dt;
        if ((p.x > 107 || p.x < -7) && p.state === "walk") place(p, false);
        const s = Math.sin(now * Math.PI * p.f + p.ph);
        p.bob = -Math.abs(s) * (1.5 + 2.5 * p.depth) * p.v;
        p.px = (p.x / 100) * W - mx * p.depth * W * 0.02;
        if (draw)
          p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(1)}px,${(-p.h / 2 + p.bob).toFixed(1)}px,0) rotate(${(s * 0.7 * p.v).toFixed(2)}deg)`;
      }
      if (now >= nextAt) start(now);
      if (draw) g.clearRect(0, 0, W, H);

      for (const s of S) {
        if (!s.p) continue;
        const a = now - s.t0;
        const p = s.p;
        const d = s.d;
        if (s.st < 1 && a >= 0.9) {
          s.st = 1;
          s.box.className = "tbox";
          s.box.innerHTML = `<span class="tg ${d.tc}">${d.tag}</span>${d.signal}`;
          pop(s.box, true);
        }
        if (s.st < 2 && a >= 1.8) {
          s.st = 2;
          comp = { d, t0: now, n: -1 };
          clab.textContent = d.lab;
          ctxt.textContent = "";
          pop(cbox, true);
        }
        if (s.st < 3 && a >= 2.9) {
          s.st = 3;
          if (comp && comp.d === d) {
            pop(cbox, false);
            comp = null;
          }
          bump(1.16);
          hit("p1");
        }
        if (s.st < 4 && a >= 3.75) {
          s.st = 4;
          p.state = "read";
          p.reached = true;
          p.reachedAt = now;
          p.img.style.filter = `drop-shadow(0 0 14px ${al(0.6)})`;
          hop(p);
        }
        if (s.st < 5 && a >= 4.45) {
          s.st = 5;
          flip(s);
          hit("p2");
        }
        if (s.st < 6 && a >= 6) {
          s.st = 6;
          bump(1.1);
          p.el.classList.add("done");
        }
        if (s.st < 7 && a >= 6.7) {
          s.st = 7;
          pop(s.box, false);
          p.state = "walk";
          p.el.style.zIndex = p.t | 0;
          p.img.style.transform = `scaleX(${p.dir})`;
          p.img.style.filter = `drop-shadow(0 0 8px ${al(0.45)})`;
        }
        if (a >= 7.1) {
          s.p = null;
          continue;
        }
        if (draw) {
          const [hx, hy] = head(p);
          s.hx = hx;
          s.ty = hy - p.h * 0.21 - 14;
          let lift = 0;
          for (const o of S)
            if (
              o !== s &&
              o.p &&
              o.t0 < s.t0 &&
              Math.abs(o.hx - hx) < 350 &&
              Math.abs(o.ty - s.ty) < 46
            )
              lift = -46;
          s.ly += (lift - s.ly) * Math.min(1, dt * 8);
          const clampedX = Math.max(150, Math.min(W - 150, hx));
          s.tip.style.transform = `translate(${clampedX.toFixed(1)}px,${(s.ty + s.ly).toFixed(1)}px)`;
          drawReach(s, a, now, hx, hy);
        }
      }

      if (comp) {
        const L = comp.d.line;
        const n = Math.ceil(Math.min(1, (now - comp.t0) / 0.8) * L.length);
        if (n !== comp.n) {
          comp.n = n;
          ctxt.textContent = L.slice(0, n);
        }
      }
    }

    let raf = 0;
    if (frozen) {
      let i = 0;
      for (; i < 1500; i++) {
        tick(i / 60, 1 / 60, false);
        if (
          i > 420 &&
          S.filter((s) => s.p).length > 0 &&
          S.some((s) => s.p && i / 60 - s.t0 > 3.32 && i / 60 - s.t0 < 3.4)
        )
          break;
      }
      tick(i / 60, 0, true);
      $(".p1")?.classList.add("lit");
    } else {
      animate(
        root.querySelectorAll("h1 .w"),
        { opacity: [0, 1], y: [24, 0], filter: ["blur(8px)", "blur(0px)"] },
        { duration: 0.8, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.06) }
      );
      animate(
        root.querySelectorAll(".lead, .ctas"),
        { opacity: [0, 1], y: [14, 0] },
        { duration: 0.75, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.08, { startDelay: 0.18 }) }
      );
      animate(
        btile,
        { scale: [0.9, 1] },
        { type: "spring", stiffness: 300, damping: 16, delay: 0.2 }
      );
      animate(crowd, { opacity: [0, 1] }, { duration: 0.85 });

      let last = performance.now();
      let now = 0;
      const loop = (ms: number) => {
        const dt = Math.min(0.25, Math.max(0, (ms - last) / 1000));
        last = ms;
        now += dt;
        tick(now, dt, true);
        raf = requestAnimationFrame(loop);
      };
      loop(last);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("pointermove", onMove);
      S.forEach((s) => s.tip.remove());
      crowd.innerHTML = "";
    };
  }, [data]);

  return (
    <div
      ref={ref}
      className={`rch ${className}`}
      data-brand={brand}
    >
      <style>{CSS}</style>
      <div className="bg" aria-hidden="true">
        <i className="b1" />
        <i className="b2" />
        <i className="b3" />
        <i className="b4" />
        <div className="dome" />
        <svg className="grain">
          <filter id="rch-n">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".8"
              numOctaves={2}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#rch-n)" />
        </svg>
      </div>

      <div className="hero-inner">
        <h1 id="hero-heading">
          <span className="ph p1">
            <span className="w">Enhance</span>{" "}
            <span className="w">your</span>{" "}
            <span className="w">well-being</span>
          </span>{" "}
          <span className="w">with</span>{" "}
          <span className="w">our</span>{" "}
          <span className="ph p2">
            <em>
              <span className="w">psychiatrist</span>{" "}
              <span className="w">in</span>{" "}
              <span className="w">Bangalore</span>
            </em>
          </span>{" "}
          <span className="w">services</span>{" "}
          <span className="w">at</span>{" "}
          <span className="w">JP</span>{" "}
          <span className="w">Nagar</span>{" "}
          <span className="w">clinic</span>
        </h1>

        <p className="lead" data-config="subline">
          Dr Anu Yadav helps families too. Confidential, caring, and no pressure.
        </p>

        <div className="ctas">
          <a
            className="rch-btn pri"
            href={phoneHref}
            data-conversion="call"
            data-config="phone-link"
          >
            <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
            <span>Call now</span>
          </a>

          <a
            className="rch-btn wa"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-conversion="whatsapp"
            data-config="whatsapp-link"
          >
            <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        <div className="beacon-wrap">
          <div className="beacon">
            <div className="btile">
              <picture>
                <source srcSet="/assets/img/tulasi-logo.webp" type="image/webp" />
                <img
                  src="/assets/img/tulasi-logo.png"
                  alt="Tulasi Healthcare"
                  width={50}
                  height={50}
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
          <div className="compose">
            <div className="cen">
              <div className="cbox">
                <span className="lab" />
                <span className="txt" />
                <i className="caret" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="crowd" aria-hidden="true" />
      <canvas className="fx" aria-hidden="true" />
    </div>
  );
}

export default ColdEmailCrowdHero;
