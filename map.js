// map.js

const MapRenderer = (() => {

  let canvas, ctx, W, H, animFrame = 0;
  let travX = 0, travY = 0, travTX = 0, travTY = 0, travAnim = 0;

  const NODES = CITIES.map((c, i) => ({
    ...c,
    rx: [0.13, 0.27, 0.42, 0.54, 0.67, 0.78, 0.90][i],
    ry: [0.80, 0.65, 0.50, 0.36, 0.26, 0.20, 0.42][i],
  }));

  const TRAIL = [
    [[0.13,0.80],[0.16,0.76],[0.20,0.71],[0.24,0.67],[0.27,0.65]],
    [[0.27,0.65],[0.30,0.61],[0.33,0.57],[0.38,0.53],[0.42,0.50]],
    [[0.42,0.50],[0.45,0.46],[0.47,0.42],[0.50,0.38],[0.54,0.36]],
    [[0.54,0.36],[0.57,0.32],[0.60,0.29],[0.63,0.27],[0.67,0.26]],
    [[0.67,0.26],[0.70,0.23],[0.73,0.22],[0.75,0.20],[0.78,0.20]],
    [[0.78,0.20],[0.80,0.25],[0.83,0.30],[0.86,0.35],[0.90,0.42]],
  ];

  function getPal(fund) {
    if (fund >= 75) return {
      name:'THRIVING',   col:'#3fb950',
      land:'#0a2010', hills:'#0f3018', trail:'#2a5c1a', trailDone:'#3fb950',
      road:'#8a6a00',  water:'#08243c',
      cityBase:'#1a5a1a', cityAccent:'#3fb950', windowLit:'#f0c040',
      treeCol:'#2a8c30',
    };
    if (fund >= 45) return {
      name:'STABLE',     col:'#f0c040',
      land:'#0d1c0a', hills:'#122208', trail:'#1a3a0a', trailDone:'#f0c040',
      road:'#6a5000',  water:'#061a2a',
      cityBase:'#153a15', cityAccent:'#f0c040', windowLit:'#f0c040',
      treeCol:'#1a6b1a',
    };
    if (fund >= 25) return {
      name:'STRUGGLING', col:'#f0883e',
      land:'#1a160a', hills:'#1c1808', trail:'#2a2008', trailDone:'#f0883e',
      road:'#4a3800',  water:'#06101a',
      cityBase:'#2a1e0a', cityAccent:'#f0883e', windowLit:'#8a5a10',
      treeCol:'#6a5a10',
    };
    return {
      name:'FAILING',    col:'#ff7b72',
      land:'#160808', hills:'#1a0c0c', trail:'#2a1010', trailDone:'#ff7b72',
      road:'#3a1800',  water:'#040810',
      cityBase:'#220808', cityAccent:'#ff7b72', windowLit:'#3a1010',
      treeCol:'#4a1a10',
    };
  }

  const wx = rx => Math.round(rx * W);
  const wy = ry => Math.round(ry * H);
  function fr(x,y,w,h,c){ ctx.fillStyle=c; ctx.fillRect(x,y,w,h); }

  function drawTerrain(pal) {
    fr(0,0,W,H,pal.land);
    const blobs = [
      [0.05,0.25,0.22,0.58], [0.18,0.52,0.40,0.85],
      [0.35,0.32,0.58,0.62], [0.50,0.14,0.72,0.42],
      [0.68,0.14,0.90,0.38], [0.80,0.34,1.00,0.72],
      [0.00,0.60,0.18,1.00],
    ];
    blobs.forEach(([x1,y1,x2,y2]) => {
      fr(wx(x1),wy(y1), wx(x2)-wx(x1), wy(y2)-wy(y1), pal.hills);
    });

    ctx.strokeStyle = pal.water; ctx.lineWidth = 6; ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(wx(0),wy(0.88));
    ctx.bezierCurveTo(wx(0.05),wy(0.85), wx(0.10),wy(0.90), wx(0.20),wy(0.88));
    ctx.bezierCurveTo(wx(0.24),wy(0.86), wx(0.22),wy(0.92), wx(0.30),wy(0.91));
    ctx.stroke();
    ctx.fillStyle=pal.water; ctx.font='7px monospace';
    ctx.fillText('ZAMBEZI', wx(0.02), wy(0.95));

    ctx.strokeStyle=pal.water; ctx.lineWidth=4;
    ctx.beginPath(); ctx.ellipse(wx(0.18),wy(0.75),wx(0.04),wy(0.025),0,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle=pal.water; ctx.font='6px monospace';
    ctx.fillText('L.KARIBA', wx(0.12), wy(0.80));

    [[0.08,0.58],[0.20,0.70],[0.32,0.55],[0.38,0.42],
     [0.55,0.27],[0.62,0.34],[0.72,0.30],[0.85,0.50],
     [0.23,0.55],[0.46,0.40],[0.70,0.22]].forEach(([rx,ry]) => {
      drawTreeCluster(wx(rx), wy(ry), pal);
    });
  }

  function drawTreeCluster(x,y,pal) {
    fr(x+3,y,4,8,'#5a3010');
    for(let i=0;i<20;i++){
      const rw=Math.round((i/20)*24);
      fr(x+5-rw/2,y-20+i,rw,1,pal.treeCol);
    }
  }

  function drawTrail(chapter, pal) {
    TRAIL.forEach((seg, i) => {
      const done = i < chapter;
      const curr = i === chapter;
      ctx.lineWidth = done ? 3 : 2;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.setLineDash(done ? [] : [5,4]);
      ctx.strokeStyle = done ? pal.trailDone : curr ? pal.road : pal.trail;
      ctx.beginPath();
      seg.forEach(([rx,ry],j) => j===0 ? ctx.moveTo(wx(rx),wy(ry)) : ctx.lineTo(wx(rx),wy(ry)));
      ctx.stroke();
      if(done) {
        const mid = seg[Math.floor(seg.length/2)];
        fr(wx(mid[0])-2, wy(mid[1])-2, 4, 4, pal.trailDone);
      }
    });
    ctx.setLineDash([]);
  }

  function drawCity(node, idx, chapter, pal, fund) {
    const cx = wx(node.rx), cy = wy(node.ry);
    const done = idx < chapter, curr = idx === chapter, future = idx > chapter;

    const bldCount = fund >= 75 ? 6 : fund >= 45 ? 4 : fund >= 25 ? 3 : 2;
    const bldHeights = [28,40,22,34,18,44];
    const offsets = [-22,-12,-4,6,14,22];
    for(let b=0;b<bldCount;b++) {
      const bx = cx + offsets[b];
      const bh = bldHeights[b];
      fr(bx, cy-bh, 8, bh, done||curr ? pal.cityBase : '#0d1117');
      if(!future) {
        for(let row=4;row<bh-4;row+=6) {
          const lit = fund >= 45
            ? Math.sin(animFrame*0.04 + b*1.3 + row) > (fund>=75?-0.5:0)
            : Math.sin(animFrame*0.02 + b*2 + row) > 0.5;
          fr(bx+2, cy-bh+row, 4, 4, lit ? pal.windowLit : '#0d1117');
        }
        if(fund < 45) {
          const sf = Math.floor(animFrame/6)%4;
          ctx.globalAlpha=0.5;
          fr(bx+3, cy-bh-3-sf*2, 3, 3, '#2a2a1a');
          ctx.globalAlpha=1;
        }
      }
    }

    fr(cx-26, cy, 52, 3, done||curr ? pal.road : pal.trail);

    if(fund < 25 && !future) {
      ctx.fillStyle = '#2a1010';
      for(let r=0;r<5;r++) {
        const rx2 = cx - 20 + r*9 + Math.sin(r)*3;
        fr(Math.round(rx2), cy+2, 4, 3, '#2a1a1a');
      }
    }

    const r = curr ? 12 : 8;
    ctx.fillStyle = future ? pal.trail : (done ? pal.trailDone : pal.cityAccent);
    ctx.beginPath(); ctx.arc(cx, cy, r+2, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#0d1117';
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = future ? pal.trail : (done ? pal.trailDone : pal.cityAccent);
    ctx.font = `bold ${curr?9:7}px monospace`;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(done ? '✓' : (idx+1), cx, cy);

    if(curr) {
      const p = 0.5+0.5*Math.sin(animFrame*0.08);
      ctx.strokeStyle = pal.cityAccent;
      ctx.globalAlpha = p*0.7;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r+5+p*4, 0, Math.PI*2); ctx.stroke();
      ctx.globalAlpha = 1;
    }

    const labelY = node.ry < 0.4 ? cy+20 : cy-18;
    ctx.font = `${curr?8:7}px "Press Start 2P",monospace`;
    ctx.fillStyle = future ? pal.trail : (done ? pal.trailDone : pal.cityAccent);
    ctx.fillText(node.name, cx, labelY);

    if(!future && curr) {
      ctx.font = '7px monospace'; ctx.fillStyle = pal.col;
      const statText = fund>=75?'THRIVING':fund>=45?'STABLE':fund>=25?'STRUGGLING':'FAILING';
      ctx.fillText(node.icon+' '+statText, cx, labelY+(node.ry<0.4?13:-13));
    }

    ctx.textAlign='left'; ctx.textBaseline='alphabetic';
  }

  function drawTraveller(pal) {
    travX += (travTX - travX) * 0.04;
    travY += (travTY - travY) * 0.04;
    travAnim++;
    const x=Math.round(travX), y=Math.round(travY);
    const walk=Math.floor(travAnim/5)%4;
    ctx.fillStyle='rgba(0,0,0,0.3)';
    ctx.beginPath(); ctx.ellipse(x+6,y+3,8,3,0,0,Math.PI*2); ctx.fill();
    fr(x,    y-14, 12,12, '#f0c040');
    fr(x,    y-2,  12,10, '#3fb950');
    if(walk<2){ fr(x+1,y+8,4,8,'#111'); fr(x+7,y+12,4,8,'#111'); }
    else      { fr(x+1,y+12,4,8,'#111'); fr(x+7,y+8,4,8,'#111'); }
    fr(x-3,y-2,3,8,'#5a3a1a');
  }

  function drawCompass(pal) {
    const cx=W-34, cy=H-34;
    fr(cx-15,cy-15,30,30,'rgba(13,17,23,0.75)');
    ctx.strokeStyle=pal.trail; ctx.lineWidth=1; ctx.strokeRect(cx-15,cy-15,30,30);
    ctx.fillStyle=pal.cityAccent; ctx.font='7px monospace'; ctx.textAlign='center';
    ctx.fillText('N',cx,cy-7); ctx.fillText('S',cx,cy+10);
    ctx.fillStyle=pal.trail;
    ctx.fillText('E',cx+9,cy+3); ctx.fillText('W',cx-8,cy+3);
    ctx.beginPath(); ctx.moveTo(cx,cy-5); ctx.lineTo(cx,cy+5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx-5,cy); ctx.lineTo(cx+5,cy); ctx.stroke();
    ctx.textAlign='left';
  }

  function draw(chapter, fund) {
    animFrame++;
    const pal = getPal(fund);
    ctx.clearRect(0,0,W,H);
    drawTerrain(pal);
    drawTrail(chapter, pal);
    NODES.forEach((n,i) => drawCity(n, i, chapter, pal, fund));
    drawTraveller(pal);
    drawCompass(pal);

    const badge = document.getElementById('map-state-badge');
    if(badge){ badge.textContent = pal.name; badge.style.color = pal.col; badge.style.borderColor = pal.col; }
    const fundFill = document.getElementById('map-fund-fill');
    if(fundFill){ fundFill.style.width=fund+'%'; fundFill.style.background=pal.col; }
    const fundVal = document.getElementById('map-fund-val');
    if(fundVal){ fundVal.textContent=Math.round(fund)+'%'; fundVal.style.color=pal.col; }
  }

  function handleHover(e, getChapter) {
    const rect=canvas.getBoundingClientRect();
    const mx=(e.clientX-rect.left)*(W/rect.width);
    const my=(e.clientY-rect.top)*(H/rect.height);
    const tip=document.getElementById('city-tip');
    let found=false;
    NODES.forEach((n,i)=>{
      if(Math.hypot(mx-wx(n.rx), my-wy(n.ry))<16){
        found=true;
        const ch=getChapter();
        const status=i<ch?'✓ VISITED':i===ch?'📍 YOU ARE HERE':'🔒 AHEAD';
        tip.style.display='block';
        tip.style.left=(e.clientX-rect.left+14)+'px';
        tip.style.top=(e.clientY-rect.top+14)+'px';
        tip.innerHTML=`<div class="tip-name">${n.name}</div><div class="tip-sub">${n.icon} ${n.economy}</div><div class="tip-state">${status}</div>`;
      }
    });
    if(!found) tip.style.display='none';
  }

  function setPos(chapterIdx) {
    const n = NODES[Math.min(chapterIdx, NODES.length-1)];
    travTX = wx(n.rx)-6; travTY = wy(n.ry)-20;
    if(travX===0){ travX=travTX; travY=travTY; }
  }

  function init(id, getCh, getFund) {
    canvas = document.getElementById(id);
    ctx = canvas.getContext('2d');

    function resize(){
      const p = canvas.parentElement;
      W = p.offsetWidth || window.innerWidth || 800;
      H = p.offsetHeight || (window.innerHeight - 144) || 500;
      if (H < 100) H = window.innerHeight - 144;
      canvas.width  = W;
      canvas.height = H;
      setPos(getCh());
    }

    requestAnimationFrame(() => { resize(); });
    window.addEventListener('resize', resize);

    canvas.addEventListener('mousemove', e => handleHover(e, getCh));
    canvas.addEventListener('mouseleave', () => { document.getElementById('city-tip').style.display='none'; });

    function loop(){ draw(getCh(), getFund()); requestAnimationFrame(loop); }
    loop();

    return { setPos, NODES };
  }

  return { init, NODES: () => NODES };
})();
