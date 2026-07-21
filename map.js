// map.js — fog-of-war journey map (cities hidden until visited)

const MapRenderer = (() => {

  let canvas, ctx, W, H, animFrame = 0;
  let travX = 0, travY = 0, travTX = 0, travTY = 0, travAnim = 0;
  let getVisited = () => new Set();

  function buildNodes() {
    return CITIES.map((c, i) => ({
      ...c,
      rx: c.rx != null ? c.rx : [0.12, 0.32, 0.52, 0.72, 0.88][i] || 0.5,
      ry: c.ry != null ? c.ry : [0.78, 0.58, 0.38, 0.28, 0.48][i] || 0.5,
    }));
  }

  let NODES = [];

  function getPal(fund) {
    // Warm earth map — same paper/stone family as UI (readable dark labels)
    if (fund >= 75) return {
      name:'THRIVING',   col:'#1f7a45',
      land:'#c8d8b8', hills:'#aec8a0', trail:'#5a9a60', trailDone:'#1f7a45',
      road:'#c9a227',  water:'#7eb0c8',
      cityBase:'#1a5c34', cityAccent:'#1f7a45', windowLit:'#f0c25e',
      treeCol:'#2d7a40', fog:'#b0b8a0', label:'#2a1f14',
    };
    if (fund >= 45) return {
      name:'STABLE',     col:'#c47a12',
      land:'#e0d4b0', hills:'#c8bc98', trail:'#8a9a68', trailDone:'#c47a12',
      road:'#a89030',  water:'#8bb0c4',
      cityBase:'#1a5c34', cityAccent:'#c47a12', windowLit:'#d4a017',
      treeCol:'#3d7a48', fog:'#c0b8a0', label:'#2a1f14',
    };
    if (fund >= 25) return {
      name:'STRUGGLING', col:'#c2410c',
      land:'#e8d4a8', hills:'#d0bc90', trail:'#a09060', trailDone:'#c2410c',
      road:'#8a7020',  water:'#90a8b0',
      cityBase:'#6a5a28', cityAccent:'#c2410c', windowLit:'#d4a017',
      treeCol:'#7a6a40', fog:'#c8bca0', label:'#2a1f14',
    };
    return {
      name:'FAILING',    col:'#b91c1c',
      land:'#e0ccc0', hills:'#c8b0a4', trail:'#a07070', trailDone:'#b91c1c',
      road:'#8a5050',  water:'#90a0a8',
      cityBase:'#6a3030', cityAccent:'#b91c1c', windowLit:'#e07070',
      treeCol:'#7a4848', fog:'#c8b0a8', label:'#2a1f14',
    };
  }

  const wx = rx => Math.round(rx * W);
  const wy = ry => Math.round(ry * H);
  function fr(x,y,w,h,c){ ctx.fillStyle=c; ctx.fillRect(x,y,w,h); }

  function isKnown(node, chapter) {
    const vis = getVisited();
    if (vis.has(node.id)) return true;
    // current city always known (you are here)
    if (NODES[chapter] && NODES[chapter].id === node.id) return true;
    return false;
  }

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

  function drawCity(node, idx, chapter, pal, fund) {
    const cx = wx(node.rx), cy = wy(node.ry);
    const known = isKnown(node, chapter);
    const curr = NODES[chapter] && NODES[chapter].id === node.id;
    const done = known && !curr;

    if (!known) {
      // Fog marker — hidden destination
      const pulse = 0.45 + 0.15 * Math.sin(animFrame * 0.05 + idx);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = pal.fog;
      ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI*2); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#f7f3ec';
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#6b6560';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('?', cx, cy + 1);
      ctx.font = '11px Inter, sans-serif';
      ctx.fillStyle = '#6b6560';
      ctx.fillText('Unknown', cx, cy + 20);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      return;
    }

    const bldCount = fund >= 75 ? 5 : fund >= 45 ? 4 : fund >= 25 ? 3 : 2;
    const bldHeights = [28,40,22,34,18,44];
    const offsets = [-18,-10,-2,8,14,20];
    for(let b=0;b<bldCount;b++) {
      const bx = cx + offsets[b];
      const bh = bldHeights[b];
      fr(bx, cy-bh, 8, bh, pal.cityBase);
      for(let row=4;row<bh-4;row+=6) {
        const lit = fund >= 45
          ? Math.sin(animFrame*0.04 + b*1.3 + row) > (fund>=75?-0.5:0)
          : Math.sin(animFrame*0.02 + b*2 + row) > 0.5;
        fr(bx+2, cy-bh+row, 4, 4, lit ? pal.windowLit : '#2a4030');
      }
    }

    fr(cx-26, cy, 52, 3, pal.road);

    const r = curr ? 12 : 8;
    ctx.fillStyle = curr ? pal.cityAccent : pal.trailDone;
    ctx.beginPath(); ctx.arc(cx, cy, r+2, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#fffcf7';
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = curr ? pal.cityAccent : pal.trailDone;
    ctx.font = `bold ${curr?10:8}px Inter, sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(done ? '✓' : '●', cx, cy);

    if(curr) {
      const p = 0.5+0.5*Math.sin(animFrame*0.08);
      ctx.strokeStyle = pal.cityAccent;
      ctx.globalAlpha = p*0.7;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r+5+p*4, 0, Math.PI*2); ctx.stroke();
      ctx.globalAlpha = 1;
    }

    const labelY = node.ry < 0.4 ? cy+22 : cy-20;
    ctx.font = `bold ${curr?12:11}px Inter, sans-serif`;
    ctx.fillStyle = curr ? pal.cityAccent : (pal.label || '#e8e6e1');
    ctx.fillText(node.name, cx, labelY);

    if(curr) {
      ctx.font = '10px Inter, sans-serif';
      ctx.fillStyle = pal.col;
      const statText = fund>=75?'Thriving':fund>=45?'Stable':fund>=25?'Struggling':'Failing';
      ctx.fillText(node.icon+' '+statText, cx, labelY+(node.ry<0.4?14:-14));
    }

    ctx.textAlign='left'; ctx.textBaseline='alphabetic';
  }

  function drawTraveller() {
    travX += (travTX - travX) * 0.04;
    travY += (travTY - travY) * 0.04;
    travAnim++;
    const x=Math.round(travX), y=Math.round(travY);
    const walk=Math.floor(travAnim/5)%4;
    ctx.fillStyle='rgba(28,25,23,0.2)';
    ctx.beginPath(); ctx.ellipse(x+6,y+3,8,3,0,0,Math.PI*2); ctx.fill();
    fr(x,    y-14, 12,12, '#d4a017');
    fr(x,    y-2,  12,10, '#1f7a45');
    if(walk<2){ fr(x+1,y+8,4,8,'#1c1917'); fr(x+7,y+12,4,8,'#1c1917'); }
    else      { fr(x+1,y+12,4,8,'#1c1917'); fr(x+7,y+8,4,8,'#1c1917'); }
    fr(x-3,y-2,3,8,'#5a3a1a');
  }

  function draw(chapter, fund) {
    animFrame++;
    const pal = getPal(fund);
    ctx.clearRect(0,0,W,H);
    drawTerrain(pal);
    NODES.forEach((n,i) => drawCity(n, i, chapter, pal, fund));
    drawTraveller();

    // legend
    fr(10, H-36, 168, 26, 'rgba(255,252,247,0.94)');
    ctx.strokeStyle = '#d4cdc2';
    ctx.strokeRect(10, H-36, 168, 26);
    ctx.fillStyle = '#6b6560';
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText('? = not yet reached', 18, H-18);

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
    const ch = getChapter();
    NODES.forEach((n,i)=>{
      if(Math.hypot(mx-wx(n.rx), my-wy(n.ry))<18){
        found=true;
        const known = isKnown(n, ch);
        const curr = NODES[ch] && NODES[ch].id === n.id;
        tip.style.display='block';
        tip.style.left=(e.clientX-rect.left+14)+'px';
        tip.style.top=(e.clientY-rect.top+14)+'px';
        if (!known) {
          tip.innerHTML=`<div class="tip-name">Unknown place</div><div class="tip-sub">Keep travelling — destinations reveal on arrival</div><div class="tip-state">🔒 Hidden</div>`;
        } else {
          const status=curr?'📍 You are here':'✓ Visited';
          tip.innerHTML=`<div class="tip-name">${n.name}</div><div class="tip-sub">${n.icon} ${n.economy}</div><div class="tip-state">${status}</div>`;
        }
      }
    });
    if(!found) tip.style.display='none';
  }

  function setPos(chapterIdx) {
    const n = NODES[Math.min(chapterIdx, NODES.length-1)];
    if (!n) return;
    travTX = wx(n.rx)-6; travTY = wy(n.ry)-20;
    if(travX===0){ travX=travTX; travY=travTY; }
  }

  function init(id, getCh, getFund, getVisitedFn) {
    canvas = document.getElementById(id);
    ctx = canvas.getContext('2d');
    getVisited = getVisitedFn || (() => new Set());
    NODES = buildNodes();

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

    return { setPos, rebuild(){ NODES = buildNodes(); } };
  }

  return { init };
})();
