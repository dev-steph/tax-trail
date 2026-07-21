// world.js — scrolling pixel world renderer

const WorldRenderer = (() => {
  let canvas, ctx, W, H;
  let frame=0, scrollX=0;
  let walkFrame=0, walkTimer=0;
  let objects=[], objSeed=99;

  function getPal(fund) {
    // Soft daylight world — sits with warm paper UI
    if(fund>=75) return {
      sky:'#d0dce0', mid:'#b0c8a8', ground:'#5a9a58', road:'#5a6570',
      tree:'#2d7a40', treeDark:'#1a5c30',
      build:'#1a5c34', buildAccent:'#144a2a',
      window:'#f0c25e', smokeCol:null,
      bird:true, ash:false, cracks:false,
      label:'THRIVING', col:'#1f7a45',
    };
    if(fund>=45) return {
      sky:'#d8dce0', mid:'#b8c8a8', ground:'#6a9a58', road:'#5a6570',
      tree:'#3d7a48', treeDark:'#2a5c38',
      build:'#1a5c34', buildAccent:'#144a2a',
      window:'#d4a017', smokeCol:null,
      bird:false, ash:false, cracks:false,
      label:'STABLE', col:'#b8860b',
    };
    if(fund>=25) return {
      sky:'#e0d8c4', mid:'#c8c0a0', ground:'#8a7a48', road:'#5a5548',
      tree:'#7a6a40', treeDark:'#5a4a28',
      build:'#6a5a28', buildAccent:'#4a3a18',
      window:'#c9a227', smokeCol:'#8a8070',
      bird:false, ash:false, cracks:true,
      label:'STRUGGLING', col:'#c2410c',
    };
    return {
      sky:'#e0ccc8', mid:'#c8a8a8', ground:'#8a5050', road:'#4a4040',
      tree:'#7a4848', treeDark:'#5a3030',
      build:'#6a3030', buildAccent:'#4a2020',
      window:'#e07070', smokeCol:'#6a5050',
      bird:false, ash:true, cracks:true,
      label:'FAILING', col:'#b91c1c',
    };
  }

  function seededRand(seed) {
    let s=seed;
    return ()=>{ s=(s*1664525+1013904223)&0xffffffff; return (s>>>0)/0xffffffff; };
  }

  function generateObjects() {
    const r=seededRand(objSeed); objects=[];
    let x=60;
    while(x<3200) {
      const t=r();
      objects.push({
        type:t<0.40?'tree':t<0.62?'house':t<0.80?'building':t<0.90?'well':'stall',
        x, lg:r()<0.35, phase:r()*Math.PI*2
      });
      x+=50+r()*140;
    }
  }

  const fr=(x,y,w,h,c)=>{ ctx.fillStyle=c; ctx.fillRect(Math.round(x),Math.round(y),w,h); };

  function drawTree(sx,pal,lg) {
    if(sx<-50||sx>W+50) return;
    const gY=H-18;
    const tw=lg?38:26, th=lg?46:32, trunk=lg?7:5, trunkH=lg?14:9;
    const cx=sx+tw/2;
    fr(cx-trunk/2, gY-trunkH, trunk, trunkH, '#6b3a10');
    for(let i=0;i<th;i++){
      const rw=Math.max(1,Math.round((i/th)*tw));
      fr(cx-rw/2, gY-trunkH-th+i, rw, 1, i>th*0.6?pal.treeDark:pal.tree);
    }
  }

  function drawHouse(sx,pal,fund) {
    if(sx<-60||sx>W+60) return;
    const gY=H-18, w=34, h=26, rH=18;
    fr(sx,gY-h,w,h,pal.build);
    for(let i=0;i<rH;i++){
      const rw=Math.round((1-i/rH)*w);
      fr(sx+(w-rw)/2,gY-h-i,rw,1,'#6b2e10');
    }
    fr(sx+13,gY-11,8,11,'#1c1917');
    fr(sx+4,gY-22,7,6,pal.window);
    fr(sx+23,gY-22,7,6,pal.window);
    if(fund>=45){
      fr(sx,gY-2,w,2,'#1a5a0a');
    } else {
      fr(sx+2,gY,5,3,'#1a0a0a');
      fr(sx+18,gY,5,2,'#1a0a0a');
    }
    if(pal.smokeCol){
      for(let s=0;s<3;s++){
        const sy=gY-h-rH-s*4-(frame%20)*0.2;
        ctx.globalAlpha=0.5-s*0.15;
        fr(sx+15+Math.sin(frame*0.06+s)*2,sy,4,4,pal.smokeCol);
        ctx.globalAlpha=1;
      }
    }
  }

  function drawBuilding(sx,pal,fund,phase) {
    if(sx<-60||sx>W+60) return;
    const gY=H-18,w=26,h=52;
    fr(sx,gY-h,w,h,pal.build);
    fr(sx,gY-h,2,h,pal.buildAccent);
    fr(sx+12,gY-h-10,2,10,'#30363d');
    for(let row=0;row<6;row++){
      for(let col=0;col<2;col++){
        const threshold=fund>=75?-0.3:fund>=45?0.1:fund>=25?0.5:0.8;
        const lit=Math.sin(frame*0.02+phase+row*1.3+col)>threshold;
        fr(sx+4+col*11,gY-h+5+row*8,7,5,lit?pal.window:'#2a4030');
      }
    }
    if(fund<25){
      fr(sx+3,gY-15,w-6,2,'#1a0a0a');
      fr(sx+3,gY-8,w-6,2,'#1a0a0a');
    }
  }

  function drawStall(sx,pal,fund) {
    if(sx<-40||sx>W+40||fund<45) return;
    const gY=H-18;
    fr(sx,gY-14,20,14,pal.buildAccent);
    fr(sx-2,gY-16,24,3,fund>=75?'#e8b44c':'#a89030');
    fr(sx+7,gY-6,6,6,'#5a7a62');
  }

  function drawWell(sx,pal,fund) {
    if(sx<-30||sx>W+30) return;
    const gY=H-18;
    fr(sx,gY-14,14,14,'#4a4e54');
    fr(sx+3,gY-18,8,5,'#4a4e54');
    fr(sx+5,gY-16,4,3,fund>=25?'#39d0d8':'#1c1917');
  }

  function drawBirds(pal) {
    ctx.strokeStyle=pal.tree; ctx.lineWidth=1.5;
    [[0.12,0.14],[0.34,0.08],[0.58,0.18],[0.76,0.10],[0.90,0.16]].forEach(([rx,ry],i)=>{
      const bx=((rx*W-scrollX*0.1+i*50+frame*0.5)%(W+60))-30;
      const by=ry*(H*0.55)+Math.sin(frame*0.03+i)*5;
      if(by<H*0.5){
        ctx.beginPath();
        ctx.moveTo(bx-5,by); ctx.lineTo(bx,by-4); ctx.lineTo(bx+5,by);
        ctx.stroke();
      }
    });
  }

  function drawAsh() {
    ctx.fillStyle='#3a2020';
    for(let i=0;i<16;i++){
      const ax=((i*137+frame*0.8)%W);
      const ay=((i*83+frame*1.1)%(H*0.55));
      ctx.globalAlpha=0.4;
      ctx.fillRect(ax,ay,2,2);
      ctx.globalAlpha=1;
    }
  }

  function drawCracks(pal) {
    const gY=H-18;
    ctx.strokeStyle='#1a0a0a'; ctx.lineWidth=1;
    [80,200,380,520,700,850].forEach((bx)=>{
      const sx=((bx-scrollX*0.4)%(W+100)+W+100)%(W+100)-50;
      ctx.beginPath();
      ctx.moveTo(sx,gY);
      ctx.lineTo(sx+5,gY-8); ctx.lineTo(sx+3,gY-14);
      ctx.moveTo(sx+2,gY-4); ctx.lineTo(sx+8,gY-10);
      ctx.stroke();
    });
  }

  function drawSkyline(pal, fund) {
    const gY=H*0.60;
    const heights=[25,42,32,56,38,28,48,30,40,22,52];
    heights.forEach((bh,i)=>{
      const bx=((i*80+30-scrollX*0.25)%(W+80)+W+80)%(W+80)-80;
      const col=fund>=45?pal.build+'aa':pal.build+'66';
      fr(bx,gY-bh,22,bh,col);
      for(let r=4;r<bh-4;r+=7){
        const lit=fund>=45&&Math.sin(frame*0.015+i+r)>0.2;
        fr(bx+4,gY-bh+r,6,4,lit?pal.window+'88':'#2a4030');
      }
    });
  }

  function drawBg(pal,fund) {
    const skyH=Math.round(H*0.55);
    fr(0,0,W,skyH,pal.sky);
    fr(0,skyH,W,Math.round(H*0.18),pal.mid);
    drawSkyline(pal,fund);
    fr(0,H-18-46,W,46,pal.ground);
    fr(0,H-18,W,18,pal.road);
    const off=Math.floor(scrollX*0.5)%(28+24);
    for(let dx=-off;dx<W;dx+=52) fr(dx,H-18+6,28,6,'#e8e0c0');
    [[0.09,0.12],[0.24,0.07],[0.39,0.17],[0.54,0.05],[0.67,0.14],[0.81,0.09],[0.93,0.19]]
      .forEach(([rx,ry])=>{
        const sx=((rx*W-scrollX*0.1+W)%W);
        if(ry*H<skyH-8){ ctx.globalAlpha=0.35; ctx.fillStyle='#ffffff'; ctx.fillRect(Math.round(sx),Math.round(ry*H),2,2); ctx.globalAlpha=1; }
      });
    if(pal.bird)   drawBirds(pal);
    if(pal.ash)    drawAsh();
    if(pal.cracks) drawCracks(pal);
  }

  function drawChar() {
    walkTimer++; if(walkTimer>7){ walkTimer=0; walkFrame=(walkFrame+1)%4; }
    const cx=Math.round(W*0.13), gY=H-18, w=walkFrame;
    fr(cx,   gY-38,14,14,'#d4a017');
    fr(cx,   gY-24,14,14,'#1f7a45');
    if(w<2){ fr(cx+1,gY-10,5,10,'#1c1917'); fr(cx+8,gY-6,5,10,'#1c1917'); }
    else   { fr(cx+1,gY-6,5,10,'#1c1917'); fr(cx+8,gY-10,5,10,'#1c1917'); }
    fr(cx-3,gY-4,3,8,'#5a3a1a');
  }

  function render(fund) {
    frame++; scrollX+=0.7; if(scrollX>3200) scrollX=0;
    const pal=getPal(fund);
    ctx.clearRect(0,0,W,H);
    drawBg(pal,fund);

    const WORLD_W=3200;
    objects.forEach(o=>{
      const sx=(o.x-scrollX%WORLD_W+WORLD_W*2)%WORLD_W;
      if     (o.type==='tree')     drawTree(sx,pal,o.lg);
      else if(o.type==='house')    drawHouse(sx,pal,fund);
      else if(o.type==='building') drawBuilding(sx,pal,fund,o.phase);
      else if(o.type==='well')     drawWell(sx,pal,fund);
      else                         drawStall(sx,pal,fund);
    });
    drawChar();

    const tag=document.getElementById('world-state-tag');
    if(tag){ tag.textContent=pal.label; tag.style.color=pal.col; tag.style.borderColor=pal.col; }
  }

  function init(id, getFund) {
    canvas=document.getElementById(id); ctx=canvas.getContext('2d');
    generateObjects();
    function resize(){
      const p = canvas.parentElement;
      W = p.clientWidth;
      H = p.clientHeight || 180;
      canvas.width = W;
      canvas.height = H;
    }
    resize(); window.addEventListener('resize', resize);
    function loop(){ render(getFund()); requestAnimationFrame(loop); }
    loop();
  }

  return { init };
})();
