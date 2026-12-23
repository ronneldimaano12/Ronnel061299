// Palitan mo ang mga ito
const CONFIG = {
  creator: "Ronnel Dimaano",
  loveName: "Future Wife",
  lines: [
    "Every day, I still can’t believe how lucky I am.",
    "Among countless stars and billions of years,",
    "being alive at the same time as you",
    "was so wonderfully unlikely.",
    "And yet, here I am, getting to know you.",
    "I love you, {name}, more than the universe can hold.",
    "Happy Valentine’s Day ♥"
  ]
};

const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
const line = document.getElementById("line");
const button = document.getElementById("send");
document.getElementById("credit").textContent = "Designed by " + CONFIG.Ronnel Dimaano;

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let w, h, gather = 0, index = 0;

const stars = Array.from({ length: 420 }, (_, i) => ({
  x: Math.random(), y: Math.random(),
  r: Math.random() * 1.4 + 0.3,
  phase: Math.random() * 6.28,
  heart: i < 180 ? (i / 180) * Math.PI * 2 : null
}));

function resize() {
  const ratio = window.devicePixelRatio || 1;
  w = innerWidth; h = innerHeight;
  canvas.width = w * ratio; canvas.height = h * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

// Habang umuusad ang kuwento, nagiging puso ang mga bituin
function draw(time) {
  ctx.clearRect(0, 0, w, h);
  const goal = index / (CONFIG.lines.length - 1);
  gather += (goal - gather) * (calm ? 1 : 0.012);
  const size = Math.min(w, h * 0.8) / 48;
  for (const s of stars) {
    let x = s.x * w, y = s.y * h;
    if (s.heart !== null) {
      const t = s.heart;
      const hx = w / 2 + size * 16 * Math.sin(t) ** 3;
      const hy = h * 0.32 - size * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      x += (hx - x) * gather;
      y += (hy - y) * gather;
    }
    ctx.globalAlpha = calm ? 0.8 : 0.55 + 0.45 * Math.sin(time / 700 + s.phase);
    ctx.fillStyle = s.heart !== null && gather > 0.5 ? "#ff8fb1" : "#fff4f8";
    ctx.beginPath();
    ctx.arc(x, y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(draw);
}

function showLine() {
  line.textContent = CONFIG.lines[index].replace("{name}", CONFIG.loveName);
  line.classList.add("show");
  if (index === CONFIG.lines.length - 1) { button.hidden = false; return; }
  setTimeout(() => {
    line.classList.remove("show");
    setTimeout(() => { index++; showLine(); }, 1000);
  }, 3800);
}

button.addEventListener("click", async () => {
  button.disabled = true;
  button.textContent = "Sending…";
  try {
    const response = await fetch("send_mail.php", { method: "POST" });
    if (!response.ok) throw new Error(response.status);
    button.textContent = "Check your email ♥";
  } catch (error) {
    console.error(error);
    button.disabled = false;
    button.textContent = "Not sent. Try again";
  }
});

addEventListener("resize", resize);
resize();
requestAnimationFrame(draw);
showLine();
