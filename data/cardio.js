/* Cardiovascular system — Step 1 Pharm app data
   Sources: First Aid 2024 (FA) cardio + renal + autonomic pharm pages, Boards & Beyond Cardiology slides (B&B), Pathoma ch. 7–8.
   Markup inside strings: **bold**, {{cardId|label}} = drug link, [[diseaseId|label]] = treatment link,
   a trailing " !out" marks a fact from outside the three resources (shown with a badge). */
var SYS = window.SYS = window.SYS || {};
SYS.cardio = {
  id: "cardio",

  /* ───────────────────────── PHARMACOLOGY: DRUG CARDS ───────────────────────── */
  groups: [
    { id: "antihtn", name: "Antihypertensives & vasodilators" },
    { id: "diur", name: "Diuretics used in heart disease" },
    { id: "hfdrugs", name: "Heart failure & inotropes" },
    { id: "angina", name: "Antianginals" },
    { id: "arrhy", name: "Antiarrhythmics" },
    { id: "lipid", name: "Lipid-lowering agents" }
  ],

  cards: [
    /* ── Antihypertensives & vasodilators ── */
    {
      id: "ccb", also:["neuro"], alsoG:{neuro:"stroke"}, g: "antihtn", title: "Calcium channel blockers", alias: ["Ca²⁺ channel blockers", "CCB", "dihydropyridine"],
      members: [
        ["Dihydropyridines (vessels)", "Amlodipine, clevidipine, nicardipine, nifedipine, nimodipine"],
        ["Non-dihydropyridines (heart)", "Diltiazem, verapamil"]
      ],
      moa: [
        "Block **L-type voltage-gated Ca²⁺ channels** in cardiac and smooth muscle → ↓ contractility",
        "Vessels: amlodipine = nifedipine > diltiazem > verapamil",
        "Heart: verapamil > diltiazem > amlodipine = nifedipine",
        "DHPs act mainly as **arterial dilators** (↓ TPR); non-DHPs act like β-blockers (↓ HR, ↓ contractility, ↓ AV conduction)"
      ],
      use: [
        "DHPs (not nimodipine): **hypertension**, angina incl. **vasospastic**, **Raynaud phenomenon**",
        "**Nimodipine**: [[sah|subarachnoid hemorrhage]] (prevents delayed ischemia)",
        "**Nicardipine, clevidipine** (IV): hypertensive urgency or emergency",
        "Non-DHPs: hypertension, angina, **AF/flutter rate control**, prevention of nodal arrhythmias (class IV)",
        "Verapamil: hypertrophic cardiomyopathy; [[cluster|cluster headache]] prophylaxis (FA)",
        "Diltiazem: drug of choice for HTN from cyclosporine/tacrolimus (also ↑ their levels, so a lower dose works)"
      ],
      ae: [
        "All classes: **gingival hyperplasia**",
        "DHPs: **peripheral edema** (precapillary dilation → ↑ capillary hydrostatic pressure), flushing, headache, dizziness, reflex tachycardia",
        "Non-DHPs: cardiac depression (can precipitate HF), **AV block**, bradycardia",
        "Verapamil: **constipation** (most common with verapamil), **hyperprolactinemia**"
      ],
      avoid: [
        "Non-DHPs in **HFrEF** (negative inotropes)",
        "Non-DHPs (AV-nodal blockers) in **WPW**",
        "Verapamil ↓ digoxin clearance → digoxin toxicity"
      ],
      tips: [
        "**DI**hydropyridines mainly **DI**late arteries (FA)",
        "Gingival hyperplasia — **C**an **C**ause puffy gums: **C**yclosporine, **C**CBs, {{phenytoin|phenytoin}} (FA)"
      ],
      src: "FA · B&B"
    },
    {
      id: "bb", g: "antihtn", title: "β-blockers", also:["auto","gi","neuro","psych"], alsoG:{gi:"liver", neuro:"ha", psych:"anx", auto:"sympatholytic"},
      members: [
        ["β1-selective", "Atenolol, betaxolol, bisoprolol, esmolol, metoprolol"],
        ["Nonselective (β1 = β2)", "Nadolol, propranolol, timolol"],
        ["α + β blockers", "Carvedilol, labetalol"],
        ["Partial agonists (ISA)", "Pindolol, acebutolol"],
        ["β1 block + NO", "Nebivolol"]
      ],
      moa: [
        "Block β1 → ↓ HR and contractility → ↓ CO and ↓ myocardial O₂ demand",
        "↓ **renin** release (β1 receptors on JG cells)",
        "Nodal effect (class II): ↓ cAMP and Ca²⁺ currents → ↓ **slope of phase 4**, ↑ **PR interval** (AV node most sensitive)",
        "Nebivolol: β1 block + β3 stimulation → ↑ NO → ↓ SVR"
      ],
      use: [
        "**Angina** (↓ HR and contractility → ↓ O₂ use) and **MI** (↓ O₂ demand acutely, ↓ mortality long term)",
        "**HFrEF**: only **bisoprolol, carvedilol, metoprolol** ↓ mortality",
        "Hypertension; **SVT** and **rate control in AF/flutter** (metoprolol, esmolol); prevent ventricular arrhythmias after MI",
        "**Hypertrophic cardiomyopathy** (slower HR → longer filling → less obstruction)",
        "**Aortic dissection** type B (first, before vasodilators)",
        "Hypertensive emergency: **labetalol**, **esmolol** (IV, very short-acting)",
        "Propranolol: hyperthyroidism/thyroid storm symptoms, **tet spells**; {{eyebb|timolol}}: **[[oag|glaucoma]]** (↓ aqueous humor)",
        "Nadolol, propranolol, carvedilol: prevent **variceal bleeding** (↓ portal pressure)",
        "[[migraine|Migraine]] prevention; propranolol also for [[etremor|essential tremor]] (FA) and [[eps|akathisia]] (B&B)"
      ],
      ae: [
        "Bradycardia, AV block, HF exacerbation",
        "**Bronchospasm** in asthma/COPD (β2 block)",
        "**Masks hypoglycemia** (no tachycardia or tremor) — caution in diabetes",
        "Erectile dysfunction, fatigue, depression, sedation, sleep changes",
        "Dyslipidemia (metoprolol; ↑ TG, ↓ HDL)"
      ],
      avoid: [
        "**Acute decompensated HF** and **cardiogenic shock**",
        "Asthma/COPD → choose a β1-selective drug",
        "**Vasospastic angina**: propranolol can worsen spasm (unopposed α)",
        "**Pheochromocytoma** given alone → unopposed α1 (give an α-blocker first); the same worry with cocaine is unproven",
        "Partial agonists (pindolol, acebutolol) in angina",
        "Inferior MI: may worsen vagal bradycardia/AV block (B&B)",
        "WPW with AF (AV-nodal blocker)"
      ],
      tox: [
        "Overdose → bradycardia, AV block, hypotension/shock",
        "Treat with **glucagon** (raises cAMP without using β receptors), {{muscant|atropine}}, IV saline"
      ],
      tips: [
        "β1-selective drugs mostly start **A–M** (1st half of the alphabet = β1); nonselective mostly **N–Z** (FA)",
        "α + β blockers lose the -olol ending: carved**ilol**, label**alol** (FA)",
        "Nebiv**O**lol increases N**O** (FA)"
      ],
      src: "FA · B&B"
    },
    {
      id: "acei", g: "antihtn", title: "ACE inhibitors", also: ["renal"],
      members: [["-pril", "Captopril, enalapril, lisinopril, ramipril"]],
      moa: [
        "Block ACE → ↓ angiotensin II → ↓ aldosterone and **efferent arteriole dilation** (↓ GFR, ↓ intraglomerular pressure)",
        "↑ renin (loss of negative feedback)",
        "↑ **bradykinin** (ACE normally breaks it down) → cough, angioedema"
      ],
      use: [
        "**Hypertension** (first-line), especially with **diabetes** (protects the kidneys)",
        "**HFrEF** (↓ mortality); prevents remodeling after MI and in chronic HTN",
        "**Proteinuria, diabetic nephropathy, CKD** (↓ intraglomerular pressure slows damage)"
      ],
      ae: [
        "**C**ough (~10%), **A**ngioedema, **T**eratogen (fetal renal malformations), ↑ **C**reatinine (↓ GFR), **H**yperkalemia, **H**ypotension",
        "First-dose hypotension, especially in volume-depleted patients on diuretics"
      ],
      avoid: [
        "**Pregnancy**",
        "**C1 esterase inhibitor deficiency** (hereditary angioedema)",
        "**Bilateral renal artery stenosis** → acute renal failure (GFR depends on angiotensin II)",
        "With **sacubitril** (angioedema)",
        "Significant renal failure or hyperkalemia (B&B)",
        "HTN with asthma: avoided so a drug cough isn't confused with asthma — use an ARB"
      ],
      tips: [
        "Captopril's **CATCHH**: Cough, Angioedema, Teratogen, ↑ Creatinine, Hyperkalemia, Hypotension (FA)",
        "ACEi cough → switch to an ARB (no bradykinin effect)"
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "arb", g: "antihtn", title: "Angiotensin II receptor blockers (ARBs)", also: ["renal"], alias: ["ARBs"],
      members: [["-sartan", "Losartan, candesartan, irbesartan, valsartan"]],
      moa: [
        "Block angiotensin II at the **AT1 receptor**",
        "Same RAAS effects as ACEi but **no ↑ bradykinin** → no cough"
      ],
      use: [
        "Hypertension, HFrEF, proteinuria/diabetic nephropathy — especially when ACEi is not tolerated (cough, angioedema)",
        "**Valsartan** is paired with sacubitril for HFrEF"
      ],
      ae: ["Hyperkalemia, ↓ GFR, hypotension", "**Teratogen**"],
      avoid: ["**Pregnancy**", "Significant renal failure or hyperkalemia (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "aliskiren", g: "antihtn", title: "Aliskiren", also: ["renal"],
      members: [["Direct renin inhibitor", "Aliskiren"]],
      moa: ["**Direct renin inhibitor** → blocks angiotensinogen → angiotensin I (the only RAAS drug that ↓ angiotensin I)"],
      use: ["Hypertension"],
      ae: ["Hyperkalemia, ↓ GFR, hypotension, angioedema"],
      avoid: ["**Pregnancy**", "Relatively contraindicated with ACEi or ARBs"],
      tips: ["**A**liskiren **k**ills renin (FA)"],
      src: "FA · B&B"
    },
    {
      id: "hydralazine", g: "antihtn", title: "Hydralazine",
      members: [["Direct arteriolar dilator", "Hydralazine"]],
      moa: ["↑ **cGMP** → smooth muscle relaxation", "**Arterioles > veins** → afterload reduction"],
      use: [
        "Severe hypertension (especially acute)",
        "**Hypertension in pregnancy** (safe)",
        "**HFrEF** with an organic nitrate (isosorbide dinitrate) — ↓ mortality in select patients",
        "Usually given with a β-blocker to blunt reflex tachycardia"
      ],
      ae: ["**Reflex tachycardia**", "Fluid retention, headache, angina", "**Drug-induced lupus** (anti-histone antibodies)"],
      avoid: ["**Angina/CAD** (reflex tachycardia ↑ O₂ demand)"],
      tips: ["Hydr**ala**zine → **a**rterioles, **a**fterload (FA)"],
      src: "FA · B&B"
    },
    {
      id: "nitroprusside", g: "antihtn", title: "Nitroprusside",
      members: [["IV vasodilator", "Sodium nitroprusside"]],
      moa: ["Short-acting IV vasodilator, **arteries = veins** (↓ preload and afterload)", "↑ cGMP via **direct NO release**"],
      use: ["**Hypertensive emergency**"],
      tox: [
        "**Cyanide toxicity** with prolonged infusion (the molecule carries cyanide groups)",
        "Cyanide antidote: **{{cyanideant|hydroxocobalamin}}**, or nitrites + sodium thiosulfate"
      ],
      src: "FA · B&B"
    },
    {
      id: "fenoldopam", also:["auto"], alsoG:{auto:"sympath"}, g: "antihtn", title: "Fenoldopam",
      members: [["D1 agonist", "Fenoldopam"]],
      moa: [
        "**Dopamine D1 agonist** → coronary, peripheral, **renal** and splanchnic vasodilation",
        "↓ BP with ↑ natriuresis; keeps renal perfusion while lowering BP"
      ],
      use: ["Hypertensive emergency", "Postoperative hypertension"],
      ae: ["Hypotension, tachycardia, flushing, headache, nausea"],
      tips: ["Fenol**dopam** = **dopam**ine D1 agonist (FA)"],
      src: "FA · B&B"
    },
    {
      id: "a2ag", g: "antihtn", title: "α2-agonists (central sympatholytics)", also:["auto","psych"], alsoG:{psych:"adhd", auto:"sympatholytic"}, alias: ["methyldopa"],
      members: [["Drugs", "Clonidine, guanfacine, α-methyldopa, tizanidine"]],
      moa: ["Stimulate presynaptic **α2 receptors** in the CNS → ↓ norepinephrine release → ↓ sympathetic outflow"],
      use: [
        "**Methyldopa: hypertension in pregnancy**",
        "Clonidine, guanfacine: hypertensive urgency (limited use), ADHD, Tourette syndrome, opioid withdrawal symptoms",
        "Tizanidine: spasticity"
      ],
      ae: [
        "Clonidine: **rebound hypertension** if stopped abruptly; sedation/CNS depression, bradycardia, hypotension, respiratory depression, miosis",
        "Methyldopa: **direct Coombs ⊕ hemolytic anemia**, drug-induced lupus, hyperprolactinemia, sedation",
        "Tizanidine: hypotension, weakness, dry mouth"
      ],
      tips: ["**P Diddy Coombs**: **P**enicillin, methyl**D**opa, **C**ephalosporins → direct Coombs ⊕ hemolysis (FA)"],
      src: "FA · B&B"
    },

    /* ── Diuretics ── */
    {
      id: "loop", g: "diur", title: "Loop diuretics", also: ["renal"], alias: ["loop or", "furosemide"],
      members: [["Sulfonamides", "Furosemide, bumetanide, torsemide"], ["Non-sulfa", "Ethacrynic acid"]],
      moa: [
        "Inhibit the **Na⁺/K⁺/2Cl⁻ cotransporter** in the thick ascending limb → medulla loses its hypertonicity (urine can't be concentrated)",
        "Work partly through ↑ PGE (afferent dilation) — **NSAIDs blunt** them",
        "↑ urinary **Ca²⁺** excretion"
      ],
      use: [
        "**Edema**: HF, cirrhosis, nephrotic syndrome; **acute pulmonary edema / acute HF** (IV)",
        "Hypertension",
        "**Hypercalcemia**"
      ],
      ae: [
        "**O**totoxicity, **H**ypokalemia, **H**ypomagnesemia, **D**ehydration, **A**llergy (sulfa), metabolic **A**lkalosis, interstitial **N**ephritis, **G**out",
        "Hypokalemia ↑ **digoxin toxicity**"
      ],
      drugs: [
        "**Ethacrynic acid**: for patients with **sulfa allergy**; even more ototoxic",
        "**Metolazone** (thiazide-like) added to a loop gives a vigorous diuresis in diuretic resistance (more K⁺ loss) (B&B)"
      ],
      tips: [
        "**OHH DAANG!** (FA)",
        "**Loops lose Ca²⁺** (FA)",
        "**Loop earrings hurt your ears** — ethacrynic acid ototoxicity (FA)"
      ],
      src: "FA · B&B"
    },
    {
      id: "thiazide", g: "diur", title: "Thiazide diuretics", also: ["renal"], alias: ["thiazide", "HCTZ"],
      members: [["Drugs", "Hydrochlorothiazide, chlorthalidone, metolazone"]],
      moa: ["Inhibit **NaCl** reabsorption in the early **DCT** → ↓ diluting capacity", "↓ urinary **Ca²⁺** excretion"],
      use: [
        "**Hypertension** (first-line), HF",
        "**Idiopathic hypercalciuria** (calcium stones), **osteoporosis**",
        "**Nephrogenic diabetes insipidus**"
      ],
      ae: [
        "**Hypokalemic metabolic alkalosis**, hyponatremia",
        "Hyper**G**lycemia, hyper**L**ipidemia, hyper**U**ricemia, hyper**C**alcemia",
        "Sulfa allergy",
        "QT prolongation (diuretics are in the ABCDEF list)"
      ],
      avoid: ["Can worsen glucose control (diabetes) and gout"],
      tips: ["Hyper**GLUC**: glucose, lipids, uric acid, calcium (FA)"],
      src: "FA · B&B"
    },
    {
      id: "ksparing", g: "diur", title: "Potassium-sparing diuretics", also:["renal","endo","repro","gi"], alsoG:{endo: "adr", repro: "andro", gi:"liver"},
      members: [["Aldosterone antagonists (MRAs)", "Spironolactone, eplerenone"], ["ENaC blockers", "Amiloride, triamterene"]],
      moa: [
        "Spironolactone, eplerenone: competitive **aldosterone receptor** antagonists in the cortical collecting tubule",
        "Amiloride, triamterene: block **ENaC** Na⁺ channels at the same site",
        "Spironolactone is also an **antiandrogen**: blocks androgen receptors and 17α-hydroxylase/17,20-lyase (FA); stimulates progesterone receptors (B&B)"
      ],
      use: [
        "**HFrEF**: spironolactone/eplerenone ↓ mortality and hospitalizations",
        "**Primary hyperaldosteronism** (drug of choice)",
        "Hepatic ascites (spironolactone)",
        "Antiandrogen (spironolactone): **PCOS** — hirsutism, acne, female-pattern hair loss (FA · B&B)",
        "Nephrogenic DI (amiloride)"
      ],
      ae: [
        "**Hyperkalemia** (→ arrhythmias)",
        "Metabolic acidosis",
        "Spironolactone: **gynecomastia**, antiandrogen effects, amenorrhea (progestin-like) — **eplerenone avoids these**"
      ],
      avoid: ["Hyperkalemia or significant renal failure"],
      tips: ["Keep your **SEAT**: Spironolactone, Eplerenone, Amiloride, Triamterene (FA)"],
      src: "FA · B&B"
    },

    /* ── Heart failure & inotropes ── */
    {
      id: "arni", g: "hfdrugs", title: "Sacubitril/valsartan (ARNI)",
      members: [["Neprilysin inhibitor + ARB", "Sacubitril + valsartan"]],
      moa: [
        "Sacubitril = **neprilysin inhibitor** → ↓ breakdown of natriuretic peptides (ANP/BNP), bradykinin, angiotensin II, substance P → vasodilation, natriuresis, ↓ ECF volume",
        "Paired with **valsartan** (ARB) because blocking neprilysin also raises angiotensin II"
      ],
      use: ["**HFrEF**: ↓ mortality and hospitalizations"],
      ae: ["Hypotension, hyperkalemia, cough, dizziness", "**Angioedema** (↑ bradykinin)"],
      avoid: ["**Never with ACE inhibitors** (both ↑ bradykinin → angioedema)"],
      src: "FA · B&B"
    },
    {
      id: "digoxin", g: "hfdrugs", title: "Digoxin",
      members: [["Cardiac glycoside", "Digoxin"]],
      moa: [
        "Inhibits **Na⁺/K⁺-ATPase** → ↑ intracellular Na⁺ → less Na⁺/Ca²⁺ exchange → ↑ intracellular Ca²⁺ → **positive inotropy**",
        "↑ **vagal tone** → ↓ HR and ↓ AV node conduction"
      ],
      use: [
        "**HFrEF** with persistent symptoms (↑ contractility) — **no mortality benefit**; no use in HFpEF",
        "**Rate control in AF**"
      ],
      ae: [
        "Cholinergic GI effects: nausea, vomiting, diarrhea, anorexia",
        "**Blurry yellow vision**, confusion",
        "Arrhythmias: extra beats, **atrial tachycardia with AV block**",
        "**Hyperkalemia** in toxicity = poor prognosis"
      ],
      avoid: [
        "Toxicity ↑ with **renal failure** (renally cleared) and **hypokalemia** (e.g., loop/thiazide diuretics; low K⁺ lets digoxin bind the pump more)",
        "Drugs that ↓ its clearance or displace it: **verapamil, amiodarone, quinidine**",
        "WPW with AF (AV-nodal blocker)"
      ],
      tox: [
        "**Anti-digoxin Fab fragments**, slowly correct K⁺, Mg²⁺, cardiac pacing",
        "Lidocaine (class IB) for digitalis-induced arrhythmias"
      ],
      tips: ["Yellow vision — van **Glow** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "ivabradine", g: "hfdrugs", title: "Ivabradine",
      members: [["Funny-current blocker", "Ivabradine"]],
      moa: ["Selectively blocks the **funny current (I_f)** in the SA node → slower phase 4 depolarization → ↓ HR **without ↓ contractility**"],
      use: ["**Chronic HFrEF** with a high heart rate despite a maximal β-blocker dose"],
      ae: ["**Luminous phenomena** (visual brightness)", "Bradycardia, hypertension"],
      tips: ["**IV**abradine slows phase **IV** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "inotropes", g: "hfdrugs", title: "Inotropes", also:["auto"], alsoG:{auto:"sympath"},
      members: [["Drugs", "Dobutamine, milrinone, dopamine"]],
      moa: [
        "**Dobutamine**: β1 > β2, α agonist → ↑ HR, ↑ CO (BP unchanged or ↓ from β2 vasodilation)",
        "**Milrinone**: **PDE-3 inhibitor** → ↑ cAMP → heart: ↑ Ca²⁺ → ↑ inotropy and chronotropy; vessels: vasodilation (↓ preload and afterload)",
        "**Dopamine**: dose-dependent — low dose D1 (renal vasodilation), medium β1 (↑ HR, contractility), high α1 (vasoconstriction)"
      ],
      use: [
        "**Acute decompensated HF with cardiogenic shock** (dobutamine, milrinone)",
        "Dobutamine: cardiac stress testing",
        "Dopamine: **unstable bradycardia**, shock"
      ],
      ae: [
        "Milrinone: tachycardia, **ventricular arrhythmias**, hypotension",
        "Routine inotrope use ↑ mortality — reserved for very sick, monitored patients (B&B)"
      ],
      avoid: ["No role in HFpEF (contractility is already normal)"],
      src: "FA · B&B"
    },

    /* ── Antianginals ── */
    {
      id: "nitrates", g: "angina", title: "Nitrates",
      members: [["Drugs", "Nitroglycerin, isosorbide dinitrate, isosorbide mononitrate"]],
      moa: [
        "Release **NO** in vascular smooth muscle → ↑ cGMP → relaxation",
        "**Veins >> arteries** → ↓ **preload** (↓ LVEDV, ↓ wall stress, ↓ O₂ demand); some coronary dilation"
      ],
      use: [
        "**Angina**: sublingual nitroglycerin for attacks or before exertion; isosorbide mononitrate once daily",
        "**Acute coronary syndrome** (symptom control)",
        "**Pulmonary edema / acute HF**",
        "Vasospastic angina",
        "HFrEF: isosorbide dinitrate + hydralazine"
      ],
      ae: [
        "**Headache** (meningeal vasodilation), flushing, hypotension",
        "**Reflex tachycardia** (pair with a β-blocker)",
        "**Methemoglobinemia**",
        "**Tolerance** with continuous use (needs a nitrate-free interval)",
        "**Monday disease** (industrial exposure): tolerance during the work week, lost over the weekend → tachycardia, dizziness, headache on Monday"
      ],
      avoid: [
        "**RV infarction** (preload-dependent → hypotension)",
        "**Hypertrophic cardiomyopathy** (↓ preload worsens obstruction)",
        "**PDE-5 inhibitors** (sildenafil, tadalafil) → severe hypotension"
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "ranolazine", g: "angina", title: "Ranolazine",
      members: [["Late Na⁺ current blocker", "Ranolazine"]],
      moa: [
        "Inhibits the **late inward Na⁺ current** → less Ca²⁺ overload → ↓ diastolic wall tension and O₂ consumption",
        "**No effect on HR or BP**"
      ],
      use: ["**Refractory angina**"],
      ae: ["Constipation, dizziness, headache, nausea", "**QT prolongation** (B&B)"],
      src: "FA · B&B"
    },

    /* ── Antiarrhythmics ── */
    {
      id: "c1a", g: "arrhy", title: "Class IA — Na⁺ channel blockers",
      members: [["Drugs", "Quinidine, procainamide, disopyramide"]],
      moa: [
        "**Moderate Na⁺ block** → ↓ phase 0 slope, ↑ QRS",
        "Some K⁺ block → ↑ **AP duration**, ↑ **ERP**, ↑ **QT**"
      ],
      use: [
        "Atrial and ventricular arrhythmias, especially **reentrant/ectopic SVT and VT**",
        "**Procainamide** (IV): slows accessory pathways → **WPW** arrhythmias, including AF with WPW"
      ],
      ae: [
        "**Torsades de pointes** (↑ QT)",
        "Quinidine: **cinchonism** (headache, tinnitus), **thrombocytopenia**",
        "Procainamide: reversible **drug-induced lupus** (anti-histone)",
        "Disopyramide: **HF**"
      ],
      avoid: ["Quinidine ↑ digoxin levels"],
      tips: ["**The queen proclaims Diso's pyramid** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "c1b", g: "arrhy", title: "Class IB — Na⁺ channel blockers",
      members: [["Drugs", "Lidocaine, mexiletine"]],
      moa: [
        "**Weak Na⁺ block**, **↓ AP duration**",
        "Prefer **ischemic/depolarized** Purkinje and ventricular tissue; bind and release fast → more effect at fast heart rates"
      ],
      use: ["**Acute ventricular arrhythmias, especially after MI (ischemic VT)**", "**Digitalis-induced arrhythmias**"],
      ae: [
        "CNS stimulation or depression (tremor, agitation — **tremor on mexiletine = toxicity**)",
        "Cardiovascular depression (bradycardia, heart block, hypotension)"
      ],
      tips: ["**I'd Buy Liddy's Mexican tacos** (FA)", "**IB is Best** post-MI (FA)"],
      src: "FA · B&B"
    },
    {
      id: "c1c", g: "arrhy", title: "Class IC — Na⁺ channel blockers",
      members: [["Drugs", "Flecainide, propafenone"]],
      moa: [
        "**Strong Na⁺ block** (very slow release) → marked ↑ QRS",
        "↑ ERP in the **AV node and accessory tracts**; little effect on AP duration",
        "Strong **use dependence** → toxicity at fast heart rates (screened with exercise testing)"
      ],
      use: ["**SVTs including AF** (rhythm control) in **structurally normal hearts**", "Refractory VT — last resort only"],
      ae: ["**Proarrhythmic** — ↑ arrhythmic death after MI (CAST trial)"],
      avoid: ["**After MI, or any structural or ischemic heart disease**"],
      tips: [
        "**Can I have fries, please?** (FA)",
        "**IC** is **C**ontraindicated in structural and ischemic heart disease (FA)",
        "Na⁺ block strength **IC > IA > IB**; all class I drugs work more at fast rates — **Fast taxi CAB** (FA)"
      ],
      src: "FA · B&B"
    },
    {
      id: "c2", g: "arrhy", title: "Class II — β-blockers", alias: ["β-blockers"],
      members: [["Drugs", "Metoprolol, propranolol, esmolol, atenolol, timolol, carvedilol"]],
      moa: ["↓ cAMP and Ca²⁺ currents in SA/AV nodes → ↓ **phase 4 slope** and slower AV conduction → ↑ **PR**"],
      use: ["SVT, **rate control in AF/flutter**, prevention of ventricular arrhythmias after MI and sudden death in HFrEF"],
      drugs: ["**Esmolol**: IV and very short-acting", "Full drug details on the {{bb|β-blockers}} card"],
      src: "FA · B&B"
    },
    {
      id: "c3", g: "arrhy", title: "Class III — K⁺ channel blockers",
      members: [["Drugs", "Amiodarone, ibutilide, dofetilide, sotalol"]],
      moa: ["Block K⁺ channels → ↑ **AP duration**, ↑ **ERP**, ↑ **QT**"],
      use: ["**AF/flutter** rhythm control (ibutilide IV = chemical cardioversion)", "**VT** (amiodarone, sotalol)"],
      ae: [
        "**Torsades** — sotalol, ibutilide, dofetilide",
        "Sotalol, dofetilide: **reverse use dependence** (more block at slow rates → QT ↑ with bradycardia) → started in hospital with daily QT checks",
        "Sotalol: excessive β-blockade"
      ],
      drugs: [
        "**Amiodarone** has class I, II, III **and** IV effects; very lipophilic (t½ about 2 months); **lowest torsades risk** of class III",
        "Amiodarone toxicity: **pulmonary fibrosis** (most common fatal one), **hepatotoxicity**, **hypo- or hyperthyroidism** (~40% iodine), **corneal deposits**, **blue-gray skin** and photosensitivity, neurologic effects, constipation, bradycardia/heart block/HF",
        "Check **PFTs, LFTs, TFTs** with amiodarone",
        "Amiodarone ↑ digoxin levels"
      ],
      tips: ["Class III = **AIDS**: Amiodarone, Ibutilide, Dofetilide, Sotalol (FA)"],
      src: "FA · B&B"
    },
    {
      id: "c4", g: "arrhy", title: "Class IV — Ca²⁺ channel blockers",
      members: [["Drugs", "Diltiazem, verapamil"]],
      moa: ["Block L-type Ca²⁺ channels in SA/AV nodes → ↓ conduction velocity, ↑ **ERP**, ↑ **PR**"],
      use: ["Prevention of **nodal arrhythmias** (e.g., SVT)", "**Rate control in AF**"],
      ae: ["Constipation, gingival hyperplasia, flushing, edema", "HF, AV block, sinus node depression"],
      drugs: ["Full drug details on the {{ccb|calcium channel blockers}} card"],
      src: "FA · B&B"
    },
    {
      id: "adenosine", g: "arrhy", title: "Adenosine",
      members: [["Other antiarrhythmic", "Adenosine"]],
      moa: ["↑ **K⁺ efflux** → hyperpolarization, and ↓ I_Ca → brief **AV node block**"],
      use: [
        "**Drug of choice to diagnose or end SVT** (especially AVNRT); IV, lasts ~15 seconds",
        "Pharmacologic stress testing (vasodilator → coronary steal)"
      ],
      ae: ["**Flushing**, hypotension, chest pain, **sense of impending doom**, dyspnea, **bronchospasm** — all brief"],
      avoid: ["Effect **blunted by theophylline and caffeine** (adenosine receptor antagonists)", "WPW with AF (AV-nodal blocker)"],
      src: "FA · B&B"
    },
    {
      id: "magnesium", g: "arrhy", title: "Magnesium", also: ["repro"], alsoG: { repro: "preg" },
      members: [["IV electrolyte", "Magnesium sulfate"]],
      moa: ["Blocks Ca²⁺ influx → suppresses the early afterdepolarizations that trigger torsades (B&B)"],
      use: [
        "**Torsades de pointes** (stable patient)",
        "**Digoxin toxicity**",
        "**Preeclampsia / [[eclampsia|eclampsia]]** — IV magnesium sulfate prevents seizures in preeclampsia and is the anticonvulsant of choice in eclampsia (FA · B&B)",
        "Prenatal magnesium sulfate in high-risk pregnancies ↓ [[cp|cerebral palsy]] (FA)"
      ],
      ae: ["Too much → hypermagnesemia: ↓ **DTRs**, lethargy, bradycardia, hypotension, cardiac arrest, hypocalcemia (FA)"],
      src: "FA · B&B"
    },

    /* ── Lipid-lowering ── */
    {
      id: "statins", g: "lipid", title: "Statins", lip: ["↓↓↓", "↑", "↓"],
      members: [["HMG-CoA reductase inhibitors", "Atorvastatin, lovastatin, pravastatin, rosuvastatin, simvastatin"]],
      moa: ["Inhibit **HMG-CoA reductase** (cholesterol synthesis) → ↓ liver cholesterol → ↑ **LDL-receptor** recycling → ↑ LDL clearance"],
      use: ["High LDL / atherosclerotic disease — **↓ mortality in CAD**", "Secondary prevention after MI/ACS (e.g., atorvastatin, rosuvastatin)"],
      ae: ["**Hepatotoxicity** (↑ LFTs)", "**Myopathy** — risk ↑ with **fibrates or niacin**"],
      src: "FA · B&B"
    },
    {
      id: "resins", g: "lipid", title: "Bile acid resins", lip: ["↓↓", "↑ slightly", "↑ slightly"],
      members: [["Drugs", "Cholestyramine, colesevelam, colestipol"]],
      moa: ["Bind bile acids in the gut → break enterohepatic circulation → liver turns more cholesterol into bile → ↑ LDL receptors"],
      ae: ["GI upset", "↓ absorption of **other drugs** and **fat-soluble vitamins**", "Triglycerides can rise slightly"],
      src: "FA"
    },
    {
      id: "ezetimibe", g: "lipid", title: "Ezetimibe", lip: ["↓↓", "↑ / —", "↓ / —"],
      members: [["Absorption blocker", "Ezetimibe"]],
      moa: ["Blocks cholesterol absorption at the small-intestine **brush border**"],
      ae: ["Rare ↑ LFTs, diarrhea"],
      src: "FA"
    },
    {
      id: "fibrates", g: "lipid", title: "Fibrates", lip: ["↓", "↑", "↓↓↓"],
      members: [["Drugs", "Fenofibrate, gemfibrozil"]],
      moa: ["Activate **PPAR-α** → ↑ lipoprotein lipase → ↑ TG clearance; also ↑ HDL synthesis"],
      use: ["**Best TG-lowering drugs** (↓↓↓ TG)"],
      ae: ["**Myopathy** (risk ↑ with statins)", "**Cholesterol gallstones** (inhibit cholesterol 7α-hydroxylase)"],
      src: "FA"
    },
    {
      id: "niacin", g: "lipid", title: "Niacin (vitamin B3)", lip: ["↓↓", "↑↑", "↓"],
      members: [["Vitamin B3","Niacin"]],
      moa: ["Inhibits **hormone-sensitive lipase** in fat (↓ lipolysis) and ↓ liver VLDL synthesis", "Largest HDL rise of the lipid drugs"],
      ae: [
        "**Flushing** (prostaglandin-mediated; ↓ with NSAIDs or with long-term use)",
        "**Hyperglycemia**, **hyperuricemia** (gout)",
        "Myopathy when combined with statins"
      ],
      src: "FA"
    },
    {
      id: "pcsk9", g: "lipid", title: "PCSK9 inhibitors", lip: ["↓↓↓", "↑", "↓"],
      members: [["Monoclonal antibodies", "Alirocumab, evolocumab"]],
      moa: ["Block PCSK9 → less LDL-receptor degradation → more LDL cleared from blood"],
      ae: ["Myalgias", "Delirium, dementia, other neurocognitive effects"],
      src: "FA"
    },
    {
      id: "omega3", g: "lipid", title: "Fish oil (omega-3 fatty acids)", lip: ["↑ slightly", "↑ slightly", "↓ (high dose)"],
      members: [["Supplement", "Marine omega-3 fatty acids"]],
      moa: ["Thought to ↓ FFA delivery to the liver and ↓ TG-making enzymes"],
      use: ["Lowers TG at high doses"],
      ae: ["Nausea, fishlike taste"],
      src: "FA"
    }
  ],

  /* ───────────────────────── PHARMACOLOGY: CROSS-SYSTEM LISTS ───────────────────────── */
  lists: [
    { id: "vasospasm", also:["neuro"], title: "Coronary vasospasm", items: ["Cocaine", "Amphetamines", "{{triptans|Sumatriptan}}", "{{ergots|Ergot alkaloids}}"], tip: "**CASE** (FA)", src: "FA" },
    { id: "flushing", also:["micro"], title: "Cutaneous flushing", items: ["Vancomycin", "Adenosine", "Niacin", "Ca²⁺ channel blockers", "Echinocandins", "Nitrates"], tip: "**VANCEN** — flushed from 'dancing' (FA)", note: "Vancomycin infusion reaction (formerly red man syndrome): rate-related histamine release → slow the infusion, give diphenhydramine.", src: "FA" },
    { id: "dcm", title: "Dilated cardiomyopathy", also: ["heme"], items: ["Alcohol", "Anthracyclines — doxorubicin, daunorubicin (prevent with dexrazoxane)", "Trastuzumab"], src: "FA" },
    { id: "qt", also:["micro","gi","psych"], title: "QT prolongation → torsades", items: ["Anti**A**rrhythmics (IA, III), **A**rsenic", "Anti**B**iotics (macrolides, fluoroquinolones)", "Anti-'**C**'ychotics ({{typicalap|haloperidol}}, {{atypicalap|ziprasidone}}), **C**hloroquine", "Anti**D**epressants ({{tca|TCAs}}), **D**iuretics (thiazides)", "Anti**E**metics (ondansetron)", "Anti**F**ungals (fluconazole)", "**N**avirs (protease inhibitors)", "**O**pioids ({{opioids|methadone}})", "Also: ranolazine (B&B)"], tip: "**ABCDEF + NO** (FA)", note: "Risk ↑ with low K⁺, low Mg²⁺, low Ca²⁺.", src: "FA · B&B" },
    { id: "lupus", title: "Drug-induced lupus", also:["msk","immuno","micro"], items: ["Hydralazine", "Procainamide", "Quinidine", "Isoniazid (B&B)", "Methyldopa (FA α2-agonist table)"], note: "Anti-histone antibodies; milder than SLE, usually no kidney or CNS disease; goes away when the drug is stopped.", src: "FA · B&B" },
    { id: "gingival", title: "Gingival hyperplasia", also:["msk","neuro"], items: ["Cyclosporine", "Ca²⁺ channel blockers", "{{phenytoin|Phenytoin}}"], tip: "**C**an **C**ause puffy gums (FA)", src: "FA" },
    { id: "prolactin", title: "Hyperprolactinemia", also:["endo","repro","gi","psych"], items: ["{{typicalap|Typical antipsychotics}} (haloperidol)", "{{atypicalap|Atypical antipsychotics}} (risperidone)", "Metoclopramide", "Methyldopa", "Verapamil"], note: "Presents with hypogonadism and galactorrhea.", src: "FA" },
    { id: "thyroid", title: "Thyroid effects", also: ["endo"], items: ["Hyperthyroidism: amiodarone, iodine, {{lithium|lithium}}", "Hypothyroidism: amiodarone, {{lithium|lithium}}"], tip: "Hypothyroid — **I am lethargic** (FA)", src: "FA" },
    { id: "pulmfib", title: "Pulmonary fibrosis", also:["resp","heme","micro"], items: ["Methotrexate", "Nitrofurantoin", "Carmustine", "Bleomycin", "Busulfan", "Amiodarone"], tip: "**My nose cannot breathe bad air** (FA)", src: "FA" },
    { id: "photo", title: "Photosensitivity", also:["msk","micro"], items: ["Sulfonamides", "Amiodarone", "Tetracyclines", "Fluoroquinolones"], tip: "**Sat for photo** (FA)", src: "FA" },
    { id: "hypergly", title: "Hyperglycemia", also:["endo","micro"], items: ["Tacrolimus", "Protease inhibitors", "Niacin", "HCTZ", "Glucocorticoids"], tip: "**The people need high glucose** (FA)", src: "FA" },
    { id: "uric", title: "Hyperuricemia (gout)", also:["msk","micro"], items: ["Pyrazinamide", "Thiazides", "Furosemide", "Niacin", "Cyclosporine"], tip: "**Painful tophi and feet need care** (FA)", src: "FA" },
    { id: "myopathy", title: "Myopathy", also:["msk","micro"], items: ["Statins", "Fibrates", "Niacin", "Colchicine", "Daptomycin", "Hydroxychloroquine", "Interferon-α", "Penicillamine", "Glucocorticoids"], src: "FA" },
    { id: "vision", also:["neuro"], title: "Visual disturbances", items: ["Digoxin — yellow-tinged vision", "Ivabradine — luminous phenomena", "PDE-5 inhibitors — blue-tinged vision (sildenafil)", "{{topiramate|Topiramate}} — blurred vision, diplopia, halos", "Hydroxychloroquine — ↓ acuity, field defects", "Isoniazid — optic neuritis", "Ethambutol — color vision changes"], tip: "**These horrible drugs iirritate Precious eyes** (FA)", src: "FA" },
    { id: "constip", also:["gi","neuro"], title: "Constipation", items: ["Non-DHP CCBs (verapamil)", "Ranolazine", "Amiodarone", "Antimuscarinics", "Antipsychotics", "{{opioids|Opioids}}", "Aluminum hydroxide", "Loperamide", "Ondansetron", "Vincristine"], src: "FA" },
    { id: "coombs", title: "Direct Coombs ⊕ hemolytic anemia", also:["heme","immuno","micro"], items: ["Penicillin", "Methyldopa", "Cephalosporins"], tip: "**P Diddy Coombs** (FA)", src: "FA" },
    { id: "plt", title: "Thrombocytopenia", also:["heme","micro"], items: ["Heparin", "Quinidine", "Ganciclovir", "Vancomycin", "Linezolid"], src: "FA" },
    { id: "cinchonism", also:["micro"], title: "Cinchonism", items: ["Quinidine", "Quinine"], note: "Tinnitus, hearing or vision loss, headache, psychosis, cognitive impairment.", src: "FA" },
    { id: "reflex", also:["auto"], title: "Reflex tachycardia", items: ["Hydralazine", "Dihydropyridine CCBs", "Nitrates", "α1-blockers"], note: "Vasodilation → ↓ BP → sympathetic reflex. Can worsen angina; often paired with a β-blocker.", src: "B&B" },
    { id: "avnode", title: "AV-nodal blockers (avoid in WPW + AF)", items: ["β-blockers", "Non-DHP CCBs (verapamil, diltiazem)", "Digoxin", "Adenosine"], note: "Blocking the AV node pushes more impulses down the accessory pathway → very fast ventricular rates.", src: "FA · B&B" },
    { id: "digtox", title: "Things that raise digoxin toxicity", items: ["Renal failure (less excretion)", "Hypokalemia (e.g., loop or thiazide diuretics)", "Verapamil", "Amiodarone", "Quinidine"], src: "FA · B&B" },
    { id: "antidotes", also:["auto"], title: "Cardiac overdoses & antidotes", items: ["β-blockers → {{glucagon|glucagon}}, {{muscant|atropine}}, saline", "Digoxin → anti-digoxin Fab fragments", "Cyanide (nitroprusside) → {{cyanideant|hydroxocobalamin}}, or nitrites + sodium thiosulfate", "Methemoglobinemia (nitrates) → {{metblue|methylene blue}}, vitamin C"], note: "The full list is in [[c-antidotetbl|Antidotes: toxin → treatment]].", src: "FA" },
    { id: "hfmort", title: "Drugs that ↓ mortality in HFrEF", items: ["ACE inhibitors / ARBs", "Sacubitril/valsartan (ARNI)", "β-blockers — bisoprolol, carvedilol, metoprolol only", "Aldosterone antagonists — spironolactone, eplerenone", "Hydralazine + nitrate (select patients)", "SGLT2 inhibitors (select patients)"], note: "Symptom relief only: loop/thiazide diuretics, digoxin.", src: "FA · B&B" },
    { id: "preload", title: "Drugs to avoid when preload-dependent", items: ["Nitrates", "Diuretics", "Other vasodilators"], note: "Hypertrophic cardiomyopathy and RV infarction: ↓ preload → ↓ output and hypotension.", src: "FA · B&B" },
    { id: "gyneco", title: "Gynecomastia", also:["endo","repro","micro","gi"], items: ["Spironolactone", "Ketoconazole", "Cimetidine", "GnRH analogs/antagonists", "Androgen receptor inhibitors", "5α-reductase inhibitors"], note: "B&B adds anabolic steroids (↑ conversion to estradiol). Eplerenone doesn't cause it. Tamoxifen prevents it during prostate cancer therapy (FA).", src: "FA · B&B" }
  ],

  /* ───────────────────────── PHARMACOLOGY: COMPARE TABLES ───────────────────────── */
  compares: [
    {
      id: "antianginal", title: "Antianginal effects",
      cols: ["", "Nitrates", "β-blockers", "Nitrates + β-blockers"],
      rows: [
        ["End-diastolic volume", "↓", "— or ↑", "— or ↓"],
        ["Blood pressure", "↓", "↓", "↓"],
        ["Contractility", "↑ (reflex)", "↓", "little / none"],
        ["Heart rate", "↑ (reflex)", "↓", "— or ↓"],
        ["Ejection time", "↓", "↑", "little / none"],
        ["MVO₂", "↓", "↓", "↓↓"]
      ],
      note: "Each drug cancels the other's downside: β-blockers stop the nitrate reflex tachycardia, nitrates stop the β-blocker rise in preload. Non-DHP CCBs behave like β-blockers.",
      src: "FA"
    },
    {
      id: "ccbtypes", title: "Dihydropyridine vs non-dihydropyridine CCBs",
      cols: ["", "Dihydropyridines", "Non-dihydropyridines"],
      rows: [
        ["Examples", "Amlodipine, nifedipine, nicardipine, clevidipine, nimodipine", "Verapamil, diltiazem"],
        ["Main site", "Vascular smooth muscle (arteries)", "Heart (SA/AV node, myocardium)"],
        ["Main effect", "↓ TPR; reflex tachycardia possible", "↓ HR, ↓ contractility, ↓ AV conduction"],
        ["Key uses", "HTN, angina, vasospastic angina, Raynaud; nimodipine for SAH", "HTN, angina, AF rate control, SVT prevention, HCM (verapamil)"],
        ["Key adverse effects", "Peripheral edema, flushing, headache", "Constipation, AV block, HF; hyperprolactinemia (verapamil)"],
        ["Avoid in", "—", "HFrEF, WPW"]
      ],
      note: "Both: gingival hyperplasia.",
      src: "FA · B&B"
    },
    {
      id: "class1", title: "Class IA vs IB vs IC",
      cols: ["", "IA", "IB", "IC"],
      rows: [
        ["Drugs", "Quinidine, procainamide, disopyramide", "Lidocaine, mexiletine", "Flecainide, propafenone"],
        ["Na⁺ block", "Moderate", "Weak", "Strong"],
        ["AP duration", "↑", "↓", "little / none"],
        ["ECG", "↑ QRS, ↑ QT", "little QRS change", "↑↑ QRS"],
        ["Best use", "SVT and VT; procainamide for WPW", "Ischemic VT after MI; digoxin arrhythmias", "AF/SVT in normal hearts"],
        ["Signature toxicity", "Torsades, cinchonism, lupus (procainamide)", "CNS: tremor, agitation", "Proarrhythmia → avoid after MI"],
        ["Mnemonic", "The queen proclaims Diso's pyramid", "I'd Buy Liddy's Mexican tacos", "Can I have fries, please?"]
      ],
      src: "FA · B&B"
    },
    {
      id: "vw", title: "Antiarrhythmic classes at a glance",
      cols: ["Class", "Blocks", "ECG change", "Examples", "Watch for"],
      rows: [
        ["I", "Na⁺ channels", "↑ QRS (IA also ↑ QT)", "Quinidine, lidocaine, flecainide", "Proarrhythmia"],
        ["II", "β1 receptors", "↑ PR", "Metoprolol, esmolol", "Bradycardia, AV block, bronchospasm"],
        ["III", "K⁺ channels", "↑ QT", "Amiodarone, ibutilide, dofetilide, sotalol", "Torsades; amiodarone organ toxicity"],
        ["IV", "L-type Ca²⁺ channels", "↑ PR", "Verapamil, diltiazem", "AV block, HF, constipation"],
        ["Other", "Adenosine: K⁺ efflux; Mg²⁺", "Brief AV block", "Adenosine, magnesium", "Flushing, chest pain, impending doom"]
      ],
      tip: "Classes I–IV = **S**ome **B**lock **P**otassium **C**hannels (Sodium, Beta, Potassium, Calcium) !out",
      src: "FA · B&B"
    },
    {
      id: "raas", title: "RAAS drugs",
      cols: ["", "ACE inhibitors", "ARBs", "Aliskiren", "Sacubitril/valsartan"],
      rows: [
        ["Target", "ACE", "AT1 receptor", "Renin", "Neprilysin + AT1"],
        ["Bradykinin", "↑", "No change", "No change", "↑"],
        ["Cough", "Yes", "No", "No", "Yes"],
        ["Angioedema", "Yes", "Rare", "Yes", "Yes"],
        ["Pregnancy", "Avoid", "Avoid", "Avoid", "Avoid"],
        ["Key point", "CATCHH; avoid in bilateral RAS", "Use when ACEi cough", "Not with ACEi or ARB", "Never with ACEi"]
      ],
      note: "All: hyperkalemia, ↓ GFR, hypotension.",
      src: "FA · B&B"
    },
    {
      id: "diuretics", title: "Loop vs thiazide vs K⁺-sparing",
      cols: ["", "Loop", "Thiazide", "K⁺-sparing"],
      rows: [
        ["Site", "Thick ascending limb", "Early DCT", "Cortical collecting tubule"],
        ["Blocks", "Na⁺/K⁺/2Cl⁻", "NaCl", "Aldosterone receptor or ENaC"],
        ["Urine Ca²⁺", "↑ (loops lose Ca²⁺)", "↓", "—"],
        ["Blood K⁺", "↓", "↓", "↑"],
        ["Acid–base", "Metabolic alkalosis", "Metabolic alkalosis", "Metabolic acidosis"],
        ["Signature AEs", "Ototoxicity, sulfa allergy, gout", "HyperGLUC, hyponatremia", "Hyperkalemia, gynecomastia (spironolactone)"],
        ["Cardio uses", "Congestion, acute HF, pulmonary edema", "First-line HTN", "HFrEF mortality, hyperaldosteronism"]
      ],
      src: "FA · B&B"
    },
    {
      id: "lipids", title: "Lipid-lowering agents",
      cols: ["", "LDL", "HDL", "TG", "Signature adverse effect"],
      rows: [
        ["Statins", "↓↓↓", "↑", "↓", "Hepatotoxicity, myopathy"],
        ["PCSK9 inhibitors", "↓↓↓", "↑", "↓", "Myalgias, neurocognitive effects"],
        ["Bile acid resins", "↓↓", "↑ slightly", "↑ slightly", "↓ drug and fat-soluble vitamin absorption"],
        ["Ezetimibe", "↓↓", "↑ / —", "↓ / —", "Rare ↑ LFTs, diarrhea"],
        ["Niacin", "↓↓", "↑↑", "↓", "Flushing, hyperglycemia, hyperuricemia"],
        ["Fibrates", "↓", "↑", "↓↓↓", "Myopathy, gallstones"],
        ["Fish oil", "↑ slightly", "↑ slightly", "↓ (high dose)", "Nausea, fishy taste"]
      ],
      src: "FA"
    },
    {
      id: "vasodil", title: "Which vessels do vasodilators open?",
      cols: ["", "Mainly", "Main effect", "Classic use"],
      rows: [
        ["Nitrates", "Veins >> arteries", "↓ Preload", "Angina, pulmonary edema"],
        ["Hydralazine", "Arterioles > veins", "↓ Afterload", "HTN in pregnancy, HFrEF with nitrate"],
        ["Nitroprusside", "Arteries = veins", "↓ Preload and afterload", "Hypertensive emergency"],
        ["Dihydropyridine CCBs", "Arteries", "↓ Afterload (TPR)", "HTN, vasospastic angina"],
        ["Fenoldopam", "Arterioles incl. renal", "↓ Afterload + natriuresis", "Hypertensive emergency"]
      ],
      src: "FA · B&B"
    },
    {
      id: "inotropes", title: "Drugs that ↑ contractility",
      cols: ["", "How", "Also does", "Used for"],
      rows: [
        ["Dobutamine", "β1 agonist", "Mild β2 vasodilation", "Cardiogenic shock, stress testing"],
        ["Milrinone", "PDE-3 inhibitor → ↑ cAMP", "Vasodilation (↓ preload, afterload)", "Cardiogenic shock"],
        ["Dopamine", "β1 at medium dose", "D1 low dose, α1 high dose", "Unstable bradycardia, shock"],
        ["Digoxin", "Na⁺/K⁺-ATPase block → ↑ Ca²⁺", "↑ vagal tone (slows AV node)", "Symptomatic HFrEF, AF rate control"]
      ],
      note: "None of these lowers mortality; routine IV inotrope use ↑ mortality.",
      src: "FA · B&B"
    },
{id:"hfalgo", type:"algo", tx:true, g:"hf", title:"Heart failure: treatment pathway", short:"Heart failure", cap:"Acute → chronic, then split by ejection fraction (B&B pathway)",
 steps:[
  {s:"Acute heart failure", sub:"decompensated — congestion, pulmonary edema", at:["adhf"]},
  {a:"**Symptom relief**", chips:["{{loop|Loop diuretics}}","{{nitrates|Nitroglycerin}}","{{inotropes|Inotropes}} (low output)"], sub:"don't start or up-titrate β-blockers while decompensated", at:["adhf"]},
  {via:"Once stable", q:"Chronic heart failure — ejection fraction?", br:[
    {lab:"Reduced — systolic (HFrEF)", steps:[
      {a:"**Drugs that ↓ mortality**", chips:["{{acei|ACEi}}","{{arb|ARB}}","{{arni|ARNI}}","{{bb|β-blocker}}","{{ksparing|MRA}}","{{sglt2|SGLT2 inhibitor}}"], sub:"{{hydralazine|hydralazine}} + {{nitrates|nitrate}} in select patients; diuretics and {{digoxin|digoxin}} only ease symptoms", at:["hfref"]},
      {via:"When indicated", e:"**Devices** — ICD, biventricular pacer", sub:"transplant if end-stage"}]},
    {lab:"Preserved — diastolic (HFpEF)", steps:[
      {e:"No therapy proven to lower mortality (B&B)", sub:"treat HTN, diabetes, AF; {{loop|diuretics}} for congestion", at:["hfpef"]}]}]}],
 src:"B&B · FA"},
{id:"stemialgo", type:"algo", tx:true, g:"ihd", title:"STEMI: treatment algorithm", short:"STEMI", cap:"Time is muscle — open the artery (B&B)",
 steps:[
  {s:"STEMI", sub:"complete occlusion → transmural ischemia (ST elevation)"},
  {a:"**Medical therapy now** — while reperfusion is arranged", chips:["{{aspirin|Aspirin}}","{{p2y12|P2Y12 blocker}}","{{heparin|Heparin}}","{{bb|β-blocker}}","{{nitrates|Nitrates}}"], side:["Careful:","RV infarct → no nitrates (give fluids); inferior MI → β-blockers can worsen bradycardia/AV block","avoid"]},
  {q:"Reperfusion — can PCI be done within 90 minutes?", br:[
    {lab:"Yes", steps:[{e:"**Primary PCI**", sub:"emergency angioplasty ± stent — preferred (door-to-balloon < 90 min)"}]},
    {lab:"No", steps:[{e:"**Thrombolysis** — {{thrombolytics|tPA}}", sub:"door-to-needle < 30 min"}]}]},
  {via:"After the MI", a:"[[postmi|Secondary prevention]]", sub:"aspirin (+ P2Y12 blocker after a stent), β-blocker, ACEi, statin"}],
 src:"B&B · FA"},
{id:"afalgo", type:"algo", tx:true, g:"arr", title:"Atrial fibrillation: treatment algorithm", short:"Atrial fibrillation", cap:"Unstable → cardiovert; stable → rate or rhythm control — and stroke prevention for everyone (B&B · FA)",
 steps:[
  {s:"Atrial fibrillation", sub:"irregularly irregular rhythm", side:["Hemodynamically unstable:","emergency **synchronized electrical cardioversion**","avoid"]},
  {q:"Stable — rate or rhythm control?", br:[
    {lab:"Rate control", steps:[
      {a:"Slow the AV node", chips:["{{bb|β-blockers}}","{{ccb|Verapamil, diltiazem}}","{{digoxin|Digoxin}}"], sub:"goal heart rate < 110/min (B&B)"}]},
    {lab:"Rhythm control", steps:[
      {warn:"AF > 48 h or unknown onset: anticoagulate 3 weeks (or TEE to exclude LA thrombus) first"},
      {a:"Cardioversion", sub:"electrical, or chemical with {{c3|ibutilide}}"},
      {via:"Keep sinus rhythm", a:"Antiarrhythmics", chips:["{{c1c|Flecainide, propafenone}} (normal heart)","{{c3|Amiodarone, sotalol, dofetilide}}"]}]}]},
  {via:"Either way", a:"**Stroke prevention** — anticoagulate by CHA₂DS₂-VASc score", chips:["{{warfarin|Warfarin}} (INR 2–3)","{{xai|Apixaban, rivaroxaban}}","{{dti|Dabigatran}}"], sub:"stroke risk is similar with rate or rhythm control (B&B)"},
  {via:"Definitive option", e:"**Catheter ablation** — pulmonary vein isolation"}],
 src:"B&B · FA"}
],

  /* ───────────────────────── TREATMENT REFERENCE ───────────────────────── */
  txGroups: [
    { id: "htn", name: "Hypertension" },
    { id: "ihd", name: "Ischemic heart disease" },
    { id: "hf", name: "Heart failure & cardiomyopathy" },
    { id: "arr", name: "Arrhythmias & conduction" },
    { id: "peri", name: "Pericardium" },
    { id: "vessel", name: "Aorta & lipids" },
    { id: "valve", name: "Valves & endocarditis" },
    { id: "cong", name: "Congenital heart disease" },
    { id: "shock", name: "Shock & cardiac toxicities" }
  ],

  dx: [
    /* Hypertension */
    { id: "htn1", g: "htn", name:"Hypertension (primary, essential)", note: "BP ≥ 130/80 on repeat readings; ~90% of HTN.",
      lines: [
        ["first", "First line", "{{thiazide|Thiazide diuretics}}, {{acei|ACE inhibitors}}, {{arb|ARBs}}, {{ccb|dihydropyridine CCBs}}"],
        ["note", "Then", "Choose by comorbidity — see the entries below"]
      ], src: "FA" },
    { id: "htnhf", parent:"htn1", rel:"type", g: "htn", name: "Hypertension with heart failure",
      lines: [
        ["first", "Use", "Diuretics, {{acei|ACEi}} or {{arb|ARB}} (or ARB + sacubitril → {{arni|ARNI}}), {{bb|β-blockers}} once compensated, {{ksparing|aldosterone antagonists}}"],
        ["avoid", "Avoid", "β-blockers in decompensated HF and cardiogenic shock; non-DHP {{ccb|CCBs}} (↓ contractility)"]
      ], src: "FA · B&B" },
    { id: "htndm", parent:"htn1", rel:"type", g: "htn", name: "Hypertension with diabetes",
      lines: [
        ["first", "Preferred", "{{acei|ACEi}} / {{arb|ARBs}} — protect against diabetic nephropathy"],
        ["next", "Also fine", "{{ccb|CCBs}}, {{bb|β-blockers}}"],
        ["avoid", "Cautions", "β-blockers mask hypoglycemia; {{thiazide|thiazides}} can ↑ glucose"]
      ], src: "FA · B&B" },
    { id: "htnasthma", parent:"htn1", rel:"type", g: "htn", name: "Hypertension with asthma",
      lines: [
        ["first", "Use", "{{arb|ARBs}}, {{ccb|CCBs}}, {{thiazide|thiazides}}, cardioselective {{bb|β-blockers}}"],
        ["avoid", "Avoid", "Nonselective β-blockers (β2 bronchoconstriction); {{acei|ACEi}} (cough gets confused with asthma)"]
      ], src: "FA" },
    { id: "htnpreg", parent:"htn1", rel:"type", g: "htn", also: ["repro"], alsoG: { repro: "preg" }, name: "Hypertension in pregnancy", diagram: "htnpregdg",
      note: "Gestational hypertension: BP > 140/90 after 20 weeks with no proteinuria or end-organ damage (hypertension before 20 weeks suggests chronic hypertension).",
      lines: [
        ["first", "Use", "Nifedipine ({{ccb|CCB}}), methyldopa ({{a2ag|α2-agonist}}), labetalol ({{bb|β-blocker}}), {{hydralazine}}"],
        ["definitive", "Gestational HTN", "Deliver at **37–39 weeks** (FA)"],
        ["avoid", "Avoid", "{{acei|ACEi}}, {{arb|ARBs}}, {{aliskiren}} — teratogenic"],
        ["note", "Progression", "[[preeclampsia|Preeclampsia]] → add IV magnesium sulfate; delivery is definitive"]
      ], tip: "**New moms love hugs** — Nifedipine, Methyldopa, Labetalol, Hydralazine (FA)", src: "FA · B&B" },
    { id: "htnckd", parent:"htn1", rel:"type", g: "htn", also: ["renal"], name: "Hypertension with renal failure or hyperkalemia",
      lines: [
        ["first", "Usually fine", "{{ccb|CCBs}}, {{bb|β-blockers}}"],
        ["avoid", "Avoid", "{{acei|ACEi}}/{{arb|ARBs}} and {{ksparing|K⁺-sparing diuretics}} (↑ K⁺, ↓ GFR); other diuretics can ↓ GFR"],
        ["note", "But", "In proteinuric CKD / diabetic nephropathy, ACEi/ARBs are protective — the warning is for significant renal failure or high K⁺"]
      ], src: "B&B · FA" },
    { id: "urgency", parent:"htn1", rel:"comp", g: "htn", name: "Hypertensive urgency", note: "≥ 180/≥ 120 without acute end-organ damage.",
      lines: [["first", "Options", "{{ccb|Nicardipine, clevidipine}}; clonidine ({{a2ag}}) in limited situations"]],
      src: "FA" },
    { id: "emergency", parent:"htn1", rel:"comp", g: "htn", name: "Hypertensive emergency", note: "Severe HTN + acute end-organ damage (encephalopathy, stroke, retinal hemorrhage/papilledema, MI, HF, dissection, kidney injury, MAHA, eclampsia).",
      lines: [
        ["first", "IV drugs", "Labetalol ({{bb}}), {{ccb|clevidipine, nicardipine}}, {{fenoldopam}}, {{nitroprusside}}; esmolol (B&B)"],
        ["note", "How", "Lower BP in a controlled way — dropping it too fast causes ischemia (autoregulated vessels stay constricted)"]
      ], src: "FA · B&B" },
    { id: "hyperaldo", parent:"htn1", rel:"cause", g: "htn", also: ["renal", "endo"], alsoG: { endo: "adr" }, name: "Primary hyperaldosteronism", note: "HTN (often young, treatment-resistant), hypokalemia, metabolic alkalosis; ↑ aldosterone, ↓ renin. Bilateral hyperplasia (~60%) or adenoma (Conn syndrome).",
      lines: [
        ["first", "Drug of choice", "{{ksparing|Spironolactone or eplerenone}} — the treatment for bilateral hyperplasia"],
        ["definitive", "Adenoma or unilateral disease", "Surgical adrenalectomy"],
        ["note", "Why not ACEi", "ACEi/ARBs do little — renin and angiotensin II are already low"]
      ], src: "B&B · Pathoma · FA" },
    { id: "ras", parent:"htn1", rel:"cause", g: "htn", also: ["renal"], name: "Renal artery stenosis",
      lines: [["avoid", "Caution", "{{acei|ACEi}}/{{arb|ARBs}} in bilateral stenosis → acute renal failure (GFR depends on angiotensin II constricting the efferent arteriole)"]],
      src: "FA · B&B" },
    { id: "cni", parent:"htn1", rel:"cause", g: "htn", name: "HTN from cyclosporine or tacrolimus",
      lines: [["first", "Drug of choice", "Diltiazem ({{ccb|CCB}}) — also slows their metabolism, so a lower dose works"]],
      src: "B&B" },
    { id: "cocaine", parent:"amphet", rel:"comp", also:["psych"], alsoG:{psych:"subst"}, g: "htn", name: "Cocaine chest pain / hypertension",
      lines: [
        ["first", "First", "{{benzos|Benzodiazepines}} (FA, psych chapter)"],
        ["next", "Vasospasm", "{{ccb|CCBs}}, {{nitrates}}"],
        ["next", "Severe HTN (2nd line)", "{{alphablock|Phentolamine}} (α-blocker)"],
        ["avoid", "Caution", "{{bb|β-blockers}} — worry about unopposed α1; FA calls this concern unproven"]
      ], src: "FA" },

    /* Ischemic heart disease */
    { id: "stable", g: "ihd", name: "Stable angina", note: "Fixed plaque (≥ 70–75% stenosis), exertional pain relieved by rest or nitroglycerin.",
      lines: [
        ["acute", "Attacks", "Sublingual {{nitrates|nitroglycerin}} (also before exertion)"],
        ["first", "Anti-anginal", "{{bb|β-blockers}} (β1-selective), {{ccb|CCBs}}, long-acting {{nitrates}}; nitrates + β-blockers together cancel each other's downsides"],
        ["next", "Refractory", "{{ranolazine}}"],
        ["chronic", "Risk reduction", "{{aspirin|Aspirin}}, {{statins|statin}}"],
        ["definitive", "Revascularization", "PCI (stent) or CABG"],
        ["avoid", "Avoid", "Partial-agonist β-blockers (pindolol, acebutolol); {{hydralazine}} (reflex tachycardia); heparin has no role — not thrombotic"]
      ], src: "FA · B&B · Pathoma" },
    { id: "vasospastic", parent:"stable", rel:"type", g: "ihd", name: "Vasospastic (Prinzmetal) angina", note: "Rest pain, often midnight–morning, transient ST elevation; smoking is a major risk factor.",
      lines: [
        ["first", "Treat", "{{ccb|Ca²⁺ channel blockers}}, {{nitrates}}, smoking cessation"],
        ["avoid", "Avoid", "Propranolol / nonselective {{bb|β-blockers}} (unopposed α worsens spasm); triggers — {{indirect|cocaine, amphetamines}}, alcohol, {{triptans|triptans}}"]
      ], src: "FA · B&B · Pathoma" },
    {id:"acs", g:"ihd", name:"Acute coronary syndrome (MI)",
     note:"Plaque rupture with thrombus. **Unstable angina** — rest pain, no troponin rise; **NSTEMI** — troponin rise, subendocardial infarct, ST depression or T-wave inversion; **STEMI** — transmural infarct with ST elevation (FA).",
     lines:[["first","Everyone","{{aspirin|Aspirin}} + {{p2y12|ADP (P2Y12) receptor blocker}} + anticoagulation ({{heparin|heparin}}); {{bb|β-blocker}}, {{acei|ACEi}}, {{statins|statin}}; {{nitrates|nitroglycerin}} ± morphine for symptoms"],["first","STEMI","**Reperfusion** is the priority — PCI preferred over fibrinolysis"],["next","UA / NSTEMI","Angiography → PCI, but not as an emergency"],["chronic","Afterwards","Secondary prevention; dual antiplatelet therapy after a stent"],["avoid","No role","{{thrombolytics|Thrombolysis}} for UA/NSTEMI"],["avoid","RV infarct","Nitroglycerin — support preload with IV fluids instead"]],
     tip:"Fibrinolysis is for **STEMI only** — no benefit when the artery is partly open (B&B)",
     src:"FA · B&B"},
    { id: "nstemi", parent:"acs", rel:"type", g: "ihd", name: "Unstable angina / NSTEMI",
      lines: [
        ["first", "Antithrombotic", "{{aspirin|Aspirin}} + {{p2y12|ADP (P2Y12) receptor blocker}} (clopidogrel) + anticoagulation ({{heparin|heparin}})"],
        ["first", "Anti-ischemic", "{{bb|β-blocker}}; {{nitrates|nitroglycerin}} ± {{opioids|morphine}} for pain"],
        ["chronic", "Also", "{{acei|ACE inhibitor}}, {{statins|statin}}"],
        ["definitive", "Then", "Angiography → PCI, not as an emergency"],
        ["avoid", "No role", "{{thrombolytics|Thrombolysis}} (no benefit with a partly open artery)"]
      ], src: "FA · B&B" },
    { id: "stemi", parent:"acs", rel:"type", diagram: "stemialgo", g: "ihd", name: "STEMI",
      lines: [
        ["first", "Priority", "**Reperfusion**: PCI preferred (door-to-balloon < 90 min) over fibrinolysis/{{thrombolytics|tPA}} (door-to-needle < 30 min)"],
        ["next", "Plus", "Everything for NSTEMI: {{aspirin|aspirin}}, {{p2y12|P2Y12 blocker}}, {{heparin|heparin}} (or {{dti|bivalirudin}}), {{bb|β-blocker}}, {{nitrates}}, {{acei|ACEi}}, {{statins|statin}}; {{gp2b3a|GP IIb/IIIa blocker}} (eptifibatide) in some"],
        ["note", "Oxygen", "Only if hypoxemic (SaO₂ < 90%) !out"],
        ["avoid", "RV infarct (RCA)", "No nitrates — give IV fluids to support preload"],
        ["avoid", "Inferior MI", "β-blockers can worsen vagal bradycardia/AV block"]
      ], src: "FA · B&B · Pathoma" },
    { id: "postmi", parent:"acs", rel:"type", g: "ihd", name: "After MI / secondary prevention",
      lines: [
        ["chronic", "Long term", "{{aspirin|Aspirin}}, {{statins|statin}} (atorvastatin, rosuvastatin), {{bb|β-blocker}}, {{acei|ACEi}} (limits LV remodeling)"],
        ["chronic", "After a stent", "Dual antiplatelet therapy ~1 year: {{aspirin|aspirin}} + {{p2y12|clopidogrel, prasugrel or ticagrelor}} → then aspirin alone"],
        ["note", "Stents", "Drug-eluting stents (e.g., sirolimus) prevent restenosis from neointimal growth"]
      ], src: "B&B · Pathoma" },
    { id: "dressler", parent:"acs", rel:"comp", g: "ihd", name: "Pericarditis after MI",
      lines: [
        ["note", "Days 1–3", "Peri-infarction fibrinous pericarditis — usually self-limited"],
        ["first", "Weeks later", "Postcardiac injury (Dressler) syndrome → {{nsaids|NSAIDs}} or {{ics|steroids}}"]
      ], src: "FA · B&B" },

    /* Heart failure & cardiomyopathy */
    {id:"hfail", g:"hf", diagram:"hfalgo", name:"Heart failure",
     note:"The heart can't pump enough to meet the body's needs. **HFrEF** (systolic, ↓ EF) or **HFpEF** (diastolic, preserved EF); dyspnea, orthopnea, paroxysmal nocturnal dyspnea, edema, ↑ JVP (FA · B&B).",
     lines:[["first","HFrEF","Mortality-lowering drugs: {{arni|ARNI}} (or {{acei|ACEi}}/{{arb|ARB}}), {{bb|β-blocker}}, {{ksparing|aldosterone antagonist}}, {{sglt2|SGLT2 inhibitor}}"],["first","HFpEF","Treat the HTN, diabetes and AF; {{loop|diuretics}} for congestion"],["acute","Decompensated","IV {{loop|loop diuretic}} + {{nitrates|nitroglycerin}}"],["acute","Cardiogenic shock","{{inotropes|Inotropes}} — dobutamine, milrinone"],["avoid","Avoid","Non-DHP {{ccb|CCBs}}, NSAIDs; starting β-blockers while decompensated"]],
     src:"FA · B&B"},
    { id: "hfref", parent:"hfail", rel:"type", diagram: "hfalgo", g: "hf", name: "Chronic HFrEF (systolic HF)",
      lines: [
        ["first", "↓ Mortality", "{{acei|ACEi}} or {{arb|ARB}} or {{arni|sacubitril/valsartan}}; {{bb|β-blocker}} (bisoprolol, carvedilol, metoprolol); {{ksparing|spironolactone/eplerenone}}; {{sglt2|SGLT2 inhibitor}}"],
        ["next", "Select patients", "{{hydralazine}} + {{nitrates|isosorbide dinitrate}} (↓ mortality)"],
        ["acute", "Symptoms only", "{{loop|Loop}} or {{thiazide|thiazide}} diuretics; {{digoxin}} (no mortality benefit); {{ivabradine}} if HR stays high on max β-blocker"],
        ["definitive", "Devices", "ICD (sudden death prevention), biventricular pacing (CRT); transplant if end-stage"],
        ["avoid", "Avoid", "Non-DHP {{ccb|CCBs}}; NSAIDs (salt and water retention); starting β-blockers during acute decompensation"]
      ], tip: "Four drug classes lower mortality — ARNI (or ACEi/ARB), β-blocker, aldosterone antagonist, SGLT2 inhibitor; current guidelines start all four !out", src: "FA · B&B · Pathoma" },
    { id: "hfpef", parent:"hfail", rel:"type", diagram: "hfalgo", g: "hf", name: "HFpEF (diastolic HF)",
      lines: [
        ["first", "Treat", "Underlying HTN, diabetes, AF; {{loop|diuretics}} for congestion"],["next", "Also", "{{sglt2|SGLT2 inhibitors}} — fewer HF hospitalizations !out"],
        ["avoid", "Not helpful", "{{digoxin}} and {{inotropes}} (contractility is normal)"]
      ], tip: "SGLT2 inhibitors cut HF hospitalizations in HFpEF; no drug clearly lowers overall mortality !out", src: "B&B" },
    { id: "adhf", parent:"hfail", rel:"type", diagram: "hfalgo", g: "hf", name: "Acute decompensated HF", note: "Congested: pulmonary edema, edema, ↑ JVP. Triggers: salt, missed meds, NSAIDs, infection.",
      lines: [
        ["first", "Decongest", "IV {{loop|loop diuretic}} (furosemide) + {{nitrates|nitroglycerin}} (↓ preload)"],
        ["next", "Resistant", "Add metolazone ({{thiazide|thiazide-like}})"],
        ["next", "Low output", "{{inotropes}}: dobutamine, milrinone (systolic HF only)"],
        ["avoid", "Avoid", "Starting or up-titrating {{bb|β-blockers}} while decompensated"]
      ], src: "FA · B&B" },
    { id: "cardiogenic", parent:"hfail", rel:"comp", g: "hf", name: "Cardiogenic shock",
      lines: [
        ["first", "Treat", "{{inotropes}}: dobutamine, milrinone"],
        ["avoid", "Avoid", "{{bb|β-blockers}} (contraindicated)"]
      ], src: "FA · B&B" },
    { id: "dcm", g: "hf", name: "Dilated cardiomyopathy",
      lines: [
        ["first", "Medical", "Na⁺ restriction, {{acei|ACEi}}/{{arb|ARBs}}, {{bb|β-blockers}}, {{arni|sacubitril}}, diuretics, {{ksparing|spironolactone}}"],
        ["definitive", "Devices / surgery", "ICD; heart transplant"]
      ], src: "FA · Pathoma" },
    { id: "hcm", g: "hf", name: "Hypertrophic cardiomyopathy",
      lines: [
        ["first", "Treat", "Stop high-intensity sports; {{bb|β-blocker}} or non-DHP {{ccb|CCB}} (verapamil) — slower HR → more filling, less obstruction"],
        ["definitive", "High risk / obstruction", "ICD for sudden-death risk; surgery for outflow obstruction"],
        ["avoid", "Avoid", "Preload reducers: {{loop|diuretics}}, vasodilators, {{nitrates}}"]
      ], src: "FA · B&B" },

    /* Arrhythmias */
    { id: "af", also:["neuro"], alsoG:{neuro:"stroke"}, diagram: "afalgo", g: "arr", name: "Atrial fibrillation",
      lines: [
        ["acute", "Unstable", "Emergency synchronized electrical cardioversion"],
        ["first", "Rate control", "{{bb|β-blockers}} (metoprolol), {{ccb|verapamil/diltiazem}}, {{digoxin}}"],
        ["next", "Rhythm control", "Cardioversion (electrical, or chemical with {{c3|ibutilide}}); maintenance with {{c1c|flecainide/propafenone}} (normal heart) or {{c3|amiodarone, sotalol, dofetilide}}"],
        ["chronic", "Stroke prevention", "Anticoagulate by stroke risk (CHA₂DS₂-VASc): DOACs — {{xai|apixaban, rivaroxaban}} (Xa), {{dti|dabigatran}} (thrombin) — are preferred; {{warfarin|warfarin}} (INR 2–3) for mechanical valves or moderate–severe mitral stenosis !out"],
        ["note", "> 48 h or unknown", "Anticoagulate 3 weeks (or TEE to exclude LA thrombus) before cardioversion"],
        ["definitive", "Definitive", "Catheter ablation — pulmonary vein isolation"]
      ], tip: "Work-up: TSH (hyperthyroidism) and an echocardiogram.", src: "FA · B&B" },
    { id: "flutter", g: "arr", name: "Atrial flutter",
      lines: [
        ["first", "Treat", "Like AF: rate or rhythm control, anticoagulation by stroke risk"],
        ["definitive", "Definitive", "Catheter ablation between the tricuspid annulus and IVC"]
      ], src: "FA · B&B" },
    { id: "psvt", g: "arr", name: "PSVT (AVNRT)",
      lines: [
        ["first", "Acute", "Vagal maneuvers (Valsalva, carotid massage) → IV {{adenosine}}"],
        ["acute", "Unstable", "Electrical cardioversion"],
        ["chronic", "Prevention", "{{bb|β-blockers}}, {{c4|verapamil/diltiazem}}"],
        ["definitive", "Definitive", "Catheter ablation of the reentry (slow) pathway"]
      ], src: "FA · B&B" },
    { id: "wpw", parent:"psvt", rel:"type", g: "arr", name: "Wolff-Parkinson-White",
      lines: [
        ["first", "Arrhythmia", "{{c1a|Procainamide}} or {{c3|ibutilide}} (slow the accessory pathway)"],
        ["acute", "Unstable", "Cardioversion"],
        ["definitive", "Definitive", "Ablation of the accessory pathway (bundle of Kent)"],
        ["avoid", "Avoid", "AV-nodal blockers — {{adenosine}}, {{ccb|CCBs}}, {{bb|β-blockers}}, {{digoxin}} — especially with AF"]
      ], src: "FA · B&B" },
    { id: "vt", g: "arr", name: "Ventricular tachycardia",
      lines: [
        ["first", "Drugs", "{{c3|Amiodarone, sotalol}}; ischemic VT after MI → {{c1b|lidocaine/mexiletine}}; {{c1a|procainamide}}"],
        ["next", "Last resort", "{{c1c|Class IC}} only for refractory VT (never with structural disease)"],
        ["chronic", "Prevention", "{{bb|β-blockers}} after MI; ICD for sudden-death risk"]
      ], src: "FA · B&B" },
    { id: "tdp", parent:"vt", rel:"type", g: "arr", name: "Torsades de pointes",
      lines: [
        ["first", "Stable", "IV {{magnesium|magnesium sulfate}}"],
        ["acute", "Unstable", "Defibrillation"],
        ["chronic", "Also", "Correct low K⁺, Mg²⁺, Ca²⁺; stop QT-prolonging drugs"]
      ], tip: "Long-QT culprits: **ABCDEF + NO** (see Lists)", src: "FA · B&B" },
    { id: "vf", g: "arr", name: "Ventricular fibrillation",
      lines: [["first", "Treat", "Immediate CPR + defibrillation (fatal otherwise)"]],
      src: "FA" },
    { id: "channelopathy", g: "arr", name: "Brugada & congenital long QT",
      lines: [
        ["definitive", "Prevent sudden death", "ICD"],
        ["avoid", "Long QT", "Avoid QT-prolonging drugs"]
      ], src: "FA · B&B" },
    { id: "avblock", parent:"brady", rel:"cause", g: "arr", name: "AV blocks",
      lines: [
        ["note", "1st degree, Mobitz I", "No treatment usually needed"],
        ["definitive", "Mobitz II, 3rd degree", "Pacemaker"],
        ["first", "Lyme carditis", "Antibiotics — the block improves"],
        ["note", "Check drugs", "β-blockers, CCBs, digoxin can cause AV block"]
      ], src: "FA · B&B" },
    { id: "brady", also:["auto"], alsoG:{auto:"ans"}, g: "arr", name: "Symptomatic bradycardia",
      lines: [
        ["first", "Acute", "**{{muscant|Atropine}}** (↑ HR and AV conduction); dopamine ({{inotropes}}) for unstable bradycardia"],
        ["definitive", "High-grade AV block", "Pacemaker"]
      ], src: "FA · B&B" },

    /* Pericardium */
    { id: "pericarditis", g: "peri", name: "Acute pericarditis",
      lines: [
        ["first", "Treat", "{{nsaids|NSAIDs}} + {{colchicine}} (colchicine ↓ recurrence)"],
        ["next", "Also", "{{ics|Glucocorticoids}}"],
        ["note", "Uremic", "Dialysis"]
      ], src: "FA · B&B" },
    { id: "tamponade", parent:"pericarditis", rel:"comp", g: "peri", name: "Cardiac tamponade",
      lines: [["first", "Treat", "Pericardiocentesis or surgical drainage"]],
      src: "FA · B&B" },

    /* Aorta & lipids */
    { id: "dissection", g: "vessel", name: "Aortic dissection",
      lines: [
        ["definitive", "Type A (ascending)", "Surgery"],
        ["first", "Type B (descending only)", "{{bb|β-blockers}} first, then vasodilators — control HR and BP"]
      ], src: "FA · B&B" },
    { id: "lipids", g: "vessel", name: "High LDL / atherosclerotic disease",
      lines: [
        ["first", "Mainstay", "{{statins}} — ↓ mortality in CAD"],
        ["next", "More LDL lowering", "{{ezetimibe}}, {{pcsk9|PCSK9 inhibitors}}, {{resins|bile acid resins}}"],
        ["note", "High TG", "{{fibrates}} lower TG the most (↓↓↓); also {{niacin}}, high-dose {{omega3|fish oil}}"]
      ], src: "FA · B&B" },

    /* Valves */
    { id: "as", g: "valve", name: "Aortic stenosis",
      lines: [
        ["definitive", "Treat", "Valve replacement — surgical, or transcatheter (TAVR) — once symptoms start (angina, syncope, HF) !out"],
        ["note", "Balloon valvuloplasty", "Only a temporary bridge for aortic stenosis in adults — the valve narrows again !out"]
      ], src: "Pathoma · B&B" },
    { id: "ar", g: "valve", name: "Aortic regurgitation",
      lines: [
        ["definitive", "Treat", "Valve replacement once LV dysfunction develops"],
        ["first", "Acute, severe", "Afterload reduction helps forward flow"]
      ], src: "Pathoma · B&B" },
    { id: "mr", g: "valve", name: "Mitral regurgitation / prolapse",
      lines: [
        ["definitive", "Severe", "Surgical repair (common for MVP → MR) or valve replacement"],
        ["first", "Acute, severe", "Afterload reduction"]
      ], src: "B&B · Pathoma" },
    { id: "mechvalve", g: "valve", name: "Mechanical heart valve",
      lines: [
        ["chronic", "Lifelong", "Anticoagulation ({{warfarin|warfarin}})"],
        ["avoid", "Avoid", "DOACs are contraindicated with mechanical valves !out"]
      ], src: "B&B" },
    { id: "rheum", parent:"strepth", rel:"comp", also:["micro"], alsoG:{micro:"gpos"}, g: "valve", name: "Acute rheumatic fever",
      lines: [["first", "Treatment & prophylaxis", "{{pen|Penicillin}}"]],
      tip: "J♥NES major criteria (FA)", src: "FA" },
    { id: "ie", also:["micro"], alsoG:{micro:"syn"}, g: "valve", name: "Infective endocarditis",
      lines: [
        ["first", "Treat", "Several weeks of IV antibiotics: broad-spectrum first, then narrowed to the organism"],
        ["next", "Empiric (B&B)", "{{vancomycin|Vancomycin}} when MRSA is possible; vancomycin + {{aminoglycosides|gentamicin}} for suspected enterococcus until cultures return"],
        ["definitive", "Surgery", "Large vegetation, or severe valve damage causing HF; prosthetic-valve IE usually needs repeat surgery"],
        ["chronic", "Prophylaxis", "{{aminopen|Amoxicillin}} before dental work (also certain respiratory and skin procedures) — only in the highest-risk patients: prosthetic valve, prior IE, cyanotic congenital heart disease, heart transplant"],
        ["note", "Penicillin allergy", "Azithromycin/clarithromycin or doxycycline — clindamycin is no longer recommended (AHA 2021) !out"]
      ], src: "B&B · Pathoma" },

    /* Congenital */
    { id: "pda", g: "cong", name: "Patent ductus arteriosus",
      lines: [
        ["first", "To close it", "Indomethacin (NSAID → ↓ PGE)"],
        ["note", "To keep it open", "PGE1 (alprostadil) — see duct-dependent lesions"]
      ], src: "Pathoma · B&B" },
    { id: "ductdep", g: "cong", name: "Duct-dependent lesions (TOF, pulmonary atresia, TGA)",
      lines: [
        ["first", "Bridge", "PGE1 (alprostadil) keeps the ductus open until surgery"],
        ["definitive", "TGA", "Needs a shunt for mixing (VSD, PDA, PFO) → surgical repair; most die within months without it"]
      ], src: "FA · B&B · Pathoma" },
    { id: "tet", parent:"ductdep", rel:"type", g: "cong", name: "Tetralogy of Fallot — tet spells",
      lines: [
        ["first", "Spell", "Knees-to-chest / squatting (↑ SVR → less R→L shunt), O₂, {{bb|β-blocker}} (propranolol)"],
        ["definitive", "Definitive", "Surgical repair"]
      ], src: "FA · B&B" },
    { id: "vsd", g: "cong", name: "Ventricular septal defect",
      lines: [
        ["note", "Small", "Often closes on its own"],
        ["definitive", "Large", "Surgical closure (prevents HF and Eisenmenger)"]
      ], src: "FA · Pathoma · B&B" },

    /* Shock & toxicities */
    { id: "shocktypes", also:["auto"], alsoG:{auto:"ans"}, g: "shock", name: "Shock by type",
      lines: [
        ["first", "Hypovolemic", "Volume: IV fluids, blood transfusion"],
        ["first", "Cardiogenic", "{{inotropes}}: dobutamine, milrinone"],
        ["first", "Distributive", "{{pressors|Vasopressors}}: **norepinephrine** (septic shock), phenylephrine, epinephrine ([[anaphylaxis|anaphylaxis]])"],
        ["first", "Obstructive", "Remove the obstruction: drain tamponade, treat PE or tension pneumothorax"]
      ], src: "B&B · FA" },
    { id: "digtox", also:["auto"], alsoG:{auto:"tox"}, g: "shock", name: "Digoxin toxicity",
      lines: [
        ["first", "Treat", "Anti-digoxin Fab fragments; slowly correct K⁺; Mg²⁺; cardiac pacing"],
        ["next", "Arrhythmias", "{{c1b|Lidocaine}} for digitalis-induced arrhythmias"]
      ], tip: "See {{digoxin}} for risk factors", src: "FA · B&B" },
    { id: "bbod", also:["auto"], alsoG:{auto:"tox"}, g: "shock", name: "β-blocker overdose",
      lines: [["first", "Treat", "{{glucagon|Glucagon}} (↑ cAMP without β receptors), {{muscant|atropine}}, IV saline"]],
      src: "FA · B&B" },
    { id: "cyanide", g: "shock", name: "Cyanide toxicity (nitroprusside)",
      lines: [["first", "Treat", "{{cyanideant|Hydroxocobalamin}}, or nitrites + sodium thiosulfate"]],
      src: "FA" },
    { id: "ortho", also:["auto"], alsoG:{auto:"ans"}, g: "shock", name: "Orthostatic hypotension",
      lines: [
        ["first", "Autonomic insufficiency", "**{{pressors|Midodrine}}** (α1 agonist) — may worsen supine HTN"],
        ["note", "Drug causes", "{{alpha1block|α1-blockers}}, ACEi (first dose, especially with diuretics), other antihypertensives; hypovolemia"]
      ], src: "FA · B&B" }
  ],

  /* ───────────────────────── FLASHCARDS ───────────────────────── */
  /* [id, type(f=fact,c=concept), section(p=pharm,t=treatment), question, answer, ref] */
  flash: [
    ["cv1", "f", "p", "Antidote for β-blocker overdose?", "**Glucagon** (↑ cAMP without β receptors) + atropine, IV saline", "d-bb"],
    ["cv2", "f", "p", "Which β-blockers lower mortality in HFrEF?", "**Bisoprolol, carvedilol, metoprolol**", "d-bb"],
    ["cv3", "f", "p", "β-blocker naming trick for selectivity?", "**A–M** mostly β1-selective, **N–Z** mostly nonselective; carvedilol/labetalol = α + β", "d-bb"],
    ["cv4", "f", "p", "Which β-blocker also raises NO?", "**Nebivolol** (β1 block + β3 → NO)", "d-bb"],
    ["cv5", "c", "p", "Why never give a β-blocker alone in pheochromocytoma?", "β2 vasodilation is blocked → **unopposed α1** → hypertensive crisis. Give an α-blocker first.", "d-bb"],
    ["cv6", "f", "p", "Ultra-short-acting IV β1-blocker?", "**Esmolol**", "d-bb"],
    ["cv7", "f", "p", "β-blocker used for glaucoma?", "**Timolol** (↓ aqueous humor)", "d-bb"],
    ["cv8", "c", "p", "Why do β-blockers need caution in diabetics?", "They **mask hypoglycemia** (no tachycardia or tremor)", "d-bb"],
    ["cv9", "f", "p", "ACE inhibitor adverse effects mnemonic?", "**CATCHH**: Cough, Angioedema, Teratogen, ↑ Creatinine, Hyperkalemia, Hypotension", "d-acei"],
    ["cv10", "c", "p", "Why do ACE inhibitors cause cough and angioedema but ARBs don't?", "ACE breaks down **bradykinin**; blocking ACE ↑ bradykinin. ARBs act at AT1 and leave bradykinin alone.", "d-acei"],
    ["cv11", "f", "p", "ACEi contraindicated in which hereditary condition?", "**C1 esterase inhibitor deficiency** (hereditary angioedema)", "d-acei"],
    ["cv12", "c", "p", "Why do ACE inhibitors cause renal failure in bilateral renal artery stenosis?", "GFR depends on angiotensin II constricting the **efferent arteriole**; removing it drops GFR.", "x-ras"],
    ["cv13", "f", "p", "What happens to renin with an ACE inhibitor?", "**↑ Renin** (loss of negative feedback)", "d-acei"],
    ["cv14", "f", "p", "Direct renin inhibitor?", "**Aliskiren** — Aliskiren kills renin", "d-aliskiren"],
    ["cv15", "f", "p", "Sacubitril mechanism?", "**Neprilysin inhibitor** → ↑ ANP/BNP (and bradykinin) → vasodilation, natriuresis", "d-arni"],
    ["cv16", "f", "p", "Sacubitril must never be combined with…?", "**ACE inhibitors** — both ↑ bradykinin → angioedema", "d-arni"],
    ["cv17", "f", "p", "Adverse effect shared by all CCB classes?", "**Gingival hyperplasia**", "d-ccb"],
    ["cv18", "f", "p", "Classic adverse effect of dihydropyridine CCBs?", "**Peripheral edema** (+ flushing, headache, dizziness)", "d-ccb"],
    ["cv19", "f", "p", "Two adverse effects unique to verapamil?", "**Constipation** and **hyperprolactinemia**", "d-ccb"],
    ["cv20", "f", "p", "CCB for subarachnoid hemorrhage?", "**Nimodipine** (prevents delayed ischemia)", "d-ccb"],
    ["cv21", "f", "p", "IV dihydropyridines for hypertensive emergency?", "**Nicardipine, clevidipine**", "d-ccb"],
    ["cv22", "c", "p", "Why avoid verapamil/diltiazem in HFrEF?", "They are **negative inotropes** and can precipitate heart failure", "d-ccb"],
    ["cv23", "f", "p", "Hydralazine — mechanism and vessel?", "↑ **cGMP**; dilates **arterioles > veins** (↓ afterload)", "d-hydralazine"],
    ["cv24", "f", "p", "Hydralazine adverse effects?", "**Reflex tachycardia**, fluid retention, headache, **drug-induced lupus**", "d-hydralazine"],
    ["cv25", "f", "p", "Hydralazine is contraindicated in…?", "**Angina/CAD** (reflex tachycardia)", "d-hydralazine"],
    ["cv26", "f", "p", "Nitroprusside toxicity and its antidote?", "**Cyanide toxicity** → hydroxocobalamin, or nitrites + sodium thiosulfate", "d-nitroprusside"],
    ["cv27", "f", "p", "Fenoldopam receptor?", "**Dopamine D1 agonist** — renal vasodilation, natriuresis", "d-fenoldopam"],
    ["cv28", "f", "p", "Nitrates dilate veins or arteries more?", "**Veins >> arteries** → ↓ preload", "d-nitrates"],
    ["cv29", "f", "p", "Dangerous combination with nitrates?", "**PDE-5 inhibitors** (sildenafil) → severe hypotension", "d-nitrates"],
    ["cv30", "c", "p", "What is 'Monday disease'?", "Industrial nitrate exposure: **tolerance** builds over the week, is lost over the weekend → headache, dizziness, tachycardia on Monday", "d-nitrates"],
    ["cv31", "f", "p", "Three situations where nitrates are contraindicated?", "**RV infarction**, **hypertrophic cardiomyopathy**, **PDE-5 inhibitor** use", "d-nitrates"],
    ["cv32", "f", "p", "Blood disorder nitrates can cause?", "**Methemoglobinemia**", "d-nitrates"],
    ["cv33", "c", "p", "Why combine nitrates with β-blockers in angina?", "Nitrates ↓ preload but trigger **reflex tachycardia/↑ contractility**; β-blockers block that reflex. Together MVO₂ falls the most.", "c-antianginal"],
    ["cv34", "f", "p", "Ranolazine mechanism?", "Inhibits the **late Na⁺ current** → ↓ wall tension and O₂ use; **no change in HR or BP**", "d-ranolazine"],
    ["cv35", "f", "p", "Ivabradine mechanism?", "Blocks the **funny current (I_f)** in the SA node → ↓ HR, contractility unchanged", "d-ivabradine"],
    ["cv36", "f", "p", "Ivabradine visual side effect?", "**Luminous phenomena** (visual brightness)", "d-ivabradine"],
    ["cv37", "f", "p", "Digoxin mechanism?", "Blocks **Na⁺/K⁺-ATPase** → ↑ intracellular Ca²⁺ (inotropy) + ↑ vagal tone (slows AV node)", "d-digoxin"],
    ["cv38", "f", "p", "Signs of digoxin toxicity?", "N/V/diarrhea, **blurry yellow vision**, confusion, arrhythmias (atrial tachycardia with AV block), **hyperkalemia**", "d-digoxin"],
    ["cv39", "c", "p", "Why does hypokalemia worsen digoxin toxicity?", "K⁺ competes with digoxin at the pump; **low K⁺ lets more digoxin bind**", "d-digoxin"],
    ["cv40", "f", "p", "Drugs that raise digoxin levels?", "**Verapamil, amiodarone, quinidine**", "l-digtox"],
    ["cv41", "f", "p", "Treatment of digoxin toxicity?", "**Anti-digoxin Fab**, slowly correct K⁺, Mg²⁺, pacing", "x-digtox"],
    ["cv42", "f", "p", "Does digoxin reduce mortality in HF?", "**No** — symptoms only", "d-digoxin"],
    ["cv43", "f", "p", "Milrinone mechanism?", "**PDE-3 inhibitor** → ↑ cAMP → inotropy + vasodilation", "d-inotropes"],
    ["cv44", "f", "p", "Dopamine effects by dose?", "Low: **D1** (renal vasodilation) · Medium: **β1** · High: **α1** (vasoconstriction)", "d-inotropes"],
    ["cv45", "f", "p", "Loop diuretic adverse effects mnemonic?", "**OHH DAANG**: Ototoxicity, Hypokalemia, Hypomagnesemia, Dehydration, Allergy (sulfa), Alkalosis, Nephritis, Gout", "d-loop"],
    ["cv46", "c", "p", "Loops vs thiazides — effect on urine calcium?", "**Loops lose Ca²⁺** (↑ excretion); **thiazides keep Ca²⁺** (↓ excretion)", "c-diuretics"],
    ["cv47", "f", "p", "Loop diuretic for a sulfa-allergic patient?", "**Ethacrynic acid** (more ototoxic)", "d-loop"],
    ["cv48", "f", "p", "Thiazide metabolic adverse effects?", "Hyper**GLUC** (glucose, lipids, uric acid, calcium) + hypokalemic alkalosis, hyponatremia", "d-thiazide"],
    ["cv49", "f", "p", "Non-hypertension uses of thiazides?", "**Idiopathic hypercalciuria**, **nephrogenic DI**, **osteoporosis**", "d-thiazide"],
    ["cv50", "f", "p", "Potassium-sparing diuretics?", "Keep your **SEAT**: Spironolactone, Eplerenone, Amiloride, Triamterene", "d-ksparing"],
    ["cv51", "f", "p", "Which aldosterone antagonist avoids gynecomastia?", "**Eplerenone**", "d-ksparing"],
    ["cv52", "f", "p", "Abrupt clonidine withdrawal causes…?", "**Rebound hypertension**", "d-a2ag"],
    ["cv53", "f", "p", "Methyldopa hematologic adverse effect?", "**Direct Coombs ⊕ hemolytic anemia**", "d-a2ag"],
    ["cv54", "f", "p", "Class IA drugs?", "Quinidine, procainamide, disopyramide — **The queen proclaims Diso's pyramid**", "d-c1a"],
    ["cv55", "f", "p", "Quinidine adverse effects?", "**Cinchonism** (headache, tinnitus), thrombocytopenia, torsades", "d-c1a"],
    ["cv56", "f", "p", "Antiarrhythmic that causes drug-induced lupus?", "**Procainamide**", "d-c1a"],
    ["cv57", "f", "p", "Class IB drugs and their best use?", "**Lidocaine, mexiletine** — ischemic VT after MI, digoxin arrhythmias (IB is Best post-MI)", "d-c1b"],
    ["cv58", "c", "p", "Why does class IB work best in ischemic tissue?", "It binds **depolarized** Na⁺ channels — ischemic cells are more depolarized", "d-c1b"],
    ["cv59", "f", "p", "Class IC drugs and the big contraindication?", "**Flecainide, propafenone** — contraindicated in **structural or ischemic heart disease**", "d-c1c"],
    ["cv60", "f", "p", "Rank class I drugs by Na⁺ block strength.", "**IC > IA > IB**", "c-class1"],
    ["cv61", "f", "p", "Class III drugs?", "**AIDS**: Amiodarone, Ibutilide, Dofetilide, Sotalol", "d-c3"],
    ["cv62", "f", "p", "Tests to monitor on amiodarone?", "**PFTs, LFTs, TFTs**", "d-c3"],
    ["cv63", "f", "p", "Amiodarone toxicities?", "**Pulmonary fibrosis**, hepatotoxicity, **hypo/hyperthyroidism**, corneal deposits, blue-gray skin, photosensitivity", "d-c3"],
    ["cv64", "f", "p", "Amiodarone has which class effects?", "**I, II, III and IV**", "d-c3"],
    ["cv65", "c", "p", "Use dependence vs reverse use dependence?", "**Use dependence** (class I, mostly IC): more block at fast rates. **Reverse** (sotalol, dofetilide): more block at slow rates → torsades with bradycardia.", "d-c3"],
    ["cv66", "f", "p", "IV drug for chemical cardioversion of AF/flutter?", "**Ibutilide** (torsades risk)", "d-c3"],
    ["cv67", "f", "p", "Class II and IV antiarrhythmics prolong which interval?", "**PR**", "c-vw"],
    ["cv68", "f", "p", "Adenosine mechanism?", "↑ **K⁺ efflux** (hyperpolarization) + ↓ I_Ca → brief AV block", "d-adenosine"],
    ["cv69", "f", "p", "What blunts adenosine?", "**Theophylline and caffeine**", "d-adenosine"],
    ["cv70", "f", "p", "Adenosine side effects?", "**Flushing**, chest pain, **sense of impending doom**, bronchospasm, hypotension", "d-adenosine"],
    ["cv71", "f", "p", "Two uses of IV magnesium in cardiology?", "**Torsades de pointes**, **digoxin toxicity**", "d-magnesium"],
    ["cv72", "f", "p", "Statin adverse effects?", "**Hepatotoxicity** and **myopathy** (↑ with fibrates or niacin)", "d-statins"],
    ["cv73", "f", "p", "Best drug to lower triglycerides?", "**Fibrates** (↓↓↓ TG)", "d-fibrates"],
    ["cv74", "f", "p", "Lipid drug with the biggest HDL rise?", "**Niacin** (↑↑ HDL)", "d-niacin"],
    ["cv75", "c", "p", "Why does niacin cause flushing, and how is it reduced?", "**Prostaglandin**-mediated → NSAIDs (aspirin) or long-term use reduce it", "d-niacin"],
    ["cv76", "c", "p", "Why do fibrates cause gallstones?", "They inhibit **cholesterol 7α-hydroxylase** → less cholesterol becomes bile acid", "d-fibrates"],
    ["cv77", "f", "p", "Bile acid resin adverse effects?", "GI upset, ↓ absorption of **drugs** and **fat-soluble vitamins**, slight ↑ TG", "d-resins"],
    ["cv78", "f", "p", "Ezetimibe mechanism?", "Blocks cholesterol absorption at the **intestinal brush border**", "d-ezetimibe"],
    ["cv79", "f", "p", "PCSK9 inhibitors — names and side effects?", "**Alirocumab, evolocumab** — myalgias, neurocognitive effects (delirium, dementia)", "d-pcsk9"],
    ["cv80", "f", "p", "Drugs causing coronary vasospasm?", "**CASE**: Cocaine, Amphetamines, Sumatriptan, Ergot alkaloids", "l-vasospasm"],
    ["cv81", "f", "p", "Drugs causing cutaneous flushing?", "**VANCEN**: Vancomycin, Adenosine, Niacin, CCBs, Echinocandins, Nitrates", "l-flushing"],
    ["cv82", "f", "p", "Drugs causing dilated cardiomyopathy?", "**Alcohol**, **anthracyclines** (doxorubicin — prevent with dexrazoxane), **trastuzumab**", "l-dcm"],
    ["cv83", "f", "p", "QT-prolonging drug mnemonic?", "**ABCDEF + NO**: antiArrhythmics, antiBiotics, antiCychotics, antiDepressants, antiEmetics, antiFungals, Navirs, Opioids", "l-qt"],
    ["cv84", "f", "p", "Drug-induced lupus — cardio drugs?", "**Hydralazine, procainamide, quinidine** (also isoniazid, methyldopa)", "l-lupus"],
    ["cv85", "c", "p", "Why avoid AV-nodal blockers in WPW with AF?", "Blocking the AV node sends more impulses down the **accessory pathway** → dangerously fast ventricular rates", "l-avnode"],
    ["cv86", "f", "p", "Vasodilators that cause reflex tachycardia?", "**Hydralazine, DHP CCBs, nitrates, α1-blockers**", "l-reflex"],

    ["cv87", "f", "t", "First-line drugs for primary hypertension?", "**Thiazides, ACEi, ARBs, dihydropyridine CCBs**", "x-htn1"],
    ["cv88", "f", "t", "Antihypertensives in pregnancy?", "**New moms love hugs**: Nifedipine, Methyldopa, Labetalol, Hydralazine", "x-htnpreg"],
    ["cv89", "f", "t", "Antihypertensives to avoid in pregnancy?", "**ACEi, ARBs, aliskiren**", "x-htnpreg"],
    ["cv90", "f", "t", "HTN + asthma: which drugs to avoid?", "**Nonselective β-blockers** and **ACE inhibitors**", "x-htnasthma"],
    ["cv91", "f", "t", "Preferred antihypertensive in diabetes?", "**ACEi/ARB** (protect against nephropathy)", "x-htndm"],
    ["cv92", "f", "t", "IV drugs for hypertensive emergency?", "**Labetalol, clevidipine, nicardipine, fenoldopam, nitroprusside** (esmolol)", "x-emergency"],
    ["cv93", "f", "t", "Antihypertensive of choice for cyclosporine-induced HTN?", "**Diltiazem**", "x-cni"],
    ["cv94", "f", "t", "Drug of choice for primary hyperaldosteronism?", "**Spironolactone or eplerenone**", "x-hyperaldo"],
    ["cv95", "f", "t", "Vasospastic angina — treat and avoid?", "Treat: **CCBs, nitrates**, stop smoking. Avoid: **propranolol**", "x-vasospastic"],
    ["cv96", "f", "t", "Most important STEMI treatment?", "**Reperfusion** — PCI (< 90 min) preferred over fibrinolysis (< 30 min)", "x-stemi"],
    ["cv97", "f", "t", "UA/NSTEMI drug therapy?", "**Aspirin + clopidogrel**, **heparin**, β-blocker, ACEi, statin; nitroglycerin ± morphine", "x-nstemi"],
    ["cv98", "f", "t", "Thrombolysis in NSTEMI?", "**No benefit** — not used", "x-nstemi"],
    ["cv99", "c", "t", "Why avoid nitrates in an RV infarct?", "The RV is **preload-dependent**; nitrates ↓ preload → hypotension. Give IV fluids instead.", "x-stemi"],
    ["cv100", "f", "t", "Antiplatelet plan after a coronary stent?", "**Dual antiplatelet therapy** (aspirin + clopidogrel/prasugrel/ticagrelor) ~1 year, then aspirin", "x-postmi"],
    ["cv101", "f", "t", "Drugs that lower mortality in HFrEF?", "**ACEi/ARB/ARNI, β-blockers (3), MRAs**; hydralazine + nitrate and SGLT2i in select patients", "x-hfref"],
    ["cv102", "f", "t", "HF drugs for symptoms only (no mortality benefit)?", "**Loop/thiazide diuretics, digoxin**", "x-hfref"],
    ["cv103", "f", "t", "Acute decompensated HF — first drugs?", "**IV loop diuretic + nitroglycerin**; inotropes if low output", "x-adhf"],
    ["cv104", "f", "t", "Hypertrophic cardiomyopathy — treat and avoid?", "Treat: **β-blocker or verapamil**, stop intense sports, ICD if high risk. Avoid: **diuretics, vasodilators, nitrates**", "x-hcm"],
    ["cv105", "f", "t", "AF rate-control drugs?", "**β-blockers, verapamil/diltiazem, digoxin**", "x-af"],
    ["cv106", "f", "t", "AF > 48 hours — what before cardioversion?", "**Anticoagulate 3 weeks** or TEE to exclude LA thrombus", "x-af"],
    ["cv107", "f", "t", "Definitive treatment of AF?", "**Catheter ablation** — pulmonary vein isolation", "x-af"],
    ["cv108", "f", "t", "Acute treatment of stable PSVT?", "**Vagal maneuvers → IV adenosine**; cardioversion if unstable", "x-psvt"],
    ["cv109", "f", "t", "Drugs for WPW arrhythmias?", "**Procainamide** or **ibutilide**; avoid AV-nodal blockers", "x-wpw"],
    ["cv110", "f", "t", "Torsades de pointes treatment?", "**IV magnesium** (stable), **defibrillation** (unstable); correct K⁺/Mg²⁺/Ca²⁺", "x-tdp"],
    ["cv111", "f", "t", "Which AV blocks need a pacemaker?", "**Mobitz II** and **3rd degree**", "x-avblock"],
    ["cv112", "f", "t", "Acute pericarditis treatment?", "**NSAIDs + colchicine**; glucocorticoids; dialysis if uremic", "x-pericarditis"],
    ["cv113", "f", "t", "Cardiac tamponade treatment?", "**Pericardiocentesis** (or surgical drainage)", "x-tamponade"],
    ["cv114", "f", "t", "Aortic dissection type A vs type B?", "**A** (ascending): surgery. **B** (descending): β-blockers, then vasodilators", "x-dissection"],
    ["cv115", "f", "t", "Close vs keep open a PDA?", "Close: **indomethacin**. Keep open: **PGE1 (alprostadil)**", "x-pda"],
    ["cv116", "f", "t", "Tet spell management?", "**Knees-to-chest/squat** (↑ SVR), O₂, **propranolol**", "x-tet"],
    ["cv117", "f", "t", "Rheumatic fever treatment/prophylaxis?", "**Penicillin**", "x-rheum"],
    ["cv118", "f", "t", "Endocarditis prophylaxis — drug and who gets it?", "**Amoxicillin** before dental work, only highest risk: prosthetic valve, prior IE, cyanotic CHD, heart transplant", "x-ie"],
    ["cv119", "f", "t", "Vasopressor for septic shock?", "**Norepinephrine**", "x-shocktypes"],
    ["cv120", "f", "t", "Drug class for cardiogenic shock?", "**Inotropes** — dobutamine, milrinone", "x-cardiogenic"],
    ["cv121", "f", "t", "First-line treatment for cocaine chest pain?", "**Benzodiazepines** (caution with β-blockers)", "x-cocaine"],
    ["cv122", "f", "t", "When to replace a stenotic aortic valve?", "Once **complications** start: angina, syncope, HF", "x-as"],
    ["cv123", "f", "t", "Ischemic VT after MI — which class works best?", "**Class IB** (lidocaine, mexiletine)", "x-vt"],
    ["cv124", "f", "t", "Stable angina — refractory to standard drugs?", "Add **ranolazine**; PCI or CABG", "x-stable"]
  ]
};
