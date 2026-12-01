// 연도 표시
document.getElementById("year").textContent = new Date().getFullYear();

// 스크롤하면 상단 메뉴 배경 표시
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 스크롤 등장 애니메이션 + 숫자 카운트업
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll(".count").forEach(countUp);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

function countUp(el) {
  const to = Number(el.dataset.to);
  const dur = 1600;
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// 히어로 문구 바꾸기
const words = ["눈에 띄게", "기억에 남게", "잘 팔리게"];
const rotator = document.getElementById("rotator");
let wi = 0;
setInterval(() => {
  rotator.classList.add("out");
  setTimeout(() => {
    wi = (wi + 1) % words.length;
    rotator.textContent = words[wi];
    rotator.classList.remove("out");
  }, 350);
}, 2800);

// 서비스 카드 마우스 기울기 효과 (마우스가 있는 기기에서만)
if (window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("mousemove", (ev) => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

// 문의폼 전송 (Web3Forms)
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const key = form.access_key.value;
  if (!key || key.startsWith("YOUR_")) {
    status.className = "form-status err";
    status.textContent = "문의폼이 아직 설정되지 않았어요. 이메일로 연락 부탁드립니다.";
    return;
  }
  const btn = form.querySelector("button");
  btn.disabled = true;
  status.className = "form-status";
  status.textContent = "보내는 중...";
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    status.className = "form-status ok";
    status.textContent = "문의가 접수됐어요. 곧 연락드릴게요!";
    form.reset();
  } catch (err) {
    status.className = "form-status err";
    status.textContent = "전송에 실패했어요. 잠시 후 다시 시도해 주세요.";
  } finally {
    btn.disabled = false;
  }
});

// 포트폴리오 필터
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    document.querySelectorAll(".work").forEach((w) => {
      w.classList.toggle("hide", f !== "all" && w.dataset.cat !== f);
    });
  });
});
