const canvas = document.getElementById("starfield");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas && !prefersReducedMotion) {
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = 1;

  const ambientStars = [];
  const shootingStars = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(110, Math.floor((width * height) / 14000));
    ambientStars.length = 0;
    for (let i = 0; i < targetCount; i++) {
      ambientStars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.4,
        alpha: Math.random() * 0.55 + 0.15,
        twinkleSpeed: Math.random() * 0.015 + 0.004,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function spawnShootingStar() {
    // Mulai dari area atas atau sisi kanan agar jatuh ke kiri bawah
    const fromTop = Math.random() < 0.65;
    const x = fromTop
      ? width * 0.25 + Math.random() * width * 0.95
      : width + 40;
    const y = fromTop
      ? -30
      : Math.random() * height * 0.55;

    const speed = Math.random() * 6.5 + 6.5;
    const angle = Math.PI * 0.72 + (Math.random() * 0.14 - 0.07); // arah kiri bawah

    shootingStars.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: Math.random() * 95 + 75,
      life: 0,
      maxLife: Math.random() * 38 + 42,
      width: Math.random() * 1.4 + 1.1,
    });
  }

  let spawnTimer = 0;

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Bintang kecil diam berkedip
    for (const s of ambientStars) {
      s.phase += s.twinkleSpeed;
      const a = s.alpha * (0.65 + 0.35 * Math.sin(s.phase));
      ctx.fillStyle = `rgba(224, 242, 254, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Spawn bintang jatuh berkala
    spawnTimer++;
    if (spawnTimer > 45 && shootingStars.length < 4 && Math.random() < 0.06) {
      spawnShootingStar();
      spawnTimer = 0;
    }

    // Render bintang jatuh (kanan atas -> kiri bawah)
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.life++;

      const progress = st.life / st.maxLife;
      const alpha = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);

      const norm = Math.hypot(st.vx, st.vy) || 1;
      const tailX = st.x - (st.vx / norm) * st.length;
      const tailY = st.y - (st.vy / norm) * st.length;

      const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, `rgba(240, 249, 255, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.35, `rgba(56, 189, 248, ${(alpha * 0.7).toFixed(3)})`);
      grad.addColorStop(1, "rgba(56, 189, 248, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = st.width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(st.x, st.y);
      ctx.stroke();

      // Kepala bintang bercahaya
      ctx.fillStyle = `rgba(186, 230, 253, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.width * 1.35, 0, Math.PI * 2);
      ctx.fill();

      if (st.life >= st.maxLife || st.x < -200 || st.y > height + 200) {
        shootingStars.splice(i, 1);
      }
    }

    requestAnimationFrame(draw);
  }

  resize();
  spawnShootingStar();
  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
}