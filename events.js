const CITIES = [
  {
    id:'livingstone', name:'LIVINGSTONE', icon:'🌊', economy:'Tourism & Trade',
    rx:0.12, ry:0.78,
    arrival:{
      FARMER:      '{player}, you take over a small maize plot near Livingstone. Neighbours say FRA and lodges only buy from farmers with proper papers.',
      WORKER:      '{player}, Build Zambia Construction has posted you to a school project near Livingstone. HR wants your TPIN before payday.',
      DOCTOR:      '{player}, after UTH internship you eye a small clinic near the tourist corridor. Registration must come first.',
      DEVELOPER:   '{player}, your first Livingstone tourism-app client will only pay a registered developer with a TPIN.',
      PHARMACIST:  '{player}, you lease a shop for your new pharmacy. Licence, PACRA and TPIN must be in place before you stock shelves.',
    },
    prosperity:{
      high:'The Victoria Falls spray catches the sunlight. Tourists fill the markets. Tax revenue funds the clean roads.',
      low: 'The market stalls are half-empty. Without tax revenue, maintenance has stopped and tourists are staying away.',
    }
  },
  {
    id:'kafue', name:'KAFUE', icon:'🌾', economy:'Industry & Agriculture',
    rx:0.32, ry:0.58,
    arrival:{
      FARMER:      '{player}, Kafue\'s grain belt offers better soils. Expand production — fertiliser programmes demand compliance.',
      WORKER:      '{player}, the crew moves to an industrial site in Kafue. Formal payroll and safety paperwork follow you north.',
      DOCTOR:      '{player}, Kafue needs a reliable private clinic for farm and factory families. Your outreach and books will be tested.',
      DEVELOPER:   '{player}, a Kafue grain cooperative wants a digital inventory system — and a Tax Clearance for the contract.',
      PHARMACIST:  '{player}, factory workers and rural farmers need a trusted pharmacy. Stock control and invoices matter more than ever.',
    },
    prosperity:{
      high:'Kafue\'s grain depot is full. The industrial estate hums with activity. Government extension officers help farmers.',
      low: 'Farmers sell at a loss because roads to markets are broken. Public water pumps have not been serviced.',
    }
  },
  {
    id:'lusaka', name:'LUSAKA', icon:'🏛️', economy:'Capital & Commerce',
    rx:0.52, ry:0.38,
    arrival:{
      FARMER:      '{player}, Lusaka mills and supermarket buyers want long-term supply — with Tax Clearance and proper invoices.',
      WORKER:      '{player}, a Lusaka contractor offers better pay and a path to supervisor — if your employment records are clean.',
      DOCTOR:      '{player}, Lusaka is where a clinic can grow into a hospital. Insurers and banks will inspect your compliance history.',
      DEVELOPER:   '{player}, Lusaka\'s tech scene and government ICT tenders demand PACRA papers, VAT readiness and Tax Clearance.',
      PHARMACIST:  '{player}, your pharmacy expands toward Lusaka. Electronic invoices, VAT and authorised stock will decide if you scale.',
    },
    prosperity:{
      high:'Lusaka is alive. Cairo Road is busy with commerce. The referral hospital has medicine in stock. Street lights work.',
      low: 'Potholes on Great East Road have gone unrepaired for two years. The government hospital ran out of basic drugs.',
    }
  },
  {
    id:'ndola', name:'NDOLA', icon:'⛏️', economy:'Mining & Industry',
    rx:0.72, ry:0.28,
    arrival:{
      FARMER:      '{player}, mine canteens in Ndola need bulk maize. Export and tender windows open for fully compliant farmers.',
      WORKER:      '{player}, Copperbelt construction is booming. Site supervisor roles favour workers with clean payslips and TPIN history.',
      DOCTOR:      '{player}, industrial Ndola needs clinic capacity. Government health partnerships still require Tax Clearance.',
      DEVELOPER:   '{player}, a mining supplier wants a logistics dashboard in Ndola — investors will ask for tax history.',
      PHARMACIST:  '{player}, Ndola\'s commercial belt needs reliable medicines. Government clinic tenders favour compliant pharmacies.',
    },
    prosperity:{
      high:'Smelter stacks are monitored, wages hit bank accounts, and city clinics stock basic drugs from tax-funded budgets.',
      low: 'Unpaid contractors circle the mines. Clinic queues spill into the street. Informal trading fills every gap.',
    }
  },
  {
    id:'chipata', name:'CHIPATA', icon:'🛣️', economy:'Trade & Border',
    rx:0.88, ry:0.48,
    arrival:{
      FARMER:      '{player}, Chipata opens regional trade routes. Cross-border maize sales demand customs docs and Tax Clearance.',
      WORKER:      '{player}, a border logistics firm hires hands in Chipata. Formal status still protects you when projects get risky.',
      DOCTOR:      '{player}, border families need care. Rural outreach funding still flows to clinics with clean ZRA records.',
      DEVELOPER:   '{player}, traders want a border inventory app. Exporting digital services means declaring foreign income properly.',
      PHARMACIST:  '{player}, medicines move with border traffic. Counterfeit crackdowns make purchase records your best defence.',
    },
    prosperity:{
      high:'Border posts process goods cleanly. Market day thrives. Clinics and schools stay open on public revenue.',
      low: 'Smuggled goods undercut honest traders. The clinic rationed gloves last month. Roads to rural wards wash out.',
    }
  }
];

/**
 * Role markets — campaign-meaningful supplies.
 * Buy stock/tools so later choices with requireRes become available.
 * VAT-paid items may add a little fund (public revenue) when noted.
 */
const MARKET_CATALOG = {
  FARMER: [
    { name:'FISP-style fertiliser (invoiced)', cost:400, resource:{fertiliser:6}, taxNote:'Keep invoice for farm expenses / support programmes', fund:1 },
    { name:'Certified maize seed', cost:220, resource:{harvest:2, fertiliser:1}, taxNote:'Documented input for FRA / mill contracts' },
    { name:'Hand tools & irrigation kit', cost:350, resource:{harvest:1}, taxNote:'Capital items — receipt protects your books', wellbeing:2 },
    { name:'Tractor day-hire (declared)', cost:950, resource:{tractor:1, harvest:2}, taxNote:'Business expense if invoiced', fund:2 },
    { name:'Grain storage sacks (bulk)', cost:150, resource:{harvest:2}, taxNote:'Protects harvest value for formal buyers' },
    { name:'Seasonal worker starter kit', cost:500, resource:{fertiliser:1}, taxNote:'Equip formal hires — pair with PAYE later', flag:'MARKET_READY' },
  ],
  WORKER: [
    { name:'Safety boots & hard hat', cost:300, resource:{overtime:2}, taxNote:'Keeps you hireable on formal sites', wellbeing:3 },
    { name:'Payslip binder & lockbox', cost:90, resource:{payslips:3}, taxNote:'Protect employment records for loans & promotions' },
    { name:'Trade skills short course', cost:450, resource:{pensionPoints:2, overtime:2}, taxNote:'Invest in experience for supervisor track' },
    { name:'Bricklaying tool set', cost:380, resource:{overtime:3}, taxNote:'Side jobs need tools — keep notes of earnings' },
    { name:'Site transport pass (month)', cost:200, resource:{overtime:1, payslips:1}, taxNote:'Show up on time for formal shifts' },
    { name:'Taxpayer education booklet pack', cost:60, resource:{payslips:1}, taxNote:'ZRA education helps later missions', fund:1 },
  ],
  DOCTOR: [
    { name:'Opening clinic supplies pack', cost:900, resource:{medicalSupplies:8, clinicRep:2}, taxNote:'Stock before patients arrive — keep invoices', fund:1 },
    { name:'Basic diagnostics kit', cost:1200, resource:{medicalSupplies:6, patientQueue:2}, taxNote:'Capital gear for a private clinic' },
    { name:'Waiting-room chairs & forms', cost:550, resource:{clinicRep:5, patientQueue:2}, taxNote:'Clinic capital + receipt books' },
    { name:'Sterile disposables (invoiced)', cost:400, resource:{medicalSupplies:6}, taxNote:'Consumables with proper invoices', fund:1 },
    { name:'Ultrasound deposit (formal import path)', cost:2500, resource:{medicalSupplies:4, clinicRep:4}, taxNote:'Save toward declared equipment', flag:'CLINIC_EQUIPPED' },
    { name:'Nurse recruitment ads (formal hire)', cost:350, resource:{clinicRep:3}, taxNote:'Prepare for PAYE payroll staffing' },
  ],
  PHARMACIST: [
    { name:'Essential meds (authorised distributor)', cost:850, resource:{drugInventory:10, prescriptions:1}, taxNote:'Licensed supply only — audit-safe', fund:2 },
    { name:'Cold-chain fridge + thermometer', cost:700, resource:{drugInventory:2, pharmacyTier:1}, taxNote:'Protect stock quality & compliance' },
    { name:'Official receipt / invoice stationery', cost:180, resource:{prescriptions:4}, taxNote:'Insurance claims need real tax invoices', fund:1 },
    { name:'Shelf labels & stock ledger', cost:220, resource:{prescriptions:3, drugInventory:1}, taxNote:'Inventory accuracy for ZRA & council checks' },
    { name:'OTC retail shelf (VAT-rated goods)', cost:480, resource:{drugInventory:4}, taxNote:'Separate VAT-exempt meds from standard-rated retail', fund:2 },
    { name:'Security grille & lockable fridge', cost:600, resource:{pharmacyTier:1, drugInventory:1}, taxNote:'Protect inventory assets' },
  ],
  DEVELOPER: [
    { name:'Licensed IDE & tools suite', cost:500, resource:{codebase:5, appRating:1}, taxNote:'Legitimate software — not piracy', fund:1 },
    { name:'Second-hand workstation', cost:1400, resource:{workstation:1, codebase:2}, taxNote:'Capital asset — keep the receipt' },
    { name:'Cloud hosting credits (invoiced)', cost:450, resource:{codebase:4}, taxNote:'Claim input VAT if VAT-registered', fund:1 },
    { name:'Co-working desk (month)', cost:350, resource:{appRating:3}, taxNote:'Professional address for clients & tenders' },
    { name:'Domain + SSL + email', cost:200, resource:{appRating:2, codebase:1}, taxNote:'Operating cost for a formal business' },
    { name:'Used server node (import-ready docs)', cost:1800, resource:{workstation:1, codebase:3}, taxNote:'Practice customs-ready hardware buying', flag:'HAS_SERVER' },
  ],
};

/**
 * Event schema
 *  id, chapter (0–2), role, icon, title, body, choices[]
 *  branchOnly: true  → only reachable via nextEventId (not a city root)
 *  requireFlag / excludeFlag → show this root event only if path flag present/absent
 * Choice schema
 *  key, text, nextEventId?, out:{kwacha,wellbeing,fund,debt?,good}, result, fact
 *  badge?, flag?, flags?, resource?, message?, trade?
 *  requireFlag / excludeFlag / requireBadge / minKwacha → choice visibility
 */
const ALL_EVENTS = [

  // ═══════════════════════════════════════════════════════════════════════════
  // LIVINGSTONE — CHAPTER 0
  // ═══════════════════════════════════════════════════════════════════════════

  // ── FARMER ────────────────────────────────────────────────────────────────
  {
    id: 'liv_farmer_1', chapter: 0, role: 'FARMER',
    icon: '🚜', title: 'A NEW BEGINNING',
    body: 'You inherit your father\'s 3-hectare maize farm — old tools, no irrigation, little savings. Neighbour Mr. Zulu warns that FRA and big buyers need proper papers. At the district office an officer asks: "Do you already have a TPIN?"',
    choices: [
      { key: 'A', text: 'Register for a TPIN at ZRA before planting.', nextEventId: 'liv_farmer_2a',
        out: {kwacha: -200, wellbeing: 10, fund: 12, good: true},
        result: 'Registration takes time, but government markets, subsidies and formal buyers unlock. Reputation rises.',
        fact: 'A TPIN is the first step toward participating in the formal economy — and it is free to obtain from ZRA.',
        badge: 'REGISTERED', flag: 'HAS_TPIN'
      },
      { key: 'B', text: 'Ignore the TPIN and focus on farming first.', nextEventId: 'liv_farmer_2b',
        out: {kwacha: 150, wellbeing: -5, fund: -8, good: false},
        result: 'You save time now but can only sell to local cash buyers. FRA and subsidy doors stay locked.',
        fact: 'Informal trading blocks access to corporate buyers, bank credit, FISP and government relief programmes.',
        flag: 'INFORMAL_FARMER'
      },
      { key: 'C', text: 'Ask your cousin if you can use his TPIN.', nextEventId: 'liv_farmer_2c',
        out: {kwacha: 100, wellbeing: -10, fund: -12, good: false},
        result: 'It seems easier — but creates a hidden fraud flag that can explode later.',
        fact: 'Using another person\'s TPIN is fraud. Both parties can face enforcement action.',
        flag: 'INFORMAL_FARMER'
      }
    ]
  },
  {
    id: 'liv_farmer_2a', chapter: 0, role: 'FARMER', branchOnly: true,
    icon: '🌱', title: 'FARMING INPUTS',
    body: 'With the lodge contract secured, you need more fertiliser before planting. The agro-dealer has two counters: formal (invoiced) and a "special" cash tray.',
    choices: [
      { key: 'A', text: 'Buy from the formal counter with your TPIN on the invoice.', nextEventId: 'liv_farmer_3a',
        out: {kwacha: -350, wellbeing: 10, fund: 8, good: true},
        result: 'You receive genuine fertiliser with a proper invoice. Selected agricultural equipment and inputs enjoy special VAT treatment to support farming.',
        fact: 'Zambia zero-rates or exempts many agricultural products and selected farm equipment to lower food production costs.',
        resource: {fertiliser: 6},
        trade: {
          desc: 'AGRO DEALER: "With a TPIN you can also hire equipment as a deductible business expense."',
          items: [
            {name: 'Tractor Rental (1 week)', cost: 900, resource: {tractor: 1}, taxNote: 'Business expense — keep the invoice'},
            {name: 'Certified Seed Pack', cost: 200, resource: {harvest: 2}, taxNote: 'Input for farming income'}
          ]
        }
      },
      { key: 'B', text: 'Buy cheaper "smuggled" fertiliser with no paperwork.', nextEventId: 'liv_farmer_3b',
        out: {kwacha: -200, wellbeing: -12, fund: -15, good: false},
        result: 'The bags were under-weight and poorly mixed. Your germination rate collapses.',
        fact: 'Counterfeit and smuggled agro-inputs are a major yield risk — and you cannot claim the cost as a business expense without invoices.',
        resource: {fertiliser: 2}
      }
    ]
  },
  {
    id: 'liv_farmer_2b', chapter: 0, role: 'FARMER', branchOnly: true,
    icon: '🌧️', title: 'STORM ON THE STALL',
    body: 'A sudden storm destroys half your market produce. Neighbours say emergency relief is being paid to registered farmers.',
    choices: [
      { key: 'A', text: 'Apply for Ministry of Agriculture emergency support.', nextEventId: 'liv_farmer_3c',
        out: {kwacha: 0, wellbeing: -12, fund: -5, good: false},
        result: 'Application denied — no TPIN, no cooperative record. You absorb the full loss.',
        fact: 'Formal registration (TPIN + often cooperative membership) is the gateway to public agricultural support.',
        message: {sender: 'Ministry of Agriculture', text: 'Application denied. No TPIN or farmer register entry found.'}
      },
      { key: 'B', text: 'Borrow from a loan shark to restock.', nextEventId: 'liv_farmer_3c',
        out: {kwacha: 300, wellbeing: -15, fund: -8, debt: 500, good: false},
        result: 'You restock, but the interest is crushing. Without bank-ready records you had no formal credit option.',
        fact: 'Banks and microfinance prefer farmers with TPIN, invoices and banked sales history.'
      }
    ]
  },
  {
    id: 'liv_farmer_2c', chapter: 0, role: 'FARMER', branchOnly: true,
    icon: '📋', title: 'SECOND THOUGHTS',
    body: 'A ZRA compliance talk at the market explains that TPIN registration is free and takes minutes on TaxOnline. The same lodge still needs suppliers.',
    choices: [
      { key: 'A', text: 'Register for a TPIN now and re-approach the lodge.', nextEventId: 'liv_farmer_2a',
        out: {kwacha: 500, wellbeing: 8, fund: 10, good: true},
        result: 'Better late than never. The lodge gives you a trial order.',
        fact: 'Late formalisation still beats staying informal — but you may have already lost peak-season volume.',
        badge: 'REGISTERED', flag: 'HAS_TPIN'
      },
      { key: 'B', text: 'Stay cash-only. You "don\'t want ZRA problems".', nextEventId: 'liv_farmer_2b',
        out: {kwacha: 100, wellbeing: -5, fund: -10, good: false},
        result: 'You stay invisible to the tax system — and to every programme designed to help farmers grow.',
        fact: 'Fear of ZRA often costs more than compliance. Small formal farmers access markets informal ones never reach.',
        flag: 'INFORMAL_FARMER'
      }
    ]
  },
  {
    id: 'liv_farmer_3a', chapter: 0, role: 'FARMER', branchOnly: true,
    icon: '☀️', title: 'HARVEST & INSURANCE',
    body: 'The rains look uncertain. A micro-insurance agent offers weather-index cover — but only to farmers with a TPIN and banked sales. Strong fertiliser stocks also mean a better harvest if you are ready.',
    choices: [
      { key: 'A', text: 'Buy insurance and plant with full fertiliser stocks (need 5+ fertiliser).',
        requireRes: { fertiliser: 5 },
        out: {kwacha: -150, wellbeing: 15, fund: 5, good: true},
        result: 'When a dry spell hits, the payout covers seed for replanting — and your stocked inputs deliver a strong harvest.',
        fact: 'Documented premiums and losses strengthen your farming accounts for the 10% farming tax rate later.',
        resource: {harvest: 8, fertiliser: -3}, flag: 'INSURED'
      },
      { key: 'B', text: 'Buy insurance only — plant with whatever inputs you have.',
        out: {kwacha: -150, wellbeing: 10, fund: 5, good: true},
        result: 'Cover helps, but thin inputs limit the harvest. Visit the market for fertiliser next time.',
        fact: 'Compliance unlocks tools — inventory still decides how much you can grow.',
        resource: {harvest: 3}, flag: 'INSURED'
      },
      { key: 'C', text: 'Skip insurance and hope for the best.',
        out: {kwacha: 0, wellbeing: -5, fund: 0, good: false},
        result: 'You save the premium, but a dry spell cuts your yield. No safety net.',
        fact: 'Risk tools work best when your farm is already in the formal system.',
        resource: {harvest: 1}
      }
    ]
  },
  {
    id: 'liv_farmer_3b', chapter: 0, role: 'FARMER', branchOnly: true,
    icon: '📉', title: 'FAILED CROP',
    body: 'With weak fertiliser your stand is poor. A neighbour with a TPIN offers to sub-contract part of your lodge order — if you formalise.',
    choices: [
      { key: 'A', text: 'Formalise, fix your inputs, and honour the lodge order together.',
        out: {kwacha: 300, wellbeing: 10, fund: 10, good: true},
        result: 'You rebuild trust with proper invoices. The lodge keeps you on the supplier list.',
        fact: 'Supply-chain compliance pressure from hotels and supermarkets is a major driver of farmer formalisation.',
        badge: 'REGISTERED', flag: 'HAS_TPIN', resource: {harvest: 2}
      },
      { key: 'B', text: 'Default on the order and disappear back to the cash market.',
        out: {kwacha: -100, wellbeing: -15, fund: -10, good: false},
        result: 'The lodge blacklists you. Word spreads among other formal buyers.',
        fact: 'Broken formal contracts are hard to repair — reputation is part of your tax and business capital.',
        flag: 'INFORMAL_FARMER'
      }
    ]
  },
  {
    id: 'liv_farmer_3c', chapter: 0, role: 'FARMER', branchOnly: true,
    icon: '🏕️', title: 'END OF SEASON',
    body: 'The tourist season winds down. You can still register before moving north — or double down on cash trading.',
    choices: [
      { key: 'A', text: 'Register for TPIN before leaving Livingstone.',
        out: {kwacha: -50, wellbeing: 10, fund: 8, good: true},
        result: 'You leave town visible to the state — and eligible for Kafue programmes.',
        fact: 'Getting a TPIN early is the single highest-leverage compliance step for small farmers.',
        badge: 'REGISTERED', flag: 'HAS_TPIN'
      },
      { key: 'B', text: 'Keep operating informally on the way to Kafue.',
        out: {kwacha: 50, wellbeing: -5, fund: -8, good: false},
        result: 'Short-term cash, long-term exclusion from FISP and formal markets.',
        fact: 'Informality compounds: each season without records makes the next formal step harder.',
        flag: 'INFORMAL_FARMER'
      }
    ]
  },
  {
    id: 'liv_farmer_4', chapter: 0, role: 'FARMER',
    icon: '👷', title: 'SEASONAL LABOUR',
    body: 'Harvest needs four extra hands for two weeks. A labour broker offers "no paperwork" workers. Another option is to hire properly with PAYE/NAPSA. Equipped crews (market kits) finish faster.',
    choices: [
      { key: 'A', text: 'Hire formally with a market-equipped crew (need harvest stock ready).',
        requireRes: { harvest: 2 },
        out: {kwacha: -600, wellbeing: 14, fund: 15, good: true},
        result: 'Workers are protected, your harvest moves fast, and you build a clean employment record.',
        fact: 'Even small employers must operate PAYE when they have employees. NAPSA is 5% employee + 5% employer (subject to a monthly ceiling).',
        flag: 'FAIR_EMPLOYER', badge: 'EMPLOYER', resource: { harvest: 3 }
      },
      { key: 'A2', text: 'Hire formally: register workers, deduct PAYE and pay NAPSA/NHIMA shares.',
        out: {kwacha: -600, wellbeing: 12, fund: 15, good: true},
        result: 'Costs more now, but workers are protected and you build a clean employment record as your farm scales.',
        fact: 'Even small employers must operate PAYE when they have employees. NAPSA is 5% employee + 5% employer (subject to a monthly ceiling).',
        flag: 'FAIR_EMPLOYER', badge: 'EMPLOYER'
      },
      { key: 'B', text: 'Pay cash daily with no deductions or records.',
        out: {kwacha: -350, wellbeing: -8, fund: -12, good: false},
        result: 'Cheaper payroll — until a labour officer or ZRA asks for your employment records.',
        fact: 'Cash wages with no PAYE/NAPSA expose both farmer and worker. Skills Development Levy may also apply as you grow.',
        flag: 'CASH_WAGES'
      },
      { key: 'C', text: 'Do the harvest alone to avoid the headache.',
        out: {kwacha: 0, wellbeing: -10, fund: 0, good: false},
        result: 'You save on wages but lose part of the crop to delays. Growth stalls.',
        fact: 'Refusing to hire is not a tax strategy — productive farms need labour and eventually a payroll system.',
        resource: {harvest: -1}
      }
    ]
  },
  {
    id: 'liv_farmer_5', chapter: 0, role: 'FARMER',
    icon: '🧾', title: 'TURNOVER TAX OR BOOKS?',
    body: 'Your seasonal sales are rising. A tax agent explains Turnover Tax (a simplified tax on gross sales for smaller businesses) versus keeping full accounts for income tax — farming profits can enjoy a reduced 10% rate.',
    choices: [
      { key: 'A', text: 'Keep simple records and file Turnover Tax while still small.',
        out: {kwacha: -200, wellbeing: 8, fund: 12, good: true},
        result: 'You stay compliant without complex accounts. ZRA sees a filing trail.',
        fact: 'Turnover Tax simplifies compliance for smaller traders. Thresholds and rates are set in the Income Tax Act and updated in budget amendments.',
        badge: 'FILER', flag: 'FILES_TAX'
      },
      { key: 'B', text: 'Start proper farm books aiming for the 10% farming tax rate.',
        out: {kwacha: -350, wellbeing: 10, fund: 15, good: true},
        result: 'Bookkeeping costs money now, but positions you for commercial farming incentives.',
        fact: 'Income from farming is taxed at a preferential 10% corporate rate — far below the standard company rate.',
        badge: 'FILER', flag: 'FILES_TAX', flags: ['FARM_BOOKS']
      },
      { key: 'C', text: 'File nothing — "ZRA will never notice a small farm".',
        out: {kwacha: 0, wellbeing: -5, fund: -15, good: false},
        result: 'Invisible income now becomes unexplained wealth later when you buy land or equipment.',
        fact: 'ZRA uses third-party data (banks, buyers, mobile money) to spot unregistered business activity.',
        flag: 'NON_FILER'
      }
    ]
  },

  // ── WORKER ────────────────────────────────────────────────────────────────
  {
    id: 'liv_worker_1', chapter: 0, role: 'WORKER',
    icon: '🧱', title: 'YOUR FIRST DAY',
    body: 'Build Zambia Construction welcomes you. HR says: "Before we process your salary, we need your TPIN and NRC." A friend whispers: "Just say you\'ll bring it next month — they\'ll still pay you."',
    choices: [
      { key: 'A', text: 'Register for a TPIN immediately.', nextEventId: 'liv_worker_2a',
        out: {kwacha: -100, wellbeing: 12, fund: 15, good: true},
        result: 'Employment records complete, salary processes on time. Promotions, loans and Tax Clearance stay on the table.',
        fact: 'Every employee should have their own TPIN for tax and payroll purposes.',
        resource: {payslips: 1, pensionPoints: 5},
        badge: 'REGISTERED', flag: 'FORMAL_JOB'
      },
      { key: 'B', text: 'Tell HR you\'ll register later.', nextEventId: 'liv_worker_2b',
        out: {kwacha: 0, wellbeing: -5, fund: -8, good: false},
        result: 'You begin work, but payroll is delayed and promotions wait until records are complete.',
        fact: 'Incomplete payroll records block PAYE filing and formal benefits.',
        flag: 'CASH_PAY'
      },
      { key: 'C', text: 'Use your cousin\'s TPIN.', nextEventId: 'liv_worker_2c',
        out: {kwacha: 200, wellbeing: -15, fund: -12, good: false},
        result: 'Payroll accepts it temporarily — until an audit shows the TPIN belongs to someone else.',
        fact: 'Using another person\'s TPIN is fraud and can suspend salary and trigger discipline.',
        flag: 'CASH_PAY'
      }
    ]
  },
  {
    id: 'liv_worker_2a', chapter: 0, role: 'WORKER', branchOnly: true,
    icon: '🏥', title: 'WORKPLACE INJURY',
    body: 'You slip on wet tiles carrying guest luggage. The clinic bill will be significant.',
    choices: [
      { key: 'A', text: 'Use NHIMA cover from your formal employment.', nextEventId: 'liv_worker_3a',
        out: {kwacha: 0, wellbeing: 20, fund: 5, good: true},
        result: 'NHIMA covers the approved care. You recover without draining savings.',
        fact: 'NHIMA contributions from formal employment unlock health insurance benefits when you need them most.',
        message: {sender: 'NHIMA', text: 'Claim reference approved. Present this at the registered facility.'}
      },
      { key: 'B', text: 'Also file a workers\' compensation report through your employer.', nextEventId: 'liv_worker_3a',
        out: {kwacha: 200, wellbeing: 22, fund: 8, good: true},
        result: 'Proper injury records protect you if disability or long absence follows.',
        fact: 'Workplace injury claims need formal employment and medical documentation — cash jobs leave you exposed.',
        resource: {payslips: 1}
      }
    ]
  },
  {
    id: 'liv_worker_2b', chapter: 0, role: 'WORKER', branchOnly: true,
    icon: '🏥', title: 'WORKPLACE INJURY',
    body: 'You slip on wet tiles. The manager says "you were never officially on payroll" so the lodge will not help.',
    choices: [
      { key: 'A', text: 'Pay the clinic bill from your savings.', nextEventId: 'liv_worker_3b',
        out: {kwacha: -600, wellbeing: -15, fund: -5, good: false},
        result: 'No NHIMA. No employer cover. Your cash advantage evaporates in one afternoon.',
        fact: 'Informal workers bear the full cost of medical emergencies.',
        message: {sender: 'Local Clinic', text: 'Balance due: K600. No insurance on file.'}
      },
      { key: 'B', text: 'Confront the manager and demand formalisation going forward.', nextEventId: 'liv_worker_3c',
        out: {kwacha: -400, wellbeing: 5, fund: 5, good: true},
        result: 'You still pay this bill, but the lodge finally registers you after a Ministry of Labour tip-off scare.',
        fact: 'Workers can report non-compliance. Employers who under-declare payroll risk penalties from ZRA, NAPSA and labour officers.',
        badge: 'EMPLOYER', flag: 'FORMAL_JOB', resource: {payslips: 1, pensionPoints: 3}
      }
    ]
  },
  {
    id: 'liv_worker_2c', chapter: 0, role: 'WORKER', branchOnly: true,
    icon: '📞', title: 'LABOUR HOTLINE',
    body: 'A colleague shares the Ministry of Labour contact. Your notes show unpaid public-holiday rates.',
    choices: [
      { key: 'A', text: 'Report the lodge anonymously and request proper contracts.', nextEventId: 'liv_worker_3c',
        out: {kwacha: 150, wellbeing: 10, fund: 10, good: true},
        result: 'Inspectors visit. Several staff are put on formal contracts with PAYE.',
        fact: 'Labour inspections often surface PAYE and NAPSA non-compliance at the same time.',
        badge: 'EMPLOYER', flag: 'FORMAL_JOB', resource: {payslips: 1, pensionPoints: 4}
      },
      { key: 'B', text: 'Do nothing — you need this job too much.', nextEventId: 'liv_worker_3b',
        out: {kwacha: 0, wellbeing: -8, fund: -8, good: false},
        result: 'The underpayment continues. Your future pension stays at zero.',
        fact: 'Silence preserves short-term cash flow but compounds long-term insecurity.',
        flag: 'CASH_PAY'
      }
    ]
  },
  {
    id: 'liv_worker_3a', chapter: 0, role: 'WORKER', branchOnly: true,
    icon: '📊', title: 'READING YOUR PAYSLIP',
    body: 'Your next payslip shows PAYE, NAPSA and NHIMA lines. A friend says the PAYE looks high.',
    choices: [
      { key: 'A', text: 'Check the monthly PAYE bands against your gross pay.',
        out: {kwacha: 0, wellbeing: 10, fund: 5, good: true},
        result: 'The figures match the current ZRA bands. You understand what each deduction funds.',
        fact: 'PAYE is progressive: lower portions of income are taxed at 0%, then higher slices at higher rates (bands change with the national budget).',
        resource: {payslips: 1}, flag: 'TAX_LITERATE'
      },
      { key: 'B', text: 'Ask payroll to stop NAPSA so you "take more cash".',
        out: {kwacha: 50, wellbeing: -10, fund: -10, good: false},
        result: 'Payroll refuses — and flags you as not understanding mandatory contributions.',
        fact: 'NAPSA contributions are statutory. Opting out is not a legal employee choice.',
        resource: {pensionPoints: -2}
      }
    ]
  },
  {
    id: 'liv_worker_3b', chapter: 0, role: 'WORKER', branchOnly: true,
    icon: '💸', title: 'BROKE AFTER MEDICAL',
    body: 'Your savings are thin. A mobile-money agent offers a quick loan at steep interest.',
    choices: [
      { key: 'A', text: 'Take the loan to survive the month.',
        out: {kwacha: 200, wellbeing: -10, fund: -5, debt: 350, good: false},
        result: 'Debt piles onto an already informal life. No employer reference for a bank loan.',
        fact: 'Formal payslips are often required for affordable credit — another hidden cost of cash jobs.'
      },
      { key: 'B', text: 'Cut spending and look for a formal employer in Kafue.',
        out: {kwacha: -50, wellbeing: 5, fund: 2, good: true},
        result: 'Painful month, but you resolve to never accept cash-only pay again.',
        fact: 'Choosing formality is partly a resilience strategy, not only a civic duty.',
        flag: 'SEEKS_FORMAL'
      }
    ]
  },
  {
    id: 'liv_worker_3c', chapter: 0, role: 'WORKER', branchOnly: true,
    icon: '✅', title: 'ON THE BOOKS',
    body: 'You finally receive a proper contract. Orientation covers tax deductions and your right to payslips.',
    choices: [
      { key: 'A', text: 'File every payslip in a folder (digital + paper).',
        out: {kwacha: 0, wellbeing: 12, fund: 5, good: true},
        result: 'Years from now, those payslips will prove your NAPSA history and employment.',
        fact: 'Keep payslips for at least several years — they support pension claims, loans and tax queries.',
        resource: {payslips: 2, pensionPoints: 5}, flag: 'TAX_LITERATE'
      }
    ]
  },
  {
    id: 'liv_worker_4', chapter: 0, role: 'WORKER',
    icon: '⏰', title: 'PUBLIC HOLIDAY SHIFT',
    body: 'Independence Day is a public holiday. The lodge roster still has you working a full shift. The law requires premium pay — and PAYE on that pay.',
    choices: [
      { key: 'A', text: 'Work the shift and insist the premium appears on your payslip.',
        out: {kwacha: 180, wellbeing: 8, fund: 8, good: true},
        result: 'You earn more, taxed correctly. The public fund gains PAYE from the premium too.',
        fact: 'Overtime and holiday premiums are taxable emoluments. Hiding them cheats both the worker and ZRA.',
        resource: {overtime: 1, payslips: 1}, flag: 'KNOWS_RIGHTS'
      },
      { key: 'B', text: 'Take a cash "holiday bonus" off the books instead.',
        out: {kwacha: 220, wellbeing: -5, fund: -10, good: false},
        result: 'Slightly more cash, no pension credit, and the lodge deepens its payroll fraud.',
        fact: 'Off-book bonuses are still income — and still illegal to hide from PAYE.',
        flag: 'CASH_BONUS'
      },
      { key: 'C', text: 'Refuse the shift without discussing pay rules.',
        out: {kwacha: 0, wellbeing: -3, fund: 0, good: false},
        result: 'You keep the holiday free but learn nothing about your rights — and earn nothing.',
        fact: 'Knowing labour + tax rules helps you negotiate fairly rather than only opting out.'
      }
    ]
  },

  // ── DEVELOPER ─────────────────────────────────────────────────────────────
  {
    id: 'liv_dev_1', chapter: 0, role: 'DEVELOPER',
    icon: '💻', title: 'YOUR FIRST CLIENT',
    body: '{player}, a Livingstone tourism operator wants your booking app — but finance will only pay a developer with a TPIN and a proper invoice. Without registration, you lose the client.',
    choices: [
      { key: 'A', text: 'Register for a TPIN and invoice the client formally.', nextEventId: 'liv_dev_2a',
        out: {kwacha: 1200, wellbeing: 12, fund: 14, good: true},
        result: 'The client pays. You now have a business identity ready for PACRA, tenders and growth.',
        fact: 'Corporate clients usually require a TPIN and tax invoice before paying freelancers or agencies.',
        badge: 'REGISTERED', flag: 'HAS_TPIN', flags: ['BIZ_REGISTERED'], resource: {codebase: 5, appRating: 3}
      },
      { key: 'B', text: 'Stay informal and ask them to pay cash / mobile money only.', nextEventId: 'liv_dev_2b',
        out: {kwacha: 400, wellbeing: -5, fund: -10, good: false},
        result: 'They walk. Informal freelancers miss corporate and government work.',
        fact: 'Mixing personal and business cash without a TPIN blocks bigger contracts.',
        flag: 'MIXED_FUNDS'
      },
      { key: 'C', text: 'Invoice through a friend\'s registered company.', nextEventId: 'liv_dev_2c',
        out: {kwacha: 900, wellbeing: -12, fund: -16, good: false},
        result: 'You get paid once — until both of you face questions about false invoicing.',
        fact: 'Operating under someone else\'s business registration is fraud and tax evasion.',
        flag: 'INVOICE_FRAUD'
      }
    ]
  },
  {
    id: 'liv_dev_2a', chapter: 0, role: 'DEVELOPER', branchOnly: true,
    icon: '📈', title: 'INTERNATIONAL CLIENT',
    body: 'A Johannesburg tour operator wants to license your booking API. They ask for a tax invoice and your registration details.',
    choices: [
      { key: 'A', text: 'Export the service officially with proper invoices.', nextEventId: 'liv_dev_3a',
        out: {kwacha: 2500, wellbeing: 15, fund: 18, good: true},
        result: 'Payment lands cleanly. Export of services is generally zero-rated for VAT when rules are met — you charge 0% VAT but can still reclaim inputs.',
        fact: 'Zero-rated exports are not the same as "no tax system" — you still register, invoice and file.',
        resource: {appRating: 5, codebase: 3},
        trade: {
          desc: 'TECH MARKET: "Capital gear for a growing studio."',
          items: [
            {name: 'Workstation Upgrade', cost: 1500, resource: {workstation: 1}, taxNote: 'Capital allowance may apply'},
            {name: 'Cloud Credits Bundle', cost: 400, resource: {codebase: 2}, taxNote: 'Claim input VAT if registered'}
          ]
        }
      },
      { key: 'B', text: 'Ask them to pay a personal mobile-money number to "skip paperwork".', nextEventId: 'liv_dev_3b',
        out: {kwacha: 1800, wellbeing: -8, fund: -12, good: false},
        result: 'They refuse — corporate procurement will not pay unregistered individuals that way.',
        fact: 'Cross-border clients almost always require formal invoices. Informality kills export deals.',
        resource: {appRating: 1}
      }
    ]
  },
  {
    id: 'liv_dev_2b', chapter: 0, role: 'DEVELOPER', branchOnly: true,
    icon: '📉', title: 'UNEXPLAINED DEPOSITS',
    body: 'Several client payments hit your personal account. ZRA issues a query: source of funds?',
    choices: [
      { key: 'A', text: 'Hire a tax agent, register properly, and settle what you owe.', nextEventId: 'liv_dev_3c',
        out: {kwacha: -900, wellbeing: -10, fund: 12, good: true},
        result: 'Penalties hurt, but you exit the grey zone with a clean TPIN and filing plan.',
        fact: 'Voluntary disclosure and proper registration beat waiting for a full assessment.',
        badge: 'REGISTERED', flag: 'HAS_TPIN', flags: ['BIZ_REGISTERED'],
        message: {sender: 'ZRA', text: 'NOTICE: Register and declare business income. Failure attracts penalties and interest.'}
      },
      { key: 'B', text: 'Ignore the letter and keep cashing out.', nextEventId: 'liv_dev_3d',
        out: {kwacha: 0, wellbeing: -15, fund: -20, good: false},
        result: 'Interest and penalties grow. A freeze threat appears on your account narrative.',
        fact: 'ZRA can assess unregistered business income using bank data and third-party information.',
        flag: 'ZRA_DEBT', debt: 0
      }
    ]
  },
  {
    id: 'liv_dev_2c', chapter: 0, role: 'DEVELOPER', branchOnly: true,
    icon: '🚨', title: 'INVOICE SCHEME EXPOSED',
    body: 'Your friend\'s company is audited. Your name appears on suspicious invoices.',
    choices: [
      { key: 'A', text: 'Cooperate, pay penalties, and register your own entity.', nextEventId: 'liv_dev_3c',
        out: {kwacha: -1200, wellbeing: -15, fund: 5, good: false},
        result: 'Expensive lesson. You are marked for closer monitoring — but you can still rebuild legally.',
        fact: 'Invoice mills and VAT fraud rings are a major ZRA enforcement focus.',
        badge: 'REGISTERED', flag: 'HAS_TPIN', flags: ['BIZ_REGISTERED', 'PRIOR_FRAUD']
      },
      { key: 'B', text: 'Deny everything and go offline.', nextEventId: 'liv_dev_3d',
        out: {kwacha: -500, wellbeing: -20, fund: -25, good: false},
        result: 'Clients ghost you. Reputation in the small Zambian tech scene is fragile.',
        fact: 'Digital freelancers are visible through app stores, domain payments and foreign inflows.',
        flag: 'ZRA_DEBT'
      }
    ]
  },
  {
    id: 'liv_dev_3a', chapter: 0, role: 'DEVELOPER', branchOnly: true,
    icon: '🧾', title: 'SMART INVOICE',
    body: 'ZRA\'s Smart Invoice system is rolling out for electronic invoicing. Early adopters look more tender-ready.',
    choices: [
      { key: 'A', text: 'Onboard Smart Invoice and issue compliant e-invoices.',
        out: {kwacha: -100, wellbeing: 10, fund: 12, good: true},
        result: 'Your invoices are trusted. Input VAT claims and client audits become smoother.',
        fact: 'Smart Invoice modernises VAT and related levy compliance beyond older EFD devices.',
        badge: 'FILER', flag: 'SMART_INVOICE'
      },
      { key: 'B', text: 'Keep using informal PDF invoices only.',
        out: {kwacha: 0, wellbeing: 0, fund: -5, good: false},
        result: 'Fine for a while — until a larger client or ZRA requires the mandated channel.',
        fact: 'Invoice compliance rules tighten over time; early adoption reduces scramble risk.'
      }
    ]
  },
  {
    id: 'liv_dev_3b', chapter: 0, role: 'DEVELOPER', branchOnly: true,
    icon: '🔄', title: 'PIVOT TO FORMAL',
    body: 'The SA client left. A local lodge will still pilot your app — if you invoice properly.',
    choices: [
      { key: 'A', text: 'Register and re-pitch with a tax invoice.',
        out: {kwacha: 600, wellbeing: 10, fund: 12, good: true},
        result: 'Smaller deal, but it restarts your formal track record.',
        fact: 'Local tourism SMEs also need invoices for their own tax files.',
        badge: 'REGISTERED', flag: 'HAS_TPIN', flags: ['BIZ_REGISTERED'], resource: {appRating: 2}
      },
      { key: 'B', text: 'Abandon the product and take cash gigs only.',
        out: {kwacha: 300, wellbeing: -8, fund: -10, good: false},
        result: 'Income continues, but you build no company asset and no compliance history for Lusaka tenders.',
        fact: 'Government and enterprise work almost always need tax clearance — built over time.',
        flag: 'CASH_GIGS'
      }
    ]
  },
  {
    id: 'liv_dev_3c', chapter: 0, role: 'DEVELOPER', branchOnly: true,
    icon: '📘', title: 'FILING RHYTHM',
    body: 'Your agent sets a calendar: provisional tax, annual return, and (if VAT-registered) periodic VAT returns.',
    choices: [
      { key: 'A', text: 'Follow the calendar and automate reminders.',
        out: {kwacha: -150, wellbeing: 12, fund: 10, good: true},
        result: 'Compliance becomes routine instead of crisis.',
        fact: 'Late filing and late payment attract fixed penalties plus interest.',
        badge: 'FILER', flag: 'FILES_TAX'
      }
    ]
  },
  {
    id: 'liv_dev_3d', chapter: 0, role: 'DEVELOPER', branchOnly: true,
    icon: '⛔', title: 'ACCOUNT PRESSURE',
    body: 'Unpaid assessments hang over you. A family member offers to lend money if you formalise.',
    choices: [
      { key: 'A', text: 'Borrow, settle, and register.',
        out: {kwacha: -400, wellbeing: 5, fund: 10, debt: 400, good: true},
        result: 'Debt is real, but the ZRA cloud lifts enough to keep trading legally.',
        fact: 'Clearing tax debt protects your ability to get a Tax Clearance Certificate later.',
        badge: 'REGISTERED', flag: 'HAS_TPIN', flags: ['BIZ_REGISTERED', 'FILES_TAX']
      },
      { key: 'B', text: 'Keep dodging and hope for amnesty someday.',
        out: {kwacha: 0, wellbeing: -12, fund: -15, good: false},
        result: 'Amnesties are rare and never guaranteed. Interest does not sleep.',
        fact: 'Tax debts accrue interest; waiting is usually more expensive than engaging early.',
        flag: 'ZRA_DEBT'
      }
    ]
  },
  {
    id: 'liv_dev_4', chapter: 0, role: 'DEVELOPER',
    icon: '💼', title: 'WITHHOLDING TAX SHOCK',
    body: 'A lodge pays your consultancy fee but withholds 15% as withholding tax on management/consultancy services. Your friend says that means you "already paid all tax".',
    choices: [
      { key: 'A', text: 'Treat WHT as a credit and still file your income tax return.',
        out: {kwacha: 0, wellbeing: 10, fund: 12, good: true},
        result: 'Correct approach: withholding is often a credit toward your final income tax, not always the final word.',
        fact: 'Withholding tax on consultancy/management fees is common in Zambia. Residents and non-residents face different rates; always reconcile on your return.',
        badge: 'FILER', flag: 'UNDERSTANDS_WHT'
      },
      { key: 'B', text: 'Ignore filing because "tax was already taken".',
        out: {kwacha: 100, wellbeing: -5, fund: -10, good: false},
        result: 'If your final liability exceeds WHT credits — or if returns were still required — you remain non-compliant.',
        fact: 'WHT credits do not automatically equal a full final return. Keep certificates and file.',
        flag: 'WHT_MISUNDERSTAND'
      },
      { key: 'C', text: 'Demand the lodge pay you gross with no WHT.',
        out: {kwacha: 0, wellbeing: -5, fund: -5, good: false},
        result: 'They cannot — the law may oblige them to withhold. You look unprofessional.',
        fact: 'The payer often has a legal duty to withhold. Fighting it usually fails.'
      }
    ]
  },

  // ── DOCTOR ────────────────────────────────────────────────────────────────
  {
    id: 'liv_doc_1', chapter: 0, role: 'DOCTOR',
    icon: '🩺', title: 'A DREAM BECOMES REALITY',
    body: '{player}, after UTH internship you found a small building for your first clinic. Your accountant lists PACRA, TPIN and Health Professions Council registration. A friend says: "Just open first and register later."',
    choices: [
      { key: 'A', text: 'Register everything before opening.', nextEventId: 'liv_doc_2a',
        out: {kwacha: -8000, wellbeing: 12, fund: 15, good: true},
        result: 'The clinic opens a week later. Government contracts, insurance partnerships and loan eligibility unlock.',
        fact: 'Every business should register before commencing operations.',
        badge: 'REGISTERED', flag: 'HAS_TPIN', resource: {clinicRep: 15, medicalSupplies: 2}
      },
      { key: 'B', text: 'Open immediately and register later.', nextEventId: 'liv_doc_2b',
        out: {kwacha: 500, wellbeing: 5, fund: -10, good: false},
        result: 'You earn sooner — but cannot partner with insurers and audit risk climbs.',
        fact: 'Unregistered clinics are locked out of NHIMA and corporate medical schemes.',
        flag: 'DIRTY_IMPORT', resource: {clinicRep: -5}
      },
      { key: 'C', text: 'Borrow another doctor\'s business documents.', nextEventId: 'liv_doc_2c',
        out: {kwacha: 0, wellbeing: -15, fund: -18, good: false},
        result: 'The clinic opens fast — until fraud investigation threatens closure and reputation.',
        fact: 'Using another practitioner\'s registration is fraud and can end a medical career.',
        flag: 'DIRTY_IMPORT', resource: {clinicRep: -15}
      }
    ]
  },
  {
    id: 'liv_doc_2a', chapter: 0, role: 'DOCTOR', branchOnly: true,
    icon: '📝', title: 'HPCZ INSPECTION',
    body: 'The Health Professions Council of Zambia inspects your clinic. They want licence proof and a valid tax clearance certificate.',
    choices: [
      { key: 'A', text: 'Present current licence and tax clearance.', nextEventId: 'liv_doc_3a',
        out: {kwacha: 0, wellbeing: 15, fund: 8, good: true},
        result: 'You pass. Tourist-season walk-ins increase after a clean inspection notice.',
        fact: 'Professional licences increasingly require tax clearance — linking health regulation to ZRA compliance.',
        badge: 'FILER', flag: 'TAX_CLEARANCE', resource: {clinicRep: 10},
        trade: {
          desc: 'MEDICAL SUPPLIER: "Invoiced stock for compliant clinics."',
          items: [
            {name: 'Vaccine Batch', cost: 1500, resource: {medicalSupplies: 5}, taxNote: 'Many medical supplies have special VAT treatment'},
            {name: 'Sterile Kits', cost: 800, resource: {medicalSupplies: 3}, taxNote: 'Keep invoices for input claims / expenses'}
          ]
        }
      },
      { key: 'B', text: 'Try to postpone — clearance expired last month.', nextEventId: 'liv_doc_3b',
        out: {kwacha: -500, wellbeing: -10, fund: -5, good: false},
        result: 'Conditional pass only. You must renew clearance within 14 days or face closure risk.',
        fact: 'Expired tax clearance can freeze licence renewals and facility operations.',
        flag: 'CLEARANCE_LAPSE'
      }
    ]
  },
  {
    id: 'liv_doc_2b', chapter: 0, role: 'DOCTOR', branchOnly: true,
    icon: '📝', title: 'HPCZ INSPECTION',
    body: 'Inspectors notice an undocumented ultrasound with damaged seals.',
    choices: [
      { key: 'A', text: 'Admit the import problem and start a formal regularisation plan.', nextEventId: 'liv_doc_3c',
        out: {kwacha: -2500, wellbeing: -10, fund: 5, good: false},
        result: 'Fines hurt, but cooperation prevents a full shutdown.',
        fact: 'Uncertified equipment endangers patients and violates health regulations — separate from tax offences.',
        resource: {clinicRep: -15}, flag: 'ON_PROBATION'
      },
      { key: 'B', text: 'Hide the machine in a back room.', nextEventId: 'liv_doc_3d',
        out: {kwacha: -4000, wellbeing: -20, fund: -10, good: false},
        result: 'They find it. Heavy fine, public embarrassment, and a report to other regulators.',
        fact: 'Cover-ups multiply penalties across health and tax authorities.',
        resource: {clinicRep: -25}, flag: 'ON_PROBATION'
      }
    ]
  },
  {
    id: 'liv_doc_2c', chapter: 0, role: 'DOCTOR', branchOnly: true,
    icon: '🧾', title: 'TPIN & PRACTICE BOOKS',
    body: 'Your accountant says private clinics must track income carefully — cash patients, insurance, and company retainers all count.',
    choices: [
      { key: 'A', text: 'Open a practice bank account and issue receipts for every visit.', nextEventId: 'liv_doc_3a',
        out: {kwacha: -100, wellbeing: 10, fund: 12, good: true},
        result: 'Clean books make NHIMA claims and ZRA filings straightforward.',
        fact: 'Cash-heavy clinics are audit targets when deposits do not match declared income.',
        badge: 'REGISTERED', flag: 'HAS_TPIN', flags: ['CLINIC_BOOKS'], resource: {clinicRep: 5}
      },
      { key: 'B', text: 'Keep a dual system: official receipts for some, cash drawer for others.', nextEventId: 'liv_doc_3b',
        out: {kwacha: 400, wellbeing: -8, fund: -15, good: false},
        result: 'Short-term cash, long-term risk. Staff learn that cheating is normal.',
        fact: 'Suppressing clinic receipts is tax evasion and undermines NHIMA fraud controls.',
        flag: 'SUPPRESSED_RECEIPTS'
      }
    ]
  },
  {
    id: 'liv_doc_3a', chapter: 0, role: 'DOCTOR', branchOnly: true,
    icon: '💉', title: 'NHIMA PATIENTS',
    body: 'NHIMA-registered patients arrive. They need formal invoices tied to approved services.',
    choices: [
      { key: 'A', text: 'Enrol as a provider and bill NHIMA correctly.',
        out: {kwacha: 1200, wellbeing: 15, fund: 10, good: true},
        result: 'Steady patient flow. Claims process slowly but reliably.',
        fact: 'NHIMA provider payments require formal registration and proper documentation — another reason clinics formalise.',
        resource: {patientQueue: 5, clinicRep: 8}, flag: 'NHIMA_PROVIDER'
      },
      { key: 'B', text: 'Only accept cash patients to avoid claim paperwork.',
        out: {kwacha: 600, wellbeing: -5, fund: -5, good: false},
        result: 'You turn away people who need care — and shrink your legitimate market.',
        fact: 'Insurance and public schemes expand the paying patient pool for compliant clinics.',
        resource: {patientQueue: -2}
      }
    ]
  },
  {
    id: 'liv_doc_3b', chapter: 0, role: 'DOCTOR', branchOnly: true,
    icon: '⚠️', title: 'CLEARANCE SPRINT',
    body: 'You have days to restore tax clearance. Returns are overdue.',
    choices: [
      { key: 'A', text: 'File outstanding returns and pay what you can.',
        out: {kwacha: -800, wellbeing: 5, fund: 10, good: true},
        result: 'Clearance is restored. The clinic stays open.',
        fact: 'Tax clearance is often mandatory for professional renewals and major transactions.',
        flag: 'TAX_CLEARANCE', badge: 'FILER'
      },
      { key: 'B', text: 'Bribe a contact to "fast-track" a fake clearance.',
        out: {kwacha: -1000, wellbeing: -20, fund: -25, good: false},
        result: 'The scheme collapses. Now you face corruption and tax charges.',
        fact: 'Forged tax documents are a serious offence — never a shortcut.',
        flag: 'CORRUPTION'
      }
    ]
  },
  {
    id: 'liv_doc_3c', chapter: 0, role: 'DOCTOR', branchOnly: true,
    icon: '🔧', title: 'REPLACE THE MACHINE',
    body: 'Regulators bar the smuggled ultrasound until replaced with a certified unit.',
    choices: [
      { key: 'A', text: 'Import a replacement the legal way.',
        out: {kwacha: -9000, wellbeing: 10, fund: 10, good: true},
        result: 'Painful double spend, but your clinic is legitimate again.',
        fact: 'Compliance after the fact often costs more than doing it right first.',
        flag: 'CLEAN_IMPORT', resource: {medicalSupplies: 8, clinicRep: 5}
      },
      { key: 'B', text: 'Operate without imaging and refer patients away.',
        out: {kwacha: -200, wellbeing: -5, fund: 0, good: false},
        result: 'You stay open but lose revenue and reputation.',
        fact: 'Service quality and tax compliance both shape whether patients trust private care.',
        resource: {clinicRep: -5}
      }
    ]
  },
  {
    id: 'liv_doc_3d', chapter: 0, role: 'DOCTOR', branchOnly: true,
    icon: '🚪', title: 'NEAR CLOSURE',
    body: 'A suspension notice is on the table. Community leaders ask you to fix this — the area needs a doctor.',
    choices: [
      { key: 'A', text: 'Accept full regularisation: fines, training, clean imports.',
        out: {kwacha: -3000, wellbeing: 8, fund: 8, good: true},
        result: 'Hard reset. You keep the clinic with strict conditions.',
        fact: 'Second chances exist when practitioners engage regulators honestly.',
        flag: 'CLEAN_IMPORT', resource: {clinicRep: 5}
      },
      { key: 'B', text: 'Abandon Livingstone and try to open quietly elsewhere.',
        out: {kwacha: -500, wellbeing: -15, fund: -15, good: false},
        result: 'Your record follows you through licensing databases.',
        fact: 'Regulatory black marks travel — especially in licensed professions.',
        flag: 'ON_PROBATION'
      }
    ]
  },
  {
    id: 'liv_doc_4', chapter: 0, role: 'DOCTOR',
    icon: '👥', title: 'FIRST NURSE HIRE',
    body: 'Patient volume needs a nurse. Will you run payroll correctly from day one?',
    choices: [
      { key: 'A', text: 'Register as an employer: PAYE, NAPSA, NHIMA, and Skills Development Levy awareness.',
        out: {kwacha: -700, wellbeing: 12, fund: 18, good: true},
        result: 'Higher admin burden, but you attract better staff and sleep at night.',
        fact: 'Skills Development Levy (commonly 0.5% of payroll) applies to eligible employers alongside PAYE.',
        badge: 'EMPLOYER', flag: 'FAIR_EMPLOYER', resource: {clinicRep: 5}
      },
      { key: 'B', text: 'Pay the nurse a flat cash amount "like family".',
        out: {kwacha: -400, wellbeing: -8, fund: -12, good: false},
        result: 'Cheaper until the nurse is injured or ZRA/NAPSA asks for schedules.',
        fact: 'Calling someone "family" does not remove employment tax duties if the relationship is employment.',
        flag: 'CASH_WAGES'
      }
    ]
  },

  // ── PHARMACIST ────────────────────────────────────────────────────────────
  {
    id: 'liv_pharm_1', chapter: 0, role: 'PHARMACIST',
    icon: '💊', title: 'OPENING HEALTHPLUS PHARMACY',
    body: '{player}, the shop for your new pharmacy is ready. Advisor checklist — PACRA, ZRA TPIN, pharmacy licence. Your cousin laughs: "Open first, fix paperwork later."',
    choices: [
      { key: 'A', text: 'Complete every registration before opening.', nextEventId: 'liv_pharm_2a',
        out: {kwacha: -10000, wellbeing: 12, fund: 18, good: true},
        result: 'Two weeks of paperwork unlocks tenders, bank loans and medical-aid partnerships.',
        fact: 'Businesses should obtain the necessary registrations before beginning operations.',
        badge: 'REGISTERED', flag: 'HAS_TPIN', resource: {prescriptions: 3, pharmacyTier: 1}
      },
      { key: 'B', text: 'Open first and register later.', nextEventId: 'liv_pharm_2b',
        out: {kwacha: 800, wellbeing: 5, fund: -12, good: false},
        result: 'Customers buy immediately — some suppliers refuse unregistered pharmacies. Audit risk rises.',
        fact: 'Unregistered pharmacies struggle with authorised distributors and licensing renewals.',
        flag: 'DIRTY_STOCK'
      },
      { key: 'C', text: 'Borrow another pharmacy\'s registration details.', nextEventId: 'liv_pharm_2c',
        out: {kwacha: 0, wellbeing: -18, fund: -20, good: false},
        result: 'Business starts quickly — until a supplier spots the fraud and authorities investigate.',
        fact: 'Borrowing another business\'s registration is fraud and can suspend your licence.',
        flag: 'DIRTY_STOCK', resource: {prescriptions: -1}
      }
    ]
  },
  {
    id: 'liv_pharm_2a', chapter: 0, role: 'PHARMACIST', branchOnly: true,
    icon: '🧾', title: 'ZRA SPOT CHECK',
    body: 'ZRA visits tourist-district pharmacies. They want purchase invoices, sales records and stock counts.',
    choices: [
      { key: 'A', text: 'Open your organised books and invoices.', nextEventId: 'liv_pharm_3a',
        out: {kwacha: 0, wellbeing: 15, fund: 12, good: true},
        result: 'Smooth check. You receive informal praise and a compliance sticker for the window.',
        fact: 'Good record-keeping turns audits into short visits instead of multi-week nightmares.',
        message: {sender: 'ZRA', text: 'Spot check complete. Status: Satisfactory records.'},
        badge: 'FILER', flag: 'AUDIT_CLEAN'
      },
      { key: 'B', text: 'Offer "tea money" to speed them along.', nextEventId: 'liv_pharm_3b',
        out: {kwacha: -300, wellbeing: -20, fund: -25, good: false},
        result: 'They refuse and escalate. Attempted bribery is now part of the file.',
        fact: 'Bribing a revenue officer is a criminal offence on top of any tax issue.',
        flag: 'CORRUPTION'
      }
    ]
  },
  {
    id: 'liv_pharm_2b', chapter: 0, role: 'PHARMACIST', branchOnly: true,
    icon: '🧾', title: 'ZRA SPOT CHECK',
    body: 'Stock on shelves does not match any purchase invoices. Several packs are near expiry.',
    choices: [
      { key: 'A', text: 'Confess the cash purchase and accept assessment.', nextEventId: 'liv_pharm_3c',
        out: {kwacha: -1800, wellbeing: -12, fund: 5, good: false},
        result: 'Presumptive assessment hurts, but cooperation limits further damage.',
        fact: 'Without invoices ZRA can estimate tax using stock and industry benchmarks.',
        flag: 'UNDER_ASSESSMENT'
      },
      { key: 'B', text: 'Claim the stock was a "gift from a relative".', nextEventId: 'liv_pharm_3d',
        out: {kwacha: -2500, wellbeing: -18, fund: -10, good: false},
        result: 'The story collapses. Penalties rise for false statements.',
        fact: 'False declarations during an audit aggravate penalties.',
        flag: 'UNDER_ASSESSMENT'
      }
    ]
  },
  {
    id: 'liv_pharm_2c', chapter: 0, role: 'PHARMACIST', branchOnly: true,
    icon: '⚖️', title: 'MIXED BOOKS',
    body: 'Auditors ask you to reconcile every pack. The informal half has no paper trail.',
    choices: [
      { key: 'A', text: 'Write off / quarantine undocumented stock and go fully formal.', nextEventId: 'liv_pharm_3a',
        out: {kwacha: -800, wellbeing: 5, fund: 8, good: true},
        result: 'Painful stock loss, clean future. You commit to authorised suppliers only.',
        fact: 'A clean break from informal stock is often cheaper than endless reconciliation risk.',
        flag: 'CLEAN_STOCK', resource: {drugInventory: -4}, badge: 'FILER'
      },
      { key: 'B', text: 'Keep juggling two ledgers.', nextEventId: 'liv_pharm_3d',
        out: {kwacha: 200, wellbeing: -10, fund: -15, good: false},
        result: 'You "win" today. The next audit will dig deeper.',
        fact: 'Dual ledgers are a classic fraud pattern investigators are trained to spot.',
        flag: 'MIXED_STOCK'
      }
    ]
  },
  {
    id: 'liv_pharm_3a', chapter: 0, role: 'PHARMACIST', branchOnly: true,
    icon: '🏷️', title: 'VAT ON THE SHELF',
    body: 'Not everything in a pharmacy is taxed the same. Essential medicines may be exempt; cosmetics and some general goods are standard-rated at 16%.',
    choices: [
      { key: 'A', text: 'Train staff to rate items correctly and show VAT on receipts where due.',
        out: {kwacha: -100, wellbeing: 10, fund: 12, good: true},
        result: 'Correct VAT treatment protects patients and your returns.',
        fact: 'Mis-rating VAT (charging on exempt meds or skipping VAT on taxable goods) creates assessments both ways.',
        flag: 'VAT_AWARE', resource: {prescriptions: 2}
      },
      { key: 'B', text: 'Charge 16% on everything "to be safe".',
        out: {kwacha: 150, wellbeing: -5, fund: -5, good: false},
        result: 'Customers complain; you may be collecting VAT you cannot lawfully keep.',
        fact: 'Over-charging VAT on exempt supplies is also non-compliance.',
        flag: 'VAT_ERRORS'
      }
    ]
  },
  {
    id: 'liv_pharm_3b', chapter: 0, role: 'PHARMACIST', branchOnly: true,
    icon: '🚔', title: 'INTEGRITY FAIL',
    body: 'Anti-corruption processes begin. Your pharmacy licence renewal is at risk.',
    choices: [
      { key: 'A', text: 'Cooperate fully and rebuild compliance culture.',
        out: {kwacha: -1500, wellbeing: 0, fund: 5, good: true},
        result: 'You keep the licence under strict monitoring.',
        fact: 'Integrity failures follow professionals across regulators — pharmacy council, ZRA, police.',
        flag: 'ON_PROBATION'
      },
      { key: 'B', text: 'Sell the shop quickly for cash.',
        out: {kwacha: 1000, wellbeing: -15, fund: -20, good: false},
        result: 'You exit Livingstone under a cloud. Future licences get harder.',
        fact: 'Selling assets while under investigation can raise further legal issues.',
        flag: 'CORRUPTION'
      }
    ]
  },
  {
    id: 'liv_pharm_3c', chapter: 0, role: 'PHARMACIST', branchOnly: true,
    icon: '♻️', title: 'REBUILD SUPPLY CHAIN',
    body: 'After the assessment you need safe stock before the next tourist weekend.',
    choices: [
      { key: 'A', text: 'Switch 100% to authorised distributors.',
        out: {kwacha: -2800, wellbeing: 10, fund: 10, good: true},
        result: 'Margins thinner, sleep better, patients safer.',
        fact: 'Patient safety and tax compliance reinforce each other in pharmacy retail.',
        flag: 'CLEAN_STOCK', resource: {drugInventory: 10}
      },
      { key: 'B', text: 'One last cheap cash run to recover losses.',
        out: {kwacha: -1200, wellbeing: -12, fund: -12, good: false},
        result: 'You dig the hole deeper.',
        fact: 'Repeating the same informal buy after an audit is high-risk behaviour.',
        flag: 'DIRTY_STOCK', resource: {drugInventory: 5}
      }
    ]
  },
  {
    id: 'liv_pharm_3d', chapter: 0, role: 'PHARMACIST', branchOnly: true,
    icon: '📉', title: 'TRUST DEFICIT',
    body: 'Word spreads that your shop failed a check. A lodge clinic stops referring patients.',
    choices: [
      { key: 'A', text: 'Publish a compliance turnaround: new SOPs, formal suppliers only.',
        out: {kwacha: -500, wellbeing: 8, fund: 8, good: true},
        result: 'Slow reputation recovery begins.',
        fact: 'In healthcare retail, compliance is a marketing asset as well as a legal duty.',
        flag: 'CLEAN_STOCK', resource: {pharmacyTier: 0, prescriptions: 1}
      },
      { key: 'B', text: 'Discount heavily to win cash customers back.',
        out: {kwacha: 300, wellbeing: -5, fund: -5, good: false},
        result: 'Volume returns without fixing root cause.',
        fact: 'Price wars do not replace invoice integrity.',
        flag: 'DIRTY_STOCK'
      }
    ]
  },
  {
    id: 'liv_pharm_4', chapter: 0, role: 'PHARMACIST',
    icon: '📱', title: 'SMART INVOICE AT THE TILL',
    body: 'A consultant says Smart Invoice will soon be expected for more taxpayers — not only classic VAT EFD users.',
    choices: [
      { key: 'A', text: 'Adopt Smart Invoice early for pharmacy sales.',
        out: {kwacha: -250, wellbeing: 10, fund: 12, good: true},
        result: 'Your till and ZRA stay in sync. Stock modules help expiry control too.',
        fact: 'Smart Invoice extends electronic fiscal control across VAT and related levies.',
        badge: 'FILER', flag: 'SMART_INVOICE'
      },
      { key: 'B', text: 'Wait until enforcement is unavoidable.',
        out: {kwacha: 0, wellbeing: -3, fund: -6, good: false},
        result: 'You save setup time now and risk a rushed, error-filled onboarding later.',
        fact: 'Late adopters often face downtime during peak sales when mandates hit.',
        flag: 'DELAYED_EINV'
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // KAFUE — CHAPTER 1
  // ═══════════════════════════════════════════════════════════════════════════

  // ── FARMER ────────────────────────────────────────────────────────────────
  {
    id: 'kaf_farmer_1', chapter: 1, role: 'FARMER', requireFlag: 'HAS_TPIN',
    icon: '🌽', title: 'THE FISP WINDOW',
    body: 'FISP (Farmer Input Support Programme) is distributing subsidised fertiliser. You need TPIN details and cooperative membership. Tax revenue funds this programme.',
    choices: [
      { key: 'A', text: 'Present documents and claim your FISP allocation.', nextEventId: 'kaf_farmer_1a',
        out: {kwacha: -400, wellbeing: 15, fund: 8, good: true},
        result: 'You pay the farmer contribution and receive subsidised inputs worth far more.',
        fact: 'FISP is financed by taxpayers. Eligibility rules exist to target support and reduce ghost beneficiaries.',
        resource: {fertiliser: 10}, flag: 'FISP_BENEFICIARY'
      },
      { key: 'B', text: 'Bribe a cooperative official to get a double allocation.', nextEventId: 'kaf_farmer_1b',
        out: {kwacha: -700, wellbeing: -15, fund: -20, good: false},
        result: 'An ACC tip-off nets the official. Your money vanishes with the scheme.',
        fact: 'Subsidy fraud steals from other farmers and from the tax-funded programme itself.',
        flag: 'SUBSIDY_FRAUD'
      },
      { key: 'C', text: 'Skip FISP and buy full-price inputs with invoices.', nextEventId: 'kaf_farmer_1c',
        out: {kwacha: -1200, wellbeing: 5, fund: 5, good: true},
        result: 'More expensive, but fully independent and cleanly documented for your farm books.',
        fact: 'Commercial farmers often outgrow subsidy programmes yet still rely on the 10% farming tax rate.',
        resource: {fertiliser: 8}, flag: 'COMMERCIAL_PATH'
      }
    ]
  },
  {
    id: 'kaf_farmer_1x', chapter: 1, role: 'FARMER', excludeFlag: 'HAS_TPIN',
    icon: '🚫', title: 'LOCKED OUT OF FISP',
    body: 'Without a TPIN you cannot complete FISP registration. Other farmers load subsidised fertiliser around you.',
    choices: [
      { key: 'A', text: 'Register for TPIN immediately and join the next window if possible.', nextEventId: 'kaf_farmer_1c',
        out: {kwacha: -50, wellbeing: 8, fund: 10, good: true},
        result: 'You may miss this cycle, but you unlock the next one — and formal buyers.',
        fact: 'Administrative exclusions from FISP are often really formalisation gaps.',
        badge: 'REGISTERED', flag: 'HAS_TPIN'
      },
      { key: 'B', text: 'Buy expensive black-market "FISP bags" from a tout.', nextEventId: 'kaf_farmer_1b',
        out: {kwacha: -900, wellbeing: -12, fund: -12, good: false},
        result: 'Diverted subsidy bags — illegal, and often adulterated.',
        fact: 'Secondary markets in subsidised fertiliser are a chronic leak in agricultural programmes.',
        flag: 'SUBSIDY_FRAUD', resource: {fertiliser: 3}
      },
      { key: 'C', text: 'Stay informal and plant with what you have.', nextEventId: 'kaf_farmer_1c',
        out: {kwacha: 0, wellbeing: -8, fund: -5, good: false},
        result: 'Yield stays low. The formalisation gap widens.',
        fact: 'Missing one subsidy cycle can set a small farm back an entire season.',
        resource: {fertiliser: 1}
      }
    ]
  },
  {
    id: 'kaf_farmer_1a', chapter: 1, role: 'FARMER', branchOnly: true,
    icon: '🚚', title: 'FRA DEPOT',
    body: 'The Food Reserve Agency is buying maize at the announced price — but only with farmer IDs and clean paperwork.',
    choices: [
      { key: 'A', text: 'Sell to FRA with full documentation.',
        out: {kwacha: 2000, wellbeing: 12, fund: 10, good: true},
        result: 'Reliable offtake. Payment may be slow, but it is official.',
        fact: 'State buyers create formal price floors — and formal income trails for tax.',
        resource: {harvest: -3}, flag: 'FRA_SELLER'
      },
      { key: 'B', text: 'Sell to a briefcase buyer for faster cash, no invoice.',
        out: {kwacha: 1600, wellbeing: -5, fund: -8, good: false},
        result: 'Faster money, weaker price, no audit trail for your farm growth story.',
        fact: 'Side-selling can undermine both food-security programmes and your own formal records.',
        resource: {harvest: -3}
      }
    ]
  },
  {
    id: 'kaf_farmer_1b', chapter: 1, role: 'FARMER', branchOnly: true,
    icon: '⚖️', title: 'SUBSIDY FALLOUT',
    body: 'Investigators interview cooperative members. Your name is in a notebook.',
    choices: [
      { key: 'A', text: 'Tell the truth and return any wrongful benefit.',
        out: {kwacha: -500, wellbeing: 0, fund: 5, good: true},
        result: 'You avoid the worst charges. Trust rebuilds slowly.',
        fact: 'Cooperating with subsidy investigations is better than compounding fraud.',
        flag: 'HAS_TPIN'
      },
      { key: 'B', text: 'Deny everything.',
        out: {kwacha: -200, wellbeing: -15, fund: -15, good: false},
        result: 'You remain a person of interest. Future FISP access is blocked.',
        fact: 'Fraud flags can ban farmers from programmes for years.',
        flag: 'SUBSIDY_FRAUD'
      }
    ]
  },
  {
    id: 'kaf_farmer_1c', chapter: 1, role: 'FARMER', branchOnly: true,
    icon: '📘', title: 'EXTENSION OFFICER',
    body: 'A government extension officer (funded by taxes) offers free advice on soil and record-keeping for the 10% farming tax regime.',
    choices: [
      { key: 'A', text: 'Take the training and start a simple harvest ledger.',
        out: {kwacha: 0, wellbeing: 12, fund: 8, good: true},
        result: 'Better yields and books that support the preferential farming tax rate.',
        fact: 'Public agricultural extension is a classic tax-funded service that multiplies farm productivity.',
        flag: 'FARM_BOOKS', resource: {harvest: 3}
      },
      { key: 'B', text: 'Skip it — "I already know farming".',
        out: {kwacha: 0, wellbeing: -3, fund: -3, good: false},
        result: 'You miss both agronomy tips and compliance coaching.',
        fact: 'Tax literacy for farmers is increasingly part of commercial agriculture support.'
      }
    ]
  },
  {
    id: 'kaf_farmer_2', chapter: 1, role: 'FARMER',
    icon: '🏭', title: 'AGRO-PROCESSING IDEA',
    body: 'A miller suggests you process grain into mealie meal. Agro-processing can also enjoy the 10% preferential tax rate when it qualifies.',
    choices: [
      { key: 'A', text: 'Invest formally in a small mill with invoices and TPIN on contracts.',
        out: {kwacha: -2000, wellbeing: 15, fund: 15, good: true},
        result: 'You capture more value per kilogram and create local jobs — on the books.',
        fact: 'Agro-processing income can qualify for the same 10% rate as farming, encouraging value addition.',
        resource: {tractor: 1, harvest: 2}, flag: 'AGRO_PROCESS', badge: 'VAT REG'
      },
      { key: 'B', text: 'Stay raw-commodity only to avoid "more tax complexity".',
        out: {kwacha: 0, wellbeing: 0, fund: 0, good: false},
        result: 'Simpler, but you leave margin on the table for middlemen.',
        fact: 'Tax complexity fears sometimes block growth that incentives were designed to unlock.'
      },
      { key: 'C', text: 'Run a hidden backyard mill with no licences.',
        out: {kwacha: 800, wellbeing: -10, fund: -15, good: false},
        result: 'Cash flows until health and tax inspectors arrive together.',
        fact: 'Food processing without licences risks public health actions, not only ZRA issues.',
        flag: 'ILLEGAL_MILL'
      }
    ]
  },
  {
    id: 'kaf_farmer_3', chapter: 1, role: 'FARMER',
    icon: '🌍', title: 'EXPORT ENQUIRY',
    body: 'A buyer wants non-traditional export produce. Exports of qualifying farming products can face preferential rates — but commercial exports need tax clearance and clean documents.',
    choices: [
      { key: 'A', text: 'Prepare export docs with tax clearance and formal contracts.',
        out: {kwacha: 3000, wellbeing: 15, fund: 18, good: true},
        result: 'First export shipment succeeds. You join a higher league of agriculture.',
        fact: 'Export of non-traditional products from farming/agro-processing can enjoy reduced corporate tax rates (commonly 10%).',
        flag: 'EXPORTER', badge: 'IMPORTER', requireFlag: 'HAS_TPIN'
      },
      { key: 'B', text: 'Try to export without clearance using a fixer.',
        out: {kwacha: -1000, wellbeing: -15, fund: -20, good: false},
        result: 'Shipment stuck. Fixer fees gone. Advance income tax risks if clearance rules are ignored.',
        fact: 'Missing tax clearance on commercial exports can trigger advance income tax and delays.',
        flag: 'FAILED_EXPORT'
      },
      { key: 'C', text: 'Decline and keep selling only locally.',
        out: {kwacha: 0, wellbeing: 0, fund: 0, good: true},
        result: 'Conservative choice — stable, smaller growth.',
        fact: 'Not every farm must export, but compliance readiness keeps the option open.'
      }
    ]
  },

  // ── WORKER ────────────────────────────────────────────────────────────────
  {
    id: 'kaf_worker_1', chapter: 1, role: 'WORKER',
    icon: '🏭', title: 'THE OVERTIME DISPUTE',
    body: 'You worked 20 hours of overtime at the industrial estate. It does not appear on your payslip. The supervisor offers a cash "thank you" instead.',
    choices: [
      { key: 'A', text: 'Report it and demand overtime on the formal payslip (with PAYE).', nextEventId: 'kaf_worker_1a',
        out: {kwacha: 450, wellbeing: 12, fund: 12, good: true},
        result: 'HR corrects the payslip. Overtime is paid and taxed. Your pensionable earnings rise.',
        fact: 'Overtime is taxable. Paying it off-book cheats PAYE and understates NAPSA earnings.',
        resource: {overtime: 1, payslips: 1, pensionPoints: 3}, flag: 'KNOWS_RIGHTS'
      },
      { key: 'B', text: 'Take the cash thank-you and stay quiet.', nextEventId: 'kaf_worker_1b',
        out: {kwacha: 500, wellbeing: -8, fund: -12, good: false},
        result: 'More cash this week, no pension credit, and the company normalises wage theft.',
        fact: 'Cash overtime is still income — hiding it is illegal for employer and risky for you.',
        flag: 'CASH_BONUS'
      },
      { key: 'C', text: 'Organise colleagues to approach the Ministry of Labour together.', nextEventId: 'kaf_worker_1c',
        out: {kwacha: 400, wellbeing: 15, fund: 15, good: true},
        result: 'Collective action triggers an inspection. Multiple workers are regularised.',
        fact: 'Payroll non-compliance is often systemic — one report can protect many employees.',
        resource: {overtime: 1, payslips: 1}, flag: 'KNOWS_RIGHTS', badge: 'EMPLOYER'
      }
    ]
  },
  {
    id: 'kaf_worker_1a', chapter: 1, role: 'WORKER', branchOnly: true,
    icon: '🏦', title: 'NAPSA STATEMENT',
    body: 'You check your NAPSA balance online. Months of formal work show up — including the corrected overtime.',
    choices: [
      { key: 'A', text: 'Download statements and set a yearly check reminder.',
        out: {kwacha: 0, wellbeing: 12, fund: 5, good: true},
        result: 'You catch a missing month from a previous employer and file a query.',
        fact: 'Workers should periodically verify NAPSA credits; errors are easier to fix early.',
        resource: {pensionPoints: 5}, flag: 'NAPSA_ACTIVE'
      }
    ]
  },
  {
    id: 'kaf_worker_1b', chapter: 1, role: 'WORKER', branchOnly: true,
    icon: '📉', title: 'MISSING CREDITS',
    body: 'A colleague who insisted on formal OT has a higher NAPSA balance than you for the same hours.',
    choices: [
      { key: 'A', text: 'Stop accepting cash OT and demand full payslips.',
        out: {kwacha: -50, wellbeing: 8, fund: 8, good: true},
        result: 'You course-correct before more damage accumulates.',
        fact: 'Every informal payment is a permanent hole in social security history.',
        flag: 'FORMAL_JOB'
      },
      { key: 'B', text: 'Keep taking cash — retirement feels far away.',
        out: {kwacha: 100, wellbeing: -5, fund: -8, good: false},
        result: 'Present bias wins. Future you will pay for it.',
        fact: 'Pension systems only work if contributions are actually remitted during working years.',
        flag: 'CASH_BONUS'
      }
    ]
  },
  {
    id: 'kaf_worker_1c', chapter: 1, role: 'WORKER', branchOnly: true,
    icon: '📜', title: 'INSPECTION WIN',
    body: 'Labour and NAPSA inspectors order back-payment of under-declared wages.',
    choices: [
      { key: 'A', text: 'Collect your arrears through the official process.',
        out: {kwacha: 700, wellbeing: 15, fund: 10, good: true},
        result: 'Back pay arrives with proper deductions. Justice with paperwork.',
        fact: 'Formal remedies take time but create enforceable outcomes.',
        resource: {payslips: 2, pensionPoints: 6}
      }
    ]
  },
  {
    id: 'kaf_worker_2', chapter: 1, role: 'WORKER',
    icon: '🤒', title: 'SICK LEAVE & NHIMA',
    body: 'Malaria knocks you down for a week. HR asks for a clinic note. You also need medicine.',
    choices: [
      { key: 'A', text: 'Use NHIMA at a registered facility and submit the note to HR.',
        out: {kwacha: -50, wellbeing: 18, fund: 5, good: true},
        result: 'Covered care + protected sick leave. Job intact.',
        fact: 'NHIMA and formal HR processes work together when both employment and contributions are real.',
        message: {sender: 'NHIMA', text: 'Outpatient claim accepted at registered facility.'}
      },
      { key: 'B', text: 'Buy street medicine and pretend you were not sick.',
        out: {kwacha: -80, wellbeing: -12, fund: -3, good: false},
        result: 'You relapse. HR starts a disciplinary file for no-shows.',
        fact: 'Avoiding formal care to "save time" often costs more in health and employment.',
        resource: {overtime: 0}
      },
      { key: 'C', text: 'If you are still on cash pay, negotiate unpaid time off.',
        out: {kwacha: -200, wellbeing: -8, fund: -5, good: false},
        result: 'No sick-pay culture in cash jobs. Income stops when you stop.',
        fact: 'Statutory sick-leave norms are far weaker when you are invisible on payroll.',
        requireFlag: 'CASH_PAY'
      }
    ]
  },
  {
    id: 'kaf_worker_3', chapter: 1, role: 'WORKER',
    icon: '📤', title: 'TRANSFER TO LUSAKA',
    body: 'Head office offers a Lusaka role with higher gross pay. You must decide based on net pay after PAYE/NAPSA/NHIMA — not just the headline salary.',
    choices: [
      { key: 'A', text: 'Accept and recalculate net pay using current PAYE bands.',
        out: {kwacha: 500, wellbeing: 12, fund: 10, good: true},
        result: 'You negotiate housing support after seeing the true net. Tax literacy pays.',
        fact: 'Always compare job offers on net pay. Higher gross can push you into higher PAYE bands.',
        flag: 'TAX_LITERATE', resource: {payslips: 1}
      },
      { key: 'B', text: 'Demand the raise "in cash on the side" to avoid PAYE.',
        out: {kwacha: 300, wellbeing: -10, fund: -15, good: false},
        result: 'HR refuses. Your request is logged as a red flag.',
        fact: 'Asking employers to evade PAYE can cost you the offer entirely.',
        flag: 'CASH_BONUS'
      }
    ]
  },

  // ── DEVELOPER ─────────────────────────────────────────────────────────────
  {
    id: 'kaf_dev_1', chapter: 1, role: 'DEVELOPER',
    icon: '💼', title: 'THE CO-OP CONTRACT',
    body: 'The grain cooperative wants you as an independent consultant, not an employee. They will withhold tax on fees. You must handle residual income tax yourself.',
    choices: [
      { key: 'A', text: 'Accept, keep WHT certificates, and plan your annual return.', nextEventId: 'kaf_dev_1a',
        out: {kwacha: 1800, wellbeing: 10, fund: 15, good: true},
        result: 'Strong contract. You price your fee knowing WHT will be deducted.',
        fact: 'Consultants often face withholding at source. File returns to square the final liability.',
        badge: 'FILER', flag: 'UNDERSTANDS_WHT', resource: {codebase: 4, appRating: 3}
      },
      { key: 'B', text: 'Insist on being paid as a full employee with PAYE instead.', nextEventId: 'kaf_dev_1b',
        out: {kwacha: 1200, wellbeing: 12, fund: 12, good: true},
        result: 'They agree to a fixed-term employment contract. Less upside, more security.',
        fact: 'Employment vs consultancy changes who remits PAYE vs who faces WHT — both can be compliant.',
        flag: 'FORMAL_JOB', resource: {payslips: 1}, badge: 'EMPLOYER'
      },
      { key: 'C', text: 'Ask for full cash with no deduction "like the last IT guy".', nextEventId: 'kaf_dev_1c',
        out: {kwacha: 2000, wellbeing: -8, fund: -15, good: false},
        result: 'They initially agree — then their auditor blocks the payment.',
        fact: 'Cooperatives that handle grain money are increasingly audit-sensitive.',
        flag: 'CASH_GIGS'
      }
    ]
  },
  {
    id: 'kaf_dev_1a', chapter: 1, role: 'DEVELOPER', branchOnly: true,
    icon: '🧮', title: 'PROVISIONAL TAX',
    body: 'Your agent recommends provisional income tax payments so you are not hit with a huge bill at year-end.',
    choices: [
      { key: 'A', text: 'Pay provisional tax on estimate of profits.',
        out: {kwacha: -500, wellbeing: 8, fund: 12, good: true},
        result: 'Cash-flow planning improves. Penalties for underestimation risk fall.',
        fact: 'Provisional tax smooths income tax for businesses and consultants across the charge year.',
        flag: 'FILES_TAX'
      },
      { key: 'B', text: 'Wait until the final return only.',
        out: {kwacha: 0, wellbeing: -3, fund: -5, good: false},
        result: 'You keep cash now but risk interest and a painful balancing payment.',
        fact: 'Delaying tax that will be due is expensive working-capital theatre, not a saving.'
      }
    ]
  },
  {
    id: 'kaf_dev_1b', chapter: 1, role: 'DEVELOPER', branchOnly: true,
    icon: '🏢', title: 'EMPLOYEE MODE',
    body: 'On payroll you notice Skills Development Levy and NAPSA lines on the company side of costs.',
    choices: [
      { key: 'A', text: 'Study the full cost of formal employment for when you hire later.',
        out: {kwacha: 0, wellbeing: 10, fund: 5, good: true},
        result: 'You learn employer obligations before you become one in Lusaka.',
        fact: 'Founders who understand payroll taxes build compliant startups faster.',
        flag: 'TAX_LITERATE', resource: {codebase: 2}
      }
    ]
  },
  {
    id: 'kaf_dev_1c', chapter: 1, role: 'DEVELOPER', branchOnly: true,
    icon: '🔄', title: 'RENEGOTIATE CLEAN',
    body: 'The cash deal died. The co-op will still hire you with WHT if you re-quote.',
    choices: [
      { key: 'A', text: 'Re-quote with tax-inclusive professionalism.',
        out: {kwacha: 1500, wellbeing: 8, fund: 12, good: true},
        result: 'You recover the relationship and the compliance path.',
        fact: 'Professional pricing includes tax reality — not fantasies of 100% cash.',
        flag: 'UNDERSTANDS_WHT', badge: 'FILER'
      },
      { key: 'B', text: 'Walk away angry at "too much tax".',
        out: {kwacha: 0, wellbeing: -10, fund: -8, good: false},
        result: 'No income, no reference, no portfolio piece.',
        fact: 'Tax friction is part of formal markets; walking away cedes them to competitors.',
        flag: 'CASH_GIGS'
      }
    ]
  },
  {
    id: 'kaf_dev_2', chapter: 1, role: 'DEVELOPER',
    icon: '📦', title: 'SAAS SUBSCRIPTIONS',
    body: 'Your tools (cloud, design, analytics) bill in USD. Finance asks whether these are deductible business expenses with invoices.',
    choices: [
      { key: 'A', text: 'Pay from the business account and archive every invoice.',
        out: {kwacha: -600, wellbeing: 8, fund: 8, good: true},
        result: 'Expenses support your profit computation and any VAT input claims if registered.',
        fact: 'Digital subscriptions are legitimate expenses when wholly for business and documented.',
        resource: {codebase: 3}, flag: 'BIZ_REGISTERED'
      },
      { key: 'B', text: 'Pay from personal cards and never record them.',
        out: {kwacha: -600, wellbeing: -5, fund: -5, good: false},
        result: 'You overstate taxable profit or create messy mixed-use claims later.',
        fact: 'Undocumented expenses are usually disallowed on assessment.',
        flag: 'MIXED_FUNDS'
      }
    ]
  },
  {
    id: 'kaf_dev_3', chapter: 1, role: 'DEVELOPER',
    icon: '🔐', title: 'DATA & PUBLIC TRUST',
    body: 'The co-op app stores farmer data. A board member asks if tax compliance and data protection both matter for donor funding.',
    choices: [
      { key: 'A', text: 'Ship secure software and provide your tax clearance for the funding file.',
        out: {kwacha: 800, wellbeing: 12, fund: 12, good: true},
        result: 'Donor due diligence passes. Your company looks institutional.',
        fact: 'Grant and donor projects often require vendor tax clearance alongside technical competence.',
        flag: 'TAX_CLEARANCE', resource: {appRating: 5}
      },
      { key: 'B', text: 'Deliver the code only; ignore the paperwork side.',
        out: {kwacha: 400, wellbeing: -5, fund: -8, good: false},
        result: 'Technical success, commercial stall — funding office blocks payment.',
        fact: 'In institutional markets, compliance paperwork is part of the product.',
        resource: {appRating: 2}
      }
    ]
  },

  // ── DOCTOR ────────────────────────────────────────────────────────────────
  {
    id: 'kaf_doc_1', chapter: 1, role: 'DOCTOR',
    icon: '🚑', title: 'INDUSTRIAL ACCIDENT',
    body: 'A factory accident sends five workers to your clinic. The owner offers a thick envelope of cash "to keep it quiet and off the books".',
    choices: [
      { key: 'A', text: 'Invoice the factory formally and keep full medical records.', nextEventId: 'kaf_doc_1a',
        out: {kwacha: 2800, wellbeing: 15, fund: 15, good: true},
        result: 'Workers get documentation for compensation. You pay tax on real income.',
        fact: 'Formal medical invoices are often required for workers\' compensation and insurance claims.',
        resource: {clinicRep: 10, patientQueue: 3}, flag: 'CLINIC_BOOKS',
        trade: {
          desc: 'CLINIC EXPANSION: "Invest earnings transparently."',
          items: [
            {name: 'Ward Beds', cost: 2000, resource: {clinicRep: 8}, taxNote: 'Capital item — keep asset register'},
            {name: 'Oxygen Concentrator', cost: 3500, resource: {medicalSupplies: 4}, taxNote: 'May qualify for medical import relief if imported'}
          ]
        }
      },
      { key: 'B', text: 'Take the cash and write minimal notes.', nextEventId: 'kaf_doc_1b',
        out: {kwacha: 3500, wellbeing: -18, fund: -22, good: false},
        result: 'Workers cannot prove injuries. The union sues you and the factory.',
        fact: 'Medical professionals have legal duties to maintain accurate records — tax evasion is only one of the problems.',
        resource: {clinicRep: -20}, flag: 'SUPPRESSED_RECEIPTS'
      },
      { key: 'C', text: 'Refuse cash, treat patients, and report unsafe work conditions.', nextEventId: 'kaf_doc_1c',
        out: {kwacha: 2000, wellbeing: 18, fund: 12, good: true},
        result: 'Ethical stance strengthens community trust. Factory improves safety under pressure.',
        fact: 'Public health and tax formality both rely on truthful documentation of workplace harm.',
        resource: {clinicRep: 15}, flag: 'CLINIC_BOOKS'
      }
    ]
  },
  {
    id: 'kaf_doc_1a', chapter: 1, role: 'DOCTOR', branchOnly: true,
    icon: '🏭', title: 'RETAINER OFFER',
    body: 'Impressed, the factory offers a monthly occupational-health retainer — on a contract with WHT.',
    choices: [
      { key: 'A', text: 'Sign the retainer and account for withholding tax credits.',
        out: {kwacha: 1500, wellbeing: 10, fund: 12, good: true},
        result: 'Predictable clinic revenue and a stronger industrial client base.',
        fact: 'Corporate retainers usually flow through formal tax channels — price them with WHT in mind.',
        flag: 'UNDERSTANDS_WHT', resource: {clinicRep: 5}
      },
      { key: 'B', text: 'Only accept if they pay personal cash monthly.',
        out: {kwacha: 0, wellbeing: -5, fund: -8, good: false},
        result: 'They walk. Public companies cannot pay retainers into silence.',
        fact: 'Demanding informality loses the best clients.',
        resource: {clinicRep: -5}
      }
    ]
  },
  {
    id: 'kaf_doc_1b', chapter: 1, role: 'DOCTOR', branchOnly: true,
    icon: '⚖️', title: 'UNION CASE',
    body: 'Court and HPCZ want your notes. Cash is hard to explain.',
    choices: [
      { key: 'A', text: 'Regularise: declare the income, reconstruct records, accept sanctions.',
        out: {kwacha: -2000, wellbeing: -5, fund: 8, good: true},
        result: 'Harsh but survivable. You keep a restricted practice.',
        fact: 'Reconstructing suppressed income is costly — prevention is cheaper.',
        flag: 'CLINIC_BOOKS', badge: 'FILER'
      },
      { key: 'B', text: 'Flee the case and close the Kafue clinic overnight.',
        out: {kwacha: -500, wellbeing: -20, fund: -15, good: false},
        result: 'Patients abandoned. Licence consequences follow you to Lusaka.',
        fact: 'Abandoning patients can trigger professional disciplinary action.',
        flag: 'ON_PROBATION', resource: {clinicRep: -30}
      }
    ]
  },
  {
    id: 'kaf_doc_1c', chapter: 1, role: 'DOCTOR', branchOnly: true,
    icon: '🏅', title: 'COMMUNITY TRUST',
    body: 'Local radio praises your stance. More formal employers call.',
    choices: [
      { key: 'A', text: 'Scale ethically: hire another clinician on full payroll.',
        out: {kwacha: -1000, wellbeing: 12, fund: 15, good: true},
        result: 'Your clinic becomes the industrial area\'s default care point.',
        fact: 'Growth that includes PAYE for staff multiplies the public benefit of private care.',
        badge: 'EMPLOYER', flag: 'FAIR_EMPLOYER', resource: {clinicRep: 10}
      }
    ]
  },
  {
    id: 'kaf_doc_2', chapter: 1, role: 'DOCTOR',
    icon: '💊', title: 'CLINIC PHARMACY CORNER',
    body: 'You want to dispense basic meds. That brings pharmacy rules, stock invoices and possible VAT complexities.',
    choices: [
      { key: 'A', text: 'License properly and buy from authorised suppliers only.',
        out: {kwacha: -1500, wellbeing: 10, fund: 10, good: true},
        result: 'Integrated care with clean inventory — ready for any audit.',
        fact: 'Dual clinic-pharmacy operations need dual compliance mindsets.',
        resource: {medicalSupplies: 8}, flag: 'CLEAN_STOCK'
      },
      { key: 'B', text: 'Sell a few loose strips without extra licences.',
        out: {kwacha: 400, wellbeing: -12, fund: -12, good: false},
        result: 'Quick margin until a medicines inspector visits.',
        fact: 'Unlicensed dispensing endangers patients and your medical licence.',
        flag: 'DIRTY_STOCK'
      }
    ]
  },
  {
    id: 'kaf_doc_3', chapter: 1, role: 'DOCTOR',
    icon: '📑', title: 'ANNUAL TAX RETURN',
    body: 'Charge year end approaches. Private practice income, retainers and locum fees all need declaring.',
    choices: [
      { key: 'A', text: 'File a complete return with your agent.',
        out: {kwacha: -1200, wellbeing: 10, fund: 18, good: true},
        result: 'Clearance-ready. Lusaka expansion becomes possible.',
        fact: 'Professionals with multiple income streams are expected to reconcile all sources annually.',
        badge: 'FILER', flag: 'FILES_TAX', flags: ['TAX_CLEARANCE']
      },
      { key: 'B', text: 'Declare only the banked insurance payments.',
        out: {kwacha: 0, wellbeing: -10, fund: -18, good: false},
        result: 'Under-declaration. Cash patients leave a statistical gap auditors notice.',
        fact: 'Industry benchmarks help ZRA spot clinics whose declared income is implausibly low.',
        flag: 'NON_FILER'
      }
    ]
  },

  // ── PHARMACIST ────────────────────────────────────────────────────────────
  {
    id: 'kaf_pharm_1', chapter: 1, role: 'PHARMACIST',
    icon: '📈', title: 'CROSSING THE VAT LINE',
    body: 'Your turnover is climbing toward (and beyond) historic VAT registration thresholds. Staying under by artificial tricks is illegal structuring.',
    choices: [
      { key: 'A', text: 'Register for VAT and charge correctly on standard-rated goods.', nextEventId: 'kaf_pharm_1a',
        out: {kwacha: -200, wellbeing: 12, fund: 22, good: true},
        result: 'You are in the VAT system. Filing becomes a monthly discipline.',
        fact: 'VAT registration is mandatory above legal thresholds (policy thresholds change with reforms). Many medicines remain exempt while general goods are standard-rated at 16%.',
        badge: 'VAT REG', flag: 'VAT_REGISTERED'
      },
      { key: 'B', text: 'Split into two companies to stay under the threshold.', nextEventId: 'kaf_pharm_1b',
        out: {kwacha: -800, wellbeing: -18, fund: -25, good: false},
        result: 'ZRA treats the split as artificial. Heavy penalties follow.',
        fact: 'Business splitting to avoid VAT is a known evasion pattern called structuring.',
        flag: 'STRUCTURING'
      },
      { key: 'C', text: 'Suppress sales in the books to look smaller.', nextEventId: 'kaf_pharm_1c',
        out: {kwacha: 300, wellbeing: -15, fund: -20, good: false},
        result: 'Stock and supplier invoices still show the true scale.',
        fact: 'Purchase-side data often betrays suppressed sales.',
        flag: 'SUPPRESSED_SALES'
      }
    ]
  },
  {
    id: 'kaf_pharm_1a', chapter: 1, role: 'PHARMACIST', branchOnly: true,
    icon: '🧾', title: 'FIRST VAT RETURN',
    body: 'Output VAT on taxable sales minus input VAT on eligible purchases equals net VAT payable (or refundable).',
    choices: [
      { key: 'A', text: 'File on time with reconciliations to Smart Invoice / till reports.',
        out: {kwacha: -600, wellbeing: 12, fund: 15, good: true},
        result: 'Net VAT paid correctly. Refund claims later will be more credible.',
        fact: 'Timely VAT returns with matching e-invoice data are the modern compliance baseline.',
        badge: 'FILER', flag: 'FILES_TAX', resource: {pharmacyTier: 1}
      },
      { key: 'B', text: 'Guess the numbers to meet the deadline.',
        out: {kwacha: -400, wellbeing: -8, fund: -10, good: false},
        result: 'Amendments and penalties follow. Credibility drops.',
        fact: 'Inaccurate VAT returns trigger audits even when you are "trying" to comply.',
        flag: 'VAT_ERRORS'
      }
    ]
  },
  {
    id: 'kaf_pharm_1b', chapter: 1, role: 'PHARMACIST', branchOnly: true,
    icon: '⚠️', title: 'STRUCTURING CASE',
    body: 'Related-party pharmacies with common ownership and shared stock look like one business to ZRA.',
    choices: [
      { key: 'A', text: 'Merge back, register VAT, and settle.',
        out: {kwacha: -3000, wellbeing: -5, fund: 10, good: true},
        result: 'Expensive correction, viable future.',
        fact: 'Substance over form: tax law looks at real economic unity.',
        badge: 'VAT REG', flag: 'VAT_REGISTERED'
      },
      { key: 'B', text: 'Fight with aggressive delay tactics.',
        out: {kwacha: -1500, wellbeing: -15, fund: -15, good: false},
        result: 'Interest compounds while you delay.',
        fact: 'Time rarely helps a weak structuring defence.',
        flag: 'ZRA_DEBT'
      }
    ]
  },
  {
    id: 'kaf_pharm_1c', chapter: 1, role: 'PHARMACIST', branchOnly: true,
    icon: '🔍', title: 'SUPPLIER DATA MATCH',
    body: 'Your suppliers declared sales to you that your returns never showed as purchases/stock.',
    choices: [
      { key: 'A', text: 'Amend returns and pay the gap.',
        out: {kwacha: -2200, wellbeing: -5, fund: 10, good: true},
        result: 'Third-party matching works. Honesty after detection still beats denial.',
        fact: 'Invoice matching between suppliers and buyers is a core VAT enforcement tool.',
        flag: 'VAT_REGISTERED', badge: 'VAT REG'
      },
      { key: 'B', text: 'Claim supplier invoices are forged.',
        out: {kwacha: -1000, wellbeing: -12, fund: -12, good: false},
        result: 'Suppliers confirm them. Your position collapses.',
        fact: 'Blaming counterparties without evidence worsens penalties.',
        flag: 'UNDER_ASSESSMENT'
      }
    ]
  },
  {
    id: 'kaf_pharm_2', chapter: 1, role: 'PHARMACIST',
    icon: '🏭', title: 'FACTORY CLINIC SUPPLY',
    body: 'An industrial clinic wants a bulk supply contract — tax invoices mandatory, NHIMA billing optional add-on. You need enough authorised stock on the shelves.',
    choices: [
      { key: 'A', text: 'Win the tender with full compliance paperwork (need 8+ medicine stock).',
        requireRes: { drugInventory: 8 },
        out: {kwacha: 2500, wellbeing: 12, fund: 15, good: true},
        result: 'Stable B2B revenue beats tourist walk-ins for predictability.',
        fact: 'Institutional buyers are the growth path for compliant pharmacies.',
        resource: {prescriptions: 5, drugInventory: -5}, flag: 'TAX_CLEARANCE'
      },
      { key: 'B', text: 'Bid anyway with thin stock and hope to restock later.',
        out: {kwacha: 400, wellbeing: -5, fund: 2, good: false},
        result: 'You win a trial — then fail delivery. Reputation dips. Restock via the pharmacy market.',
        fact: 'Tenders test both compliance and real inventory capacity.',
        resource: {drugInventory: -2}
      },
      { key: 'C', text: 'Under-cut rivals with a semi-formal side quote.',
        out: {kwacha: 800, wellbeing: -8, fund: -10, good: false},
        result: 'Procurement rejects the informal quote on policy grounds.',
        fact: 'Public and industrial procurement filters out non-compliant vendors early.',
        resource: {drugInventory: -2}
      }
    ]
  },
  {
    id: 'kaf_pharm_3', chapter: 1, role: 'PHARMACIST',
    icon: '❄️', title: 'COLD CHAIN INVESTMENT',
    body: 'Vaccines need a new fridge. Capital spend can support allowances — if the asset is on the books.',
    choices: [
      { key: 'A', text: 'Buy with invoice, record as business asset.',
        out: {kwacha: -1800, wellbeing: 10, fund: 8, good: true},
        result: 'Cold chain ready. Asset register updated for tax and board inspection.',
        fact: 'Capital allowances reward documented business investment.',
        resource: {drugInventory: 5, pharmacyTier: 1}, flag: 'COLD_CHAIN'
      },
      { key: 'B', text: 'Buy a cheap used fridge with no paperwork.',
        out: {kwacha: -600, wellbeing: -8, fund: -5, good: false},
        result: 'Temperature logs fail during a spot check. Stock loss.',
        fact: 'In pharma, cheap informal equipment can destroy high-value inventory.',
        resource: {drugInventory: -3}
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LUSAKA — CHAPTER 2
  // ═══════════════════════════════════════════════════════════════════════════

  // ── FARMER ────────────────────────────────────────────────────────────────
  {
    id: 'lus_farmer_1', chapter: 2, role: 'FARMER',
    icon: '📈', title: 'SUPERMARKET SUPPLY',
    body: 'A major Lusaka supermarket chain wants weekly deliveries. Procurement requires TPIN, tax clearance and consistent invoices.',
    choices: [
      { key: 'A', text: 'Submit a complete compliance pack and sign the SLA.', nextEventId: 'lus_farmer_1a',
        out: {kwacha: 4000, wellbeing: 18, fund: 20, good: true},
        result: 'You enter modern retail supply. Volumes jump.',
        fact: 'Retail formalisation pulls farmers into the tax net — and into higher, stabler prices.',
        requireFlag: 'HAS_TPIN', flag: 'SUPERMARKET_SUPPLIER', resource: {harvest: 5}
      },
      { key: 'B', text: 'Try to supply through a middleman who "handles tax".', nextEventId: 'lus_farmer_1b',
        out: {kwacha: 1500, wellbeing: -5, fund: -8, good: false},
        result: 'Middleman takes most margin. You remain invisible and replaceable.',
        fact: 'Intermediaries often capture the formalisation premium that farmers could earn themselves.',
        flag: 'MIDDLEMAN'
      },
      { key: 'C', text: 'Register now if you still lack a TPIN, then reapply.', nextEventId: 'lus_farmer_1a',
        out: {kwacha: 2500, wellbeing: 12, fund: 15, good: true},
        result: 'Late formalisation still unlocks the capital market.',
        fact: 'It is never too late to get a TPIN — but earlier is always cheaper.',
        badge: 'REGISTERED', flag: 'HAS_TPIN', excludeFlag: 'HAS_TPIN'
      }
    ]
  },
  {
    id: 'lus_farmer_1a', chapter: 2, role: 'FARMER', branchOnly: true,
    icon: '🏛️', title: '10% FARMING TAX',
    body: 'Your agent prepares the return. Qualifying farming income is taxed at 10% — not the standard company rate.',
    choices: [
      { key: 'A', text: 'File at the farming rate with full farm accounts.',
        out: {kwacha: -1500, wellbeing: 20, fund: 25, good: true},
        result: 'You pay a fair preferential rate and keep supermarket contracts renewable.',
        fact: 'Farming CIT at 10% is a deliberate policy to support food production and rural livelihoods.',
        badge: 'FILER', flag: 'FILES_TAX'
      },
      { key: 'B', text: 'Hide supermarket income and only declare market cash estimates.',
        out: {kwacha: -200, wellbeing: -15, fund: -25, good: false},
        result: 'Supermarket e-payments betray the true turnover.',
        fact: 'Third-party payment data makes large under-declaration increasingly futile.',
        flag: 'NON_FILER'
      }
    ]
  },
  {
    id: 'lus_farmer_1b', chapter: 2, role: 'FARMER', branchOnly: true,
    icon: '🔗', title: 'CUT OUT THE MIDDLE?',
    body: 'A co-op federation offers training to supply retail directly if you formalise.',
    choices: [
      { key: 'A', text: 'Join the federation and formalise end-to-end.',
        out: {kwacha: 2000, wellbeing: 15, fund: 18, good: true},
        result: 'Margin recovery + collective bargaining power.',
        fact: 'Cooperatives help smallholders meet compliance burdens that are hard alone.',
        badge: 'REGISTERED', flag: 'HAS_TPIN', flags: ['SUPERMARKET_SUPPLIER']
      },
      { key: 'B', text: 'Stay dependent on the briefcase buyer.',
        out: {kwacha: 500, wellbeing: -5, fund: -8, good: false},
        result: 'Survival, not transformation.',
        fact: 'Without formal identity, farmers remain price-takers in the value chain.'
      }
    ]
  },
  {
    id: 'lus_farmer_2', chapter: 2, role: 'FARMER',
    icon: '👷', title: 'COMMERCIAL PAYROLL',
    body: 'You now employ permanent farm workers near Lusaka. PAYE schedules are due by the 10th of the following month.',
    choices: [
      { key: 'A', text: 'Run full payroll: PAYE, NAPSA, NHIMA, SDL awareness.',
        out: {kwacha: -2000, wellbeing: 15, fund: 22, good: true},
        result: 'You are a real agribusiness employer contributing to the national social safety net.',
        fact: 'PAYE from agriculture formalises rural employment and funds the same services cities enjoy.',
        badge: 'EMPLOYER', flag: 'FAIR_EMPLOYER'
      },
      { key: 'B', text: 'Keep most workers as "casual cash" despite permanent roles.',
        out: {kwacha: -800, wellbeing: -12, fund: -18, good: false},
        result: 'Labour inspection + NAPSA query arrive in the same week.',
        fact: 'Misclassifying permanent staff as casuals to avoid statutory contributions is a common offence.',
        flag: 'CASH_WAGES'
      }
    ]
  },
  {
    id: 'lus_farmer_3', chapter: 2, role: 'FARMER',
    icon: '🏆', title: 'LEGACY OF THE LAND',
    body: 'A journalism series asks: did your journey show that tax compliance can coexist with profitable farming?',
    choices: [
      { key: 'A', text: 'Share your story: TPIN, FISP, 10% rate, supermarket invoices.',
        out: {kwacha: 500, wellbeing: 25, fund: 20, good: true},
        result: 'You become a model commercial farmer. Young growers copy the formal path.',
        fact: 'Peer examples shift norms faster than brochures — compliant farmers recruit the next generation into the tax base.',
        flag: 'MENTOR'
      },
      { key: 'B', text: 'Stay private and just keep filing.',
        out: {kwacha: 0, wellbeing: 15, fund: 10, good: true},
        result: 'Quiet competence. Zambia still benefits from your taxes and food.',
        fact: 'Not every taxpayer needs a spotlight — consistent filing is the real civic act.'
      }
    ]
  },

  // ── WORKER ────────────────────────────────────────────────────────────────
  {
    id: 'lus_worker_1', chapter: 2, role: 'WORKER',
    icon: '🏢', title: 'CORPORATE PAYSLIP',
    body: 'Your Lusaka employer runs clean payroll. You see PAYE bands, NAPSA ceiling effects, and NHIMA clearly itemised.',
    choices: [
      { key: 'A', text: 'Study the payslip and model a raise\'s impact on net pay.', nextEventId: 'lus_worker_1a',
        out: {kwacha: 0, wellbeing: 12, fund: 8, good: true},
        result: 'You negotiate smarter — asking for benefits that matter after tax.',
        fact: 'Tax-aware workers negotiate better. Gross-to-net literacy is a life skill.',
        flag: 'TAX_LITERATE', resource: {payslips: 2, pensionPoints: 5}
      },
      { key: 'B', text: 'Ask for part of salary as non-taxed "allowances" without rules.', nextEventId: 'lus_worker_1b',
        out: {kwacha: 200, wellbeing: -8, fund: -12, good: false},
        result: 'Payroll explains only specific allowances are exempt; fake labels still attract PAYE.',
        fact: 'Relabelling salary as fake allowances to dodge PAYE is a classic evasion scheme.',
        flag: 'ALLOWANCE_SCHEME'
      }
    ]
  },
  {
    id: 'lus_worker_1a', chapter: 2, role: 'WORKER', branchOnly: true,
    icon: '🏠', title: 'HOUSING & LOANS',
    body: 'A bank offers a mortgage — formal payslips and NAPSA history required. Keep your payslip file thick (market binder helps).',
    choices: [
      { key: 'A', text: 'Apply with a complete file (need 4+ payslips).',
        requireRes: { payslips: 4 },
        out: {kwacha: -500, wellbeing: 20, fund: 5, good: true},
        result: 'Loan approved. Years of compliance become a house key.',
        fact: 'Housing finance is one of the largest private rewards for formal employment records.',
        flag: 'HOMEOWNER', resource: {pensionPoints: 3}
      },
      { key: 'B', text: 'Apply with a thin file and hope they accept.',
        out: {kwacha: -200, wellbeing: -5, fund: 0, good: false},
        result: 'Bank delays the decision — buy a payslip binder and keep collecting records.',
        fact: 'Lenders want a trail of formal payslips, not a single month.'
      },
      { key: 'C', text: 'Stay renting; keep contributing and saving.',
        out: {kwacha: 0, wellbeing: 10, fund: 5, good: true},
        result: 'Still stable. Your pension and emergency fund grow.',
        fact: 'Not every formal worker must borrow — but formality preserves the option.'
      }
    ]
  },
  {
    id: 'lus_worker_1b', chapter: 2, role: 'WORKER', branchOnly: true,
    icon: '⚠️', title: 'PAYROLL INTEGRITY',
    body: 'HR declines the scheme. A co-worker who pushed harder is under internal review.',
    choices: [
      { key: 'A', text: 'Drop the idea and value clean payroll.',
        out: {kwacha: 0, wellbeing: 8, fund: 8, good: true},
        result: 'You keep a good employer relationship and a clean file.',
        fact: 'Employers who protect payroll integrity protect workers from future assessments too.',
        flag: 'TAX_LITERATE'
      },
      { key: 'B', text: 'Job-hop to a firm rumoured to "do cash tops".',
        out: {kwacha: 300, wellbeing: -10, fund: -15, good: false},
        result: 'Short-term cash culture, long-term pension holes and scandal risk.',
        fact: 'Firms famous for cash tops are also famous for sudden collapses and unpaid contributions.',
        flag: 'CASH_BONUS'
      }
    ]
  },
  {
    id: 'lus_worker_2', chapter: 2, role: 'WORKER',
    icon: '🧓', title: 'THE PENSION HORIZON',
    body: 'Whether retirement is near or decades away, NAPSA benefits depend on contribution history you can prove.',
    choices: [
      { key: 'A', text: 'Visit NAPSA, verify credits, and plan contributions going forward.',
        out: {kwacha: 0, wellbeing: 20, fund: 10, good: true},
        result: 'Clarity reduces fear. You know what formal work has already built.',
        fact: 'NAPSA benefits are contribution-based. Gaps from cash jobs never fully magically refill.',
        resource: {pensionPoints: 10}, flag: 'NAPSA_ACTIVE',
        message: {sender: 'NAPSA', text: 'Statement generated. Review contribution periods carefully.'}
      },
      { key: 'B', text: 'Ignore it — "government pension is a myth".',
        out: {kwacha: 0, wellbeing: -10, fund: -5, good: false},
        result: 'Cynicism becomes a self-fulfilling gap in your own record.',
        fact: 'Scepticism does not pay contributions. Engagement does.',
        flag: 'PENSION_CYNIC'
      }
    ]
  },
  {
    id: 'lus_worker_3', chapter: 2, role: 'WORKER',
    icon: '🎯', title: 'FINAL PAYOFF',
    body: 'After years of formal work across cities, you stand at NAPSA and HR with a complete file — or with holes from cash chapters.',
    choices: [
      { key: 'A', text: 'Claim what you have earned and mentor a younger worker on payslips.',
        out: {kwacha: 8000, wellbeing: 40, fund: 15, good: true},
        result: 'Security for you, culture change for the next hire. This is the long game of PAYE.',
        fact: 'Formal employment\'s greatest personal ROI is social security + credit access + legal protection.',
        resource: {pensionPoints: 15}, flag: 'MENTOR',
        message: {sender: 'NAPSA', text: 'Benefit processing initiated for verified contribution history.'},
        requireFlag: 'FORMAL_JOB'
      },
      { key: 'B', text: 'Piece together partial records and still file what you can.',
        out: {kwacha: 2500, wellbeing: 15, fund: 8, good: true},
        result: 'Incomplete history still beats none. You resolve to finish your career fully formal.',
        fact: 'Partial compliance yields partial benefits — another reason early formality matters.',
        resource: {pensionPoints: 5}
      },
      { key: 'C', text: 'You have almost no credits — start formal only now.',
        out: {kwacha: 500, wellbeing: 5, fund: 5, good: true},
        result: 'Late is better than never. The trail continues beyond this game.',
        fact: 'Older workers can still contribute; time lost is the true penalty of cash pay.',
        excludeFlag: 'NAPSA_ACTIVE'
      }
    ]
  },

  // ── DEVELOPER ─────────────────────────────────────────────────────────────
  {
    id: 'lus_dev_1', chapter: 2, role: 'DEVELOPER',
    icon: '🏛️', title: 'GOVERNMENT TENDER',
    body: 'A Ministry digital transformation tender requires a valid Tax Clearance Certificate, TPIN, and often VAT registration. Strong gear and codebase help you deliver.',
    choices: [
      { key: 'A', text: 'Submit clearance + a ready tech stack (need solid codebase & gear).', nextEventId: 'lus_dev_1a',
        out: {kwacha: 12000, wellbeing: 25, fund: 30, good: true},
        result: 'Contract awarded. Your formal journey from Livingstone to Lusaka tenders pays off.',
        fact: 'Public procurement is reserved for tax-compliant suppliers — clearance is non-negotiable.',
        requireFlag: 'HAS_TPIN',
        requireRes: { codebase: 12, workstation: 1 },
        flag: 'WON_TENDER',
        message: {sender: 'ZPPA / Ministry', text: 'Award notice: vendor tax clearance verified.'}
      },
      { key: 'A2', text: 'Submit a spotless clearance and win on merit + compliance.', nextEventId: 'lus_dev_1a',
        out: {kwacha: 9000, wellbeing: 18, fund: 25, good: true},
        result: 'Contract awarded — delivery will be tight without market-bought gear. Upgrade your stack.',
        fact: 'Public procurement is reserved for tax-compliant suppliers — clearance is non-negotiable.',
        requireFlag: 'HAS_TPIN', flag: 'WON_TENDER',
        message: {sender: 'ZPPA / Ministry', text: 'Award notice: vendor tax clearance verified.'}
      },
      { key: 'B', text: 'Borrow another company\'s clearance for the bid.', nextEventId: 'lus_dev_1b',
        out: {kwacha: -2000, wellbeing: -20, fund: -30, good: false},
        result: 'Bid fraud detected. Debarment risk and criminal exposure.',
        fact: 'Using another entity\'s tax clearance in procurement is a serious offence.',
        flag: 'TENDER_FRAUD'
      },
      { key: 'C', text: 'Skip government work; sell only to private startups.', nextEventId: 'lus_dev_1c',
        out: {kwacha: 3000, wellbeing: 5, fund: 5, good: true},
        result: 'Valid strategy — but even startups will soon ask for invoices and TPIN.',
        fact: 'Private markets are formalising too; clearance is becoming universal business hygiene.',
        flag: 'PRIVATE_ONLY'
      }
    ]
  },
  {
    id: 'lus_dev_1a', chapter: 2, role: 'DEVELOPER', branchOnly: true,
    icon: '👥', title: 'HIRING YOUR FIRST TEAM',
    body: 'The tender needs four developers. Payroll taxes become your responsibility as employer.',
    choices: [
      { key: 'A', text: 'Register PAYE, NAPSA, NHIMA and budget for SDL.',
        out: {kwacha: -4000, wellbeing: 20, fund: 25, good: true},
        result: 'You become a job creator in the formal tech economy.',
        fact: 'Startups that ignore payroll compliance often fail due diligence for the next funding or contract round.',
        badge: 'EMPLOYER', flag: 'FAIR_EMPLOYER', resource: {codebase: 10, appRating: 5}
      },
      { key: 'B', text: 'Pay the team as "independent consultants" in cash to avoid payroll.',
        out: {kwacha: -2500, wellbeing: -12, fund: -20, good: false},
        result: 'Misclassification risk. If they work like employees, the law may treat them as such.',
        fact: 'False self-employment to avoid PAYE is a global enforcement focus — Zambia included.',
        flag: 'CASH_WAGES'
      }
    ]
  },
  {
    id: 'lus_dev_1b', chapter: 2, role: 'DEVELOPER', branchOnly: true,
    icon: '🚫', title: 'DEBARMENT RISK',
    body: 'Investigators freeze your bid bond narrative. Recovery requires full cooperation.',
    choices: [
      { key: 'A', text: 'Cooperate, accept sanctions, rebuild clearance the hard way.',
        out: {kwacha: -3000, wellbeing: -5, fund: 5, good: true},
        result: 'Slow rehabilitation begins. No more shortcuts.',
        fact: 'Procurement blacklists end careers faster than most technical failures.',
        flag: 'ON_PROBATION'
      },
      { key: 'B', text: 'Dissolve the company and rebrand under a new name.',
        out: {kwacha: -1000, wellbeing: -15, fund: -20, good: false},
        result: 'Beneficial ownership rules and reputation still catch up.',
        fact: 'Phoenix companies used to dodge tax/procurement bans attract special scrutiny.',
        flag: 'TENDER_FRAUD'
      }
    ]
  },
  {
    id: 'lus_dev_1c', chapter: 2, role: 'DEVELOPER', branchOnly: true,
    icon: '🚀', title: 'PRIVATE SCALE',
    body: 'A regional client wants a multi-year SaaS deal — still needs proper invoices and possibly VAT.',
    choices: [
      { key: 'A', text: 'Level up compliance for private enterprise sales.',
        out: {kwacha: 8000, wellbeing: 18, fund: 20, good: true},
        result: 'You scale without government — but not without tax.',
        fact: 'Enterprise sales enforce compliance even when tenders do not.',
        badge: 'VAT REG', flag: 'VAT_REGISTERED', resource: {appRating: 8}
      },
      { key: 'B', text: 'Stay tiny and cash-based forever.',
        out: {kwacha: 1000, wellbeing: -5, fund: -10, good: false},
        result: 'Lifestyle freelancing, not a Zambian tech company.',
        fact: 'There is dignity in smallness — but this game\'s nation-building path runs through formal scale.',
        flag: 'CASH_GIGS'
      }
    ]
  },
  {
    id: 'lus_dev_2', chapter: 2, role: 'DEVELOPER',
    icon: '📊', title: 'LARGE TAXPAYER HORIZON',
    body: 'Revenue growth means more ZRA attention — possibly Large Taxpayer Office processes, transfer pricing awareness on regional deals, and tighter filing.',
    choices: [
      { key: 'A', text: 'Invest in proper finance staff and clean systems.',
        out: {kwacha: -3000, wellbeing: 15, fund: 22, good: true},
        result: 'You professionalise. Audits become manageable.',
        fact: 'Growing companies eventually need tax governance, not only heroic founders.',
        badge: 'FILER', flag: 'LTO_READY'
      },
      { key: 'B', text: 'Keep founder-only spreadsheets until something breaks.',
        out: {kwacha: 0, wellbeing: -8, fund: -10, good: false},
        result: 'Something breaks: a missed return during a product crunch.',
        fact: 'Operational chaos is a compliance risk.',
        flag: 'WEAK_SYSTEMS'
      }
    ]
  },
  {
    id: 'lus_dev_3', chapter: 2, role: 'DEVELOPER',
    icon: '🌟', title: 'BUILDING ZAMBIA\'S STACK',
    body: 'Your code runs in public services or private markets. Taxes you pay fund the fibre, schools and power your industry needs.',
    choices: [
      { key: 'A', text: 'Publish a transparency note: we pay taxes, we hire formally, we invoice.',
        out: {kwacha: 0, wellbeing: 25, fund: 20, good: true},
        result: 'Culture leadership. Junior devs learn that compliance is part of craft.',
        fact: 'Tech ecosystems in emerging markets strengthen when successful firms normalise formal tax behaviour.',
        flag: 'MENTOR'
      },
      { key: 'B', text: 'Just keep filing quietly and shipping code.',
        out: {kwacha: 0, wellbeing: 15, fund: 12, good: true},
        result: 'Quiet excellence still builds the nation.',
        fact: 'Reliable filing by growing firms is a large share of sustainable domestic revenue.'
      }
    ]
  },

  // ── DOCTOR ────────────────────────────────────────────────────────────────
  {
    id: 'lus_doc_1', chapter: 2, role: 'DOCTOR',
    icon: '🏥', title: 'HOSPITAL LICENSING',
    body: 'You are converting the clinic into a small private hospital. Boards, fire, health and tax clearance all gate the licence.',
    choices: [
      { key: 'A', text: 'Sequence every licence with valid tax clearance first.', nextEventId: 'lus_doc_1a',
        out: {kwacha: -3000, wellbeing: 18, fund: 20, good: true},
        result: 'Painful bureaucracy, clean opening day.',
        fact: 'Multi-regulator licensing is designed so tax non-compliers cannot scale healthcare unchecked.',
        flag: 'TAX_CLEARANCE', badge: 'FILER', resource: {clinicRep: 15}
      },
      { key: 'B', text: 'Open soft services while paperwork "catches up".', nextEventId: 'lus_doc_1b',
        out: {kwacha: 1000, wellbeing: -15, fund: -18, good: false},
        result: 'Closure order. Refunds, chaos, headlines.',
        fact: 'Operating an unlicensed hospital is a public-risk offence, not a paperwork quibble.',
        flag: 'UNLICENSED_OPS', resource: {clinicRep: -20}
      }
    ]
  },
  {
    id: 'lus_doc_1a', chapter: 2, role: 'DOCTOR', branchOnly: true,
    icon: '👥', title: 'WARD STAFF PAYROLL',
    body: 'Twenty nurses and five doctors need contracts. PAYE will be your largest monthly remittance.',
    choices: [
      { key: 'A', text: 'Full statutory payroll from day one.',
        out: {kwacha: -6000, wellbeing: 25, fund: 35, good: true},
        result: 'Your hospital becomes a model formal employer in health.',
        fact: 'Large health employers are pillars of the PAYE system and of NHIMA coverage expansion.',
        badge: 'EMPLOYER', flag: 'FAIR_EMPLOYER', resource: {patientQueue: 10}
      },
      { key: 'B', text: 'Hire many as locums paid loosely to "stay flexible".',
        out: {kwacha: -3000, wellbeing: -10, fund: -20, good: false},
        result: 'Flexibility becomes a NAPSA/ZRA investigation.',
        fact: 'Chronic locum structures can still create employer obligations.',
        flag: 'CASH_WAGES'
      }
    ]
  },
  {
    id: 'lus_doc_1b', chapter: 2, role: 'DOCTOR', branchOnly: true,
    icon: '🛑', title: 'FORCED REGULARISATION',
    body: 'Authorities will allow reopening only after full compliance and fines.',
    choices: [
      { key: 'A', text: 'Pay, fix, reopen the right way.',
        out: {kwacha: -5000, wellbeing: 5, fund: 10, good: true},
        result: 'Costly U-turn. Patients eventually return.',
        fact: 'Regularisation after illegal opening almost always costs more than waiting.',
        flag: 'TAX_CLEARANCE', resource: {clinicRep: 5}
      },
      { key: 'B', text: 'Abandon the hospital project.',
        out: {kwacha: -2000, wellbeing: -20, fund: -15, good: false},
        result: 'Sunk costs and a cautionary tale.',
        fact: 'Failed formalisation at scale wastes capital that could have built compliant capacity.',
        resource: {clinicRep: -10}
      }
    ]
  },
  {
    id: 'lus_doc_2', chapter: 2, role: 'DOCTOR',
    icon: '💳', title: 'NHIMA AT SCALE',
    body: 'Hospital billing to NHIMA requires coding discipline and audit-ready files. Fraudulent claims destroy the scheme.',
    choices: [
      { key: 'A', text: 'Bill accurately; reject pressure to upcode.',
        out: {kwacha: 5000, wellbeing: 15, fund: 18, good: true},
        result: 'Sustainable public-private partnership energy. Claims survive audit.',
        fact: 'NHIMA sustainability depends on honest provider billing funded partly by formal payroll contributions.',
        flag: 'NHIMA_PROVIDER', resource: {clinicRep: 10}
      },
      { key: 'B', text: 'Inflate claims to "cover costs".',
        out: {kwacha: 8000, wellbeing: -20, fund: -25, good: false},
        result: 'Fraud unit flags you. Suspension from the scheme.',
        fact: 'Healthcare claim fraud is theft from every contributing worker.',
        flag: 'CLAIMS_FRAUD', resource: {clinicRep: -25}
      }
    ]
  },
  {
    id: 'lus_doc_3', chapter: 2, role: 'DOCTOR',
    icon: '🩺', title: 'TEACHING THE NEXT CLINICIAN',
    body: 'Interns ask why a successful doctor bothers with tax clearance and payroll law.',
    choices: [
      { key: 'A', text: 'Teach them: clean medicine needs clean books.',
        out: {kwacha: 0, wellbeing: 25, fund: 15, good: true},
        result: 'You multiply compliance culture through the profession.',
        fact: 'Professional norms transmit tax behaviour as effectively as ZRA campaigns.',
        flag: 'MENTOR'
      },
      { key: 'B', text: 'Tell them to focus only on clinical skill.',
        out: {kwacha: 0, wellbeing: 5, fund: -5, good: false},
        result: 'Technically gifted graduates repeat old informal mistakes.',
        fact: 'Clinical excellence without administrative legality still fails patients when clinics shut.'
      }
    ]
  },

  // ── PHARMACIST ────────────────────────────────────────────────────────────
  {
    id: 'lus_pharm_1', chapter: 2, role: 'PHARMACIST',
    icon: '🏢', title: 'CHAIN EXPANSION',
    body: 'You open multiple Lusaka branches. Consolidated accounts, inter-branch stock transfers and VAT become board-level issues.',
    choices: [
      { key: 'A', text: 'Implement group compliance: one honest system across branches.', nextEventId: 'lus_pharm_1a',
        out: {kwacha: -3500, wellbeing: 18, fund: 28, good: true},
        result: 'Scalable integrity. Lenders and suppliers offer better terms.',
        fact: 'Multi-branch retailers are natural Large Taxpayer candidates — systems beat heroics.',
        flag: 'LTO_READY', badge: 'VAT REG', resource: {pharmacyTier: 2}
      },
      { key: 'B', text: 'Let each branch "find its own way" on cash and stock.', nextEventId: 'lus_pharm_1b',
        out: {kwacha: 1000, wellbeing: -15, fund: -22, good: false},
        result: 'Leakage and inconsistent VAT. Head office loses control.',
        fact: 'Decentralised informality is how pharmacy chains quietly destroy themselves.',
        flag: 'WEAK_SYSTEMS'
      }
    ]
  },
  {
    id: 'lus_pharm_1a', chapter: 2, role: 'PHARMACIST', branchOnly: true,
    icon: '🏛️', title: 'LARGE TAXPAYER OFFICE',
    body: 'The LTO invites you to a relationship meeting: filing calendar, refund audits, and risk rating.',
    choices: [
      { key: 'A', text: 'Engage professionally; assign a tax manager.',
        out: {kwacha: -2000, wellbeing: 15, fund: 25, good: true},
        result: 'Predictable compliance relationship. Refunds process with fewer fights.',
        fact: 'The Large Taxpayer Office focuses on Zambia\'s biggest contributors — high scrutiny, high importance.',
        flag: 'LTO_ENGAGED', badge: 'FILER'
      },
      { key: 'B', text: 'Miss the meeting and file late.',
        out: {kwacha: -500, wellbeing: -10, fund: -15, good: false},
        result: 'Risk rating worsens. More audits, slower refunds.',
        fact: 'LTO engagement is part of being a major taxpayer, not optional etiquette.',
        flag: 'WEAK_SYSTEMS'
      }
    ]
  },
  {
    id: 'lus_pharm_1b', chapter: 2, role: 'PHARMACIST', branchOnly: true,
    icon: '🔧', title: 'EMERGENCY CENTRALISATION',
    body: 'A branch manager is caught selling diverted stock. You must centralise or collapse.',
    choices: [
      { key: 'A', text: 'Centralise inventory and dismiss for cause; disclose to insurers/ZRA as needed.',
        out: {kwacha: -2500, wellbeing: 5, fund: 10, good: true},
        result: 'Crisis management done right. Culture reset.',
        fact: 'Internal controls are a tax control — stock theft often pairs with sales suppression.',
        flag: 'LTO_READY', resource: {drugInventory: -5}
      },
      { key: 'B', text: 'Cover it up to protect the brand.',
        out: {kwacha: -1000, wellbeing: -18, fund: -20, good: false},
        result: 'Cover-up becomes the bigger scandal.',
        fact: 'Concealment multiplies legal exposure across corporate and tax law.',
        flag: 'CORRUPTION'
      }
    ]
  },
  {
    id: 'lus_pharm_2', chapter: 2, role: 'PHARMACIST',
    icon: '💉', title: 'PUBLIC HEALTH TENDER',
    body: 'Ministry tender for essential medicines. Tax clearance, WHO-standard suppliers, and anti-counterfeit controls required.',
    choices: [
      { key: 'A', text: 'Bid with authorised supply chain and clean clearance.',
        out: {kwacha: 10000, wellbeing: 20, fund: 30, good: true},
        result: 'You supply public health at scale — taxes and tenders in a virtuous cycle.',
        fact: 'Public medicine procurement multiplies both health outcomes and formal market demand.',
        flag: 'WON_TENDER', resource: {prescriptions: 10, drugInventory: -8},
        message: {sender: 'Ministry of Health', text: 'Contract award subject to ongoing tax compliance.'}
      },
      { key: 'B', text: 'Partner with a grey importer to undercut price.',
        out: {kwacha: -3000, wellbeing: -20, fund: -30, good: false},
        result: 'Disqualification and possible product seizure.',
        fact: 'In medicines, the cheapest bid can be the most expensive public risk.',
        flag: 'DIRTY_STOCK'
      }
    ]
  },
  {
    id: 'lus_pharm_3', chapter: 2, role: 'PHARMACIST',
    icon: '🌟', title: 'PHARMACY AND THE NATION',
    body: 'Students tour your flagship branch. They ask how tax connects to medicine on the shelf.',
    choices: [
      { key: 'A', text: 'Explain the chain: invoices → VAT/income tax → public hospitals → healthier markets.',
        out: {kwacha: 0, wellbeing: 25, fund: 18, good: true},
        result: 'You close the educational loop of Tax Trail in your own words.',
        fact: 'When businesses can explain why tax matters, voluntary compliance rises.',
        flag: 'MENTOR'
      },
      { key: 'B', text: 'Shrug — "we just follow rules so we are not fined".',
        out: {kwacha: 0, wellbeing: 5, fund: 5, good: true},
        result: 'Compliance without narrative still funds the state — but inspires fewer successors.',
        fact: 'Rule-following is necessary; understanding multiplies it across a generation.'
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // NDOLA — CHAPTER 3 (Copperbelt)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'ndo_farmer_1', chapter: 3, role: 'FARMER',
    icon: '⛏️', title: 'MINE CANTEEN CONTRACT',
    body: 'A mine canteen wants weekly greens. Procurement will only pay suppliers with a TPIN and clean invoices.',
    choices: [
      { key: 'A', text: 'Skip the paper trail and offer a cash discount to the storeman.',
        out: {kwacha: 600, wellbeing: -10, fund: -14, good: false},
        result: 'Internal audit cancels the side deal. You lose the order and a week of produce.',
        fact: 'Large industrial buyers rarely risk informal procurement — cash shortcuts backfire.',
        flag: 'INFORMAL_FARMER'
      },
      { key: 'B', text: 'Submit TPIN, invoices, and a simple delivery schedule.',
        out: {kwacha: 2200, wellbeing: 14, fund: 16, good: true},
        result: 'You win a rolling supply slot. Formal food supply is sticky revenue.',
        fact: 'Industrial offtake rewards farmers who can invoice like a business.',
        requireFlag: 'HAS_TPIN', flag: 'MINE_SUPPLIER', resource: {harvest: 3}
      },
      { key: 'C', text: 'Partner with a registered co-op that invoices on your behalf.',
        out: {kwacha: 1400, wellbeing: 10, fund: 12, good: true},
        result: 'Smaller margin, but you enter the formal chain and learn the paperwork.',
        fact: 'Cooperatives often bridge smallholders into compliant supply chains.',
        flag: 'HAS_TPIN', badge: 'REGISTERED', resource: {harvest: 2}
      }
    ]
  },
  {
    id: 'ndo_farmer_2', chapter: 3, role: 'FARMER',
    icon: '🧾', title: 'WITHHOLDING ON SUPPLIES',
    body: 'The canteen withholds tax on your invoice and hands you a certificate. A friend says that means you are "fully paid up".',
    choices: [
      { key: 'A', text: 'File your return and treat withholding as a credit.',
        out: {kwacha: -200, wellbeing: 12, fund: 14, good: true},
        result: 'You reconcile correctly. No nasty surprise at year-end.',
        fact: 'Withholding tax credits must be matched to a proper income tax filing.',
        badge: 'FILER', flag: 'FILES_TAX'
      },
      { key: 'B', text: 'Ignore filing — "they already took tax".',
        out: {kwacha: 100, wellbeing: -8, fund: -12, good: false},
        result: 'Credits without returns still leave you non-compliant if more tax is due.',
        fact: 'A withholding certificate is not a full substitute for your own return.',
        flag: 'WHT_MISUNDERSTAND'
      }
    ]
  },
  {
    id: 'ndo_worker_1', chapter: 3, role: 'WORKER',
    icon: '🦺', title: 'CONTRACTOR VS EMPLOYEE',
    body: 'The site boss wants to pay you as a "contractor" in cash even though you work fixed shifts under supervision.',
    choices: [
      { key: 'A', text: 'Accept cash contractor status to take home more now.',
        out: {kwacha: 400, wellbeing: -10, fund: -14, good: false},
        result: 'No NAPSA, no NHIMA, no overtime rules. One injury and you are alone.',
        fact: 'Misclassification as a contractor is a common way to dodge payroll taxes.',
        flag: 'CASH_PAY'
      },
      { key: 'B', text: 'Demand a proper employment contract with PAYE and NAPSA.',
        out: {kwacha: -150, wellbeing: 14, fund: 16, good: true},
        result: 'Take-home dips slightly; long-term security jumps.',
        fact: 'If you look like an employee, the law often treats you as one — with PAYE duties.',
        flag: 'FORMAL_JOB', resource: {payslips: 2, pensionPoints: 6}, badge: 'EMPLOYER'
      },
      { key: 'C', text: 'Walk and find a firm that already runs clean payroll.',
        out: {kwacha: 0, wellbeing: 8, fund: 6, good: true},
        result: 'A week of searching lands you a smaller but formal role.',
        fact: 'Labour markets with clean payroll attract workers who value pension and cover.',
        flag: 'FORMAL_JOB', resource: {payslips: 1, pensionPoints: 3}
      }
    ]
  },
  {
    id: 'ndo_worker_2', chapter: 3, role: 'WORKER',
    icon: '🏥', title: 'SHIFT INJURY',
    body: 'A cable swing clips your shoulder. The supervisor offers clinic cash "if you keep quiet".',
    choices: [
      { key: 'A', text: 'Take the cash and skip the incident form.',
        out: {kwacha: 300, wellbeing: -14, fund: -10, good: false},
        result: 'Pain returns. No record means no proper claim path.',
        fact: 'Workplace injuries need formal reports for compensation systems to work.',
        flag: 'CASH_BONUS'
      },
      { key: 'B', text: 'File the incident and use formal medical channels.',
        out: {kwacha: 0, wellbeing: 16, fund: 8, good: true},
        result: 'Treatment is documented. Your rights stay intact.',
        fact: 'Paper trails protect workers long after the cash envelope is spent.',
        resource: {payslips: 1}, flag: 'KNOWS_RIGHTS'
      }
    ]
  },
  {
    id: 'ndo_dev_1', chapter: 3, role: 'DEVELOPER',
    icon: '📡', title: 'MINING SUPPLIER APP',
    body: 'A supplier will fund your logistics app if you invoice monthly — and they will withhold tax on fees.',
    choices: [
      { key: 'A', text: 'Price the contract knowing withholding will apply, then file.',
        out: {kwacha: 2800, wellbeing: 12, fund: 16, good: true},
        result: 'Cash flow is planned. Compliance is built into the quote.',
        fact: 'Professionals who price for tax keep more than those who ignore it.',
        flag: 'UNDERSTANDS_WHT', badge: 'FILER', resource: {codebase: 5, appRating: 4}
      },
      { key: 'B', text: 'Ask for full cash to a personal mobile wallet.',
        out: {kwacha: 0, wellbeing: -8, fund: -14, good: false},
        result: 'They refuse. You look unready for industrial clients.',
        fact: 'Copperbelt corporates are audit-sensitive; informal pay requests kill deals.',
        flag: 'CASH_GIGS'
      }
    ]
  },
  {
    id: 'ndo_dev_2', chapter: 3, role: 'DEVELOPER',
    icon: '🔐', title: 'DATA HOSTED ABROAD',
    body: 'You want to host mine-adjacent data on a foreign cloud. Finance asks about invoices, VAT, and contracts.',
    choices: [
      { key: 'A', text: 'Document the vendor, pay from the business account, archive invoices.',
        out: {kwacha: -700, wellbeing: 10, fund: 10, good: true},
        result: 'Expenses are defensible. Clients trust your ops hygiene.',
        fact: 'Cross-border SaaS costs are fine when properly invoiced to the business.',
        resource: {codebase: 3}, flag: 'BIZ_REGISTERED'
      },
      { key: 'B', text: 'Pay personally and never record it.',
        out: {kwacha: -700, wellbeing: -6, fund: -8, good: false},
        result: 'You lose deductions and muddy the books.',
        fact: 'Undocumented tech spend often gets disallowed on assessment.',
        flag: 'MIXED_FUNDS'
      }
    ]
  },
  {
    id: 'ndo_doc_1', chapter: 3, role: 'DOCTOR',
    icon: '🏭', title: 'OCCUPATIONAL HEALTH PANEL',
    body: 'Three factories want pre-employment medicals. One offers a bulk cash rate with no reports.',
    choices: [
      { key: 'A', text: 'Take cash and issue minimal notes.',
        out: {kwacha: 3200, wellbeing: -16, fund: -18, good: false},
        result: 'A later dispute has no usable medical file. Your reputation takes a hit.',
        fact: 'Occupational health without records fails workers and regulators.',
        flag: 'SUPPRESSED_RECEIPTS', resource: {clinicRep: -12}
      },
      { key: 'B', text: 'Standard panel pricing with full reports and invoices.',
        out: {kwacha: 2600, wellbeing: 14, fund: 16, good: true},
        result: 'Factories renew. Workers get proper baselines.',
        fact: 'Documented occupational care is a recurring formal revenue stream.',
        flag: 'CLINIC_BOOKS', resource: {clinicRep: 10, patientQueue: 4}
      },
      { key: 'C', text: 'Decline cash clients; keep only insured industrial panels.',
        out: {kwacha: 1800, wellbeing: 12, fund: 10, good: true},
        result: 'Smaller book, cleaner ethics, steady pipeline.',
        fact: 'Saying no to dirty money is also a growth strategy.',
        flag: 'CLINIC_BOOKS', resource: {clinicRep: 8}
      }
    ]
  },
  {
    id: 'ndo_doc_2', chapter: 3, role: 'DOCTOR',
    icon: '👥', title: 'NIGHT SHIFT STAFF',
    body: 'You need two nurses for night cover. A recruiter offers "casuals" paid from petty cash.',
    choices: [
      { key: 'A', text: 'Register them properly on payroll.',
        out: {kwacha: -1100, wellbeing: 12, fund: 18, good: true},
        result: 'Higher cost, safer clinic, happier staff.',
        fact: 'Night staff are still employees — PAYE and social contributions still apply.',
        badge: 'EMPLOYER', flag: 'FAIR_EMPLOYER'
      },
      { key: 'B', text: 'Pay casual cash to "stay flexible".',
        out: {kwacha: -500, wellbeing: -10, fund: -14, good: false},
        result: 'A labour query lands after a night-shift argument.',
        fact: 'Permanent casuals are a classic payroll risk pattern.',
        flag: 'CASH_WAGES'
      }
    ]
  },
  {
    id: 'ndo_pharm_1', chapter: 3, role: 'PHARMACIST',
    icon: '🚚', title: 'INDUSTRIAL FIRST-AID KITS',
    body: 'Factories want bulk first-aid kits. A broker offers cheap kits with faded batch labels.',
    choices: [
      { key: 'A', text: 'Buy cheap unlabelled kits to win the price war.',
        out: {kwacha: 900, wellbeing: -14, fund: -16, good: false},
        result: 'A safety officer rejects the kits. Stock is stranded.',
        fact: 'Industrial buyers check batch integrity — grey stock fails audits.',
        flag: 'DIRTY_STOCK', resource: {drugInventory: 4}
      },
      { key: 'B', text: 'Source labelled kits from an authorised distributor and invoice.',
        out: {kwacha: 2100, wellbeing: 12, fund: 15, good: true},
        result: 'Contracts stick. Your brand becomes the safe default.',
        fact: 'Compliance is a sales feature in B2B health supply.',
        flag: 'CLEAN_STOCK', resource: {drugInventory: -3, prescriptions: 4}
      }
    ]
  },
  {
    id: 'ndo_pharm_2', chapter: 3, role: 'PHARMACIST',
    icon: '📦', title: 'STOCK COUNT WEEK',
    body: 'Month-end stock count must match purchases and sales. Gaps invite assessments.',
    choices: [
      { key: 'A', text: 'Run a full count and adjust books honestly.',
        out: {kwacha: -100, wellbeing: 12, fund: 12, good: true},
        result: 'Small write-offs now beat huge estimates later.',
        fact: 'Inventory reconciliations are central to retail tax credibility.',
        badge: 'FILER', flag: 'AUDIT_CLEAN'
      },
      { key: 'B', text: 'Plug gaps with invented "breakage" figures.',
        out: {kwacha: 200, wellbeing: -10, fund: -14, good: false},
        result: 'Patterns look fabricated under a second look.',
        fact: 'Fake breakage is a known sales-suppression companion.',
        flag: 'SUPPRESSED_SALES'
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CHIPATA — CHAPTER 4 (Eastern border)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'chi_farmer_1', chapter: 4, role: 'FARMER',
    icon: '🌍', title: 'CROSS-BORDER BUYER',
    body: 'A Malawian trader wants your surplus. Exporting commercially needs documents — not a handshake at the fence.',
    choices: [
      { key: 'A', text: 'Sell over the fence for cash at night.',
        out: {kwacha: 1200, wellbeing: -12, fund: -16, good: false},
        result: 'A patrol seizes part of the load. Cash and trust both vanish.',
        fact: 'Informal cross-border trade risks seizure and undercuts formal exporters.',
        flag: 'FAILED_EXPORT'
      },
      { key: 'B', text: 'Use formal export channels and paperwork.',
        out: {kwacha: 2800, wellbeing: 14, fund: 16, good: true},
        result: 'Slower, cleaner money. You can repeat the route next season.',
        fact: 'Documented exports open preferential treatment and bankable history.',
        flag: 'EXPORTER', resource: {harvest: -2}
      },
      { key: 'C', text: 'Sell only to Chipata market and stay domestic.',
        out: {kwacha: 900, wellbeing: 6, fund: 4, good: true},
        result: 'Lower upside, lower risk. Still better with invoices at the market.',
        fact: 'Not every farmer must export — but formality still helps at home.',
        resource: {harvest: -1}
      }
    ]
  },
  {
    id: 'chi_farmer_2', chapter: 4, role: 'FARMER',
    icon: '🏫', title: 'CO-OP SCHOOL LEVY TALK',
    body: 'Your co-op debates whether tax-funded schools and clinics matter to farm families.',
    choices: [
      { key: 'A', text: 'Share how formal sales funded services you actually used.',
        out: {kwacha: 0, wellbeing: 18, fund: 12, good: true},
        result: 'Younger farmers listen. Culture shifts one meeting at a time.',
        fact: 'Peer stories drive voluntary compliance more than posters alone.',
        flag: 'MENTOR'
      },
      { key: 'B', text: 'Stay quiet — "politics is not for farmers".',
        out: {kwacha: 0, wellbeing: 0, fund: -4, good: false},
        result: 'The room defaults to cynicism. Nothing improves.',
        fact: 'Silence cedes the narrative to people who never file.'
      }
    ]
  },
  {
    id: 'chi_worker_1', chapter: 4, role: 'WORKER',
    icon: '📦', title: 'WAREHOUSE OVERTIME',
    body: 'Border trucks run late. The supervisor wants extra hours paid "in airtime" off the books.',
    choices: [
      { key: 'A', text: 'Take airtime and skip the payslip line.',
        out: {kwacha: 180, wellbeing: -8, fund: -12, good: false},
        result: 'Handy credit, zero pensionable earnings for those hours.',
        fact: 'Benefits-in-kind used to hide wages still undermine PAYE and NAPSA.',
        flag: 'CASH_BONUS'
      },
      { key: 'B', text: 'Insist overtime appears on the formal payslip.',
        out: {kwacha: 220, wellbeing: 12, fund: 12, good: true},
        result: 'Taxed correctly, credited correctly.',
        fact: 'Documented overtime builds both take-home proof and social security.',
        resource: {overtime: 2, payslips: 1, pensionPoints: 2}, flag: 'KNOWS_RIGHTS'
      }
    ]
  },
  {
    id: 'chi_worker_2', chapter: 4, role: 'WORKER',
    icon: '🚌', title: 'END OF THE ROAD?',
    body: 'You have papers from every town you worked. A clerk asks if you kept them.',
    choices: [
      { key: 'A', text: 'Present your payslip file and contribution notes.',
        out: {kwacha: 500, wellbeing: 20, fund: 10, good: true},
        result: 'You can prove your trail. Doors open for better roles and loans.',
        fact: 'Records turn years of work into portable proof.',
        resource: {payslips: 2, pensionPoints: 8}, flag: 'NAPSA_ACTIVE'
      },
      { key: 'B', text: 'You kept almost nothing — start a file from today.',
        out: {kwacha: 0, wellbeing: 8, fund: 4, good: true},
        result: 'Late, but not never. The next chapter can still be formal.',
        fact: 'The best day to start keeping payslips is always today.',
        resource: {payslips: 1}
      }
    ]
  },
  {
    id: 'chi_dev_1', chapter: 4, role: 'DEVELOPER',
    icon: '📱', title: 'TRADERS\' ASSOCIATION APP',
    body: 'Border traders will pay for stock alerts — but only if subscriptions come with invoices they can show officials.',
    choices: [
      { key: 'A', text: 'Ship with proper billing and a simple tax-ready receipt.',
        out: {kwacha: 2400, wellbeing: 14, fund: 16, good: true},
        result: 'The association renews for a year. Product-market fit meets compliance.',
        fact: 'Even micro-SaaS at the border needs clean receipts to scale.',
        resource: {appRating: 6, codebase: 4}, flag: 'SMART_INVOICE', badge: 'FILER'
      },
      { key: 'B', text: 'Collect mobile-money only with no receipts.',
        out: {kwacha: 900, wellbeing: -8, fund: -12, good: false},
        result: 'Churn is high; serious traders leave for a formal vendor.',
        fact: 'Informal billing caps your ceiling with organised clients.',
        flag: 'CASH_GIGS', resource: {appRating: 1}
      }
    ]
  },
  {
    id: 'chi_dev_2', chapter: 4, role: 'DEVELOPER',
    icon: '🏁', title: 'WHAT YOU BUILT',
    body: 'Looking back across every town, your codebase and your tax file tell the same story — or they do not.',
    choices: [
      { key: 'A', text: 'Keep formalising: books, invoices, and fair hiring if you grow.',
        out: {kwacha: 0, wellbeing: 20, fund: 18, good: true},
        result: 'You finish Tax Trail as a builder who can pass due diligence.',
        fact: 'Sustainable tech businesses treat compliance as product infrastructure.',
        flag: 'MENTOR'
      },
      { key: 'B', text: 'Cash out and ghost the paperwork.',
        out: {kwacha: 800, wellbeing: -12, fund: -16, good: false},
        result: 'Short money, long silence from serious partners.',
        fact: 'Exits without clean books are harder than founders expect.',
        flag: 'NON_FILER'
      }
    ]
  },
  {
    id: 'chi_doc_1', chapter: 4, role: 'DOCTOR',
    icon: '🩺', title: 'BORDER CLINIC RUSH',
    body: 'A surge of patients arrives on market day. A trader offers cash for priority care with no records.',
    choices: [
      { key: 'A', text: 'Queue fairly; record every visit; invoice where due.',
        out: {kwacha: 900, wellbeing: 14, fund: 12, good: true},
        result: 'Chaos becomes order. Trust rises in a tense border town.',
        fact: 'Equal care plus records is how private clinics earn public legitimacy.',
        flag: 'CLINIC_BOOKS', resource: {patientQueue: 5, clinicRep: 8}
      },
      { key: 'B', text: 'Sell the front of the queue for envelope cash.',
        out: {kwacha: 1400, wellbeing: -14, fund: -14, good: false},
        result: 'A complaint reaches the district office. Your name circulates.',
        fact: 'Queue-selling destroys professional trust faster than fee debates.',
        flag: 'SUPPRESSED_RECEIPTS', resource: {clinicRep: -10}
      }
    ]
  },
  {
    id: 'chi_doc_2', chapter: 4, role: 'DOCTOR',
    icon: '📘', title: 'TEACHING POST OFFER',
    body: 'A training college asks you to lecture interns on running a compliant practice.',
    choices: [
      { key: 'A', text: 'Accept and teach clinical skill + clean administration.',
        out: {kwacha: 600, wellbeing: 18, fund: 12, good: true},
        result: 'You multiply good habits through the next cohort.',
        fact: 'Health systems improve when teachers model lawful practice.',
        flag: 'MENTOR'
      },
      { key: 'B', text: 'Decline — "I only treat patients".',
        out: {kwacha: 0, wellbeing: 4, fund: 0, good: true},
        result: 'Valid boundary — but the system loses a mentor.',
        fact: 'Not every clinician must teach; those who can shape norms should consider it.'
      }
    ]
  },
  {
    id: 'chi_pharm_1', chapter: 4, role: 'PHARMACIST',
    icon: '🚧', title: 'BORDER STOCK TEMPTATION',
    body: 'Unmarked cartons arrive cheaper than your authorised line. The seller swears they are "the same molecules".',
    choices: [
      { key: 'A', text: 'Buy the cartons — margin first.',
        out: {kwacha: 700, wellbeing: -16, fund: -18, good: false},
        result: 'A sample fails a spot check. You destroy stock and reputation.',
        fact: 'Border leakage is a prime channel for substandard medicines.',
        flag: 'DIRTY_STOCK', resource: {drugInventory: 5}
      },
      { key: 'B', text: 'Refuse and restock only through known distributors.',
        out: {kwacha: -400, wellbeing: 12, fund: 14, good: true},
        result: 'Thinner margin, sleep intact, patients safer.',
        fact: 'Authorised supply chains are non-negotiable in pharmacy ethics and tax stock books.',
        flag: 'CLEAN_STOCK', resource: {drugInventory: 6}
      }
    ]
  },
  {
    id: 'chi_pharm_2', chapter: 4, role: 'PHARMACIST',
    icon: '🌟', title: 'LAST SHELF TALK',
    body: 'A young assistant asks why you bother with invoices when cash is faster.',
    choices: [
      { key: 'A', text: 'Walk them through safety, tax, and long-term business survival.',
        out: {kwacha: 0, wellbeing: 20, fund: 14, good: true},
        result: 'You end Tax Trail having trained someone who will outlast you.',
        fact: 'Culture is inventory too — it compounds.',
        flag: 'MENTOR'
      },
      { key: 'B', text: 'Tell them to just do what the till says.',
        out: {kwacha: 0, wellbeing: 4, fund: 2, good: true},
        result: 'Rules without reasons work until the first hard choice.',
        fact: 'Procedures stick better when people understand the why.'
      }
    ]
  }
];
