const targetDate = new Date("2024-12-31T23:59:00").getTime();
const $ = id => document.getElementById(id);

function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  $(id).classList.remove("hidden");
}

// الشماريخ
let canvas = $("fireworks");
if (!canvas) {
  canvas = document.createElement("canvas");
  canvas.id = "fireworks";
  document.body.prepend(canvas);
}
const ctx = canvas.getContext("2d");
let dots = [];
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener("resize", resize);
resize();

function firework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.6;
  const color = `hsl(${Math.random() * 360}, 90%, 65%)`;
  for (let i = 0; i < 60; i++) {
    const a = Math.random() * Math.PI * 2, v = Math.random() * 4 + 1;
    dots.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color });
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots = dots.filter(p => p.life > 0);
  for (const p of dots) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.life -= 0.012;
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 3, 3);
  }
  requestAnimationFrame(draw);
}
draw();

// العد التنازلي
let timer;
function update() {
  const d = targetDate - Date.now();
  if (d <= 0) {
    clearInterval(timer);
    show("newyear-screen");
    firework();
    const fw = setInterval(firework, 500);
$("open-envelope-btn").onclick = () => {
  clearInterval(fw);
  show("envelope-screen");
};
    return;
  }
  const parts = {
    days: d / 86400000,
    hours: (d / 3600000) % 24,
    minutes: (d / 60000) % 60,
    seconds: (d / 1000) % 60
  };
  for (const k in parts) {
    $(k).textContent = String(Math.floor(parts[k])).padStart(2, "0");
  }
}

$("envelope").onclick = () => {
  $("envelope").classList.add("open");
  setTimeout(() => show("letter-screen"), 1700);
};
$("show-memories-btn").onclick = () => {
  show("memories-screen");
  document.querySelectorAll("video").forEach(v => {
    v.muted = true;
    v.play().catch(() => {});
  });
};

timer = setInterval(update, 1000);
update();

for (let i = 0; i < 80; i++) {
  const s = document.createElement("div");
  s.className = "star";
  const size = Math.random() * 3 + 1 + "px";
  const time = Math.random() * 10 + 8;
  s.style.cssText = `width:${size};height:${size};left:${Math.random() * 100}%;animation-duration:${time}s;animation-delay:-${Math.random() * time}s`;
  document.body.prepend(s);
}
// حبل النور
const lightStyle = document.createElement("style");
lightStyle.textContent = `
.lights { position: relative; height: 55px; margin: 0 10px; }
.lights::before { content: ""; position: absolute; left: 0; right: 0; top: 0;
  height: 25px; border-bottom: 2px solid #c9a24b99; border-radius: 0 0 50% 50%; }
.lights span { position: absolute; width: 12px; height: 16px; margin-left: -6px;
  border-radius: 50%; background: var(--c); animation: blink 1.6s ease-in-out infinite; }
@keyframes blink {
  0%, 100% { opacity: 1; box-shadow: 0 0 10px 3px var(--c);
    transform: rotate(8deg); }
  50% { opacity: 0.35; box-shadow: none; transform: rotate(-8deg); }
}`;
document.head.appendChild(lightStyle);

const lights = document.createElement("div");
lights.className = "lights";
const colors = ["#ff9fb8", "#ffe08a", "#ffd0dc"];
for (let i = 0; i <= 8; i++) {
  const x = i / 4 - 1;
  const bulb = document.createElement("span");
  bulb.style.cssText = `left:${i * 12.5}%;top:${Math.sqrt(1 - x * x) * 23}px;--c:${colors[i % 3]};animation-delay:${(i % 3) * 0.5}s`;
  lights.appendChild(bulb);
}
document.querySelector(".photos").before(lights);
