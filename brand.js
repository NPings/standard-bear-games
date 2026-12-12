/* Standard Bear Games: brand drawing. Trimmed port of the approved concept (v4, section 03).
   Picks hard-wired: bear C, eye 2 (Glint), sage, banner, v2, fine, flat pose.
   No storage, no network. */
(function(){
"use strict";
document.documentElement.classList.add("js");

/* ---------- picks, tokens ---------- */
const SITE = {sbg:"#F3EEDD", sink:"#1E1812", sacc:"#4E6A2A", saccInk:"#FFFFFF", line:"rgba(0,0,0,.14)", hill:"#8FA163", hill2:"#6F8248", word:"#1E1812"};
const CW = {field:"#ABBC7E", fieldDk:"#8FA163", trim:"#F3E9C8", trimHi:"#FFF9E8", trimDk:"#C9BB8E"};
const POLE = "#5A3E2B", POLE_HI = "#8A6446", FINIAL = "#E8B64C", FINIAL_DK = "#B8862A", INK = "#1E1812";
const POLE_DK = "#3E2A1C", FIN_HI = "#FFF3C4", FIN_DD = "#7A5414";
const D = {W:88, H:66, spr:"f", pw:3, fh:10};            // DENSITY_V2.fine
const PX = n => Math.round(n * D.W / 40);
const BASE_CS_V2 = 12;
const SPR_C2_F = {"rows":["................................a......a.....",".....................b...ba....acc.....ca..a.",".....................b..acb....aca....acc..ca",".....................b..aca..addca.ca..cac.cc",".....................b..ccb.aedabcacc.accc.ca",".....................bbaabcbfeabcbcaaaccca.bc",".....................bbbbcabbcbcdebcbcb.bcbbb",".....................bcbabaacbcbcccbccaaaccbc",".....................cbbbbbbbbbcbbbcbbbbbcaa.",".....................bcbcbcbcbcbcbcbcbcbcbcb.",".....................cbcbcbcbcbcbcbcbcbcbcbc.",".....................cccccccccccacccaccccccca","....................eedededededededddddededea","..................feeeeeedededeeedededeeeeeef",".................feeeedededededeeedededeeeee.","................feeeeeeeeeeeeeeeeeeeeeeeeefe.","...............feeeedeeedededeeedededeeeeeef.","...............eeeeeeeeeeeeeeeeeeeeeeeeeeef..","..............deeeeeeeeeeedeeeeeeedeeeeeeee..",".............eeeeeeeeeeeeeeeeeeeeeeeeeeeeef..",".............eeedeeeeeeeeeeeeeeedeeedeeeee...","............feeeeeeeeeeeeeeeeeeeeeeeeeeefe...","...........feeeageeeeeeeeeeeeeeeeeeeeeeefh...",".........hfefefaaeeefeeeeeeeeeeeeeeeeeeehh...","........ffeeeeeeeeeeeeeeeeeeeeeedeeedeeff....","......hffeeeeeeeeefeeeeeeeeeeeeeeeeeeeffh....","....aaefeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeehh....","..aaeeeefeeefeeefeeefeeefeeeeeeeeeeefefh.....","aaaadeeeeeeeeeeeeeeeeeeeeeeedeeeeeeeeffh.....","aaaaeeeeeeeeeefeeefeeeeeeeeeeeeeeefeffhh.....","aaaedeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffhhh.....",".aadeeeeeeeefeeefeeefeeefeeeeeeefeffhhh......",".adedededeeeeeeeeeeeeeeeeeeeeeeeeeeffhh......","..ededeeeefefefefefeeefeeefefefefeffhha......","..eeeedeffefefeeefeeeeeeeeeeefefeffhhh.......","...ahffaaafffffefefefefefefeffffffhhah.......","...haaahhhhhffffefefeeeeeeefeffffffhhh.......","......ahahhhhfhffffffefefeffffhfhfhhh........","...........hhhffffffffeffffffhfhfhhhh........","............ahhfhhhhhfhfffhfhhhhhhhha........",".............hfffhhhhhfffffhfhhhhhhh.........",".............aa........fhfhhhhhhhhhh.........",".........................hhhhhhhhhhh.........","..........................hhahhhhhhh.........","............................hhhhhhh..........","..............................hhhhh..........","...............................hhhh..........",".................................h...........","............................................."],"pal":{"a":"#0A0B08","b":"#B2B3A4","c":"#737468","d":"#A17355","e":"#9D664A","f":"#905C42","g":"#CACABC","h":"#7F523C"},"glint":{"x":21,"y":1}};                              // SPR3.C2.f, extracted from the concept

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const DPR = () => Math.min(3, window.devicePixelRatio || 1);

/* ---------- pixel font 5x7 ---------- */
const GLYPHS = {
 S:[".####","#....","#....",".###.","....#","....#","####."],
 T:["#####","..#..","..#..","..#..","..#..","..#..","..#.."],
 A:[".###.","#...#","#...#","#####","#...#","#...#","#...#"],
 N:["#...#","##..#","#.#.#","#..##","#...#","#...#","#...#"],
 D:["####.","#...#","#...#","#...#","#...#","#...#","####."],
 R:["####.","#...#","#...#","####.","#.#..","#..#.","#...#"],
 B:["####.","#...#","#...#","####.","#...#","#...#","####."],
 E:["#####","#....","#....","####.","#....","#....","#####"],
 G:[".###.","#...#","#....","#.###","#...#","#...#",".###."],
 M:["#...#","##.##","#.#.#","#.#.#","#...#","#...#","#...#"],
};
function textUnits(str, track){ track = track||1; let w=0; for (const ch of str){ w += ch===" " ? 3 : 5+track; } return w - track; }
function drawText(ctx, str, x, y, p, color, shadow, track, maxChars){
  track = track||1; let cx = x, n = 0;
  for (const ch of str){
    if (maxChars!=null && n>=maxChars) break;
    if (ch===" "){ cx += 3*p; n++; continue; }
    const g = GLYPHS[ch];
    for (let r=0;r<7;r++) for (let c=0;c<5;c++) if (g[r][c]==="#"){
      if (shadow){ ctx.fillStyle = shadow; ctx.fillRect(cx+c*p+p, y+r*p+p, p, p); }
    }
    ctx.fillStyle = color;
    for (let r=0;r<7;r++) for (let c=0;c<5;c++) if (g[r][c]==="#") ctx.fillRect(cx+c*p, y+r*p, p, p);
    cx += (5+track)*p; n++;
  }
}

/* ---------- sprite ---------- */
const v2Cache = {};
function spriteV2(key){
  if (v2Cache[key]) return v2Cache[key];
  const sp = SPR_C2_F, rows = sp.rows, h = rows.length, w = rows[0].length, cells = new Array(w*h).fill(null);
  for (let y=0;y<h;y++) for (let x=0;x<w;x++){ const ch = rows[y][x]; if (ch!==".") cells[y*w+x] = sp.pal[ch]; }
  return v2Cache[key] = {w, h, cells, glint: sp.glint, colours: Object.keys(sp.pal).length};
}
function drawSprite(ctx, sp, x, y, cs){
  for (let j=0;j<sp.h;j++) for (let i=0;i<sp.w;i++){ const c = sp.cells[j*sp.w+i]; if (c){ ctx.fillStyle=c; ctx.fillRect(x+i*cs, y+j*cs, cs, cs); } }
}

/* ---------- flag ---------- */
function shapeMask(W,H){   // banner: every cell is inside (swallowtail branch removed)
  const m = new Uint8Array(W*H).fill(1);
  return m;
}
let flag = null;
function getFlag(){
  if (flag) return flag;
  flag = buildFlagV2();
  return flag;
}
function buildFlagV2(){
  const cw = CW, cs = BASE_CS_V2, fine = true;
  const {W,H} = D, mask = shapeMask(W,H);
  const c = document.createElement("canvas"); c.width = W*cs; c.height = H*cs;
  const x = c.getContext("2d");
  const inside = (i,j) => i>=0&&j>=0&&i<W&&j<H&&mask[j*W+i];
  const depth = new Int16Array(W*H).fill(99);
  for (let j=0;j<H;j++) for (let i=0;i<W;i++) if (inside(i,j) && (!inside(i-1,j)||!inside(i+1,j)||!inside(i,j-1)||!inside(i,j+1))) depth[j*W+i] = 0;
  for (let r=1;r<12;r++) for (let j=0;j<H;j++) for (let i=0;i<W;i++){
    if (!inside(i,j) || depth[j*W+i] < r) continue;
    if ([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b]) => inside(i+a,j+b) && depth[(j+b)*W+i+a]===r-1)) depth[j*W+i] = r;
  }
  const trimW = fine ? 3 : 2, stitchD = trimW + (fine ? 3 : 2);
  // which side of the flag a border cell faces: lit if the nearest edge is above or to the left
  const litSide = (i,j) => { const d = depth[j*W+i]; for (let k=0;k<=d;k++){ if (!inside(i,j-k-1) || !inside(i-k-1,j)) return true; if (!inside(i,j+k+1) || !inside(i+k+1,j)) return false; } return true; };
  for (let j=0;j<H;j++) for (let i=0;i<W;i++){
    if (!mask[j*W+i]) continue;
    const d = depth[j*W+i];
    let col = cw.field;
    if (d===0) col = INK;
    else if (d<=trimW) col = (d===1 && litSide(i,j)) ? cw.trimHi : cw.trim;
    else if (d===trimW+1) col = cw.trimDk;
    else if (d===trimW+2) col = cw.fieldDk;
    else if (d===stitchD && ((i+j) % 4) < 2) col = cw.trim;     // stitched hem in the trim colour
    x.fillStyle = col; x.fillRect(i*cs, j*cs, cs, cs);
  }
  // gold studs at the trim corners (hoist corners always; fly corners on the banner)
  const stud = (ci, cj) => {
    const pts = [[0,-1,FINIAL],[-1,0,FINIAL],[0,0,FIN_HI],[1,0,FINIAL_DK],[0,1,FINIAL_DK]];
    for (const [a,b,cl] of pts){ x.fillStyle = cl; x.fillRect((ci+a)*cs, (cj+b)*cs, cs, cs); }
  };
  const o = 2, oe = W-3;
  stud(o, o); stud(o, H-3);
  stud(oe, o); stud(oe, H-3);
  const sp = spriteV2(D.spr);
  const usableW = W;
  const bx = Math.round((usableW - sp.w)/2), by = Math.round((H - sp.h)/2);
  drawSprite(x, sp, bx*cs, by*cs, cs);
  return {canvas:c, W, H, cs, mask, glint:{x:bx+sp.glint.x, y:by+sp.glint.y}};
}

/* ---------- standard (pole + waving flag) ---------- */
const tmp = document.createElement("canvas"), tctx = tmp.getContext("2d");
function waveAt(i, W, t, amp){
  // two folds across the flag plus a small faster ripple; amplitude grows from the pole outward
  const k = 2*Math.PI/(W*0.5), w = 2*Math.PI*0.9, a = amp * Math.pow(i/(W-1), 0.8);
  const ph = k*i - w*t + 0.6, ph2 = 2.3*k*i - 1.7*w*t;
  return { dy: Math.round(a*(Math.sin(ph) + 0.25*Math.sin(ph2))), slope: (Math.cos(ph) + 0.25*Math.cos(ph2)) * Math.min(1, a) };
}
// v2 finial: gold orb + collar, ink outlined. ox = column where the pole starts inside the art.
const FINIAL_ART = {
  3: {ox:3, rows:["...KKK...", "..KhYYK..", ".KhYYYZK.", "KhYYYYZZK", "KYYYYYZZK", "KYYYYZZZK", ".KYZZZZK.", "..KKZKK..", "..KZZZK..", ".KYYZZXK."]},
};
const FIN_PAL = {K:INK, h:FIN_HI, Y:FINIAL, Z:FINIAL_DK, X:FIN_DD};
function drawStandardV2(ctx, o){
  const f = getFlag(), cs = o.cs, W = f.W, H = f.H, k = W/40;
  const amp = (o.amp||0)*k, lift = o.lift||0, poleCells = o.poleCells, pw = D.pw, fa = FINIAL_ART[pw], fh = fa.rows.length;
  const px = o.x, py = o.y;
  // pole: ink outline, then highlight / body / shade columns
  ctx.fillStyle = INK; ctx.fillRect(px - cs, py + (fh-1)*cs, (pw+2)*cs, (poleCells+1)*cs);
  (pw===2 ? [POLE_HI, POLE] : [POLE_HI, POLE, POLE_DK]).forEach((c,i) => { ctx.fillStyle = c; ctx.fillRect(px + i*cs, py + fh*cs, cs, (poleCells-1)*cs); });
  fa.rows.forEach((r,j) => { for (let i=0;i<r.length;i++){ const ch = r[i]; if (ch!=="."){ ctx.fillStyle = FIN_PAL[ch]; ctx.fillRect(px + (i-fa.ox)*cs, py + j*cs, cs, cs); } } });
  const M = Math.ceil(amp)+1, tw = W*cs, th = (H+2*M)*cs;
  if (tmp.width!==tw || tmp.height!==th){ tmp.width=tw; tmp.height=th; } else tctx.clearRect(0,0,tw,th);
  tctx.imageSmoothingEnabled = false;
  const cols = o.cols==null ? W : o.cols, waves = [];
  for (let i=0;i<cols;i++){
    const wv = waveAt(i, W, o.t||0, amp); waves.push(wv);
    tctx.drawImage(f.canvas, i*f.cs, 0, f.cs, H*f.cs, i*cs, (M+wv.dy)*cs, cs, H*cs);
  }
  tctx.globalCompositeOperation = "source-atop";
  for (let i=0;i<cols;i++){
    const s = waves[i].slope;
    const fill = s > 0.6 ? "rgba(255,255,255,.12)" : s > 0.2 ? "rgba(255,255,255,.05)" : s < -0.6 ? "rgba(0,0,0,.16)" : s < -0.2 ? "rgba(0,0,0,.07)" : null;
    if (fill){ tctx.fillStyle = fill; tctx.fillRect(i*cs,0,cs,th); }
  }
  tctx.globalCompositeOperation = "source-over";
  ctx.imageSmoothingEnabled = false;
  const top = fh + 1 + lift;   // flag hangs one cell below the finial collar
  ctx.drawImage(tmp, 0, 0, tw, th, px + pw*cs, py + (top-M)*cs, tw, th);
  // gold rings lashing the hoist to the pole (the hoist column never moves, the wave starts at zero there)
  for (const j of [2, Math.round(H/2)-1, H-4]){
    const y = py + (top + j)*cs;
    ctx.fillStyle = INK; ctx.fillRect(px - cs, y - cs, (pw+3)*cs, cs); ctx.fillRect(px - cs, y + 2*cs, (pw+3)*cs, cs);
    ctx.fillStyle = FINIAL; ctx.fillRect(px - cs, y, (pw+3)*cs, cs);
    ctx.fillStyle = FINIAL_DK; ctx.fillRect(px - cs, y + cs, (pw+3)*cs, cs);
  }
  const gi = Math.min(f.glint.x, W-1), gw = waveAt(gi, W, o.t||0, amp);
  return { gx: px + pw*cs + f.glint.x*cs, gy: py + (top+gw.dy+f.glint.y)*cs };
}
const drawStandard = drawStandardV2;
function fit(cv, cssW, cssH){
  const dpr = DPR(), w = Math.round(cssW*dpr), h = Math.round(cssH*dpr);
  if (cv.width!==w || cv.height!==h){ cv.width=w; cv.height=h; }
  cv.style.width = cssW+"px"; cv.style.height = cssH+"px";
  const ctx = cv.getContext("2d"); ctx.imageSmoothingEnabled = false; return ctx;
}

/* ---------- website: nav + hero ---------- */
const $ = k => document.querySelector('canvas[data-brand="' + k + '"]');
const state = {};            // last hero layout {W,H,cs,finialTop,hillTop}
let heroT = 0;
function renderNav(){
  const s = SITE, dpr = DPR();
  // icon: flat flag on pole, 40 css px tall
  const ic = $("nav-icon"), cssH = 40;
  if (ic){
    const poleCells = D.H + PX(4), cs = Math.max(1, Math.floor(cssH*dpr/(D.fh+poleCells)));
    const lead = D.pw===1 ? 1 : 3;   // v2 finial is wider than the pole
    const ctx = fit(ic, Math.ceil(((D.W+D.pw+lead+1)*cs)/dpr), Math.ceil(((D.fh+poleCells)*cs)/dpr));
    ctx.clearRect(0,0,ic.width,ic.height);
    drawStandard(ctx, {x:lead*cs, y:0, cs, t:0, amp:0, poleCells});
    // 1x screens: backing is larger than the 48 css px nav budget, show it at half size, smoothed
    if (parseFloat(ic.style.height) > 48){
      ic.style.width = (ic.width/2)+"px"; ic.style.height = (ic.height/2)+"px"; ic.style.imageRendering = "auto";
    } else ic.style.imageRendering = "";
  }
  // wordmark: one line
  const wv = $("nav-word");
  if (wv){
    const p = Math.max(1, Math.round((innerWidth < 480 ? 1.34 : 2)*dpr));
    const str = "STANDARD BEAR GAMES", w = textUnits(str)*p + p, h = 8*p;
    const c2 = fit(wv, Math.ceil(w/dpr), Math.ceil(h/dpr)); c2.clearRect(0,0,wv.width,wv.height);
    drawText(c2, str, 0, 0, p, s.word, null, 1);
  }
}
function renderHero(t){
  const cv = $("hero"); if (!cv) return;
  const host = cv.parentElement, cssW = host.clientWidth || 400, cssH = host.clientHeight || Math.round(cssW*0.9);
  const ctx = fit(cv, cssW, cssH), W = cv.width, H = cv.height, s = SITE;
  cv.style.width = "100%"; cv.style.height = "100%";
  ctx.clearRect(0,0,W,H);
  const wide = W/H > 1.4, poleCells = D.H + PX(10), hk = PX(10)/10;
  const cs = Math.max(1, Math.floor(Math.min((wide ? W*0.42 : W*0.8)/(D.W+D.pw+2), H*0.72/(D.fh+poleCells))));
  const hillTop = H - Math.max(PX(3)*cs, Math.round(H*0.1));
  const cx = wide ? W*0.73 : W*0.5;
  const x0 = Math.round(cx - (D.W+D.pw)*cs/2), y0 = hillTop - (D.fh+poleCells)*cs + PX(2)*cs;
  // stepped hill, drawn on the same cell grid
  const hc = cs, cols = Math.ceil(W/hc);
  for (let i=0;i<cols;i++){
    const xx = i*hc, mid = (x0 + cs/2)/hc, d = Math.abs(i - mid);
    const rise = Math.max(0, Math.round(3.4*hk - d*d/(cols*1.6)));
    const top = hillTop - rise*hc;
    ctx.fillStyle = s.hill; ctx.fillRect(xx, top, hc, H-top);
    ctx.fillStyle = s.hill2; ctx.fillRect(xx, top + PX(2)*hc, hc, H - top);
  }
  drawStandard(ctx, {x:x0, y:y0, cs, t, amp: reduceMotion ? 1 : 1.6, poleCells});
  Object.assign(state, {W, H, cs, finialTop: y0, hillTop});
}

/* ---------- loop: animate only while the hero is visible ---------- */
let raf = 0, heroVisible = true;
function frame(now){
  raf = 0;
  if (!reduceMotion && heroVisible){ heroT = now/1000; renderHero(heroT); }
  if (!reduceMotion && heroVisible) kick();
}
function kick(){ if (!raf && $("hero")) raf = requestAnimationFrame(frame); }

function renderAll(){ renderNav(); renderHero(heroT); }

/* ---------- mobile menu ---------- */
function initMenu(){
  const btn = document.querySelector(".menu[aria-controls]");
  if (!btn) return;
  const list = document.getElementById(btn.getAttribute("aria-controls"));
  if (!list) return;
  const set = open => { btn.setAttribute("aria-expanded", String(open)); list.classList.toggle("open", open); };
  set(false);
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  list.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true"){ set(false); btn.focus(); } });
}

window.__sbg = { renderNav, renderHero, state };

function start(){
  initMenu();
  renderAll();
  const hc = $("hero");
  if (hc && "IntersectionObserver" in window){
    new IntersectionObserver(es => { for (const e of es) heroVisible = e.isIntersecting; kick(); }, {threshold:0.35}).observe(hc);
  }
  kick();
}
let rz = 0; window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(renderAll, 120); });
start();
})();
