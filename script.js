/* =====================================================
   CONFIG: change names and messages here
   ===================================================== */
const CONFIG = {
  password: ["pokkie"],          // any of these opens the page (not case sensitive)
  herName:  "pokkie",
  yourName: "I",               // <-- put YOUR name here

  loginTitle:  "A special surprise 🔒",
  loginText:   "Only one person in the world knows the password to this page.",
  placeholder: "Enter password",
  unlockBtn:   "Unlock 💗",
  hint:        "Hint: it's the name of my heart 😉",
  wrong: [
    "Hmm, that's not it 🤨",
    "Is that all you know about me? 😜",
    "Think a little harder 💭",
    "Wait... are you really pokkie? 🕵️"
  ],

  // Story lines, typed one by one. big:true makes a line larger.
  story: [
    { t: "Hi pokkie 💖", big: true },
    { t: "The password is right. So you do know me." },
    { t: "There's something I've wanted to tell you for a long time." },
    { t: "Every time I try, the words go missing. So I made this page instead." },
    { t: "So here goes... 🥹", big: true }
  ],

  askTitle: "pokkie, will you be with me, always?",
  askText:  "For tea, for rain, and for every good and bad day in between.",
  yesBtn:   "Yes, always 💖",
  noBtn:    "No",
  dodge: [
    "Oops, missed it 😅",
    "That button isn't here 😂",
    "You can't catch it 😜",
    "Still trying? 🥹",
    "Just say yes, please 🙏",
    "The No button ran away. Only one option left 😏"
  ],

  doneTitle: "She said yes! 🎉",
  doneText:  (me) => `${me} is the happiest person in the world right now. Everything from here on, together. I love you, Ammu 💍`,
  waBtn:     "Send me a message 💬",
  waText:    "Yes, always 💖",
  doneSmall: "Take a screenshot of this page 😉"
};

/* ===================================================== */
const $ = id => document.getElementById(id);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Fill in the text ---------- */
$("loginTitle").textContent = CONFIG.loginTitle;
$("loginText").textContent  = CONFIG.loginText;
$("pw").placeholder         = CONFIG.placeholder;
$("unlock").textContent     = CONFIG.unlockBtn;
$("hintText").textContent   = CONFIG.hint;
$("askTitle").textContent   = CONFIG.askTitle;
$("askText").textContent    = CONFIG.askText;
$("yes").textContent        = CONFIG.yesBtn;
$("no").textContent         = CONFIG.noBtn;
$("doneTitle").textContent  = CONFIG.doneTitle;
$("doneText").textContent   = CONFIG.doneText(CONFIG.yourName);
$("wa").textContent         = CONFIG.waBtn;
$("wa").href = "https://wa.me/?text=" + encodeURIComponent(CONFIG.waText);
$("doneSmall").textContent  = CONFIG.doneSmall;

function show(id){
  document.querySelectorAll(".panel").forEach(p => p.classList.remove("on"));
  $(id).classList.add("on");
}

/* =====================================================
   Background: floating hearts + twinkling stars
   ===================================================== */
const cv = $("fx");
const ctx = cv.getContext("2d");
let W, H, DPR;

function resize(){
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth;
  H = innerHeight;
  cv.width = W * DPR;
  cv.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
addEventListener("resize", resize);
resize();

const colors = ["#ff5c8a","#ff8fb1","#ffb3c8","#f2c879","#ff7aa2","#ffd6e2"];
const hearts = [];
const stars = [];

for(let i = 0; i < 70; i++){
  stars.push({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.4 + .3,
    p: Math.random() * 6.28,
    s: Math.random() * .02 + .005
  });
}

function spawnHeart(x, y, opts = {}){
  hearts.push({
    x: x ?? Math.random() * W,
    y: y ?? H + 20,
    size: opts.size ?? (10 + Math.random() * 20),
    vx: opts.vx ?? (Math.random() - .5) * .5,
    vy: opts.vy ?? -(.5 + Math.random() * 1.1),
    g: opts.g ?? 0,
    life: opts.life ?? 1,
    decay: opts.decay ?? 0,
    sway: Math.random() * 6.28,
    c: colors[(Math.random() * colors.length) | 0]
  });
}

function burst(x, y, n = 70){
  for(let i = 0; i < n; i++){
    const a = Math.random() * Math.PI * 2;
    const s = 2 + Math.random() * 7;
    spawnHeart(x, y, {
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 2,
      g: .12,
      size: 12 + Math.random() * 18,
      decay: .008
    });
  }
}

let t = 0;
function loop(){
  ctx.clearRect(0, 0, W, H);
  t++;

  // stars
  for(const s of stars){
    s.p += s.s;
    ctx.globalAlpha = .3 + .7 * Math.abs(Math.sin(s.p));
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(s.x * W, s.y * H, s.r, 0, 6.28);
    ctx.fill();
  }

  // hearts
  if(!reduce && t % 14 === 0 && hearts.length < 90) spawnHeart();

  for(let i = hearts.length - 1; i >= 0; i--){
    const h = hearts[i];
    h.sway += .02;
    h.x += h.vx + Math.sin(h.sway) * .3;
    h.vy += h.g;
    h.y += h.vy;
    h.life -= h.decay;

    if(h.y < -40 || h.y > H + 60 || h.life <= 0){
      hearts.splice(i, 1);
      continue;
    }

    ctx.globalAlpha = Math.max(h.life, 0) * .75;
    ctx.fillStyle = h.c;
    ctx.font = h.size + "px serif";
    ctx.textAlign = "center";
    ctx.fillText("♥", h.x, h.y);
  }

  ctx.globalAlpha = 1;
  requestAnimationFrame(loop);
}
loop();

// Little hearts follow the mouse / finger
let lastTrail = 0;
addEventListener("pointermove", e => {
  if(reduce) return;
  const now = performance.now();
  if(now - lastTrail < 70) return;
  lastTrail = now;
  spawnHeart(e.clientX, e.clientY, {
    size: 8 + Math.random() * 8,
    vx: (Math.random() - .5) * 1.2,
    vy: -1 - Math.random(),
    decay: .02
  });
});

/* =====================================================
   1. Login
   ===================================================== */
let wrongCount = 0;
const norm = s => s.trim().toLowerCase();

function tryUnlock(){
  const v = norm($("pw").value);

  if(CONFIG.password.some(p => norm(p) === v)){
    $("err").textContent = "";
    burst(innerWidth / 2, innerHeight / 2, 40);
    show("story");
    runStory();
  } else {
    $("err").textContent = CONFIG.wrong[Math.min(wrongCount, CONFIG.wrong.length - 1)];
    wrongCount++;
    const f = document.querySelector("#login .field");
    f.classList.remove("shake");
    void f.offsetWidth;          // restart the animation
    f.classList.add("shake");
    $("pw").select();
  }
}

$("unlock").addEventListener("click", tryUnlock);
$("pw").addEventListener("keydown", e => {
  if(e.key === "Enter") tryUnlock();
});
$("eye").addEventListener("click", () => {
  const p = $("pw");
  p.type = p.type === "password" ? "text" : "password";
});

/* =====================================================
   2. Story: each line is typed out
   ===================================================== */
let storyToken = 0;
const wait = ms => new Promise(r => setTimeout(r, ms));

async function runStory(){
  const my = ++storyToken;
  const box = $("lines");
  box.innerHTML = "";

  for(const line of CONFIG.story){
    if(my !== storyToken) return;

    const el = document.createElement("div");
    el.className = "ln" + (line.big ? " big" : "") + " caret";
    box.appendChild(el);

    if(reduce){
      el.textContent = line.t;
    } else {
      let out = "";
      for(const c of Array.from(line.t)){
        if(my !== storyToken) return;
        out += c;
        el.textContent = out;
        await wait(38);
      }
    }

    el.classList.remove("caret");
    await wait(reduce ? 300 : 650);
  }

  if(my === storyToken){
    await wait(700);
    goAsk();
  }
}

function goAsk(){
  storyToken++;
  show("ask");
}
$("skip").addEventListener("click", goAsk);

/* =====================================================
   3. The question: "No" runs away, "Yes" keeps growing
   ===================================================== */
let dodges = 0;
const yes = $("yes");
const no  = $("no");

function dodge(e){
  e.preventDefault();
  dodges++;

  no.style.position = "fixed";
  no.style.transition = reduce ? "none" : "left .25s ease, top .25s ease, transform .25s ease";

  const pad = 14;
  const w = no.offsetWidth;
  const h = no.offsetHeight;
  const px = e.clientX ?? W / 2;
  const py = e.clientY ?? H / 2;

  // pick a random spot that is far from the finger / mouse
  let x, y, tries = 0;
  do {
    x = pad + Math.random() * (W - w - pad * 2);
    y = pad + Math.random() * (H - h - pad * 2);
    tries++;
  } while(Math.hypot(x + w / 2 - px, y + h / 2 - py) < 160 && tries < 30);

  no.style.left = x + "px";
  no.style.top  = y + "px";

  // Yes grows, No shrinks
  yes.style.transform = `scale(${Math.min(1 + dodges * .12, 1.7)})`;
  if(dodges > 6){
    no.style.transform = `scale(${Math.max(1 - (dodges - 6) * .08, .55)})`;
  }

  $("hint").textContent = CONFIG.dodge[Math.min(dodges - 1, CONFIG.dodge.length - 1)];
  if(!reduce) spawnHeart(px, py, { size: 20, vy: -2, decay: .03 });
}

no.addEventListener("pointerenter", dodge);
no.addEventListener("pointerdown", dodge);
no.addEventListener("click", dodge);   // also dodges if someone presses Enter on it

/* =====================================================
   4. Yes!
   ===================================================== */
yes.addEventListener("click", e => {
  no.style.display = "none";
  show("done");

  const r = e.clientX ? { x: e.clientX, y: e.clientY } : { x: W / 2, y: H / 2 };
  if(!reduce){
    burst(r.x, r.y, 90);
    setTimeout(() => burst(W * .25, H * .4, 50), 350);
    setTimeout(() => burst(W * .75, H * .4, 50), 650);
  }
});