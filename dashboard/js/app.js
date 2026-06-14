// PBKS Dashboard App Controller
const PBKSApp = {
  currentSeason: 'all',
  init() {
    this.initParticles();
    this.initNavigation();
    this.initScrollAnimations();
    this.initCounters();
    this.initFilters();
    this.renderOverview();
    this.renderMatchTable();
    this.initCharts();
    this.initPlayerSection();
    this.initTabs();
    PBKSInsights.renderInsights('insights-grid');
    setTimeout(() => document.getElementById('loading-screen')?.classList.add('hidden'), 2200);
  },

  // Particle Background
  initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize(); window.addEventListener('resize', resize);
    for (let i = 0; i < 60; i++) {
      particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 2 + 0.5, dx: (Math.random() - 0.5) * 0.5, dy: (Math.random() - 0.5) * 0.5, o: Math.random() * 0.5 + 0.1 });
    }
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(237,27,36,${p.o})`; ctx.fill();
      });
      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(237,27,36,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5; ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    };
    animate();
  },

  // Navigation
  initNavigation() {
    const nav = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const links = document.querySelector('.nav-links');
    window.addEventListener('scroll', () => {
      nav?.classList.toggle('scrolled', window.scrollY > 50);
    });
    hamburger?.addEventListener('click', () => links?.classList.toggle('open'));
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        a.classList.add('active');
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        links?.classList.remove('open');
      });
    });
  },

  // Scroll Reveal
  initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.section').forEach(s => observer.observe(s));
  },

  // Counter Animations
  initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !e.target.dataset.counted) {
          e.target.dataset.counted = 'true';
          const target = parseFloat(e.target.dataset.count);
          const isDecimal = target % 1 !== 0;
          const duration = 1500;
          const start = performance.now();
          const animate = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;
            e.target.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
            if (progress < 1) requestAnimationFrame(animate);
            else e.target.textContent = isDecimal ? target.toFixed(1) : target;
          };
          requestAnimationFrame(animate);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
  },

  // Filters
  initFilters() {
    document.querySelectorAll('.season-filter').forEach(select => {
      select.addEventListener('change', (e) => {
        this.currentSeason = e.target.value;
        this.updateDashboard();
      });
    });
  },

  updateDashboard() {
    const s = this.currentSeason;
    this.renderMatchTable(s);
    PBKSCharts.battingLeaderboard('batting-chart', s);
    PBKSCharts.bowlingLeaderboard('bowling-chart', s);
    PBKSCharts.winRate('winrate-chart', s);
    PBKSCharts.scoreTrend('score-trend-chart', s);
    this.updateStatCards(s);
  },

  updateStatCards(season) {
    let matches = PBKS_DATA.matches;
    if (season && season !== 'all') matches = matches.filter(m => m.season == season);
    const w = matches.filter(m => m.result === 'Won').length;
    const l = matches.filter(m => m.result === 'Lost').length;
    const valid = matches.filter(m => m.pbks_score > 0);
    const avgScore = valid.length ? (valid.reduce((s, m) => s + m.pbks_score, 0) / valid.length).toFixed(1) : 0;
    const el = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
    el('stat-matches', matches.length);
    el('stat-wins', w);
    el('stat-losses', l);
    el('stat-avg-score', avgScore);
  },

  // Overview Stats
  renderOverview() {
    const totalM = PBKS_DATA.matches.length;
    const totalW = PBKS_DATA.matches.filter(m => m.result === 'Won').length;
    const totalL = PBKS_DATA.matches.filter(m => m.result === 'Lost').length;
    const valid = PBKS_DATA.matches.filter(m => m.pbks_score > 0);
    const avgScore = (valid.reduce((s, m) => s + m.pbks_score, 0) / valid.length).toFixed(1);
    const el = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
    el('stat-matches', totalM);
    el('stat-wins', totalW);
    el('stat-losses', totalL);
    el('stat-avg-score', avgScore);
  },

  // Match Table
  renderMatchTable(season) {
    const tbody = document.getElementById('match-tbody');
    if (!tbody) return;
    let matches = [...PBKS_DATA.matches].reverse();
    if (season && season !== 'all') matches = matches.filter(m => m.season == season);
    tbody.innerHTML = matches.slice(0, 30).map(m => `
      <tr>
        <td>${m.season}</td>
        <td>${m.date}</td>
        <td><strong>${m.opponent}</strong></td>
        <td>${m.venue}</td>
        <td class="${m.result === 'Won' ? 'win' : m.result === 'Lost' ? 'loss' : ''}">
          <span class="badge badge-${m.result === 'Won' ? 'win' : m.result === 'Lost' ? 'loss' : 'nr'}">${m.result}</span>
        </td>
        <td class="highlight">${m.pbks_score > 0 ? m.pbks_score : '-'}</td>
        <td>${m.opp_score > 0 ? m.opp_score : '-'}</td>
        <td>${m.margin}</td>
      </tr>
    `).join('');
  },

  // Initialize All Charts
  initCharts() {
    PBKSCharts.seasonWL('season-wl-chart');
    PBKSCharts.nrrTrend('nrr-chart');
    PBKSCharts.positionTrend('position-chart');
    PBKSCharts.winRate('winrate-chart');
    PBKSCharts.oppositionH2H('opposition-chart');
    PBKSCharts.battingLeaderboard('batting-chart');
    PBKSCharts.bowlingLeaderboard('bowling-chart');
    PBKSCharts.tossImpact('toss-chart');
    PBKSCharts.scoreDistribution('score-scatter-chart');
    PBKSCharts.auctionROI('auction-roi-chart');
    PBKSCharts.scoreTrend('score-trend-chart');
    PBKSCharts.venuePerformance('venue-chart');
  },

  // Player Section
  initPlayerSection() {
    const select1 = document.getElementById('player-compare-1');
    const select2 = document.getElementById('player-compare-2');
    if (!select1 || !select2) return;
    const players = [...new Set(PBKS_DATA.batting.map(b => b.player))];
    players.forEach(p => {
      select1.innerHTML += `<option value="${p}">${p}</option>`;
      select2.innerHTML += `<option value="${p}">${p}</option>`;
    });
    if (players.length >= 2) {
      select1.value = players[0]; select2.value = players[1];
      PBKSCharts.playerRadar('radar-chart', players[0], players[1]);
    }
    const update = () => PBKSCharts.playerRadar('radar-chart', select1.value, select2.value);
    select1.addEventListener('change', update);
    select2.addEventListener('change', update);
  },

  // Tabs
  initTabs() {
    document.querySelectorAll('.tab-group').forEach(group => {
      const btns = group.querySelectorAll('.tab-btn');
      const parentSection = group.closest('.section') || group.parentElement;
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          btns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const target = btn.dataset.tab;
          parentSection.querySelectorAll('.tab-content').forEach(tc => {
            tc.classList.toggle('active', tc.id === target);
          });
          // Special handler for insight filters
          if (btn.dataset.insight) {
            PBKSInsights.renderInsights('insights-grid', btn.dataset.insight);
          }
        });
      });
    });
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => PBKSApp.init());
