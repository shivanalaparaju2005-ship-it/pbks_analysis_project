// PBKS Charts Engine - Advanced Visualization System
const PBKSCharts = {
  colors: {
    primary:'#ED1B24', glow:'#FF3A44', success:'#00E676', danger:'#FF5252',
    gold:'#FFD700', info:'#40C4FF', white:'#FFFFFF', muted:'#5A5A78',
    gridLine:'rgba(255,255,255,0.05)', gradientTop:'rgba(237,27,36,0.4)',
    gradientBot:'rgba(237,27,36,0.01)',
    palette:['#ED1B24','#40C4FF','#00E676','#FFD700','#FF6B6B','#A78BFA','#FF822A','#EA1A85','#FCCA06']
  },

  defaultOpts(type){
    return {
      responsive:true, maintainAspectRatio:false,
      plugins:{
        legend:{display:false},
        tooltip:{
          backgroundColor:'rgba(12,12,20,0.95)', titleColor:'#fff',
          bodyColor:'#9292B0', borderColor:'rgba(237,27,36,0.3)', borderWidth:1,
          padding:12, cornerRadius:8, titleFont:{family:'Inter',size:13,weight:'600'},
          bodyFont:{family:'JetBrains Mono',size:12}
        }
      },
      animation:{duration:1200,easing:'easeOutQuart'},
      scales: type==='radar'?{}:{
        x:{grid:{color:'rgba(255,255,255,0.04)',drawBorder:false},ticks:{color:'#5A5A78',font:{family:'Inter',size:11}}},
        y:{grid:{color:'rgba(255,255,255,0.04)',drawBorder:false},ticks:{color:'#5A5A78',font:{family:'Inter',size:11}},beginAtZero:true}
      }
    };
  },

  gradient(ctx,h,top,bot){
    const g=ctx.createLinearGradient(0,0,0,h);
    g.addColorStop(0,top||this.colors.gradientTop);
    g.addColorStop(1,bot||this.colors.gradientBot);
    return g;
  },

  // Season Wins/Losses Bar
  seasonWL(canvasId){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    const s=PBKS_DATA.seasons;
    const opts=this.defaultOpts();
    opts.plugins.legend={display:true,labels:{color:'#9292B0',font:{family:'Inter',size:11},boxWidth:12,padding:16}};
    opts.scales.x.stacked=true; opts.scales.y.stacked=true;
    new Chart(ctx,{type:'bar',data:{
      labels:s.map(x=>x.season),
      datasets:[
        {label:'Wins',data:s.map(x=>x.wins),backgroundColor:'#00E676',borderRadius:4,barPercentage:0.6},
        {label:'Losses',data:s.map(x=>x.losses),backgroundColor:'#FF5252',borderRadius:4,barPercentage:0.6},
        {label:'NR',data:s.map(x=>x.nr),backgroundColor:'#40C4FF',borderRadius:4,barPercentage:0.6}
      ]
    },options:opts});
  },

  // NRR Trend Line
  nrrTrend(canvasId){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    const s=PBKS_DATA.seasons;
    const opts=this.defaultOpts();
    new Chart(ctx,{type:'line',data:{
      labels:s.map(x=>x.season),
      datasets:[{
        label:'NRR',data:s.map(x=>x.nrr),
        borderColor:this.colors.primary,backgroundColor:this.gradient(ctx.getContext('2d'),300),
        fill:true,tension:0.4,pointRadius:6,pointBackgroundColor:this.colors.primary,
        pointBorderColor:'#fff',pointBorderWidth:2,borderWidth:3
      }]
    },options:opts});
  },

  // Points Table Position
  positionTrend(canvasId){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    const s=PBKS_DATA.seasons;
    const opts=this.defaultOpts();
    opts.scales.y.reverse=true; opts.scales.y.min=1; opts.scales.y.max=10;
    opts.scales.y.ticks.stepSize=1;
    new Chart(ctx,{type:'line',data:{
      labels:s.map(x=>x.season),
      datasets:[{
        label:'Position',data:s.map(x=>x.position),
        borderColor:this.colors.gold,backgroundColor:'rgba(255,215,0,0.1)',
        fill:true,tension:0.3,pointRadius:8,pointBackgroundColor:this.colors.gold,
        pointBorderColor:'#000',pointBorderWidth:2,borderWidth:3
      }]
    },options:opts});
  },

  // Opposition H2H horizontal bar
  oppositionH2H(canvasId){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    const opps={}; PBKS_DATA.matches.forEach(m=>{
      if(!opps[m.opponent])opps[m.opponent]={w:0,l:0};
      if(m.result==='Won')opps[m.opponent].w++;
      else if(m.result==='Lost')opps[m.opponent].l++;
    });
    const labels=Object.keys(opps).sort();
    const opts=this.defaultOpts();
    opts.indexAxis='y';
    opts.plugins.legend={display:true,labels:{color:'#9292B0',font:{family:'Inter',size:11},boxWidth:12}};
    opts.scales.x.stacked=true; opts.scales.y.stacked=true;
    new Chart(ctx,{type:'bar',data:{
      labels,
      datasets:[
        {label:'Wins',data:labels.map(l=>opps[l].w),backgroundColor:'#00E676',borderRadius:3,barPercentage:0.7},
        {label:'Losses',data:labels.map(l=>opps[l].l),backgroundColor:'#FF5252',borderRadius:3,barPercentage:0.7}
      ]
    },options:opts});
  },

  // Batting Leaderboard bar
  battingLeaderboard(canvasId,season){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    let data=PBKS_DATA.batting;
    if(season&&season!=='all')data=data.filter(b=>b.season==season);
    const agg={};data.forEach(b=>{agg[b.player]=(agg[b.player]||0)+b.r;});
    const sorted=Object.entries(agg).sort((a,b)=>b[1]-a[1]).slice(0,8);
    const opts=this.defaultOpts();
    opts.indexAxis='y';
    if(ctx._chart)ctx._chart.destroy();
    ctx._chart=new Chart(ctx,{type:'bar',data:{
      labels:sorted.map(s=>s[0]),
      datasets:[{data:sorted.map(s=>s[1]),backgroundColor:this.colors.palette.slice(0,sorted.length),borderRadius:4,barPercentage:0.7}]
    },options:opts});
  },

  // Bowling Leaderboard
  bowlingLeaderboard(canvasId,season){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    let data=PBKS_DATA.bowling;
    if(season&&season!=='all')data=data.filter(b=>b.season==season);
    const agg={};data.forEach(b=>{agg[b.player]=(agg[b.player]||0)+b.w;});
    const sorted=Object.entries(agg).sort((a,b)=>b[1]-a[1]).slice(0,8);
    const opts=this.defaultOpts();
    opts.indexAxis='y';
    if(ctx._chart)ctx._chart.destroy();
    ctx._chart=new Chart(ctx,{type:'bar',data:{
      labels:sorted.map(s=>s[0]),
      datasets:[{data:sorted.map(s=>s[1]),backgroundColor:this.colors.palette.slice(0,sorted.length),borderRadius:4,barPercentage:0.7}]
    },options:opts});
  },

  // Player Radar Comparison
  playerRadar(canvasId,p1Name,p2Name){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    const getStats=(name)=>{
      const bats=PBKS_DATA.batting.filter(b=>b.player===name);
      const bowls=PBKS_DATA.bowling.filter(b=>b.player===name);
      const totalR=bats.reduce((s,b)=>s+b.r,0);
      const avgSR=bats.length?bats.reduce((s,b)=>s+b.sr,0)/bats.length:0;
      const avgAvg=bats.length?bats.reduce((s,b)=>s+b.avg,0)/bats.length:0;
      const totalW=bowls.reduce((s,b)=>s+b.w,0);
      const avgEcon=bowls.length?bowls.reduce((s,b)=>s+b.econ,0)/bowls.length:10;
      const consistency=bats.length?bats.reduce((s,b)=>s+b.fifties+b.hundreds*2,0):0;
      return [Math.min(totalR/6,100),Math.min(avgSR/1.8,100),Math.min(avgAvg/0.4,100),Math.min(totalW*3,100),Math.min((12-avgEcon)*15,100),Math.min(consistency*12,100)];
    };
    const labels=['Runs','Strike Rate','Average','Wickets','Economy','Consistency'];
    const opts=this.defaultOpts('radar');
    opts.scales={r:{grid:{color:'rgba(255,255,255,0.08)'},pointLabels:{color:'#9292B0',font:{family:'Inter',size:11}},ticks:{display:false},suggestedMin:0,suggestedMax:100}};
    opts.plugins.legend={display:true,labels:{color:'#9292B0',font:{family:'Inter',size:11},boxWidth:12}};
    if(ctx._chart)ctx._chart.destroy();
    ctx._chart=new Chart(ctx,{type:'radar',data:{
      labels,
      datasets:[
        {label:p1Name,data:getStats(p1Name),borderColor:this.colors.primary,backgroundColor:'rgba(237,27,36,0.15)',borderWidth:2,pointRadius:4,pointBackgroundColor:this.colors.primary},
        {label:p2Name,data:getStats(p2Name),borderColor:this.colors.info,backgroundColor:'rgba(64,196,255,0.15)',borderWidth:2,pointRadius:4,pointBackgroundColor:this.colors.info}
      ]
    },options:opts});
  },

  // Win% Doughnut
  winRate(canvasId,season){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    let matches=PBKS_DATA.matches;
    if(season&&season!=='all')matches=matches.filter(m=>m.season==season);
    const w=matches.filter(m=>m.result==='Won').length;
    const l=matches.filter(m=>m.result==='Lost').length;
    const nr=matches.filter(m=>m.result==='NR').length;
    const opts=this.defaultOpts();
    delete opts.scales;
    opts.cutout='70%';
    opts.plugins.legend={display:true,position:'bottom',labels:{color:'#9292B0',font:{family:'Inter',size:11},boxWidth:12,padding:12}};
    if(ctx._chart)ctx._chart.destroy();
    ctx._chart=new Chart(ctx,{type:'doughnut',data:{
      labels:['Wins','Losses','No Result'],
      datasets:[{data:[w,l,nr],backgroundColor:['#00E676','#FF5252','#40C4FF'],borderWidth:0,spacing:3}]
    },options:opts});
  },

  // Toss Impact
  tossImpact(canvasId){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    let batFirst={w:0,t:0},bowlFirst={w:0,t:0};
    PBKS_DATA.matches.forEach(m=>{
      if(m.result==='NR')return;
      if(m.toss==='Bat'){batFirst.t++;if(m.result==='Won')batFirst.w++;}
      else{bowlFirst.t++;if(m.result==='Won')bowlFirst.w++;}
    });
    const opts=this.defaultOpts();
    delete opts.scales;
    opts.cutout='65%';
    opts.plugins.legend={display:true,position:'bottom',labels:{color:'#9292B0',font:{family:'Inter',size:11},boxWidth:12}};
    new Chart(ctx,{type:'doughnut',data:{
      labels:['Bat First Wins','Bat First Losses','Bowl First Wins','Bowl First Losses'],
      datasets:[{data:[batFirst.w,batFirst.t-batFirst.w,bowlFirst.w,bowlFirst.t-bowlFirst.w],
        backgroundColor:['#00E676','#FF5252','#40C4FF','#FF822A'],borderWidth:0,spacing:2}]
    },options:opts});
  },

  // Score Distribution scatter
  scoreDistribution(canvasId){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    const wins=PBKS_DATA.matches.filter(m=>m.result==='Won'&&m.pbks_score>0).map(m=>({x:m.pbks_score,y:m.opp_score}));
    const losses=PBKS_DATA.matches.filter(m=>m.result==='Lost'&&m.pbks_score>0).map(m=>({x:m.pbks_score,y:m.opp_score}));
    const opts=this.defaultOpts();
    opts.scales.x.title={display:true,text:'PBKS Score',color:'#5A5A78',font:{family:'Inter'}};
    opts.scales.y.title={display:true,text:'Opposition Score',color:'#5A5A78',font:{family:'Inter'}};
    opts.plugins.legend={display:true,labels:{color:'#9292B0',font:{family:'Inter',size:11},boxWidth:8}};
    new Chart(ctx,{type:'scatter',data:{
      datasets:[
        {label:'Wins',data:wins,backgroundColor:'rgba(0,230,118,0.6)',pointRadius:7,pointHoverRadius:10},
        {label:'Losses',data:losses,backgroundColor:'rgba(255,82,82,0.6)',pointRadius:7,pointHoverRadius:10}
      ]
    },options:opts});
  },

  // Auction ROI Bubble
  auctionROI(canvasId){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    const auc=PBKS_DATA.auction.filter(a=>a.price>=2);
    const data=auc.map(a=>{
      const bat=PBKS_DATA.batting.filter(b=>b.player===a.player&&b.season===a.season);
      const bowl=PBKS_DATA.bowling.filter(b=>b.player===a.player&&b.season===a.season);
      const runs=bat.reduce((s,b)=>s+b.r,0);
      const wkts=bowl.reduce((s,b)=>s+b.w,0);
      const perf=runs+wkts*25;
      return {x:a.price,y:perf,r:Math.max(5,Math.min(perf/20,25)),label:a.player};
    });
    const opts=this.defaultOpts();
    opts.scales.x.title={display:true,text:'Price (₹ Cr)',color:'#5A5A78',font:{family:'Inter'}};
    opts.scales.y.title={display:true,text:'Performance Index',color:'#5A5A78',font:{family:'Inter'}};
    opts.plugins.tooltip.callbacks={label:ctx=>`${ctx.raw.label}: ₹${ctx.raw.x}Cr → ${ctx.raw.y} pts`};
    new Chart(ctx,{type:'bubble',data:{
      datasets:[{data,backgroundColor:'rgba(237,27,36,0.5)',borderColor:'#ED1B24',borderWidth:1,hoverBackgroundColor:'rgba(237,27,36,0.8)'}]
    },options:opts});
  },

  // Season Score Trend
  scoreTrend(canvasId,season){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    let matches=PBKS_DATA.matches.filter(m=>m.pbks_score>0);
    if(season&&season!=='all')matches=matches.filter(m=>m.season==season);
    const opts=this.defaultOpts();
    opts.plugins.legend={display:true,labels:{color:'#9292B0',font:{family:'Inter',size:11},boxWidth:12}};
    if(ctx._chart)ctx._chart.destroy();
    ctx._chart=new Chart(ctx,{type:'line',data:{
      labels:matches.map((_,i)=>`M${i+1}`),
      datasets:[
        {label:'PBKS Score',data:matches.map(m=>m.pbks_score),borderColor:this.colors.primary,backgroundColor:'rgba(237,27,36,0.1)',fill:true,tension:0.3,borderWidth:2,pointRadius:3},
        {label:'Opp Score',data:matches.map(m=>m.opp_score),borderColor:this.colors.info,backgroundColor:'rgba(64,196,255,0.05)',fill:true,tension:0.3,borderWidth:2,pointRadius:3}
      ]
    },options:opts});
  },

  // Venue Performance
  venuePerformance(canvasId){
    const ctx=document.getElementById(canvasId);if(!ctx)return;
    const venues={};
    PBKS_DATA.matches.forEach(m=>{
      const v=m.venue.split(',')[0].trim();
      if(!venues[v])venues[v]={w:0,l:0,t:0};
      venues[v].t++;
      if(m.result==='Won')venues[v].w++;
      else if(m.result==='Lost')venues[v].l++;
    });
    const sorted=Object.entries(venues).filter(([_,v])=>v.t>=2).sort((a,b)=>b[1].t-a[1].t).slice(0,8);
    const opts=this.defaultOpts();
    opts.indexAxis='y';
    opts.plugins.legend={display:true,labels:{color:'#9292B0',font:{family:'Inter',size:11},boxWidth:12}};
    opts.scales.x.stacked=true;opts.scales.y.stacked=true;
    new Chart(ctx,{type:'bar',data:{
      labels:sorted.map(s=>s[0]),
      datasets:[
        {label:'Wins',data:sorted.map(s=>s[1].w),backgroundColor:'#00E676',borderRadius:3,barPercentage:0.7},
        {label:'Losses',data:sorted.map(s=>s[1].l),backgroundColor:'#FF5252',borderRadius:3,barPercentage:0.7}
      ]
    },options:opts});
  }
};
