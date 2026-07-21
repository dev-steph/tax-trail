// game.js

/**
 * Roles aligned to campaign briefs in /Roles definitions
 * FARMER · WORKER · DOCTOR · PHARMACIST · DEVELOPER
 * (all five appear in the campaign docs — none removed)
 */
const ROLES = {
  FARMER: {
    emoji:'🌾', label:'Farmer',
    campaign:'Seeds of Prosperity',
    startKwacha:3000,
    resources:{ fertiliser:2, harvest:0, tractor:0 },
    resLabels:{ fertiliser:'🌱 Fertiliser', harvest:'🌾 Harvest', tractor:'🚜 Tractor' },
    desc:'You inherit a 3-hectare maize farm with old tools and little savings. Grow from a smallholder into a formal exporter by getting a TPIN, selling to FRA and mills, importing equipment lawfully, surviving audits, and using Tax Clearance for contracts.',
    responsibilities:[
      'Register a TPIN before chasing FRA, mills and government markets',
      'Keep receipts for seed, fertiliser and fuel for your tax return',
      'Declare imported farm equipment correctly at customs',
      'Join cooperatives / programmes that require tax compliance',
      'Employ seasonal workers formally (PAYE) as the farm grows',
      'Register for VAT when turnover crosses the threshold',
    ],
  },
  WORKER: {
    emoji:'🧱', label:'Construction Worker',
    campaign:'Building Zambia',
    startKwacha:2500,
    resources:{ payslips:0, pensionPoints:0, overtime:0 },
    resLabels:{ payslips:'📄 Payslips', pensionPoints:'💰 Pension Pts', overtime:'🛠️ Site Skills' },
    desc:'You are a young skilled bricklayer starting formal work with a construction firm. Master PAYE, TPIN, payslips, workplace rights and side-income records — then climb toward supervisor or your own registered company.',
    responsibilities:[
      'Get your own TPIN so payroll can run legally',
      'Understand PAYE deductions and what public services they fund',
      'Keep payslips and records for loans, promotions and refunds',
      'Report workplace injuries through formal channels',
      'Declare weekend side jobs if you earn extra income',
      'Register properly if you later start a construction business',
    ],
  },
  DOCTOR: {
    emoji:'🩺', label:'Doctor',
    campaign:'Healing the Nation',
    startKwacha:10000,
    resources:{ medicalSupplies:4, patientQueue:3, clinicRep:40 },
    resLabels:{ medicalSupplies:'💊 Clinic Supplies', patientQueue:'🏥 Patients', clinicRep:'⭐ Reputation' },
    desc:'Fresh from internship at UTH, you open a private clinic. Register with PACRA and ZRA, issue official receipts, hire staff on payroll, import equipment lawfully, earn Tax Clearance for outreach and insurance partnerships, and grow toward a hospital.',
    responsibilities:[
      'Register the clinic (PACRA + TPIN + professional licence) before opening',
      'Issue official receipts so patients and insurers can claim',
      'Employ nurses formally with PAYE, NAPSA and NHIMA',
      'Declare imported medical equipment at customs',
      'Keep books ready for ZRA audits and VAT registration',
      'Use Tax Clearance to join MoH programmes and bank expansion',
    ],
  },
  PHARMACIST: {
    emoji:'💊', label:'Pharmacist',
    campaign:'Prescription for Progress',
    startKwacha:12000,
    resources:{ drugInventory:6, prescriptions:2, pharmacyTier:0 },
    resLabels:{ drugInventory:'💊 Medicine Stock', prescriptions:'📋 Records', pharmacyTier:'🏪 Branches' },
    desc:'You open a community pharmacy after years in hospital practice. Stock only from licensed suppliers, issue tax invoices, run payroll, declare imports, adopt electronic invoicing, and use compliance to win tenders and expand nationwide.',
    responsibilities:[
      'Complete PACRA, TPIN and pharmacy licence before trading',
      'Buy from authorised distributors with proper invoices',
      'Issue official receipts for insurance and customer trust',
      'Register staff on payroll (PAYE)',
      'Declare imported medicines accurately (duty / import VAT)',
      'Adopt electronic tax invoices and prepare for VAT thresholds',
    ],
  },
  DEVELOPER: {
    emoji:'💻', label:'Software Developer',
    campaign:'Code for Zambia',
    startKwacha:3500,
    resources:{ workstation:1, codebase:8, appRating:5 },
    resLabels:{ workstation:'🖥️ Gear', codebase:'💾 Codebase', appRating:'⭐ Reputation' },
    desc:'You are a young developer building from first freelance client to a formal tech company. Register TPIN and PACRA, win tenders with Tax Clearance, hire on PAYE, declare foreign income, register for VAT, and import servers lawfully.',
    responsibilities:[
      'Register a TPIN to keep corporate clients',
      'Formalise with PACRA when you form a company',
      'Obtain Tax Clearance for government ICT tenders',
      'Hire employees on payroll — not cash-only or unpaid labour',
      'Declare foreign-client income and export services properly',
      'Register for VAT as turnover grows; buy licensed software',
    ],
  },
};

const SECTORS = [
  {
    key:'agriculture', icon:'🌾', name:'Agriculture',
    roles:['FARMER'],
  },
  {
    key:'construction', icon:'🧱', name:'Construction & Work',
    roles:['WORKER'],
  },
  {
    key:'health', icon:'🏥', name:'Health',
    roles:['DOCTOR', 'PHARMACIST'],
  },
  {
    key:'technology', icon:'💻', name:'Technology',
    roles:['DEVELOPER'],
  },
];


const Game = (() => {

  const S = {
    screen:       'title',
    role:         null,
    username:     '',
    isGuest:      true,
    kwacha:       3000,
    wellbeing:    100,
    fund:         50,
    debt:         0,
    level:        1,
    chapter:      0,
    cityEvIdx:    0,
    currentEventId: null,
    nextEventId:  null,
    phase:        'event',
    badges:       new Set(),
    flags:        new Set(),
    visitedCities: new Set(['livingstone']),
    citiesCompleted: 0,
    resources:    {},
    log:          [],
    totalTaxPaid: 0,
    gameCompleted:false,
    _choiceMap:   {},
    leaderboard:  [
      {name:'Chanda M.',score:94},
      {name:'Mwila K.',score:87},
      {name:'Bupe N.',score:81},
      {name:'You',score:50,me:true},
    ],
    mapCtrl:null,
    services:{
      roads:true, hospitals:true, schools:true, police:true, water:true, housing:false,
    },
  };

  const $=id=>document.getElementById(id);
  const cl=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));

  /** Player is always addressed by their username — never a scripted character name. */
  function playerName(){
    const n=(S.username||'').trim();
    return n || 'Traveller';
  }
  function personalize(str){
    if(str==null) return str;
    const n=playerName();
    return String(str)
      .replace(/\{player\}/gi, n)
      .replace(/\{PLAYER\}/g, n.toUpperCase());
  }
  function setRoleBadge(){
    const rb=$('role-badge');
    if(!rb) return;
    const role=S.role && ROLES[S.role] ? ROLES[S.role].label : (S.role||'—');
    rb.textContent = `${playerName()} · ${role}`.toUpperCase();
  }

  function showScreen(name){
    document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
    $('screen-'+name).classList.add('active');
    S.screen=name;
  }

  function updateServices(){
    const f=S.fund;
    S.services.water    =f>=15;
    S.services.police   =f>=25;
    S.services.hospitals=f>=30;
    S.services.roads    =f>=40;
    S.services.schools  =f>=50;
    S.services.housing  =f>=70;
  }

  function updateHUD(){
    const set=(id,val)=>{ const el=$(id); if(el) el.textContent=val; };
    set('hud-kwacha', 'K'+S.kwacha.toLocaleString());
    set('hud-wellbeing', S.wellbeing);
    set('hud-fund', Math.round(S.fund)+'%');
    set('hud-debt', 'K'+S.debt.toLocaleString());
    set('hud-level', S.level);
    const debtEl=$('hud-debt');
    if(debtEl) debtEl.className='hud-v '+(S.debt>0?'r':'c');
    const fundEl=$('hud-fund');
    if(fundEl) fundEl.className='hud-v'+(S.fund>=75?' g':S.fund>=45?' y':S.fund>=25?' ':' r');
    const pct=((S.visitedCities&&S.visitedCities.size)||1)/CITIES.length*100;
    const jfill=$('j-fill');
    if(jfill) jfill.style.width=pct+'%';
    const here=CITIES[Math.min(S.chapter,CITIES.length-1)];
    set('j-city', here?here.name:'…');
    setRoleBadge();
  }

  function updateRight(){
    updateServices();
    const f=S.fund;
    const fundFill=$('rp-fund-fill');
    const fundCol=f>=75?'#3fb950':f>=45?'#f0c040':f>=25?'#f0883e':'#ff7b72';
    if(fundFill){fundFill.style.width=f+'%';fundFill.style.background=fundCol;}
    const fundLbl=$('rp-fund-label');
    if(fundLbl){fundLbl.textContent=Math.round(f)+'%';fundLbl.style.color=fundCol;}

    const svcMap={
      'svc-roads':'roads','svc-hospitals':'hospitals',
      'svc-schools':'schools','svc-police':'police',
      'svc-water':'water','svc-housing':'housing'
    };
    Object.entries(svcMap).forEach(([id,key])=>{
      const el=$(id); if(!el) return;
      el.classList.toggle('funded',S.services[key]);
      el.classList.toggle('critical',!S.services[key]);
    });

    const roleData=ROLES[S.role];
    const invTitle=$('inv-sec-title');
    if(invTitle) invTitle.textContent=`${playerName()}'s inventory`;
    const resPanel=$('res-dynamic-panel');
    if(resPanel&&roleData){
      resPanel.innerHTML=Object.entries(S.resources).map(([key,val])=>{
        const label=roleData.resLabels[key]||key;
        const isZero=val===0;
        return `<div class="res-row"><div class="res-n">${label}</div><div class="res-v${isZero?' zero':''}">${val}</div></div>`;
      }).join('');
    }

    const rpDebt=$('rp-debt');
    if(rpDebt){
      rpDebt.textContent='K'+S.debt.toLocaleString();
      rpDebt.style.color=S.debt>0?'var(--red)':'var(--cyan)';
    }

    const meRow=S.leaderboard.find(r=>r.me);
    if(meRow) meRow.score=Math.round(S.fund);
    S.leaderboard.sort((a,b)=>b.score-a.score);
    const lb=$('leaderboard');
    if(lb) lb.innerHTML=S.leaderboard.map((r,i)=>
      `<div class="lb-row${r.me?' me':''}">
         <div class="lb-n">${i+1}</div>
         <div class="lb-nm">${r.name}</div>
         <div class="lb-sc">${r.score}</div>
       </div>`
    ).join('');
    // Refresh leaderboard from DB every 30 s (non-blocking)
    if(!window._lbTimer){
      window._lbTimer=setInterval(async ()=>{
        const rows=await DB.leaderboard();
        if(!rows.length) return;
        // Preserve the local "me" row
        const me=S.leaderboard.find(r=>r.me);
        S.leaderboard=rows.map(r=>({name:r.name,score:r.score,role:r.role,chapter:r.chapter,completed:r.completed}));
        if(me && !S.leaderboard.find(r=>r.name===me.name)){
          S.leaderboard.push({...me});
        } else if(me) {
          const existing=S.leaderboard.find(r=>r.name===me.name);
          if(existing) existing.me=true;
        }
        S.leaderboard.sort((a,b)=>b.score-a.score);
        $('leaderboard').innerHTML=S.leaderboard.map((r,i)=>
          `<div class="lb-row${r.me?' me':''}">
             <div class="lb-n">${i+1}</div>
             <div class="lb-nm">${r.name}</div>
             <div class="lb-sc">${r.score}</div>
           </div>`
        ).join('');
      },30000);
    }

    document.querySelectorAll('.badge[data-b]').forEach(b=>{
      b.classList.toggle('earned',S.badges.has(b.dataset.b));
    });
  }

  function addLog(text,type){
    S.log.unshift({text,type});
    if(S.log.length>7) S.log.pop();
    const logEl=$('ev-log');
    if(logEl) logEl.innerHTML=S.log.map(e=>`<div class="log-e ${e.type||''}">${e.text}</div>`).join('');
  }

  function initTitle(){
    const tc=$('title-bg');
    const tctx=tc.getContext('2d');
    let tf=0;
    function resizeBg(){tc.width=tc.parentElement.clientWidth;tc.height=tc.parentElement.clientHeight;}
    resizeBg(); window.addEventListener('resize',resizeBg);
    function drawBg(){
      tf++;
      const W=tc.width,H=tc.height;
      // Soft ZRA blue paper wash
      const grd=tctx.createLinearGradient(0,0,0,H);
      grd.addColorStop(0,'#edf3f9'); grd.addColorStop(0.5,'#e6eef6'); grd.addColorStop(1,'#d4e0ec');
      tctx.fillStyle=grd; tctx.fillRect(0,0,W,H);
      const bhs=[35,60,48,80,55,38,70,44,58,30,65,42];
      bhs.forEach((bh,i)=>{
        const bx=((i*85-tf*0.35)%(W+85)+W+85)%(W+85)-85;
        tctx.fillStyle='#003366';tctx.fillRect(bx,H-bh-20,38,bh);
        for(let r=8;r<bh-8;r+=10)
          for(let c=6;c<30;c+=10){
            const lit=Math.sin(tf*0.025+i*1.3+r)>0.15;
            tctx.fillStyle=lit?'#d4a017':'#002244';
            tctx.fillRect(bx+c,H-bh-20+r,6,6);
          }
        tctx.fillStyle='#c9a227';tctx.fillRect(bx,H-22,38,3);
      });
      tctx.fillStyle='#004a8c';tctx.fillRect(0,H-20,W,20);
      [[0.1,0.08],[0.26,0.05],[0.44,0.12],[0.63,0.06],[0.80,0.10],[0.93,0.04]].forEach(([rx,ry])=>{
        tctx.globalAlpha=0.5+0.4*Math.sin(tf*0.04+rx*10);
        tctx.fillStyle='#fff';tctx.fillRect(rx*W,ry*H,3,3);
      });
      tctx.globalAlpha=1;
      requestAnimationFrame(drawBg);
    }
    drawBg();
    document.addEventListener('pointerdown',()=>Sound.titleJingle(),{once:true});

    $('start-btn').onclick=()=>{
      Sound.startGame();
      showScreen('login');
      initLogin();
    };
  }

  function initLogin(){
    // Draw same animated background on login canvas
    const lc=$('login-bg');
    if(lc){
      const lctx=lc.getContext('2d');
      let lf=0;
      function resizeL(){lc.width=lc.parentElement.clientWidth;lc.height=lc.parentElement.clientHeight;}
      resizeL(); window.addEventListener('resize',resizeL);
      function drawL(){
        lf++;
        const W=lc.width,H=lc.height;
        const grd=lctx.createLinearGradient(0,0,0,H);
        grd.addColorStop(0,'#edf3f9'); grd.addColorStop(0.5,'#e6eef6'); grd.addColorStop(1,'#d4e0ec');
        lctx.fillStyle=grd; lctx.fillRect(0,0,W,H);
        const bhs=[35,60,48,80,55,38,70,44,58,30,65,42];
        bhs.forEach((bh,i)=>{
          const bx=((i*85-lf*0.35)%(W+85)+W+85)%(W+85)-85;
          lctx.fillStyle='#003366';lctx.fillRect(bx,H-bh-20,38,bh);
          for(let r=8;r<bh-8;r+=10)
            for(let c=6;c<30;c+=10){
              const lit=Math.sin(lf*0.025+i*1.3+r)>0.15;
              lctx.fillStyle=lit?'#d4a017':'#002244';
              lctx.fillRect(bx+c,H-bh-20+r,6,6);
            }
          lctx.fillStyle='#c9a227';lctx.fillRect(bx,H-22,38,3);
        });
        lctx.fillStyle='#004a8c';lctx.fillRect(0,H-20,W,20);
        requestAnimationFrame(drawL);
      }
      drawL();
    }

    const statusEl=$('login-status');
    function setStatus(msg,isErr){
      statusEl.textContent=msg;
      statusEl.style.color=isErr?'var(--red)':'var(--green)';
    }

    async function doAuth(action){
      const u=$('login-username').value.trim();
      const p=$('login-password').value;
      if(!u||!p){setStatus('Enter username and password.',true);return;}
      setStatus('Connecting…',false);
      const r = action==='login' ? await DB.login(u,p) : await DB.register(u,p);
      if(!r.success){setStatus(r.error||'Failed.',true);return;}
      const d=r.data;
      applyPlayerSave(d, u);
      S.isGuest=false;
      const me=S.leaderboard.find(row=>row.me);
      if(me) me.name=S.username;
      setStatus('Welcome, '+S.username+'!',false);

      // New account (no role yet) → pick role. Returning with a role → continue trail.
      const hasRole = !!(d.role_key && ROLES[d.role_key]);
      const hasProgress = hasRole && (
        parseInt(d.chapter||0)>0 ||
        parseInt(d.city_ev_idx||0)>0 ||
        parseInt(d.game_completed||0)===1 ||
        (d.badges && String(d.badges).length>0)
      );

      setTimeout(()=>{
        if(action==='login' && hasRole && hasProgress && !S.gameCompleted){
          Sound.startGame();
          // Resume on map if between cities; otherwise jump into active scenario
          if(S.currentEventId){
            showScreen('game');
            initGameScreen();
            showEvent();
            updateHUD();
            updateRight();
          } else {
            showScreen('map');
            initMap();
            refreshMapUI();
          }
        } else if(action==='login' && hasRole && S.gameCompleted){
          // Finished run — let them start a new journey or view map
          showScreen('setup');
          initSetup({ guest:false });
        } else {
          // Register, or login without a finished role setup
          showScreen('setup');
          initSetup({ guest:false });
        }
      },500);
    }

    $('login-btn').onclick    =()=>doAuth('login');
    $('register-btn').onclick =()=>doAuth('register');
    $('login-skip-btn').onclick=()=>{
      S.isGuest=true;
      S.username='';
      S.role=null;
      showScreen('setup');
      initSetup({ guest:true });
    };
  }

  /** Load server row into S (login/register) */
  function applyPlayerSave(d, fallbackName){
    S.username = d.username || fallbackName || '';
    if(d.role_key && ROLES[d.role_key]) S.role = d.role_key;
    else S.role = null; // force setup choice — never keep a stale default
    if(d.kwacha    != null) S.kwacha    = parseFloat(d.kwacha);
    if(d.wellbeing != null) S.wellbeing = parseInt(d.wellbeing,10);
    if(d.fund      != null) S.fund      = parseFloat(d.fund);
    if(d.debt      != null) S.debt      = parseFloat(d.debt);
    if(d.level     != null) S.level     = parseInt(d.level,10);
    if(d.chapter   != null) S.chapter   = parseInt(d.chapter,10);
    if(d.city_ev_idx != null) S.cityEvIdx = parseInt(d.city_ev_idx,10);
    if(d.current_event_id != null && d.current_event_id !== '') S.currentEventId = d.current_event_id;
    else if(d.currentEventId != null) S.currentEventId = d.currentEventId;
    else S.currentEventId = null;
    S.nextEventId = null;
    if(d.total_tax_paid != null) S.totalTaxPaid = parseFloat(d.total_tax_paid);
    if(d.game_completed != null) S.gameCompleted = !!parseInt(d.game_completed,10);
    if(d.badges){
      const all=String(d.badges).split(',').filter(Boolean);
      S.badges = new Set(all);
      S.flags  = new Set(all);
    } else {
      S.badges = new Set();
      S.flags  = new Set();
    }
    if(d.resources && typeof d.resources==='object' && Object.keys(d.resources).length){
      S.resources={...d.resources};
    } else if(S.role && ROLES[S.role]) {
      S.resources={...ROLES[S.role].resources};
    } else {
      S.resources={};
    }
    // Visited cities: prefer saved list, else reconstruct from chapter
    if(d.visited_cities){
      const ids=String(d.visited_cities).split(',').map(s=>s.trim()).filter(Boolean);
      S.visitedCities = new Set(ids.length ? ids : ['livingstone']);
    } else {
      const city=CITIES[Math.min(S.chapter||0, CITIES.length-1)];
      S.visitedCities = new Set(city ? [city.id] : ['livingstone']);
      if(S.chapter>0){
        for(let i=0;i<=S.chapter && i<CITIES.length;i++) S.visitedCities.add(CITIES[i].id);
      }
    }
  }

  /** Full fresh journey as a given role */
  function startNewJourney(roleKey){
    const roleData = ROLES[roleKey];
    if(!roleData) return false;
    S.role           = roleKey;
    S.kwacha         = roleData.startKwacha;
    S.resources      = {...roleData.resources};
    S.wellbeing      = 100;
    S.fund           = 50;
    S.debt           = 0;
    S.level          = 1;
    S.chapter        = 0;
    S.cityEvIdx      = 0;
    S.currentEventId = null;
    S.nextEventId    = null;
    S.badges         = new Set();
    S.flags          = new Set();
    S.visitedCities  = new Set(['livingstone']);
    S.citiesCompleted= 0;
    S.totalTaxPaid   = 0;
    S.gameCompleted  = false;
    S.log            = [];
    S._choiceMap     = {};
    S.log.push({ text: `${playerName()} started as ${roleData.label}. Good luck.`, type: 'g' });
    return true;
  }

  function initSetup(opts){
    const isGuest = !!(opts && opts.guest) || !DB.getPlayerId();
    let selectedSector = null;
    let selectedRole   = null;

    const sectorGrid  = $('sector-grid');
    const roleGrid    = $('role-grid');
    const stepSector  = $('step-sector');
    const stepRole    = $('step-role');
    const stepRoleLbl = $('step-role-label');
    const descPanel   = $('role-desc-panel');
    const nameField   = $('setup-name-field');
    const nameInput   = $('setup-username');
    const welcomeEl   = $('setup-welcome');

    // Username only for guests; logged-in players already have one
    if(nameField){
      if(isGuest){
        nameField.style.display = '';
        if(nameInput && !nameInput.value && S.username) nameInput.value = S.username;
      } else {
        nameField.style.display = 'none';
        if(welcomeEl){
          welcomeEl.style.display = '';
          welcomeEl.textContent = S.username
            ? `Signed in as ${S.username} — choose your role to begin.`
            : 'Choose your role to begin.';
        }
      }
    }
    if(welcomeEl && isGuest) welcomeEl.style.display = 'none';

    // Reset steps each time setup opens
    if(stepSector) stepSector.classList.remove('setup-step-hidden');
    if(stepRole) stepRole.classList.add('setup-step-hidden');
    if(descPanel) descPanel.innerHTML = `<div class="rdesc-placeholder">← Select a sector to get started</div>`;

    // Build sector cards
    sectorGrid.innerHTML = SECTORS.map(s => `
      <div class="sector-card" data-sector="${s.key}" id="sc-${s.key}">
        <div class="sector-icon">${s.icon}</div>
        <div class="sector-info">
          <div class="sector-name">${s.name}</div>
          <div class="sector-count">${s.roles.length} role${s.roles.length!==1?'s':''}</div>
        </div>
      </div>`).join('');

    sectorGrid.querySelectorAll('.sector-card').forEach(card => {
      card.addEventListener('click', () => {
        const sec = SECTORS.find(s => s.key === card.dataset.sector);
        if(!sec) return;
        selectedSector = sec;
        selectedRole   = null;

        stepSector.classList.add('setup-step-hidden');
        stepRole.classList.remove('setup-step-hidden');
        stepRoleLbl.textContent = `Step 2 — ${sec.name} roles`;

        roleGrid.innerHTML = sec.roles.map(rk => {
          const r = ROLES[rk];
          return `<div class="role-card" data-role="${rk}" id="rc-${rk}">
            <div class="role-card-emoji">${r.emoji}</div>
            <div class="role-card-name">${r.label}</div>
          </div>`;
        }).join('');

        roleGrid.querySelectorAll('.role-card').forEach(rc => {
          rc.addEventListener('click', () => {
            roleGrid.querySelectorAll('.role-card').forEach(x => x.classList.remove('active'));
            rc.classList.add('active');
            selectedRole = rc.dataset.role;
            renderDesc(selectedRole);
          });
        });

        descPanel.innerHTML = `<div class="rdesc-placeholder">← Choose a role in ${sec.name} to see tax duties</div>`;
      });
    });

    $('sector-back-btn').onclick = () => {
      stepRole.classList.add('setup-step-hidden');
      stepSector.classList.remove('setup-step-hidden');
      selectedRole   = null;
      selectedSector = null;
      descPanel.innerHTML = `<div class="rdesc-placeholder">← Select a sector to get started</div>`;
    };

    function renderDesc(key){
      const role = ROLES[key];
      if(!role) return;
      const resHTML = Object.entries(role.resources).map(([rk,rv]) =>
        `<span class="rdesc-chip">${role.resLabels[rk]}: <strong>${rv}</strong></span>`
      ).join('');
      descPanel.innerHTML = `
        <div class="rdesc-header">
          <div class="rdesc-emoji">${role.emoji}</div>
          <div>
            <div class="rdesc-name">${role.label}</div>
            <div class="rdesc-kwacha">Playing as <strong style="color:var(--zra-navy)">${playerName()}</strong> · Starting capital <span>K${role.startKwacha.toLocaleString()}</span></div>
            ${role.campaign?`<div class="rdesc-kwacha" style="margin-top:2px">Campaign: <strong style="color:var(--zra-navy)">${role.campaign}</strong></div>`:''}
          </div>
        </div>
        <div class="rdesc-body">${role.desc}</div>
        <div class="rdesc-resp-title">Tax &amp; compliance duties</div>
        <ul class="rdesc-resp">
          ${role.responsibilities.map(r=>`<li>${r}</li>`).join('')}
        </ul>
        <div class="rdesc-resp-title">Starting resources</div>
        <div class="rdesc-chips">${resHTML}</div>
      `;
    }

    if(nameInput){
      nameInput.onanimationend = () => nameInput.classList.remove('shake');
    }

    $('setup-start-btn').onclick = () => {
      // Guest must enter a display name
      if(isGuest){
        const username = (nameInput && nameInput.value.trim()) || '';
        if(!username){
          if(nameInput){ nameInput.classList.add('shake'); nameInput.focus(); }
          return;
        }
        S.username = username;
      } else if(!S.username){
        // Should not happen — fall back to guest field if present
        const username = (nameInput && nameInput.value.trim()) || 'Traveller';
        S.username = username;
      }

      if(!selectedRole || !ROLES[selectedRole]){
        if(stepRole.classList.contains('setup-step-hidden')){
          stepSector.style.outline='2px solid var(--red)';
          setTimeout(()=>stepSector.style.outline='',800);
        } else {
          roleGrid.style.outline='2px solid var(--red)';
          setTimeout(()=>roleGrid.style.outline='',800);
        }
        return;
      }

      // Always start a fresh journey as the role they just picked
      startNewJourney(selectedRole);

      const me=S.leaderboard.find(r=>r.me);
      if(me) me.name = S.username;

      // Persist role for logged-in players immediately
      if(DB.getPlayerId()) DB.saveState(S);

      Sound.startGame();
      showScreen('map');
      initMap();
      refreshMapUI();
    };
  }

  let mapInited=false;
  let gameInited=false;

  function initMap(){
    if(!mapInited){
      const mapCanvas=$('map-canvas');
      mapCanvas.width=window.innerWidth;
      mapCanvas.height=window.innerHeight-144;
      const ctrl=MapRenderer.init(
        'map-canvas',
        ()=>S.chapter,
        ()=>S.fund,
        ()=>S.visitedCities
      );
      S.mapCtrl=ctrl;
      $('map-enter-btn').onclick=()=>{
        Sound.travel();
        showScreen('game');
        initGameScreen();
      };
      const shopBtn=$('hud-shop-btn');
      if(shopBtn) shopBtn.onclick=()=>{ Sound.click(); openMarket(); };
      mapInited=true;
    }
    setTimeout(()=>{window.dispatchEvent(new Event('resize'));},100);
    refreshMapUI();
  }

  function refreshMapUI(){
    const city=CITIES[Math.min(S.chapter,CITIES.length-1)];
    if(!city) return;
    setRoleBadge();
    $('map-city-name').textContent=city.name;
    const arrive=personalize(city.arrival[S.role]||city.arrival['FARMER']);
    $('map-city-desc').textContent=arrive;
    const f=S.fund;
    const stateKey=f>=75?'THRIVING':f>=45?'STABLE':f>=25?'STRUGGLING':'FAILING';
    const stateCol=f>=75?'var(--green)':f>=45?'var(--yellow)':f>=25?'var(--orange)':'var(--red)';
    const left=CITIES.length-S.visitedCities.size;
    const destHint=left>0
      ? `${left} destination${left===1?'':'s'} still hidden on the map`
      : 'Every place on your trail has been revealed';
    $('map-city-state').innerHTML=`Country state: <span style="color:${stateCol}">${stateKey}</span> · ${destHint}`;
    const nice=city.name.charAt(0)+city.name.slice(1).toLowerCase();
    $('map-enter-btn').textContent=`${playerName()} — enter ${nice} →`;
  }

  /** Pick next unvisited city from choices/flags — never revealed until arrival */
  function pickNextCity(){
    const unvisited=CITIES.map((c,i)=>({c,i})).filter(x=>!S.visitedCities.has(x.c.id));
    if(!unvisited.length) return null;

    let best=unvisited[0], bestScore=-1e9;
    unvisited.forEach(({c,i})=>{
      let score=Math.random()*18;
      // Compliance pulls toward capital / industrial centres
      if(hasFlag('HAS_TPIN')||hasFlag('FILES_TAX')||hasFlag('TAX_CLEARANCE')){
        if(c.id==='lusaka'||c.id==='ndola') score+=22;
      }
      // Informal / cash paths drift toward border & factory towns
      if(hasFlag('INFORMAL_FARMER')||hasFlag('CASH_PAY')||hasFlag('CASH_GIGS')||hasFlag('NON_FILER')){
        if(c.id==='chipata'||c.id==='kafue') score+=20;
      }
      if(hasFlag('FORMAL_JOB')||hasFlag('FAIR_EMPLOYER')){
        if(c.id==='ndola'||c.id==='kafue') score+=14;
      }
      if(hasFlag('EXPORTER')&&c.id==='chipata') score+=16;
      if(hasFlag('MINE_SUPPLIER')&&c.id==='ndola') score+=12;
      if(S.fund>=58&&c.id==='lusaka') score+=15;
      if(S.fund<42&&(c.id==='chipata'||c.id==='kafue')) score+=10;
      // Mild preference to not jump to capital too early
      if(c.id==='lusaka'&&S.visitedCities.size<2) score-=8;
      if(score>bestScore){ bestScore=score; best={c,i}; }
    });
    return best.i;
  }

  function initGameScreen(){
    if(!S.role || !ROLES[S.role]){
      // Safety: never enter scenarios without a valid role
      showScreen('setup');
      initSetup({ guest: !DB.getPlayerId() });
      return;
    }
    if(!gameInited){
      WorldRenderer.init('world-canvas',()=>S.fund);
      setRoleBadge();

      // Drawer toggle
      const drawer   = $('game-right');
      const backdrop = $('info-backdrop');
      const toggle   = $('hud-info-toggle');

      function openDrawer(){
        drawer.classList.add('open');
        backdrop.classList.add('open');
        toggle.classList.add('open');
        toggle.title = 'Close info panel';
      }
      function closeDrawer(){
        drawer.classList.remove('open');
        backdrop.classList.remove('open');
        toggle.classList.remove('open');
        toggle.title = 'Open info panel';
      }
      toggle.addEventListener('click', ()=>{
        drawer.classList.contains('open') ? closeDrawer() : openDrawer();
      });
      backdrop.addEventListener('click', closeDrawer);
      $('drawer-close-btn').addEventListener('click', closeDrawer);

      const shopHud=$('hud-shop-btn');
      if(shopHud) shopHud.onclick=()=>{Sound.click();openMarket();};
      const shopDrawer=$('drawer-shop-btn');
      if(shopDrawer) shopDrawer.onclick=()=>{Sound.click();openMarket();};

      gameInited=true;
    }
    try {
      updateHUD();
      updateRight();
      syncWorldTag();
      showEvent();
      Sound.cityArrive();
    } catch (err) {
      console.error('initGameScreen', err);
      const panel=$('action-panel');
      if(panel) panel.innerHTML=`<div class="ev-card"><div class="ev-title">Something went wrong</div>
        <div class="ev-body">Reload the page and try again.</div></div>`;
    }
  }

  function syncWorldTag(){
    const city=CITIES[Math.min(S.chapter,CITIES.length-1)];
    if(!city) return;
    $('world-city-tag').textContent=city.icon+' '+city.name;
    const top=$('game-top-city');
    if(top) top.textContent='Now in '+city.name;
  }

  function hasFlag(flag){
    return S.flags.has(flag) || S.badges.has(flag);
  }

  /** Root (non-branch) events for this role/city, filtered by path flags */
  function getCityRootEvents(){
    if(!S.role) return [];
    return ALL_EVENTS.filter(e=>{
      if(e.chapter!==S.chapter) return false;
      if(e.role && e.role!==S.role) return false;
      if(e.branchOnly) return false;
      if(e.requireFlag && !hasFlag(e.requireFlag)) return false;
      if(e.excludeFlag && hasFlag(e.excludeFlag)) return false;
      return true;
    });
  }

  function choiceVisible(c){
    if(c.requireFlag && !hasFlag(c.requireFlag)) return false;
    if(c.excludeFlag && hasFlag(c.excludeFlag)) return false;
    if(c.requireBadge && !S.badges.has(c.requireBadge)) return false;
    if(c.minKwacha!=null && S.kwacha<c.minKwacha) return false;
    // Inventory gates — market purchases unlock stronger options
    if(c.requireRes){
      for(const [k,need] of Object.entries(c.requireRes)){
        if((S.resources[k]||0)<need) return false;
      }
    }
    return true;
  }

  function getCurrentEvent(){
    if (S.currentEventId) {
      const ev = ALL_EVENTS.find(e => e.id === S.currentEventId);
      if (ev) return ev;
    }
    const cityEvs=getCityRootEvents();
    if(!cityEvs.length) return null;
    return cityEvs[Math.min(S.cityEvIdx, cityEvs.length-1)];
  }

  function shuffleInPlace(arr){
    for(let i=arr.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [arr[i],arr[j]]=[arr[j],arr[i]];
    }
    return arr;
  }

  function showEvent(){
    S.phase='event';
    const panel=$('action-panel');
    if(!panel) return;

    const ev=getCurrentEvent();
    if(!ev){
      // No event for this slot — move on without infinite recursion
      if(S._skipGuard>20){
        panel.innerHTML=`<div class="ev-card"><div class="ev-body">No more scenarios here. Head to the map to continue.</div>
          <button class="continue-btn" id="force-map" style="margin-top:12px">View map →</button></div>`;
        const b=$('force-map'); if(b) b.onclick=()=>{showScreen('map');refreshMapUI();};
        return;
      }
      S._skipGuard=(S._skipGuard||0)+1;
      advanceEvent();
      return;
    }
    S._skipGuard=0;

    const city=CITIES[S.chapter]||CITIES[0];
    let choices=ev.choices.filter(choiceVisible);
    if(!choices.length) choices=[...ev.choices];
    // Shuffle so "correct" is never predictably first/last
    choices=shuffleInPlace([...choices]);
    S._choiceMap={};
    const labeled=choices.map((c,i)=>{
      const letter=String.fromCharCode(65+i);
      S._choiceMap[letter]=c;
      return {letter, c};
    });

    const who=playerName();
    const arrival=personalize(city.arrival[S.role]||city.arrival.FARMER);
    panel.innerHTML=`
      <div class="ch-banner">
        <div class="ch-icon">${city.icon}</div>
        <div class="ch-meta">
          <div class="ch-city">${who} · ${city.name} — ${city.economy}</div>
          <div class="ch-why">${arrival}</div>
        </div>
      </div>
      <div class="ev-card">
        <div class="ev-hdr">
          <div class="ev-icon">${ev.icon}</div>
          <div class="ev-title">${personalize(ev.title)}</div>
        </div>
        <div class="ev-body">${personalize(ev.body)}</div>
      </div>
      <div class="choices">
        ${labeled.map(({letter,c})=>`
          <button class="choice-btn" data-key="${letter}">
            <span class="c-key">${letter}</span>
            <span class="c-txt">${personalize(c.text)}</span>
          </button>`).join('')}
      </div>
      <div class="market-inline">
        <button type="button" class="map-btn" id="open-market-btn">🛒 ${who}'s market — buy stock to unlock stronger options</button>
      </div>`;
    panel.querySelectorAll('.choice-btn').forEach(btn=>{
      btn.addEventListener('click',()=>{Sound.click();handleChoice(btn.dataset.key);});
    });
    const mbtn=$('open-market-btn');
    if(mbtn) mbtn.onclick=()=>{Sound.click();openMarket();};
  }

  function handleChoice(key){
    const ev=getCurrentEvent();
    const ch=S._choiceMap[key] || (ev && ev.choices.find(c=>c.key===key));
    if(!ch) return;
    const o=ch.out;

    const prevFund=S.fund;
    S.kwacha    =cl(S.kwacha+(o.kwacha||0),    0,999999);
    S.wellbeing =cl(S.wellbeing+(o.wellbeing||0),0,100);
    S.fund      =cl(S.fund+(o.fund||0),         0,100);
    S.debt      =cl(S.debt+(o.debt||0),         0,999999);
    S.level     =Math.max(1,Math.ceil(S.chapter*2+S.cityEvIdx+1));

    // Track total tax paid (negative kwacha on a tax-related good choice)
    if(o.good && (o.kwacha||0)<0) S.totalTaxPaid=cl(S.totalTaxPaid+Math.abs(o.kwacha),0,9999999);

    const prevBadges=S.badges.size;
    if(ch.badge){
      S.badges.add(ch.badge);
      S.flags.add(ch.badge);
    }
    if(ch.flag) S.flags.add(ch.flag);
    if(ch.flags) ch.flags.forEach(f=>S.flags.add(f));

    if(ch.resource){
      Object.entries(ch.resource).forEach(([k,v])=>{
        if(typeof S.resources[k]==='undefined') S.resources[k]=0;
        S.resources[k]=cl(S.resources[k]+v,0,999);
      });
    }

    if(ch.nextEventId) S.nextEventId = ch.nextEventId;
    else S.nextEventId = null;

    if(ch.message) {
      setTimeout(() => showMessage({
        sender: personalize(ch.message.sender||'Message'),
        text: personalize(ch.message.text||''),
      }), 500);
    }
    
    if (ch.trade) {
      setTimeout(() => showTrade(ch.trade), 800);
    }

    if(o.good) Sound.choiceGood(); else Sound.choiceBad();
    if(S.badges.size>prevBadges) setTimeout(()=>Sound.badge(),400);

    const kwLabel=o.kwacha<0?'paid':'earned';
    addLog(`[${personalize(ev.title).slice(0,12)}] ${playerName()}: ${o.good?'✓':'✗'} K${Math.abs(o.kwacha||0)} ${kwLabel}`,o.good?'g':'b');
    updateHUD(); updateRight();
    showResult(ch,prevFund);

    // ── DB: log event choice ──
    const city=CITIES[S.chapter];
    DB.logEvent(S, ev, ch, city?city.name:'');
    // Autosave after every choice so login can resume mid-city
    if(DB.getPlayerId()) DB.saveState(S);

    if(S.wellbeing<=0||S.fund<=0) setTimeout(showEnding,2200);
  }

  function showResult(ch,prevFund){
    S.phase='result';
    const o=ch.out;
    const fundDelta=S.fund-prevFund;

    const services=[
      {icon:'🏥',name:'Healthcare',key:'hospitals'},
      {icon:'🛣️',name:'Roads',key:'roads'},
      {icon:'🏫',name:'Schools',key:'schools'},
      {icon:'💧',name:'Water',key:'water'},
    ];

    const csqRows=services.map(svc=>{
      const funded=S.services[svc.key];
      const pct=funded?Math.min(100,S.fund*1.2):Math.max(0,S.fund*0.8);
      const col=funded?'#3fb950':S.fund>25?'#f0883e':'#ff7b72';
      const funded_str=funded?'FUNDED':'UNDERFUNDED';
      return `
        <div class="csq-row">
          <div class="csq-icon">${svc.icon}</div>
          <div class="csq-bar-wrap">
            <div class="csq-lbl">${svc.name} — <span style="color:${col};font-size:8px">${funded_str}</span></div>
            <div class="csq-bar"><div class="csq-fill" style="width:${Math.round(pct)}%;background:${col}"></div></div>
          </div>
          <div class="csq-delta ${fundDelta>=0?'pos':'neg'}">${fundDelta>=0?'+':''}${Math.round(fundDelta)}%</div>
        </div>`;
    }).join('');

    const city=CITIES[S.chapter];
    const prosText=S.fund>=45?city.prosperity.high:city.prosperity.low;

    $('action-panel').innerHTML=`
      <div class="result-box${o.good?'':' bad'}">
        <div class="result-txt${o.good?'':' bad'}">${personalize(ch.result)}</div>
      </div>
      <div class="consequence-panel">
        <div class="csq-title">${playerName()} — national impact of this choice</div>
        ${csqRows}
        <div style="font-size:10px;color:var(--muted);margin-top:10px;line-height:1.7;border-top:1px solid var(--b1);padding-top:8px">
          ${personalize(prosText)}
        </div>
      </div>
      <div class="zra-strip">
        <div class="zra-sq"></div>
        <div class="zra-txt"><strong>Tax fact</strong>${personalize(ch.fact||'')}</div>
      </div>
      <div class="continue-row">
        <button class="map-btn" id="go-map">← View map</button>
        <button class="map-btn" id="result-shop-btn">🛒 Market</button>
        <button class="continue-btn" id="cont-btn">Continue <span class="arr">→</span></button>
      </div>`;

    $('go-map').onclick=()=>{Sound.click();showScreen('map');refreshMapUI();};
    const rshop=$('result-shop-btn');
    if(rshop) rshop.onclick=()=>{Sound.click();openMarket();};
    $('cont-btn').onclick=()=>{Sound.click();advanceEvent();};
  }

  function advanceEvent(){
    if (S.nextEventId) {
      S.currentEventId = S.nextEventId;
      S.nextEventId = null;
      syncWorldTag();
      showEvent();
      return;
    }

    // Finished a root or the end of a branch chain → advance to the next root event
    S.cityEvIdx++;
    S.currentEventId = null;
    const cityEvs=getCityRootEvents();
    if(S.cityEvIdx>=cityEvs.length){
      // City complete — pick a hidden next destination (or end the trail)
      S.citiesCompleted=(S.citiesCompleted||0)+1;
      const nextIdx=pickNextCity();
      if(nextIdx==null){
        showEnding(); return;
      }
      S.chapter=nextIdx;
      S.cityEvIdx=0;
      S.currentEventId=null;
      S.visitedCities.add(CITIES[nextIdx].id);
      if(S.mapCtrl) S.mapCtrl.setPos(S.chapter);
      DB.saveState(S);
      Sound.travel();
      showScreen('map');
      refreshMapUI();
      // Arrival fanfare once the unknown place is revealed
      setTimeout(()=>Sound.cityArrive(), 400);
    } else {
      syncWorldTag();
      showEvent();
    }
  }

  function showMessage(msg) {
    if(!msg) return;
    msg = { sender: personalize(msg.sender||'Message'), text: personalize(msg.text||'') };
    const overlay = document.createElement('div');
    overlay.className = 'message-overlay';
    overlay.innerHTML = `
      <div class="msg-box">
        <div class="msg-hdr">📩 Official communication</div>
        <div class="msg-body">${msg.text}</div>
        <div class="msg-sender">— ${msg.sender}</div>
        <button class="msg-close">Acknowledge</button>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('.msg-close').onclick = () => {
      Sound.click();
      overlay.remove();
    };
    Sound.badge(); // reuse badge sound for message
  }

  function showTrade(tradeInfo) {
    renderMarket(tradeInfo.items, personalize(tradeInfo.desc || `${playerName()}'s marketplace`));
  }

  function openMarket(){
    const catalog=(typeof MARKET_CATALOG!=='undefined' && MARKET_CATALOG[S.role])
      ? MARKET_CATALOG[S.role]
      : [];
    if(!catalog.length){
      showMessage({sender:'Market', text:`${playerName()}, no traders are set up for your role yet.`});
      return;
    }
    const r=ROLES[S.role];
    renderMarket(catalog, `${playerName()} · ${r.label} supply market`);
  }

  function renderMarket(items, title){
    const overlay = $('trade-overlay');
    const body = $('trade-body');
    const hdr = overlay.querySelector('.msg-hdr');
    if(hdr) hdr.textContent = '🛒 '+title;
    let html = `<div class="market-bal">Your balance: <strong>K${S.kwacha.toLocaleString()}</strong></div>`;

    items.forEach((item, idx) => {
      const canAfford = S.kwacha >= item.cost;
      const gains = item.resource
        ? Object.entries(item.resource).map(([k,v])=>{
            const label=(ROLES[S.role]&&ROLES[S.role].resLabels[k])||k;
            return `${v>=0?'+':''}${v} ${label}`;
          }).join(', ')
        : '';
      html += `
        <div class="market-row">
          <div>
            <div class="market-name">${item.name}</div>
            <div class="market-note">${item.taxNote || ''}</div>
            ${gains?`<div class="market-gain">${gains}</div>`:''}
          </div>
          <button class="market-buy-btn" id="trade-btn-${idx}" ${!canAfford ? 'disabled' : ''}>
            Buy · K${item.cost}
          </button>
        </div>`;
    });
    body.innerHTML = html;

    items.forEach((item, idx) => {
      const btn = $(`trade-btn-${idx}`);
      if(!btn) return;
      btn.onclick = () => {
        if (S.kwacha < item.cost) return;
        S.kwacha -= item.cost;
        if (item.resource) {
          Object.entries(item.resource).forEach(([k,v])=>{
            if(typeof S.resources[k]==='undefined') S.resources[k]=0;
            S.resources[k]=cl(S.resources[k]+v,0,999);
            // ensure role label exists for new keys
            if(ROLES[S.role] && !ROLES[S.role].resLabels[k]){
              ROLES[S.role].resLabels[k]=k;
            }
          });
        }
        if (item.fund) S.fund = cl(S.fund + item.fund, 0, 100);
        if (item.wellbeing) S.wellbeing = cl(S.wellbeing + item.wellbeing, 0, 100);
        if (item.taxPaid) S.totalTaxPaid += item.taxPaid;
        if (item.flag) S.flags.add(item.flag);
        if (item.badge) S.badges.add(item.badge);
        if (Sound.buy) Sound.buy(); else Sound.click();
        addLog(`[Market] ${playerName()} bought ${item.name}`, 'g');
        updateHUD();
        updateRight();
        // refresh list with new balances
        renderMarket(items, title);
      };
    });

    overlay.style.display = 'flex';
    $('trade-close-btn').onclick = () => {
      Sound.click();
      overlay.style.display = 'none';
    };
  }

  function showEnding(){
    const trailDone = S.visitedCities.size >= CITIES.length;
    S.gameCompleted = (S.wellbeing>0 && S.fund>0 && trailDone);
    // ── DB: final save ──
    DB.saveState(S);
    showScreen('end');
    const f=S.fund;
    const stateKey=f>=75?'THRIVING':f>=45?'STABLE':f>=25?'STRUGGLING':'FAILING';
    const stateCol=f>=75?'var(--green)':f>=45?'var(--yellow)':f>=25?'var(--orange)':'var(--red)';
    const won=S.gameCompleted;

    const name=playerName();
    $('end-title').textContent=won
      ?`${name.toUpperCase()} COMPLETED THE TAX TRAIL`
      :(S.wellbeing<=0?`${name.toUpperCase()} — WELLBEING COLLAPSED`:`${name.toUpperCase()} — ZAMBIA COLLAPSED`);
    $('end-title').style.color=won?'var(--yellow)':'var(--red)';

    const verdicts={
      THRIVING:`${name}, your compliance built a thriving nation. Tax revenue funded hospitals that saved lives, roads that connected farmers to markets, and schools that educated the next generation. This is what taxes do.`,
      STABLE:`${name}, Zambia is stable. Services function but are stretched. With higher compliance the country could have done more — built the hospital wing that needed building, paved the road that washed away.`,
      STRUGGLING:`${name}, public services are failing. The hospital ran out of medicine twice this year. Three schools closed for lack of funding. Roads have washed away and not been repaired. Your choices contributed to this.`,
      FAILING:`${name}, Zambia has collapsed. The health system has no supplies. Roads are impassable. Schools are closed. This is not a natural disaster — it is the result of tax evasion, corruption, and non-compliance across the journey.`,
    };
    $('end-verdict').innerHTML=`<strong>${name.toUpperCase()}'S JOURNEY — ZAMBIA IS ${stateKey}.</strong><br><br>${verdicts[stateKey]}`;

    setTimeout(()=>won?Sound.victory():Sound.gameOver(),300);

    const ec=$('end-bg');const ectx=ec.getContext('2d');
    let ef=0;
    function resizeEnd(){ec.width=ec.parentElement.clientWidth;ec.height=ec.parentElement.clientHeight;}
    resizeEnd();window.addEventListener('resize',resizeEnd);
    const pal={THRIVING:{sky:'#d4e8f0',build:'#003366',win:'#d4a017'},STABLE:{sky:'#e0eaf2',build:'#004a8c',win:'#d4a017'},STRUGGLING:{sky:'#e8e0d0',build:'#5a4a30',win:'#c9a227'},FAILING:{sky:'#e8d8d8',build:'#6a3030',win:'#e07070'}}[stateKey];
    function drawEnd(){
      ef++;
      const W=ec.width,H=ec.height;
      ectx.fillStyle=pal.sky;ectx.fillRect(0,0,W,H);
      [50,120,80,160,100,60,140,90].forEach((bh,i)=>{
        const bx=i*120+40;
        ectx.fillStyle=pal.build;ectx.fillRect(bx,H-bh-20,50,bh);
        for(let r=8;r<bh-8;r+=9) for(let c=8;c<40;c+=12){
          const lit=stateKey==='FAILING'?false:Math.sin(ef*0.02+i+r)>(stateKey==='STRUGGLING'?0.5:0);
          ectx.fillStyle=lit?pal.win:'#002244';ectx.fillRect(bx+c,H-bh-20+r,7,6);
        }
      });
      ectx.fillStyle='#003366';ectx.fillRect(0,H-20,W,20);
      requestAnimationFrame(drawEnd);
    }
    drawEnd();
  }

  function init(){
    showScreen('title');
    initTitle();
  }

  return {init};
})();

window.addEventListener('DOMContentLoaded',()=>Game.init());
