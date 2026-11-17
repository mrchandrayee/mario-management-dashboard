// Transcribed from the readable src/motion.ts panel in the supplied video.
// The clip-path pill slides between navigation targets using GSAP.

type Edges = { l: number; t: number; r: number; b: number };
type PillHost = HTMLElement & { __st?: Edges; __e?: Edges };

export function slidePill(pill: HTMLElement, target: HTMLElement) {
  const box = pill.parentElement!;
  const W = box.offsetWidth, H = box.offsetHeight;
  const to = {
    l: target.offsetLeft,
    t: target.offsetTop,
    r: W - (target.offsetLeft + target.offsetWidth),
    b: H - (target.offsetTop + target.offsetHeight),
  };
  const host = pill as PillHost;
  const st = host.__st ?? host.__e!;
  const clip = (e: Edges) =>
    `inset(${e.t}px ${e.r}px ${e.b}px ${e.l}px round 14px)`;
  const paint = () => gsap.set(pill, { clipPath: clip(st) });
  const down = to.t > st.t;
  // the leading edge goes first
  const [lead, trail] = down ? ["b", "t"] : ["t", "b"];
  gsap.to(st, {
    [lead]: to[lead],
    duration: 0.36,
    ease: "power3.out",
    onUpdate: paint,
  });
  gsap.to(st, {
    [trail]: to[trail],
    duration: 0.55,
    ease: "power3.inOut",
    onUpdate: paint,
  });
}
