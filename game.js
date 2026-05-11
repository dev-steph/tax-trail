// game.js

const ROLES = {
  FARMER: {
    emoji:'🌾', label:'Farmer', startKwacha:3000,
    resources:{ fertiliser:5, harvest:0, tractor:0 },
    resLabels:{ fertiliser:'🌱 Fertiliser', harvest:'🌾 Harvest', tractor:'🚜 Tractor' },
    desc:'You work the land, growing food for Zambia. Navigate agricultural tax, subsidies, and compliance to build a prosperous farm.',
    responsibilities:['Grow and sell crops at district markets','Declare agricultural income above K6,000','Register for FISP subsidies','Pay PAYE for farm workers','Comply with cooperative regulations'],
  },
  WORKER: {
    emoji:'👷', label:'Worker', startKwacha:2000,
    resources:{ payslips:3, pensionPoints:0, overtime:0 },
    resLabels:{ payslips:'📄 Payslips', pensionPoints:'💰 Pension Pts', overtime:'⏰ Overtime' },
    desc:'You earn a salary in the formal economy. Understand PAYE, NAPSA, and your rights as a taxpaying employee.',
    responsibilities:['Earn a PAYE salary and verify deductions','Contribute to NAPSA pension fund','File annual return if applicable','Report workplace tax violations','Access NHIMA health insurance'],
  },
  ENTREPRENEUR: {
    emoji:'💼', label:'Entrepreneur', startKwacha:5000,
    resources:{ inventory:10, contracts:0, businessRep:50 },
    resLabels:{ inventory:'📦 Inventory', contracts:'📋 Contracts', businessRep:'⭐ Reputation' },
    desc:'You run your own business. Face VAT, company tax, transfer pricing, and the rewards of full compliance.',
    responsibilities:['Operate a registered business','Charge and remit VAT above K800k turnover','File company income tax returns','Pay PAYE on employees','Comply with ZRA Large Taxpayer Office'],
  },
  SHOPKEEPER: {
    emoji:'🏪', label:'Shopkeeper', startKwacha:4000,
    resources:{ stock:20, shelfCapacity:5, dailySales:0 },
    resLabels:{ stock:'📦 Stock', shelfCapacity:'🗄️ Shelf Cap.', dailySales:'💵 Daily Sales' },
    desc:'You run a retail shop, buying wholesale and selling to the public. Manage VAT, commercial rent, and inventory tax carefully.',
    responsibilities:['Buy wholesale goods from Farmers and Miners','Manage storefront inventory and shelf displays','Set retail prices and run promotional sales','Handle customer transactions and prevent theft','Pay Commercial Rent, VAT, and Income Tax'],
  },
  DOCTOR: {
    emoji:'🩺', label:'Doctor', startKwacha:6000,
    resources:{ medicalSupplies:10, patientQueue:5, clinicRep:50 },
    resLabels:{ medicalSupplies:'💊 Med. Supplies', patientQueue:'🏥 Patient Queue', clinicRep:'⭐ Clinic Rep.' },
    desc:'You run a private clinic. Pay medical licence fees, income tax, and manage staff PAYE while keeping your clinic well-supplied.',
    responsibilities:['Purchase medical supplies and diagnostic tools','Diagnose and treat patient illnesses','Manage clinic staff and patient appointments','Conduct medical research to improve treatments','Pay Medical Licence fees and Income Tax'],
  },
  LAWYER: {
    emoji:'⚖️', label:'Lawyer', startKwacha:5500,
    resources:{ caseFiles:3, winRecord:0, prestige:40 },
    resLabels:{ caseFiles:'📁 Case Files', winRecord:'🏅 Win Record', prestige:'⭐ Prestige' },
    desc:'You practise law in Zambia. Navigate Bar Association fees, income tax on retainers, and the tax implications of client work.',
    responsibilities:['Consult with clients and build legal cases','Represent clients in court or during negotiations','Draft contracts and legal documents','Pay Bar Association fees and Income Tax','Manage client retainer accounts'],
  },
  ENGINEER: {
    emoji:'⚡', label:'Electrical Engineer', startKwacha:4000,
    resources:{ toolboxLevel:1, componentStock:10, licenseGrade:1 },
    resLabels:{ toolboxLevel:'🧰 Toolbox', componentStock:'🔌 Components', licenseGrade:'📜 Lic. Grade' },
    desc:'You design and maintain electrical systems. Pay certification renewals, income tax, and comply with safety audit regulations.',
    responsibilities:['Buy testing meters, wiring, and components','Design and maintain power grids or circuits','Repair electrical faults for industrial clients','Manage power consumption and safety audits','Pay Certification renewals and Income Tax'],
  },
  ARCHITECT: {
    emoji:'📐', label:'Architect', startKwacha:5000,
    resources:{ blueprints:3, projects:0, clientRep:40 },
    resLabels:{ blueprints:'📐 Blueprints', projects:'🏗️ Projects', clientRep:'⭐ Client Rep.' },
    desc:'You design buildings and oversee construction. Navigate professional indemnity insurance, income tax, and building code compliance.',
    responsibilities:['Design blueprints for residential and commercial buildings','Consult with clients and oversee construction','Ensure structural safety and building code compliance','Pay Professional Indemnity Insurance and Income Tax'],
  },
  DEVELOPER: {
    emoji:'💻', label:'Software Developer', startKwacha:3000,
    resources:{ workstation:1, codebase:20, appRating:0 },
    resLabels:{ workstation:'🖥️ Workstation', codebase:'💾 Codebase', appRating:'⭐ App Rating' },
    desc:'You write software and launch digital products. Understand income tax on freelance work, VAT on digital services, and cybersecurity obligations.',
    responsibilities:['Upgrade computer hardware and server hosting','Write code and debug software applications','Launch digital products or take on freelance contracts','Maintain cybersecurity and patch software bugs','Pay Subscription fees and Income Tax'],
  },
  OFFICER: {
    emoji:'👮', label:'Police Officer', startKwacha:2500,
    resources:{ patrolVehicle:1, caseRecords:0, rank:1 },
    resLabels:{ patrolVehicle:'🚔 Patrol Vehicle', caseRecords:'📋 Case Records', rank:'🎖️ Rank' },
    desc:'You serve and protect as a public officer. Understand public sector PAYE, pension entitlements, and anti-corruption obligations.',
    responsibilities:['Patrol assigned areas and maintain law and order','Investigate crimes and gather evidence','Respond to emergencies and protect citizens','Enforce laws and issue fines or warnings','Pay Income Tax on salary'],
  },
  GUIDE: {
    emoji:'🧭', label:'Tour Guide', startKwacha:2800,
    resources:{ tourPackages:3, satisfaction:70, experience:1 },
    resLabels:{ tourPackages:'🗺️ Tour Packages', satisfaction:'😊 Satisfaction', experience:'🏅 Experience' },
    desc:'You lead tourists across Zambia\'s wonders. Pay Tourism Licence fees, income tax, and contribute to the national parks levy.',
    responsibilities:['Organise and lead tours for visitors','Provide historical and cultural information','Manage bookings and travel itineraries','Ensure tourist safety and satisfaction','Pay Tourism Licence fees and Income Tax'],
  },
  JOURNALIST: {
    emoji:'📰', label:'Journalist', startKwacha:2500,
    resources:{ storyLeads:5, articles:0, pressPass:1 },
    resLabels:{ storyLeads:'📝 Story Leads', articles:'📰 Articles', pressPass:'🎫 Press Pass' },
    desc:'You investigate and report on Zambia\'s stories. Navigate income tax on freelance earnings and Press Association fees.',
    responsibilities:['Research and investigate stories across politics, crime, and business','Write and publish articles, reports, and feature pieces','Interview sources and attend press events','Manage subscriptions or advertising revenue','Pay Press Association fees and Income Tax'],
  },
  NURSE: {
    emoji:'💉', label:'Nurse', startKwacha:2200,
    resources:{ medSupplies:8, wardCapacity:10, certification:1 },
    resLabels:{ medSupplies:'💊 Med. Supplies', wardCapacity:'🏥 Ward Capacity', certification:'📜 Certification' },
    desc:'You provide frontline healthcare. Understand PAYE on your salary, nursing registration fees, and NAPSA pension contributions.',
    responsibilities:['Administer medications and medical treatments','Monitor patient vitals and update medical records','Assist doctors during procedures','Manage ward supplies and sterile equipment','Pay Nursing Registration fees and Income Tax'],
  },
  ARTIST: {
    emoji:'🎨', label:'Artist', startKwacha:2000,
    resources:{ artSupplies:10, portfolio:2, commissions:0 },
    resLabels:{ artSupplies:'🖌️ Art Supplies', portfolio:'🖼️ Portfolio', commissions:'📋 Commissions' },
    desc:'You create and sell original artwork. Navigate income tax, capital gains tax on art sales, import duties on supplies, and gallery licensing.',
    responsibilities:['Purchase art supplies, canvases, and studio equipment','Create and sell original artwork, prints, and commissions','Exhibit work at galleries and art fairs','License artwork for commercial use','Pay Studio Rent and Income Tax on art sales'],
  },
  PHARMACIST: {
    emoji:'💊', label:'Pharmacist', startKwacha:4500,
    resources:{ drugInventory:15, prescriptions:5, pharmacyTier:1 },
    resLabels:{ drugInventory:'💊 Drug Inventory', prescriptions:'📋 Prescriptions', pharmacyTier:'🏥 Pharmacy Tier' },
    desc:'You run a pharmacy dispensing prescriptions and medicines. Pay Pharmaceutical Licence fees, VAT on sales, and income tax.',
    responsibilities:['Procure medicines, vaccines, and controlled substances','Dispense prescriptions and advise patients on medication use','Manage inventory expiry dates and stock rotation','Operate a retail pharmacy counter and process insurance claims','Pay Pharmaceutical Licence fees and Income Tax'],
  },
  PILOT: {
    emoji:'✈️', label:'Pilot', startKwacha:5000,
    resources:{ aircraft:100, flightHours:0, aviationLicense:1 },
    resLabels:{ aircraft:'✈️ Aircraft Cond.', flightHours:'⏱️ Flight Hours', aviationLicense:'📜 Av. Licence' },
    desc:'You transport passengers and cargo across Zambia and beyond. Pay aviation licensing fees, income tax, and comply with fuel excise regulations.',
    responsibilities:['Complete pre-flight checks and file flight plans','Transport passengers or cargo between destinations','Manage fuel costs and aircraft maintenance schedules','Log flight hours and renew aviation certifications','Pay Aviation Licensing fees and Income Tax'],
  },
  AGENT: {
    emoji:'🏠', label:'Real Estate Agent', startKwacha:4000,
    resources:{ listings:3, commission:0, agencyTier:1 },
    resLabels:{ listings:'🏠 Listings', commission:'💵 Commission', agencyTier:'🏢 Agency Tier' },
    desc:'You buy, sell, and rent property in Zambia. Navigate VAT on commissions, property transfer tax, and agency licensing fees.',
    responsibilities:['List and market residential and commercial properties','Conduct property viewings and negotiate sale prices','Manage client relationships and referral networks','Process sale agreements and liaise with conveyancers','Pay Agency Licensing fees, VAT on commissions, and Income Tax'],
  },
  FISHERMAN: {
    emoji:'🎣', label:'Fisherman', startKwacha:2500,
    resources:{ catchInventory:5, vessel:80, fishingQuota:10 },
    resLabels:{ catchInventory:'🐟 Catch Inventory', vessel:'⛵ Vessel Cond.', fishingQuota:'📜 Fishing Quota' },
    desc:'You fish Zambia\'s rivers and lakes for a living. Pay Fishing Licence fees, income tax on catch revenue, and comply with seasonal limits.',
    responsibilities:['Buy fishing equipment, bait, and vessel maintenance supplies','Sail to fishing zones and cast nets or lines','Sort, process, and sell catch to markets or restaurants','Observe seasonal catch limits and environmental regulations','Pay Fishing Licence fees and Income Tax on catch revenue'],
  },
  DESIGNER: {
    emoji:'👗', label:'Fashion Designer', startKwacha:3500,
    resources:{ fabricStock:10, designs:2, brandPrestige:30 },
    resLabels:{ fabricStock:'🧵 Fabric Stock', designs:'📐 Designs', brandPrestige:'⭐ Brand Prestige' },
    desc:'You create fashion collections and run a clothing brand. Navigate import duties on fabrics, VAT on sales, and income tax.',
    responsibilities:['Source fabrics, threads, and design materials','Sketch and produce clothing collections each season','Manage production, tailoring staff, and quality control','Sell through retail stores, online shops, and runway shows','Pay Import Duties on materials, VAT on sales, and Income Tax'],
  },
  ELECTRICIAN: {
    emoji:'🔌', label:'Electrician', startKwacha:2800,
    resources:{ toolkit:80, wiringStock:10, certLevel:1 },
    resLabels:{ toolkit:'🧰 Tool Kit', wiringStock:'🔌 Wiring Stock', certLevel:'📜 Certification' },
    desc:'You install and repair electrical systems for homes and businesses. Pay licence renewal fees, income tax, and comply with safety regulations.',
    responsibilities:['Install and repair electrical wiring and systems','Inspect buildings for electrical safety compliance','Troubleshoot power outages and faults','Provide services to homes and businesses','Pay Licence renewal fees and Income Tax'],
  },
};

const SECTORS = [
  {
    key:'agriculture', icon:'🌾', name:'Agriculture & Food',
    roles:['FARMER','FISHERMAN'],
  },
  {
    key:'business', icon:'💼', name:'Business & Trade',
    roles:['ENTREPRENEUR','SHOPKEEPER','AGENT','DESIGNER'],
  },
  {
    key:'health', icon:'🏥', name:'Health & Science',
    roles:['DOCTOR','NURSE','PHARMACIST'],
  },
  {
    key:'public', icon:'🏛️', name:'Public & Civil Service',
    roles:['OFFICER','JOURNALIST','PILOT'],
  },
  {
    key:'professions', icon:'⚡', name:'Professions & Trades',
    roles:['WORKER','ENGINEER','ARCHITECT','DEVELOPER','ELECTRICIAN','LAWYER'],
  },
  {
    key:'creative', icon:'🎨', name:'Creative & Tourism',
    roles:['ARTIST','GUIDE'],
  },
];


const Game = (() => {

  const S = {
    screen:       'title',
    role:         'FARMER',
    username:     '',
    kwacha:       3000,
    wellbeing:    100,
    fund:         50,
    debt:         0,
    level:        1,
    chapter:      0,
    cityEvIdx:    0,
    phase:        'event',
    badges:       new Set(),
    resources:    {},
    log:          [],
    totalTaxPaid: 0,
    gameCompleted:false,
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
    $('hud-kwacha').textContent    ='K'+S.kwacha.toLocaleString();
    $('hud-wellbeing').textContent =S.wellbeing;
    $('hud-fund').textContent      =Math.round(S.fund)+'%';
    $('hud-debt').textContent      ='K'+S.debt.toLocaleString();
    $('hud-level').textContent     =S.level;
    $('hud-debt').className        ='hud-v '+(S.debt>0?'r':'c');
    $('hud-fund').className        ='hud-v'+(S.fund>=75?' g':S.fund>=45?' y':S.fund>=25?' ':' r');
    const pct=(S.chapter/CITIES.length)*100;
    $('j-fill').style.width        =pct+'%';
    $('j-city').textContent        =CITIES[Math.min(S.chapter,CITIES.length-1)].name;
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
    const resPanel=$('res-dynamic-panel');
    if(resPanel&&roleData){
      resPanel.innerHTML=Object.entries(S.resources).map(([key,val])=>{
        const label=roleData.resLabels[key]||key;
        const isZero=val===0;
        return `<div class="res-row"><div class="res-n">${label}</div><div class="res-v${isZero?' zero':''}">${val}</div></div>`;
      }).join('');
    }

    $('rp-debt').textContent='K'+S.debt.toLocaleString();
    $('rp-debt').style.color=S.debt>0?'var(--red)':'var(--cyan)';

    S.leaderboard.find(r=>r.me).score=Math.round(S.fund);
    S.leaderboard.sort((a,b)=>b.score-a.score);
    $('leaderboard').innerHTML=S.leaderboard.map((r,i)=>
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
    $('ev-log').innerHTML=S.log.map(e=>`<div class="log-e ${e.type||''}">${e.text}</div>`).join('');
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
      tctx.fillStyle='#030804';tctx.fillRect(0,0,W,H);
      const bhs=[35,60,48,80,55,38,70,44,58,30,65,42];
      bhs.forEach((bh,i)=>{
        const bx=((i*85-tf*0.4)%(W+85)+W+85)%(W+85)-85;
        tctx.fillStyle='#0a2010';tctx.fillRect(bx,H-bh-20,38,bh);
        for(let r=8;r<bh-8;r+=10)
          for(let c=6;c<30;c+=10){
            const lit=Math.sin(tf*0.025+i*1.3+r)>0.1;
            tctx.fillStyle=lit?'#f0c040':'#050e05';
            tctx.fillRect(bx+c,H-bh-20+r,6,6);
          }
        tctx.fillStyle='#1a5a10';tctx.fillRect(bx,H-22,38,4);
      });
      tctx.fillStyle='#0d2010';tctx.fillRect(0,H-20,W,20);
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
        lctx.fillStyle='#030804';lctx.fillRect(0,0,W,H);
        const bhs=[35,60,48,80,55,38,70,44,58,30,65,42];
        bhs.forEach((bh,i)=>{
          const bx=((i*85-lf*0.4)%(W+85)+W+85)%(W+85)-85;
          lctx.fillStyle='#0a2010';lctx.fillRect(bx,H-bh-20,38,bh);
          for(let r=8;r<bh-8;r+=10)
            for(let c=6;c<30;c+=10){
              const lit=Math.sin(lf*0.025+i*1.3+r)>0.1;
              lctx.fillStyle=lit?'#f0c040':'#050e05';
              lctx.fillRect(bx+c,H-bh-20+r,6,6);
            }
          lctx.fillStyle='#1a5a10';lctx.fillRect(bx,H-22,38,4);
        });
        lctx.fillStyle='#0d2010';lctx.fillRect(0,H-20,W,20);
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
      // Restore saved state if returning player
      const d=r.data;
      S.username=d.username||u;
      if(d.role_key && ROLES[d.role_key]) S.role=d.role_key;
      if(d.kwacha    != null) S.kwacha    = parseFloat(d.kwacha);
      if(d.wellbeing != null) S.wellbeing = parseInt(d.wellbeing);
      if(d.fund      != null) S.fund      = parseFloat(d.fund);
      if(d.debt      != null) S.debt      = parseFloat(d.debt);
      if(d.level     != null) S.level     = parseInt(d.level);
      if(d.chapter   != null) S.chapter   = parseInt(d.chapter);
      if(d.city_ev_idx != null) S.cityEvIdx = parseInt(d.city_ev_idx);
      if(d.total_tax_paid != null) S.totalTaxPaid = parseFloat(d.total_tax_paid);
      if(d.badges) S.badges = new Set(d.badges.split(',').filter(Boolean));
      if(d.resources && typeof d.resources==='object') S.resources={...d.resources};
      S.leaderboard.find(r=>r.me).name=S.username;
      setStatus('Welcome, '+S.username+'!',false);
      setTimeout(()=>{
        showScreen('setup');
        initSetup();
      },600);
    }

    $('login-btn').onclick    =()=>doAuth('login');
    $('register-btn').onclick =()=>doAuth('register');
    $('login-skip-btn').onclick=()=>{
      showScreen('setup');
      initSetup();
    };
  }

  function initSetup(){
    let selectedSector = null;
    let selectedRole   = null;

    const sectorGrid  = $('sector-grid');
    const roleGrid    = $('role-grid');
    const stepSector  = $('step-sector');
    const stepRole    = $('step-role');
    const stepRoleLbl = $('step-role-label');
    const descPanel   = $('role-desc-panel');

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

        // Show role step
        stepSector.classList.add('setup-step-hidden');
        stepRole.classList.remove('setup-step-hidden');
        stepRoleLbl.textContent = `STEP 2 — ${sec.name.toUpperCase()} ROLES`;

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

        descPanel.innerHTML = `<div class="rdesc-placeholder">← Choose a role from ${sec.name}</div>`;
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
            <div class="rdesc-name">${role.label.toUpperCase()}</div>
            <div class="rdesc-kwacha">Starts with <span>K${role.startKwacha.toLocaleString()}</span></div>
          </div>
        </div>
        <div class="rdesc-body">${role.desc}</div>
        <div class="rdesc-resp-title">RESPONSIBILITIES</div>
        <ul class="rdesc-resp">
          ${role.responsibilities.map(r=>`<li>${r}</li>`).join('')}
        </ul>
        <div class="rdesc-resp-title">STARTING RESOURCES</div>
        <div class="rdesc-chips">${resHTML}</div>
      `;
    }

    $('setup-username').addEventListener('animationend', () => {
      $('setup-username').classList.remove('shake');
    });

    $('setup-start-btn').onclick = () => {
      const username = $('setup-username').value.trim();
      if(!username){
        $('setup-username').classList.add('shake');
        $('setup-username').focus();
        return;
      }
      if(!selectedRole){
        // Flash role grid or back to sector step
        if(stepRole.classList.contains('setup-step-hidden')){
          stepSector.style.outline='2px solid var(--red)';
          setTimeout(()=>stepSector.style.outline='',800);
        } else {
          roleGrid.style.outline='2px solid var(--red)';
          setTimeout(()=>roleGrid.style.outline='',800);
        }
        return;
      }
      S.username = username;
      // Only reset kwacha/resources if this is a brand-new game (no DB session)
      if(!DB.getPlayerId()){
        S.role      = selectedRole;
        const roleData = ROLES[S.role];
        S.kwacha    = roleData.startKwacha;
        S.resources = {...roleData.resources};
      } else {
        // Logged-in: if no saved role yet, apply selected role
        if(!S.role || S.role===selectedRole || !ROLES[S.role]) {
          S.role      = selectedRole;
          const roleData = ROLES[S.role];
          if(S.kwacha===3000) S.kwacha = roleData.startKwacha;
          if(!Object.keys(S.resources).length) S.resources={...roleData.resources};
        }
      }
      S.leaderboard.find(r=>r.me).name = username;
      Sound.startGame();
      showScreen('map');
      initMap();
    };
  }

  let mapInited=false;
  let gameInited=false;

  function initMap(){
    if(!mapInited){
      const mapCanvas=$('map-canvas');
      mapCanvas.width=window.innerWidth;
      mapCanvas.height=window.innerHeight-144;
      const ctrl=MapRenderer.init('map-canvas',()=>S.chapter,()=>S.fund);
      S.mapCtrl=ctrl;
      $('map-enter-btn').onclick=()=>{
        Sound.travel();
        showScreen('game');
        initGameScreen();
      };
      mapInited=true;
    }
    setTimeout(()=>{window.dispatchEvent(new Event('resize'));},100);
    refreshMapUI();
  }

  function refreshMapUI(){
    const city=CITIES[Math.min(S.chapter,CITIES.length-1)];
    $('map-city-name').textContent=city.name;
    const arrive=city.arrival[S.role]||city.arrival['FARMER'];
    $('map-city-desc').textContent=arrive;
    const f=S.fund;
    const stateKey=f>=75?'THRIVING':f>=45?'STABLE':f>=25?'STRUGGLING':'FAILING';
    const stateCol=f>=75?'var(--green)':f>=45?'var(--yellow)':f>=25?'var(--orange)':'var(--red)';
    $('map-city-state').innerHTML=`Country state: <span style="color:${stateCol};font-family:var(--px);font-size:7px">${stateKey}</span>`;
    $('map-enter-btn').textContent=`ENTER ${city.name} ▶`;
  }

  function initGameScreen(){
    if(!gameInited){
      WorldRenderer.init('world-canvas',()=>S.fund);
      const roleData=ROLES[S.role];
      $('role-badge').textContent=roleData?roleData.label.toUpperCase():S.role;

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

      gameInited=true;
    }
    updateHUD();
    updateRight();
    syncWorldTag();
    showEvent();
    Sound.cityArrive();
  }

  function syncWorldTag(){
    const city=CITIES[Math.min(S.chapter,CITIES.length-1)];
    $('world-city-tag').textContent=city.icon+' '+city.name;
  }

  function getCurrentEvent(){
    const cityEvs=ALL_EVENTS.filter(e=>e.chapter===S.chapter);
    return cityEvs[S.cityEvIdx%cityEvs.length];
  }

  function showEvent(){
    S.phase='event';
    const ev=getCurrentEvent();
    const city=CITIES[S.chapter];
    $('action-panel').innerHTML=`
      <div class="ch-banner">
        <div class="ch-icon">${city.icon}</div>
        <div class="ch-meta">
          <div class="ch-city">${city.name} — ${city.economy}</div>
          <div class="ch-why">${city.arrival[S.role]||city.arrival.FARMER}</div>
        </div>
      </div>
      <div class="ev-card">
        <div class="ev-hdr">
          <div class="ev-icon">${ev.icon}</div>
          <div class="ev-title">${ev.title}</div>
        </div>
        <div class="ev-body">${ev.body}</div>
      </div>
      <div class="choices">
        ${ev.choices.map(c=>`
          <button class="choice-btn" data-key="${c.key}">
            <span class="c-key">${c.key}</span>
            <span class="c-txt">${c.text}</span>
          </button>`).join('')}
      </div>`;
    $('action-panel').querySelectorAll('.choice-btn').forEach(btn=>{
      btn.addEventListener('click',()=>{Sound.click();handleChoice(btn.dataset.key);});
    });
  }

  function handleChoice(key){
    const ev=getCurrentEvent();
    const ch=ev.choices.find(c=>c.key===key);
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
    if(ch.badge) S.badges.add(ch.badge);

    if(ch.resource){
      Object.entries(ch.resource).forEach(([k,v])=>{
        if(typeof S.resources[k]!=='undefined'){
          S.resources[k]=cl(S.resources[k]+v,0,999);
        }
      });
    }

    if(o.good) Sound.choiceGood(); else Sound.choiceBad();
    if(S.badges.size>prevBadges) setTimeout(()=>Sound.badge(),400);

    const kwLabel=o.kwacha<0?'paid':'earned';
    addLog(`[${ev.title.slice(0,12)}] ${o.good?'✓':'✗'} K${Math.abs(o.kwacha||0)} ${kwLabel}`,o.good?'g':'b');
    updateHUD(); updateRight();
    showResult(ch,prevFund);

    // ── DB: log event choice ──
    const city=CITIES[S.chapter];
    DB.logEvent(S, ev, ch, city?city.name:'');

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
        <div class="result-txt${o.good?'':' bad'}">${ch.result}</div>
      </div>
      <div class="consequence-panel">
        <div class="csq-title">NATIONAL IMPACT — WHAT YOUR CHOICE FUNDED</div>
        ${csqRows}
        <div style="font-size:10px;color:var(--muted);margin-top:10px;line-height:1.7;border-top:1px solid var(--b1);padding-top:8px">
          ${prosText}
        </div>
      </div>
      <div class="zra-strip">
        <div class="zra-sq"></div>
        <div class="zra-txt"><strong>ZRA FACT:</strong> ${ch.fact}</div>
      </div>
      <div class="continue-row">
        <button class="map-btn" id="go-map">◀ VIEW MAP</button>
        <button class="continue-btn" id="cont-btn">NEXT <span class="arr">▶</span></button>
      </div>`;

    $('go-map').onclick=()=>{Sound.click();showScreen('map');refreshMapUI();};
    $('cont-btn').onclick=()=>{Sound.click();advanceEvent();};
  }

  function advanceEvent(){
    S.cityEvIdx++;
    const cityEvs=ALL_EVENTS.filter(e=>e.chapter===S.chapter);
    if(S.cityEvIdx>=cityEvs.length){
      if(S.chapter>=CITIES.length-1){
        showEnding(); return;
      }
      S.chapter=Math.min(S.chapter+1,CITIES.length-1);
      S.cityEvIdx=0;
      if(S.mapCtrl) S.mapCtrl.setPos(S.chapter);
      // ── DB: auto-save on city advance ──
      DB.saveState(S);
      Sound.travel();
      showScreen('map');
      refreshMapUI();
    } else {
      syncWorldTag();
      showEvent();
    }
  }

  function showEnding(){
    S.gameCompleted = (S.wellbeing>0 && S.fund>0 && S.chapter>=CITIES.length-1);
    // ── DB: final save ──
    DB.saveState(S);
    showScreen('end');
    const f=S.fund;
    const stateKey=f>=75?'THRIVING':f>=45?'STABLE':f>=25?'STRUGGLING':'FAILING';
    const stateCol=f>=75?'var(--green)':f>=45?'var(--yellow)':f>=25?'var(--orange)':'var(--red)';
    const won=S.wellbeing>0&&f>0&&S.chapter>=CITIES.length-1;

    const name=S.username||'Traveller';
    $('end-title').textContent=won
      ?`${name.toUpperCase()} COMPLETED THE TAX TRAIL`
      :(S.wellbeing<=0?`${name.toUpperCase()} — WELLBEING COLLAPSED`:'ZAMBIA COLLAPSED — COMPLIANCE TOO LOW');
    $('end-title').style.color=won?'var(--yellow)':'var(--red)';

    const verdicts={
      THRIVING:'Your compliance built a thriving nation. Tax revenue funded hospitals that saved lives, roads that connected farmers to markets, and schools that educated the next generation. This is what taxes do.',
      STABLE:'Zambia is stable. Services function but are stretched. With higher compliance your country could have done more — built the hospital wing that needed building, paved the road that washed away.',
      STRUGGLING:'Public services are failing. The hospital ran out of medicine twice this year. Three schools closed for lack of funding. Roads have washed away and not been repaired. Your choices contributed to this.',
      FAILING:'Zambia has collapsed. The health system has no supplies. Roads are impassable. Schools are closed. This is not a natural disaster — it is the result of tax evasion, corruption, and non-compliance across the journey.',
    };
    $('end-verdict').innerHTML=`<strong>ZAMBIA IS ${stateKey}.</strong><br><br>${verdicts[stateKey]}`;

    setTimeout(()=>won?Sound.victory():Sound.gameOver(),300);

    const ec=$('end-bg');const ectx=ec.getContext('2d');
    let ef=0;
    function resizeEnd(){ec.width=ec.parentElement.clientWidth;ec.height=ec.parentElement.clientHeight;}
    resizeEnd();window.addEventListener('resize',resizeEnd);
    const pal={THRIVING:{sky:'#061a06',build:'#1a6b3a',win:'#f0c040'},STABLE:{sky:'#0a1a0a',build:'#154a15',win:'#c8a030'},STRUGGLING:{sky:'#1a160a',build:'#2a2008',win:'#5a4010'},FAILING:{sky:'#160808',build:'#1a0808',win:'#1a0808'}}[stateKey];
    function drawEnd(){
      ef++;
      const W=ec.width,H=ec.height;
      ectx.fillStyle=pal.sky;ectx.fillRect(0,0,W,H);
      [50,120,80,160,100,60,140,90].forEach((bh,i)=>{
        const bx=i*120+40;
        ectx.fillStyle=pal.build;ectx.fillRect(bx,H-bh-20,50,bh);
        for(let r=8;r<bh-8;r+=9) for(let c=8;c<40;c+=12){
          const lit=stateKey==='FAILING'?false:Math.sin(ef*0.02+i+r)>(stateKey==='STRUGGLING'?0.5:0);
          ectx.fillStyle=lit?pal.win:'#050a05';ectx.fillRect(bx+c,H-bh-20+r,7,6);
        }
      });
      ectx.fillStyle='#0a1a0a';ectx.fillRect(0,H-20,W,20);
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
