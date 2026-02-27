const typingTargets = [
  "Java Web 开发",
  "Android 原生开发",
  "Vue 工程化",
  "React 生态",
  "全栈协作",
];

const typingEl = document.getElementById("typing");
const timeEl = document.getElementById("local-time");
const workDurationEl = document.getElementById("work-duration");
const revealElements = document.querySelectorAll("[data-reveal]");


let typingIndex = 0;
let charIndex = 0;
let typingForward = true;

function updateTime() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  timeEl.textContent = `${hours}:${minutes}`;
}

function typeLoop() {
  const current = typingTargets[typingIndex];
  if (typingForward) {
    charIndex += 1;
    if (charIndex > current.length) {
      typingForward = false;
      setTimeout(typeLoop, 1200);
      return;
    }
  } else {
    charIndex -= 1;
    if (charIndex < 0) {
      typingForward = true;
      typingIndex = (typingIndex + 1) % typingTargets.length;
      setTimeout(typeLoop, 400);
      return;
    }
  }
  typingEl.textContent = current.substring(0, charIndex);
  setTimeout(typeLoop, typingForward ? 120 : 50);
}

function updateWorkDuration() {
  if (!workDurationEl) return;
  const start = new Date("2025-03-17T00:00:00");
  const now = new Date();
  let months = (now.getFullYear() - start.getFullYear()) * 12;
  months += now.getMonth() - start.getMonth();
  if (now.getDate() < start.getDate()) {
    months -= 1;
  }
  if (months < 0) {
    workDurationEl.textContent = "未开始";
    return;
  }
  const years = Math.floor(months / 12);
  const remainMonths = months % 12;
  workDurationEl.textContent = years > 0 ? `${years} 年 ${remainMonths} 个月` : `${remainMonths} 个月`;
}


const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach((el) => observer.observe(el));

updateTime();
updateWorkDuration();
setInterval(updateTime, 1000 * 60);
setInterval(updateWorkDuration, 1000 * 60 * 60 * 24);
setTimeout(typeLoop, 400);


const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");

let width = window.innerWidth;
let height = window.innerHeight;
const particles = [];

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}


function createParticles() {
  particles.length = 0;
  const count = Math.min(80, Math.floor(width / 12));
  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.6 + 0.2,
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    ctx.beginPath();
    ctx.fillStyle = `rgba(100, 255, 218, ${p.alpha})`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();

    for (let j = i + 1; j < particles.length; j += 1) {
      const other = particles[j];
      const dx = other.x - p.x;
      const dy = other.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.strokeStyle = `rgba(124, 107, 255, ${0.18 - dist / 700})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    }
  });
  ctx.restore();
  requestAnimationFrame(draw);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});

resizeCanvas();
createParticles();
draw();

const root = document.documentElement;
window.addEventListener("mousemove", (event) => {
  const x = (event.clientX / window.innerWidth) * 2 - 1;
  const y = (event.clientY / window.innerHeight) * 2 - 1;
  root.style.setProperty("--parallax-x", `${x * 6}px`);
  root.style.setProperty("--parallax-y", `${y * 6}px`);
});
