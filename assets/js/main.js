/* ============ 开场动画：页面加载后圆形收缩消失 ============ */
(function () {
  const mask = document.getElementById('introMask');
  if (!mask) return;
  let dismissed = false;
  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    mask.classList.add('hidden');
    // 等 clip-path 过渡完成再 remove
    mask.addEventListener('transitionend', function handler(e) {
      if (e.propertyName === 'clip-path') {
        mask.remove();
        mask.removeEventListener('transitionend', handler);
      }
    });
  }
  if (document.readyState === 'complete') {
    setTimeout(dismiss, 450);
  } else {
    window.addEventListener('load', () => setTimeout(dismiss, 450));
  }
  // 兜底：最多 4 秒后强制 remove（避免卡住）
  setTimeout(() => { if (!dismissed) { dismissed = true; mask.classList.add('hidden'); mask.remove(); } }, 4000);
})();

/* ============ 全局交互 ============ */
(function () {
  'use strict';

  /* ============ 1. 滚动进度条 ============ */
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const h = document.documentElement;
      const p = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      progressBar.style.width = p + '%';
    }, { passive: true });
  }

  /* ============ 2. 粒子背景 ============ */
  const particleCanvas = document.getElementById('particles');
  if (particleCanvas) {
    const ctx = particleCanvas.getContext('2d');
    let particles = [];
    const COLORS = ['#0969da', '#1f7aed', '#4c8bff', '#6e9fff'];

    function resize() {
      particleCanvas.width = particleCanvas.offsetWidth;
      particleCanvas.height = particleCanvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * particleCanvas.width;
        this.y = Math.random() * particleCanvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.opacity = Math.random() * 0.5 + 0.2;
      }
      update() {
        this.x += this.speedX; this.y += this.speedY;
        if (this.x < 0 || this.x > particleCanvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > particleCanvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    const count = Math.min(80, Math.floor(particleCanvas.width * particleCanvas.height / 15000));
    for (let i = 0; i < count; i++) particles.push(new Particle());

    function drawLines() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = '#0969da';
            ctx.globalAlpha = (1 - dist / 120) * 0.15;
            ctx.lineWidth = 0.8;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      drawLines();
      requestAnimationFrame(animate);
    }
    animate();
  }

  /* ============ 3. 打字机效果 ============ */
  document.querySelectorAll('[data-typewriter]').forEach(el => {
    const text = el.dataset.typewriter;
    const speed = parseInt(el.dataset.speed || 60, 10);
    el.textContent = '';
    let i = 0;
    function type() {
      if (i < text.length) {
        el.textContent += text[i++];
        setTimeout(type, speed);
      } else {
        // 闪烁光标
        let show = true;
        setInterval(() => {
          el.textContent = text + (show ? '▌' : ' ');
          show = !show;
        }, 500);
      }
    }
    type();
  });

  /* ============ 4. 滚动进入动画 ============ */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  /* ============ 5. 数字增长 ============ */
  const counters = document.querySelectorAll('.counter');
  if ('IntersectionObserver' in window && counters.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { animateCounter(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => cio.observe(c));
  } else { counters.forEach(c => animateCounter(c)); }

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = parseInt(el.dataset.duration || 1500, 10);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      let val = Math.round(target * eased);
      let text = val;
      if (suffix === 'k') text = (val / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
      else if (suffix === 'plus') text = val + '+';
      else if (suffix === 'percent') text = val + '%';
      el.textContent = text;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ============ 6. 卡片 3D 倾斜 ============ */
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2, cy = rect.height / 2;
      const rx = ((y - cy) / cy) * -8;
      const ry = ((x - cx) / cx) * 8;
      card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ============ 7. 卡片鼠标跟随光效 ============ */
  document.querySelectorAll('.glow-card:not(.tilt-card)').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });

  /* ============ 8. 终端逐行输入 ============ */
  document.querySelectorAll('.terminal-line').forEach(line => {
    const text = line.textContent;
    line.textContent = '';
    line.dataset.text = text;
  });
  if ('IntersectionObserver' in window) {
    const tio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const line = e.target;
          const text = line.dataset.text;
          let i = 0;
          function type() {
            if (i < text.length) {
              line.textContent += text[i++];
              setTimeout(type, 25 + Math.random() * 30);
            } else { line.classList.add('done'); }
          }
          type();
          tio.unobserve(line);
        }
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.terminal-line').forEach(l => tio.observe(l));
  }

  /* ============ 9. 导航栏滚动阴影 + 高亮 ============ */
  const nav = document.querySelector('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.style.boxShadow = window.scrollY > 10
        ? '0 2px 16px rgba(9,105,218,0.1)' : 'none';
    }, { passive: true });
  }
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  /* ============ 10. 平滑滚动 ============ */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  /* ============ 11. 简历 Tab ============ */
  const tabs = document.querySelectorAll('[data-tabs]');
  tabs.forEach(container => {
    const btns = container.querySelectorAll('[data-tab-btn]');
    const panels = container.querySelectorAll('[data-tab-panel]');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const panel = container.querySelector(`[data-tab-panel="${btn.dataset.tabBtn}"]`);
        if (panel) panel.classList.add('active');
      });
    });
  });

  /* ============ 12. 时间线展开 ============ */
  document.querySelectorAll('.timeline-item').forEach(item => {
    item.addEventListener('click', () => item.classList.toggle('expanded'));
  });

  /* ============ 13. 邮件弹窗 ============ */
  const contactModal = document.getElementById('contactModal');
  if (contactModal) {
    const openBtn = document.querySelector('[data-open-contact]');
    const closeBtn = document.querySelector('[data-close-contact]');
    const emailText = 'zjx2672051585@163.com';

    function openModal() {
      contactModal.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
    function closeModal() {
      contactModal.classList.remove('show');
      document.body.style.overflow = '';
    }

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    contactModal.addEventListener('click', e => {
      if (e.target === contactModal) closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && contactModal.classList.contains('show')) closeModal();
    });

    const copyBtn = document.getElementById('copyEmailBtn');
    const toast = document.getElementById('copyToast');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        let ok = false;
        try {
          await navigator.clipboard.writeText(emailText);
          ok = true;
        } catch {
          // 降级：选中文本 + 执行复制
          const ta = document.createElement('textarea');
          ta.value = emailText;
          ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); ok = true; } catch {}
          document.body.removeChild(ta);
        }
        if (toast) {
          toast.textContent = ok ? '✅ 已复制到剪贴板' : '❌ 复制失败，请手动选中';
          toast.style.color = ok ? '#3fb950' : '#f85149';
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 1800);
        }
      });
    }
  }

  /* ============ 14. 技能条动画 ============ */
  if ('IntersectionObserver' in window) {
    const bario = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.width = e.target.dataset.level + '%';
          bario.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('.skill-bar-fill').forEach(b => bario.observe(b));
  }

})();
