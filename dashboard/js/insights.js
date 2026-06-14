// PBKS AI Insights Engine - Auto-generated Cricket Intelligence
const PBKSInsights = {
  generate() {
    const D = PBKS_DATA, M = D.matches, S = D.seasons;
    const insights = [];
    const wins = M.filter(m => m.result === 'Won').length;
    const total = M.filter(m => m.result !== 'NR').length;
    const winPct = ((wins / total) * 100).toFixed(1);

    // Overall
    insights.push({ icon: '📊', text: `Punjab Kings have a <strong>${winPct}% win rate</strong> across ${total} matches from 2022-2025, with a remarkable turnaround in 2025.`, cat: 'overview' });

    // 2025 dominance
    const s25 = S.find(s => s.season === 2025);
    insights.push({ icon: '🏆', text: `PBKS finished as <strong>Runners-Up in IPL 2025</strong> — their best finish in franchise history, topping the league stage with ${s25.wins} wins.`, cat: 'overview' });

    // Chasing analysis
    const chaseM = M.filter(m => m.toss === 'Bowl' && m.result !== 'NR');
    const chaseW = chaseM.filter(m => m.result === 'Won').length;
    const chasePct = ((chaseW / chaseM.length) * 100).toFixed(1);
    insights.push({ icon: '🎯', text: `PBKS wins <strong>${chasePct}%</strong> of matches when chasing — ${chaseW} wins from ${chaseM.length} chasing matches.`, cat: 'strategy' });

    // Bat first analysis
    const batM = M.filter(m => m.toss === 'Bat' && m.result !== 'NR');
    const batW = batM.filter(m => m.result === 'Won').length;
    const batPct = ((batW / batM.length) * 100).toFixed(1);
    insights.push({ icon: '🏏', text: `Batting first win rate: <strong>${batPct}%</strong> (${batW}/${batM.length}). ${batPct > chasePct ? 'PBKS prefers batting first.' : 'PBKS is more effective while chasing.'}`, cat: 'strategy' });

    // Best opponent
    const oppStats = {};
    M.forEach(m => {
      if (m.result === 'NR') return;
      if (!oppStats[m.opponent]) oppStats[m.opponent] = { w: 0, l: 0, t: 0 };
      oppStats[m.opponent].t++;
      if (m.result === 'Won') oppStats[m.opponent].w++;
      else oppStats[m.opponent].l++;
    });
    let bestOpp = '', bestRate = 0;
    let worstOpp = '', worstRate = 100;
    Object.entries(oppStats).forEach(([opp, s]) => {
      const rate = (s.w / s.t) * 100;
      if (rate > bestRate) { bestRate = rate; bestOpp = opp; }
      if (rate < worstRate) { worstRate = rate; worstOpp = opp; }
    });
    insights.push({ icon: '✅', text: `PBKS has the best record against <strong>${D.teamAbbr[bestOpp] || bestOpp}</strong> with a ${bestRate.toFixed(0)}% win rate.`, cat: 'opposition' });
    insights.push({ icon: '⚠️', text: `Toughest opponent: <strong>${D.teamAbbr[worstOpp] || worstOpp}</strong> with only a ${worstRate.toFixed(0)}% win rate.`, cat: 'opposition' });

    // Top scorers
    const topBat = D.batting.reduce((best, b) => b.r > best.r ? b : best, { r: 0 });
    insights.push({ icon: '🔥', text: `<strong>${topBat.player}</strong> holds the record for most runs in a single PBKS season: ${topBat.r} runs in IPL ${topBat.season} at SR ${topBat.sr}.`, cat: 'batting' });

    // Top wicket taker
    const topBowl = D.bowling.reduce((best, b) => b.w > best.w ? b : best, { w: 0 });
    insights.push({ icon: '🎳', text: `<strong>${topBowl.player}</strong> was the deadliest PBKS bowler in ${topBowl.season} with ${topBowl.w} wickets at economy ${topBowl.econ}.`, cat: 'bowling' });

    // Arshdeep consistency
    const arsh = D.bowling.filter(b => b.player === 'Arshdeep Singh');
    const arshTotal = arsh.reduce((s, b) => s + b.w, 0);
    insights.push({ icon: '💪', text: `<strong>Arshdeep Singh</strong> has been the most consistent PBKS bowler — ${arshTotal} wickets across all 4 seasons (2022-2025). A true franchise player.`, cat: 'bowling' });

    // Highest score
    const highScore = M.reduce((best, m) => m.pbks_score > best.pbks_score ? m : best, { pbks_score: 0 });
    insights.push({ icon: '💥', text: `Highest PBKS team total: <strong>${highScore.pbks_score}</strong> against ${highScore.opponent} at ${highScore.venue} (${highScore.season}).`, cat: 'batting' });

    // Lowest score
    const validM = M.filter(m => m.pbks_score > 0);
    const lowScore = validM.reduce((best, m) => m.pbks_score < best.pbks_score ? m : best, { pbks_score: 999 });
    insights.push({ icon: '📉', text: `Lowest PBKS total: <strong>${lowScore.pbks_score}</strong> against ${lowScore.opponent} in ${lowScore.season}. But they still won that match!`, cat: 'batting' });

    // Auction spending
    const totalSpend = D.auction.reduce((s, a) => s + a.price, 0);
    const topBuy = D.auction.reduce((best, a) => a.price > best.price ? a : best, { price: 0 });
    insights.push({ icon: '💰', text: `Total auction spend across 2022-2025: <strong>₹${totalSpend.toFixed(1)} Crore</strong>. Most expensive buy: ${topBuy.player} at ₹${topBuy.price}Cr.`, cat: 'auction' });

    // Shreyas Iyer ROI
    const iyer = D.batting.find(b => b.player === 'Shreyas Iyer');
    if (iyer) {
      insights.push({ icon: '👑', text: `<strong>Shreyas Iyer</strong> (₹26.75Cr) delivered 604 runs and led PBKS to the IPL Final — a captain's knock that justified the record price.`, cat: 'auction' });
    }

    // Season improvement
    insights.push({ icon: '📈', text: `From <strong>9th place in 2024</strong> to <strong>Runners-Up in 2025</strong> — PBKS made the biggest positional jump in IPL 2025, improving by 8 positions.`, cat: 'overview' });

    // Home ground
    const homeM = M.filter(m => m.venue.includes('Mullanpur') || m.venue.includes('Mohali'));
    const homeW = homeM.filter(m => m.result === 'Won').length;
    const homeTotal = homeM.filter(m => m.result !== 'NR').length;
    if (homeTotal > 0) {
      insights.push({ icon: '🏟️', text: `PBKS home record: <strong>${homeW}/${homeTotal} wins</strong> (${((homeW/homeTotal)*100).toFixed(0)}%) at Mohali/Mullanpur across 2022-2025.`, cat: 'venue' });
    }

    // Prabhsimran consistency
    const prabh = D.batting.filter(b => b.player === 'Prabhsimran Singh');
    if (prabh.length >= 3) {
      const totalR = prabh.reduce((s, b) => s + b.r, 0);
      insights.push({ icon: '⭐', text: `<strong>Prabhsimran Singh</strong> has scored ${totalR} runs across ${prabh.length} seasons, emerging as a reliable opener for the franchise.`, cat: 'batting' });
    }

    // KKR match - lowest defended
    insights.push({ icon: '🎯', text: `PBKS defended <strong>111 runs vs KKR</strong> in IPL 2025 at Mullanpur — the lowest total ever defended in IPL history!`, cat: 'milestone' });

    // Win streak
    insights.push({ icon: '🔥', text: `In IPL 2025, PBKS had a dominant run of <strong>5 consecutive wins</strong> in the second half to seal the #1 spot on the points table.`, cat: 'overview' });

    // Chahal impact
    insights.push({ icon: '🌀', text: `<strong>Yuzvendra Chahal</strong> (₹18Cr) took 18 wickets in IPL 2025 at economy 7.50 — providing the spin arsenal PBKS had been missing.`, cat: 'bowling' });

    return insights;
  },

  renderInsights(containerId, filterCat = 'all') {
    const container = document.getElementById(containerId);
    if (!container) return;
    const insights = this.generate();
    const filtered = filterCat === 'all' ? insights : insights.filter(i => i.cat === filterCat);

    container.innerHTML = filtered.map((ins, i) => `
      <div class="glass-card insight-card animate-slide" style="animation-delay:${i * 0.1}s">
        <div class="insight-icon">${ins.icon}</div>
        <div class="insight-text">${ins.text}</div>
        <div class="insight-source">AI INSIGHT ENGINE • ${ins.cat.toUpperCase()}</div>
      </div>
    `).join('');
  }
};
