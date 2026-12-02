/* Renal system — Step 1 Pharm app data
   Sources: First Aid 2024 (FA) renal physiology, pathology & pharmacology + endocrine water/CKD drugs,
   Boards & Beyond Renal slides (B&B), Pathoma ch. 12.
   Diuretics and RAAS drugs already written in cardio.js are cross-listed here (also: ["renal"]).
   Markup: **bold**, {{cardId|label}}, [[diseaseId|label]], trailing " !out" = outside source. */
var SYS = window.SYS = window.SYS || {};
SYS.renal = {
  id: "renal",

  /* ───────────────────────── PHARMACOLOGY: DRUG CARDS ───────────────────────── */
  groups: [
    { id: "diur", name: "Diuretics (in nephron order)", order: ["mannitol", "acetazolamide", "loop", "thiazide", "ksparing"] },
    { id: "antihtn", name: "RAAS inhibitors (kidney protection)", order: ["acei", "arb", "aliskiren"] },
    { id: "water", name: "ADH & water balance" },
    { id: "ckd", name: "CKD & electrolyte drugs" }
  ],

  cards: [
    {
      id: "mannitol", also:["neuro"], alsoG:{neuro:"stroke"}, g: "diur", title: "Mannitol",
      members: [["Osmotic diuretic", "Mannitol"]],
      moa: [
        "Freely filtered and **not reabsorbed** → raises tubular fluid osmolality → less water reabsorbed (PCT, thin descending limb) → ↑ urine flow",
        "↑ **serum osmolality** → water moves out of tissues into blood → ↓ **intracranial and intraocular pressure**"
      ],
      use: ["**[[icp|Raised intracranial pressure]]** (cerebral edema)", "**Raised intraocular pressure** ([[acg|acute angle-closure glaucoma]])", "Drug overdose (forced diuresis)"],
      ae: ["Dehydration, hypo- or hypernatremia", "**Pulmonary edema** (expands intravascular volume first)"],
      avoid: ["**Heart failure** (pulmonary edema)", "**Anuria**; high doses in severe renal disease can cause anuric renal failure (renal vasoconstriction) (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "acetazolamide", g: "diur", title: "Acetazolamide", also:["neuro"], alsoG:{neuro:"eye"},
      members: [["Carbonic anhydrase inhibitor", "Acetazolamide"]],
      moa: [
        "Inhibits **carbonic anhydrase** in the PCT → self-limited NaHCO₃ diuresis → ↓ total-body HCO₃⁻",
        "Alkalinizes the urine; only a weak diuretic"
      ],
      use: [
        "**[[oag|Glaucoma]]** (↓ aqueous humor), incl. [[acg|acute angle closure]]",
        "**Altitude sickness** — the acidosis it causes offsets the respiratory alkalosis of hyperventilation",
        "**[[iih|Idiopathic intracranial hypertension]]** (pseudotumor cerebri; ↓ CSF production)",
        "Severe **metabolic alkalosis**"
      ],
      ae: [
        "**Proximal (type 2) RTA** → non-anion-gap metabolic acidosis",
        "Paresthesias, NH₃ toxicity, hypokalemia",
        "**Sulfa allergy**",
        "**Calcium phosphate stones** (insoluble in alkaline urine; less urinary citrate)"
      ],
      tips: ["**'Acid'azolamide causes acidosis** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "desmopressin", g: "water", title: "Desmopressin (DDAVP)", also: ["endo", "heme"], alsoG: { endo: "pit", heme: "lysis" },
      members: [["ADH analog", "Desmopressin"]],
      moa: [
        "Synthetic **ADH analog** acting on **V2 receptors** → more aquaporins in the collecting duct → water reabsorbed",
        "Releases **vWF and factor VIII** from endothelial Weibel-Palade bodies (FA · B&B)",
        "Little vasopressor effect, unlike vasopressin (B&B)"
      ],
      use: [
        "**Central diabetes insipidus**",
        "Diagnosis: after water restriction, urine concentrates in central DI but not in nephrogenic DI",
        "**von Willebrand disease**, **mild hemophilia A** (B&B)",
        "Sleep enuresis"
      ],
      ae: ["**Hyponatremia** — FA lists desmopressin among the exogenous hormones that cause SIADH", "Flushing, headache — it also vasodilates (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "adhant", g: "water", title: "ADH antagonists", also: ["endo"], alsoG: { endo: "pit" },
      members: [["V2 receptor blockers (vaptans)", "Conivaptan, tolvaptan"], ["Tetracycline", "Demeclocycline"]],
      moa: [
        "**Vaptans** block ADH at the **V2 receptor** in the collecting duct → free water excreted",
        "**Demeclocycline** interferes with ADH signaling (a deliberate nephrogenic DI)"
      ],
      use: ["**SIADH**", "Vaptans: severe hyponatremia of heart failure (B&B)"],
      ae: ["Demeclocycline is a tetracycline: photosensitivity, teeth discoloration"],
      avoid: ["Raising Na⁺ too fast (> ~10 mEq/L in 24 h) → **osmotic demyelination** (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "kbinders", g: "ckd", title: "Potassium binders", also: ["endo"], alsoG: { endo: "ca" },
      members: [["Cation exchange resins", "Patiromer, sodium polystyrene sulfonate, sodium zirconium cyclosilicate"]],
      moa: ["Bind **K⁺ in the colon** in exchange for other cations (Na⁺, Ca²⁺) → K⁺ leaves in stool"],
      use: ["**Hyperkalemia**"],
      ae: ["Hypokalemia, GI upset"],
      src: "FA"
    },
    {
      id: "phosbinders", g: "ckd", title: "Phosphate binders", also: ["endo"], alsoG: { endo: "ca" },
      members: [["Non-calcium", "Sevelamer, lanthanum"], ["Calcium-based", "Calcium carbonate, calcium acetate"]],
      moa: ["Bind dietary **phosphate** in the gut → less absorbed"],
      use: ["**Hyperphosphatemia in CKD** → helps prevent secondary hyperparathyroidism and renal osteodystrophy"],
      ae: ["Sevelamer: hypophosphatemia, GI upset"],
      src: "FA · B&B"
    },
    {
      id: "cinacalcet", g: "ckd", title: "Cinacalcet", also: ["endo"], alsoG: { endo: "ca" },
      members: [["Calcimimetic", "Cinacalcet"]],
      moa: ["Sensitizes the parathyroid **calcium-sensing receptor** to Ca²⁺ → ↓ PTH"],
      use: [
        "**Secondary hyperparathyroidism** in CKD patients on hemodialysis",
        "Hypercalcemia of primary hyperparathyroidism if parathyroidectomy fails; parathyroid carcinoma"
      ],
      ae: ["**Hypocalcemia**"],
      tips: ["Say it '**Sen**acalcet' — it **sen**sitizes the receptor (FA)"],
      src: "FA"
    },
    {
      id: "epo", g: "ckd", title: "Erythropoietin (epoetin alfa)", also: ["heme", "immuno"], alsoG: { heme: "marrow", immuno: "cytok" },
      members: [["EPO analogs", "Epoetin alfa, darbepoetin alfa (B&B)"]],
      moa: [
        "Recombinant **EPO** → stimulates RBC production in the marrow",
        "Natural EPO comes from peritubular interstitial cells in response to hypoxia — it falls in renal failure"
      ],
      use: [
        "**Anemia of chronic kidney disease** — FDA black box warning, so mostly reserved for severe anemia (B&B)",
        "Other anemias: anemia of chronic disease, chemotherapy-induced anemia, marrow stimulation in aplastic anemia"
      ],
      ae: ["**Hypertension**", "**Thromboembolic events**"],
      drugs: ["Athletes misuse it (“blood doping”) → inappropriate polycythemia with ↑ EPO (FA)"],
      src: "FA · B&B"
    }
  ],

  /* ───────────────────────── PHARMACOLOGY: CROSS-SYSTEM LISTS ───────────────────────── */
  lists: [
    { id: "fanconi", title: "Fanconi syndrome (proximal tubule wasting)", also:["heme","micro"], items: ["Cisplatin (prevent with amifostine)", "Ifosfamide", "Tenofovir", "Expired tetracyclines", "Lead", "{{valproate|Valproate}} (B&B)", "Aminoglycosides (B&B)", "Deferasirox (B&B)"], note: "Non-drug causes: multiple myeloma, Wilson disease, other hereditary defects.", src: "FA · B&B" },
    { id: "hemcyst", title: "Hemorrhagic cystitis", also: ["heme"], items: ["Cyclophosphamide", "Ifosfamide"], note: "Prevent with **mesna** (binds the toxic metabolite acrolein).", src: "FA" },
    { id: "ain", also:["micro","gi"], title: "Acute interstitial nephritis", items: ["Diuretics (**P**ee)", "NSAIDs (**P**ain-free)", "**P**enicillins and cephalosporins", "**P**PIs", "Rifam**P**in", "Sulfa drugs (TMP-SMX)"], tip: "Remember the **5 P's** — or the causes of inflammation to your **DRAINS** (FA)", note: "Fever, rash, pyuria (classically eosinophils), azotemia; resolves when the drug is stopped.", src: "FA · B&B · Pathoma" },
    { id: "nephrotox", also:["micro"], title: "Nephrotoxic drugs", items: ["Cisplatin", "Aminoglycosides", "Amphotericin B", "Vancomycin"], src: "FA" },
    { id: "atntox", also:["micro"], title: "Toxic acute tubular necrosis", items: ["Aminoglycosides", "Radiocontrast", "Cisplatin", "Lead", "Ethylene glycol", "Uric acid (tumor lysis)", "Myoglobin (rhabdomyolysis), hemoglobin"], src: "FA · B&B" },
    { id: "ndi", title: "Nephrogenic diabetes insipidus", also:["endo","micro","psych"], items: ["{{lithium|Lithium}}", "Demeclocycline", "Amphotericin B (B&B)"], note: "Non-drug causes: hypercalcemia, hypokalemia, hereditary ADH-receptor mutation.", src: "FA · B&B" },
    { id: "siadhdrugs", title: "SIADH", also:["endo","neuro","psych"], items: ["{{carbamazepine|Carbamazepine}}", "Cyclophosphamide", "{{ssri|SSRIs}}"], tip: "**C**an't **C**oncentrate **S**erum **S**odium (FA)", src: "FA" },
    { id: "rtadrugs", also:["micro"], title: "Drugs that cause RTA", items: ["Type 1 (distal): amphotericin B, analgesic nephropathy", "Type 2 (proximal): acetazolamide; Fanconi drugs (ifosfamide, cisplatin, tenofovir)", "Type 4 (hyperkalemic): ACEi, ARBs, NSAIDs, heparin, cyclosporine, K⁺-sparing diuretics, TMP-SMX"], src: "FA" },
    { id: "hik", also:["micro","neuro"], title: "Drugs that raise K⁺", items: ["Shift K⁺ out of cells: β-blockers, digoxin, {{succ|succinylcholine}}", "Less K⁺ excretion: ACEi, ARBs, aliskiren, K⁺-sparing diuretics", "Via type 4 RTA: NSAIDs, heparin, cyclosporine, TMP-SMX"], note: "Non-drug: acidosis, insulin deficiency, hyperosmolarity, cell lysis, renal failure.", src: "FA · B&B" },
    { id: "lok", title: "Drugs that lower K⁺", items: ["Shift K⁺ into cells: insulin, β2-agonists (albuterol, terbutaline), dobutamine", "Urinary loss: loop and thiazide diuretics, acetazolamide", "Gut loss: potassium binders"], src: "FA · B&B" },
    { id: "lomg", also:["micro","gi"], title: "Hypomagnesemia", items: ["Loop and thiazide diuretics", "PPIs (omeprazole)", "Foscarnet", "Alcohol"], note: "Low Mg²⁺ keeps the kidney wasting K⁺ — K⁺ won't correct until Mg²⁺ is replaced.", src: "B&B" },
    { id: "membranous", title: "Membranous nephropathy — drug causes", items: ["NSAIDs", "Penicillamine", "Gold"], note: "Other secondary causes: HBV, HCV, syphilis, SLE, solid tumors.", src: "FA · B&B" },
    { id: "papnec", title: "Renal papillary necrosis", items: ["**S**ickle cell disease or trait", "**A**nalgesics (NSAIDs; phenacetin)", "**A**cute pyelonephritis", "**D**iabetes mellitus"], tip: "**SAAD papa** with papillary necrosis (FA)", src: "FA · Pathoma" },
    { id: "sulfa", title: "Sulfa drugs", also:["msk","micro","auto"], items: ["Sulfonamide antibiotics", "Sulfasalazine", "Probenecid", "Furosemide (sulfa loops)", "Acetazolamide", "Celecoxib", "Thiazides", "Sulfonylureas"], tip: "**Scary Sulfa Pharm FACTS** (FA)", note: "Ethacrynic acid is the non-sulfa loop. Sulfa allergy can cause rash/SJS, hemolysis, cytopenias, interstitial nephritis, photosensitivity.", src: "FA" },
    { id: "dialyzable", also:["gi","auto"], title: "Overdoses removed by dialysis", items: ["Salicylates (aspirin)", "{{lithium|Lithium}}", "Methanol, ethylene glycol", "Isopropyl alcohol", "Magnesium laxatives"], src: "B&B · FA" },
    { id: "lowgfr", title: "Drugs that lower GFR (↑ creatinine)", items: ["Diuretics (volume loss)", "ACE inhibitors, ARBs, aliskiren", "NSAIDs (block afferent-dilating prostaglandins)"], note: "Most dangerous in low-flow states: HF, dehydration, bilateral renal artery stenosis.", src: "B&B · FA" }
  ],

  /* ───────────────────────── PHARMACOLOGY: COMPARE TABLES ───────────────────────── */
  compares: [
    {
      id: "diurlytes", title: "Diuretics: urine electrolytes and blood pH",
      cols: ["", "Na⁺", "HCO₃⁻", "K⁺", "Cl⁻", "Ca²⁺", "Mg²⁺", "H⁺", "Blood pH"],
      rows: [
        ["Carbonic anhydrase inhibitors", "↑", "↑↑", "↑↑", "— / ↑", "—", "—", "↓", "↓ acidosis"],
        ["Loop diuretics", "↑↑", "↑", "↑↑", "↑↑", "↑↑", "↑↑", "↑", "↑ alkalosis"],
        ["Thiazides", "↑", "↑", "↑↑", "↑", "↓↓", "— / ↑", "↑", "↑ alkalosis"],
        ["K⁺-sparing", "↑", "—", "↓", "↑", "↓ / —", "↓ / —", "↓", "↓ acidosis"]
      ],
      note: "Values are urinary excretion. Loops and thiazides cause contraction alkalosis (volume loss → ↑ angiotensin II → ↑ Na⁺/H⁺ exchange → HCO₃⁻ kept) and K⁺ loss; low K⁺ makes the collecting tubule swap H⁺ for Na⁺ → acidic urine ('paradoxical aciduria'). CA inhibitors waste HCO₃⁻; K⁺-sparing drugs block aldosterone's K⁺ and H⁺ secretion.",
      tip: "Rules of thumb: every diuretic except K⁺-sparing ↑ K⁺ loss; loops ↓ blood Ca²⁺, thiazides ↑ it (B&B)",
      src: "FA · B&B"
    },
    {
      id: "diursite", title: "Diuretics by nephron site",
      cols: ["", "Site", "Target", "Main uses", "Signature adverse effect"],
      rows: [
        ["Mannitol", "PCT, thin descending limb", "Osmotic — not reabsorbed", "Raised ICP or intraocular pressure", "Pulmonary edema, dehydration"],
        ["Acetazolamide", "PCT", "Carbonic anhydrase", "Glaucoma, altitude sickness, IIH, metabolic alkalosis", "Proximal RTA, Ca-phosphate stones, sulfa allergy"],
        ["Loop", "Thick ascending limb", "Na⁺/K⁺/2Cl⁻", "Edema, acute HF, hypercalcemia", "Ototoxicity, hypokalemia (OHH DAANG)"],
        ["Thiazide", "Early DCT", "NaCl cotransporter", "HTN, Ca²⁺ stones, nephrogenic DI", "HyperGLUC, hyponatremia"],
        ["K⁺-sparing", "Cortical collecting tubule", "Aldosterone receptor or ENaC", "HFrEF, hyperaldosteronism, Liddle", "Hyperkalemia, gynecomastia"]
      ],
      src: "FA · B&B"
    },
    {
      id: "stones", tx: true, g: "stones", dx: ["stonegen", "castone", "struvite", "uricstone", "cystine"], title: "Kidney stones",
      cols: ["", "Urine pH", "X-ray", "Crystal", "Classic cause", "Treatment"],
      rows: [
        ["Calcium oxalate", "↓ (hypocitraturia)", "Radiopaque", "Envelope or dumbbell", "Idiopathic hypercalciuria, ethylene glycol, vitamin C excess, Crohn disease", "Thiazides, citrate, low-Na⁺ diet"],
        ["Calcium phosphate", "↑", "Radiopaque", "Wedge-shaped prism", "Hypercalciuria; alkaline urine (RTA 1, acetazolamide)", "Thiazides, low-Na⁺ diet"],
        ["Struvite", "↑", "Radiopaque", "Coffin lid", "Urease ⊕ bacteria (Proteus, Klebsiella, S. saprophyticus); staghorn", "Treat infection + surgical removal"],
        ["Uric acid", "↓", "Radiolucent", "Rhomboid or rosettes", "Gout, high cell turnover (leukemia), hot arid climate", "Hydration, alkalinize urine, allopurinol"],
        ["Cystine", "↓", "Faintly radiopaque", "Hexagonal", "Cystinuria (AR; COLA transporter)", "Hydration, alkalinize urine, low-Na⁺ diet; tiopronin or penicillamine if refractory"]
      ],
      note: "Every stone type: drink more fluid.",
      tip: "Radiolucent stones: **I can't c (see) u (you)** — cystine and uric acid (FA)",
      src: "FA · B&B · Pathoma"
    },
    {
      id: "waterdis", tx: true, g: "lytes", also: ["endo"], alsoG: {endo: "pit"}, dx:["siadh", "cdi", "ndi", "polydipsia", "hypona","di"], title: "SIADH vs DI vs primary polydipsia",
      cols: ["", "Serum Na⁺ / osm", "Urine osm", "After water restriction", "After desmopressin", "Treatment"],
      rows: [
        ["SIADH", "↓ (euvolemic)", "High (> serum)", "—", "—", "Fluid restriction first; salt tablets, hypertonic saline, ADH antagonists"],
        ["Primary polydipsia", "↓", "Very low", "Urine concentrates", "—", "Water restriction"],
        ["Central DI", "↑", "Low", "No or slight change", "Concentrates (> 50% ↑)", "Desmopressin"],
        ["Nephrogenic DI", "↑", "Low", "No or slight change", "Minimal change", "Treat cause; low-solute diet, HCTZ, amiloride, indomethacin"]
      ],
      src: "FA · B&B"
    },
    {
      id: "rta", tx: true, g: "acid", dx:["rta1", "rta2", "rta4","rtaall"], title: "Renal tubular acidosis",
      cols: ["", "Type 1 (distal)", "Type 2 (proximal)", "Type 4 (hyperkalemic)"],
      rows: [
        ["Defect", "α-intercalated cells can't secrete H⁺", "PCT can't reabsorb HCO₃⁻", "Low aldosterone or aldosterone resistance → less NH₃ made"],
        ["Urine pH", "> 5.5", "< 5.5 once serum HCO₃⁻ falls low enough", "Variable"],
        ["Serum K⁺", "↓", "↓", "↑"],
        ["Drug causes", "Amphotericin B, analgesic nephropathy", "Acetazolamide; Fanconi drugs", "ACEi, ARBs, NSAIDs, heparin, cyclosporine, K⁺-sparing diuretics, TMP-SMX"],
        ["Associations", "Calcium phosphate stones", "Hypophosphatemic rickets (with Fanconi)", "Classic patient: diabetic with renal insufficiency"],
        ["Treatment", "Sodium bicarbonate", "Sodium bicarbonate", "Fludrocortisone"]
      ],
      note: "Treatments are from B&B.",
      src: "FA · B&B"
    },
    {
      id: "nephrotic", tx: true, g: "glom", dx:["mcd", "nephrotic2", "diabneph","nephsyn"], title: "Nephrotic syndromes — who responds to steroids?",
      cols: ["", "Steroid response", "Key clue", "Course"],
      rows: [
        ["Minimal change disease", "Excellent", "Children; after infection or immunization; Hodgkin lymphoma; albumin-only (selective) proteinuria", "Good prognosis"],
        ["FSGS", "Poor", "HIV, sickle cell, obesity; more common in Black patients", "Progresses to CKD"],
        ["Membranous nephropathy", "Poor", "Anti-PLA2R antibodies; NSAIDs, penicillamine, gold, HBV/HCV, SLE, solid tumors", "CKD; ↑ renal vein thrombosis"],
        ["MPGN", "Poor", "HBV/HCV (type I); C3 nephritic factor (type II)", "Progresses to CKD"],
        ["Diabetic nephropathy", "—", "Kimmelstiel-Wilson nodules; albuminuria", "ACEi/ARBs slow it"]
      ],
      src: "Pathoma · FA · B&B"
    },
{id:"polyuriaalgo", type:"algo", tx:true, g:"lytes", also:["endo"], alsoG:{endo:"pit"}, title:"Polyuria with dilute urine: water deprivation algorithm", short:"Polyuria (DI)", cap:"Restrict water, then give desmopressin (FA · B&B)",
 steps:[
  {s:"Polyuria + dilute urine", sub:"low urine osmolality"},
  {a:"**Water deprivation test**", side:["Urine concentrates:","[[polydipsia|primary polydipsia]] — water restriction"], at:["polydipsia"]},
  {via:"Urine stays dilute", a:"Give {{desmopressin|desmopressin}}", sub:"ADH analog"},
  {q:"Urine osmolality after desmopressin?", br:[
    {lab:"Rises > 50%", steps:[{e:"[[cdi|Central DI]] → {{desmopressin|desmopressin}}", sub:"the kidney works — no ADH is made", at:["cdi"]}]},
    {lab:"Little or no change", steps:[{e:"[[ndi|Nephrogenic DI]]", sub:"treat the cause ({{lithium|lithium}}, hypercalcemia); low-solute diet; {{thiazide|HCTZ}}, {{ksparing|amiloride}}, {{nsaids|indomethacin}}", at:["ndi"]}]}]}],
 src:"FA · B&B"},
{id:"hyperkalgo", type:"algo", tx:true, g:"lytes", title:"Hyperkalemia: treatment algorithm", short:"Hyperkalemia", cap:"Protect the heart → shift K⁺ into cells → remove it",
 steps:[
  {s:"Hyperkalemia", sub:"peaked T waves → wide QRS; arrhythmias, muscle weakness", side:["ECG changes:","IV **calcium gluconate** first — stabilizes the myocardium !out","avoid"]},
  {a:"**Shift K⁺ into cells**", chips:["{{insulin|Insulin}} + glucose"], sub:"β2-agonists (albuterol), sodium bicarbonate !out"},
  {via:"Then", a:"**Remove K⁺**", chips:["{{kbinders|Potassium binders}}"], sub:"patiromer, sodium polystyrene sulfonate; dialysis if severe"},
  {via:"Stop it happening again", e:"Find the cause", sub:"ACEi/ARBs, K⁺-sparing diuretics, β-blockers, digoxin, {{succ|succinylcholine}}; acidosis, insulin deficiency, cell lysis, renal failure"}],
 src:"FA · B&B"}
],

  /* ───────────────────────── TREATMENT REFERENCE ───────────────────────── */
  txGroups: [
    { id: "glom", name: "Glomerular disease" },
    { id: "aki", name: "Acute kidney injury" },
    { id: "ckd", name: "Chronic kidney disease" },
    { id: "lytes", name: "Sodium, water & potassium" },
    { id: "acid", name: "Acid–base & tubular disorders" },
    { id: "stones", name: "Kidney stones" },
    { id: "uti", name: "Infection & bladder" },
    { id: "tumor", name: "Kidney & bladder tumors" },
    { id: "htn", name: "Renovascular & hypertension" }
  ],

  dx: [
    /* Glomerular */
    {id:"nephsyn", g:"glom", name:"Nephrotic syndrome",
     note:"Podocyte damage → massive proteinuria (> 3.5 g/day), hypoalbuminemia, edema and hyperlipidemia; frothy urine with fatty casts. Losing antithrombin → **hypercoagulable**; losing IgG → **infections**. Causes: minimal change disease, FSGS, membranous nephropathy, MPGN, diabetic nephropathy, amyloidosis (FA · B&B).",
     lines:[["first","Minimal change disease","**Corticosteroids** — excellent response (children)"],["note","FSGS, membranous, MPGN","Poor steroid response; look for a secondary cause"],["note","Secondary causes","[[diabneph|Diabetic nephropathy]] → {{acei|ACEi}} or {{arb|ARB}}; treat SLE, hepatitis B or C, or stop the drug"],["chronic","Supportive","{{acei|ACEi}}/{{arb|ARB}} to cut proteinuria, {{loop|diuretics}} for edema, {{statins|statin}} for the lipids !out"]],
     tip:"A child with puffy eyes after an upper respiratory infection → minimal change disease → steroids (B&B)",
     src:"FA · B&B"},
    { id: "mcd", parent:"nephsyn", rel:"type", g: "glom", name: "Minimal change disease", note: "Most common nephrotic syndrome in children; often after infection or immunization; linked to Hodgkin lymphoma.",
      lines: [["first", "First line", "**Corticosteroids** — excellent response (injury is driven by T-cell cytokines)"]],
      src: "Pathoma · B&B · FA" },
    { id: "nephrotic2", parent:"nephsyn", rel:"type", g: "glom", name: "FSGS, membranous nephropathy, MPGN",
      lines: [
        ["note", "Steroids", "Poor response — these tend to progress to chronic renal failure"],
        ["note", "Membranous", "Look for a secondary cause: drugs (NSAIDs, {{copper|penicillamine}}, gold), HBV/HCV, syphilis, SLE, solid tumors"]
      ], src: "Pathoma · FA · B&B" },
    { id: "diabneph", parent:"dm", rel:"comp", g: "glom", also: ["endo"], alsoG: { endo: "dm" }, name: "Diabetic nephropathy", note: "Most common cause of ESRD in the US; screen with urine albumin-to-creatinine ratio.",
      lines: [["first", "Use", "{{acei|ACE inhibitors}} or {{arb|ARBs}} — renoprotective; slow hyperfiltration damage"]],
      src: "FA · Pathoma" },
    { id: "psgn", g: "glom", name: "Poststreptococcal glomerulonephritis",
      lines: [
        ["first", "Treat", "Supportive — resolves on its own"],
        ["note", "Course", "Children rarely progress to renal failure; about 25% of adults develop RPGN"]
      ], src: "Pathoma · B&B" },

    /* AKI */
    { id: "atn", g: "aki", name: "Acute tubular necrosis",
      lines: [
        ["first", "Treat", "Supportive, with temporary dialysis if needed — usually recovers as tubular cells regenerate"],
        ["note", "Oliguric phase (1–3 wk)", "Watch for hyperkalemia, metabolic acidosis, uremia"],
        ["note", "Polyuric recovery", "Watch for hypokalemia and electrolyte wasting"],
        ["note", "Causes", "Ischemia; toxins — aminoglycosides, radiocontrast, cisplatin, lead, ethylene glycol, myoglobin, uric acid"]
      ], src: "FA · Pathoma · B&B" },
    { id: "ainx", g: "aki", name: "Acute interstitial nephritis",
      lines: [
        ["first", "Treat", "**Stop the offending drug** — usually resolves"],
        ["note", "Usual culprits", "Diuretics, NSAIDs, penicillins/cephalosporins, {{ppi|PPIs}}, rifampin, sulfa drugs"]
      ], src: "FA · Pathoma · B&B" },
    { id: "rhabdo", parent:"atn", rel:"cause", g: "aki", name: "Rhabdomyolysis",
      lines: [
        ["first", "Treat", "Aggressive IV fluids (isotonic saline) titrated to a high urine output"],
        ["next", "Also", "Correct electrolytes (↑ K⁺, ↑ phosphate, early ↓ Ca²⁺); dialysis if needed"],
        ["note", "Drug causes", "Statins, fibrates"]
      ], src: "B&B" },

    /* CKD */
    { id: "ckdx", g: "ckd", name: "Chronic kidney disease",
      lines: [
        ["first", "Slow progression", "{{acei|ACEi}} / {{arb|ARBs}} for proteinuria and diabetic nephropathy"],
        ["chronic", "Anemia", "{{epo|Epoetin alfa}} (watch BP)"],
        ["chronic", "High phosphate", "{{phosbinders|Phosphate binders}}: sevelamer, calcium carbonate/acetate, lanthanum"],
        ["chronic", "2° hyperparathyroidism", "{{cinacalcet}} (patients on dialysis)"],
        ["chronic", "High K⁺", "{{kbinders|Potassium binders}}"],
        ["definitive", "End stage", "Dialysis or kidney transplant"],
        ["avoid", "Avoid", "NSAIDs and other drugs that lower GFR"]
      ], tip: "Consequences of renal failure — **MAD HUNGER**: Metabolic Acidosis, Dyslipidemia, High K⁺, Uremia, Na⁺/H₂O retention, Growth retardation, EPO deficiency, Renal osteodystrophy (FA)",
      src: "FA · B&B · Pathoma" },
    { id: "dialysis", parent:"ckdx", rel:"type", g: "ckd", name: "When to start dialysis",
      lines: [["first", "AEIOU", "**A**cidemia, **E**lectrolytes (hyperkalemia), **I**ntoxication (dialyzable drug), fluid **O**verload, **U**remic symptoms (pericarditis, encephalopathy, bleeding)"]],
      tip: "Best long-term access: an arteriovenous fistula placed months ahead (B&B)", src: "B&B" },
    { id: "adpkd", g: "ckd", name: "Autosomal dominant polycystic kidney disease", note: "Associated with berry aneurysms, mitral valve prolapse, hepatic cysts, diverticulosis.",
      lines: [["first", "HTN or proteinuria", "{{acei|ACE inhibitors}} or {{arb|ARBs}}"]],
      src: "FA" },

    /* Sodium, water, potassium */
    { id: "hypona", g: "lytes", name: "Hyponatremia — general approach",
      lines: [
        ["first", "Most cases", "Fluid restriction"],
        ["next", "Severe", "3% (hypertonic) saline"],
        ["next", "Selected", "{{adhant|ADH antagonists (vaptans)}} — mainly severe hyponatremia of heart failure"],
        ["avoid", "Too fast", "Raising Na⁺ > ~10 mEq/L in 24 h → osmotic demyelination (central pontine myelinolysis)"]
      ], src: "B&B" },
    { id: "siadh", parent:"hypona", rel:"cause", g: "lytes", name: "SIADH", also: ["endo"], alsoG: { endo: "pit" }, note: "Euvolemic hyponatremia, urine osm > serum osm, high urine Na⁺. Causes — HEELD-up water: Head trauma/CNS, Ectopic ADH (small cell lung cancer), Exogenous hormones, Lung disease, Drugs ({{ssri|SSRIs}}, {{carbamazepine|carbamazepine}}, cyclophosphamide).",
      lines: [
        ["first", "First line", "**Fluid restriction**"],
        ["next", "Next", "Salt tablets, IV hypertonic saline, diuretics"],
        ["next", "ADH antagonists", "{{adhant|Conivaptan, tolvaptan, demeclocycline}}"],
        ["avoid", "Caution", "Correct slowly (osmotic demyelination)"]
      ], src: "FA · B&B" },
    {id:"di", g:"lytes", also:["endo"], alsoG:{endo:"pit"}, diagram:"polyuriaalgo", name:"Diabetes insipidus",
     note:"Large volumes of dilute urine (osmolality usually < 300 mOsm/kg) with thirst. **Central** — no ADH (idiopathic, trauma, surgery, tumors); **nephrogenic** — kidneys resist ADH (lithium, demeclocycline, hypercalcemia, ADH-receptor mutations). Water restriction, then desmopressin, tells them apart (FA).",
     lines:[["first","Central DI","{{desmopressin|Desmopressin}} — the urine concentrates"],["first","Nephrogenic DI","Remove the cause; {{thiazide|HCTZ}}, {{ksparing|amiloride}}, {{nsaids|indomethacin}}; low-solute diet"]],
     src:"FA · B&B"},
    { id: "cdi", parent:"di", rel:"type", diagram: "polyuriaalgo", g: "lytes", name: "Central diabetes insipidus", also: ["endo"], alsoG: { endo: "pit" },
      lines: [["first", "Treat", "{{desmopressin}}"]],
      src: "FA · B&B" },
    { id: "ndi", parent:"di", rel:"type", diagram: "polyuriaalgo", g: "lytes", name: "Nephrogenic diabetes insipidus", also:["endo","psych"], alsoG:{endo: "pit", psych:"drugtox"},
      lines: [
        ["first", "First", "Manage the cause (e.g., {{lithium|lithium}}, hypercalcemia); low-solute diet"],
        ["next", "Drugs", "{{thiazide|HCTZ}} (paradoxical antidiuresis), {{ksparing|amiloride}}, {{nsaids|indomethacin or other NSAIDs}} (↓ prostaglandins)"]
      ], src: "FA · B&B" },
    { id: "polydipsia", parent:"hypona", rel:"cause", diagram: "polyuriaalgo", g: "lytes", name: "Primary polydipsia",
      lines: [["first", "Treat", "Water restriction"]],
      src: "FA · B&B" },
    { id: "hyperna", g: "lytes", name: "Hypernatremia",
      lines: [["first", "Treat", "Free water — by mouth if possible, or IV D5W"]],
      src: "B&B" },
    { id: "hyperk", diagram: "hyperkalgo", g: "lytes", name: "Hyperkalemia",
      lines: [
        ["acute", "Protect the heart", "IV calcium gluconate (stabilizes the myocardium) !out"],
        ["first", "Shift K⁺ into cells", "{{insulin|Regular insulin}} with glucose (FA, B&B endocrine)"],
        ["next", "Also shift K⁺", "β2-agonists (albuterol), sodium bicarbonate !out"],
        ["next", "Remove K⁺", "{{kbinders|Potassium binders}} (patiromer, sodium polystyrene sulfonate); dialysis if severe"],
        ["note", "Why the shift works", "Insulin, β-agonists and alkalemia drive K⁺ into cells (FA potassium-shift figure)"],
        ["note", "Look for", "Drugs (ACEi/ARBs, K⁺-sparing diuretics, β-blockers, digoxin, {{succ|succinylcholine}}), acidosis, insulin deficiency, cell lysis, renal failure"]
      ], src: "FA · B&B" },
    { id: "hypok", g: "lytes", name: "Hypokalemia",
      lines: [
        ["first", "Treat", "Replace K⁺ — and **replace Mg²⁺ first** if it's low (K⁺ won't correct until Mg²⁺ does)"],
        ["note", "Causes", "Diuretics, vomiting/diarrhea, RTA 1 and 2, insulin, β-agonists, alkalosis"]
      ], src: "B&B · FA" },

    /* Acid–base & tubular */
    {id:"rtaall", g:"acid", name:"Renal tubular acidosis",
     note:"Normal anion gap metabolic acidosis from a tubular defect. **Type 1** (distal) — can't secrete H⁺, urine pH > 5.5, ↓ K⁺, stones; **type 2** (proximal) — can't reabsorb HCO₃⁻, ↓ K⁺, often Fanconi syndrome; **type 4** — hypoaldosteronism, ↑ K⁺ (FA · B&B).",
     lines:[["first","Types 1 and 2","**Sodium bicarbonate**"],["first","Type 4","**Fludrocortisone**; stop K⁺-raising drugs (ACEi, ARBs, K⁺-sparing diuretics, TMP-SMX, NSAIDs, heparin)"]],
     tip:"Only **type 4** has a **high** potassium",
     src:"FA · B&B"},
    { id: "rta1", parent:"rtaall", rel:"type", g: "acid", name: "RTA type 1 (distal)", note: "Classic: Sjögren patient with kidney stones, very low HCO₃⁻, hypokalemia, urine pH > 5.5.",
      lines: [["first", "Treat", "Sodium bicarbonate"]],
      src: "B&B · FA" },
    { id: "rta2", parent:"rtaall", rel:"type", g: "acid", name: "RTA type 2 (proximal)", note: "Often part of Fanconi syndrome; acetazolamide can cause it.",
      lines: [["first", "Treat", "Sodium bicarbonate"]],
      src: "B&B · FA" },
    { id: "rta4", parent:"rtaall", rel:"type", g: "acid", name: "RTA type 4 (hyperkalemic)", note: "Classic: diabetic with renal insufficiency and unexplained hyperkalemia.",
      lines: [
        ["first", "Treat", "Fludrocortisone (mineralocorticoid)"],
        ["avoid", "Check drugs", "ACEi, ARBs, NSAIDs, heparin, cyclosporine, K⁺-sparing diuretics, TMP-SMX"]
      ], src: "B&B · FA" },
    { id: "metalk", g: "acid", name: "Metabolic alkalosis",
      lines: [
        ["first", "Saline-responsive", "IV normal saline — vomiting, diuretics, contraction alkalosis"],
        ["next", "Severe", "{{acetazolamide}}"],
        ["note", "Saline-resistant", "Hyperaldosteronism, Bartter/Gitelman, ongoing diuretics, low K⁺ → treat the cause (e.g., [[hyperaldo|spironolactone for hyperaldosteronism]])"]
      ], src: "B&B · FA" },
    { id: "toxalc", also:["auto"], alsoG:{auto:"tox"}, g: "acid", name: "Methanol or ethylene glycol poisoning", note: "High anion gap metabolic acidosis. Methanol → visual symptoms; ethylene glycol → flank pain, AKI, calcium oxalate crystals.",
      lines: [
        ["first", "Antidote", "**{{fomepizole|Fomepizole}}** (blocks alcohol dehydrogenase) > ethanol"],
        ["definitive", "Severe", "Dialysis"]
      ], src: "FA · B&B" },
    { id: "liddle", parent:"metalk", rel:"cause", g: "acid", also: ["endo"], alsoG: { endo: "adr" }, name: "Liddle syndrome", note: "Looks like hyperaldosteronism (HTN, hypokalemia, alkalosis) but aldosterone is nearly undetectable.",
      lines: [["first", "Treat", "{{ksparing|Amiloride}} — blocks the overactive ENaC"]],
      src: "FA" },
    { id: "same", parent:"metalk", rel:"cause", g: "acid", also: ["endo"], alsoG: { endo: "adr" }, name: "Apparent mineralocorticoid excess (SAME)", note: "11β-HSD deficiency, or acquired from licorice (glycyrrhetinic acid).",
      lines: [["first", "Treat", "{{ksparing|K⁺-sparing diuretics}}, or corticosteroids (suppress the body's own cortisol)"]],
      src: "FA" },

    /* Stones */
    { id: "stonegen", g: "stones", name: "Kidney stones — all types",
      lines: [
        ["first", "Treat & prevent", "Drink more fluid"],
        ["note", "Course", "Most stones pass on their own"],
        ["definitive", "Large or stuck", "Surgical removal"]
      ], src: "FA · B&B · Pathoma" },
    { id: "castone", parent:"stonegen", rel:"type", g: "stones", name: "Calcium stones (oxalate, phosphate)", note: "80% of stones. Calcium oxalate: idiopathic hypercalciuria, hypocitraturia, ethylene glycol, vitamin C excess, Crohn disease.",
      lines: [["first", "Prevent", "{{thiazide|Thiazides}} (↓ urine Ca²⁺) and a low-sodium diet; citrate (potassium citrate) for calcium oxalate"]],
      src: "FA · B&B · Pathoma" },
    { id: "struvite", parent:"stonegen", rel:"type", g: "stones", name: "Struvite stones (ammonium magnesium phosphate)",
      lines: [["first", "Treat", "Eradicate the urease ⊕ infection **and** remove the stone surgically (staghorn calculi won't pass)"]],
      src: "FA · B&B · Pathoma" },
    { id: "uricstone", parent:"stonegen", rel:"type", g: "stones", name: "Uric acid stones",
      lines: [
        ["first", "Treat", "Hydration + **alkalinize the urine** (potassium citrate or bicarbonate)"],
        ["next", "Also", "{{xoi|Allopurinol}} (gout, high cell turnover)"],
        ["note", "Approach", "Medical therapy — usually no surgery; radiolucent on x-ray"]
      ], src: "FA · B&B · Pathoma" },
    { id: "cystine", parent:"stonegen", rel:"type", g: "stones", name: "Cystine stones",
      lines: [
        ["first", "Treat", "Hydration, **alkalinize the urine** (potassium citrate, acetazolamide), low-sodium diet"],
        ["next", "Refractory", "Chelating agents: tiopronin, {{copper|penicillamine}}"]
      ], src: "FA · B&B · Pathoma" },

    /* Infection & bladder */
    {id:"utiall", g:"uti", also:["micro"], alsoG:{micro:"syn"}, name:"Urinary tract infection",
     note:"**Lower** (cystitis — dysuria, frequency, urgency) or **upper** (pyelonephritis — fever, flank pain, WBC casts). E coli is the leading cause, S saprophyticus 2nd (young sexually active women), Klebsiella 3rd. ⊕ Leukocyte esterase = WBCs; ⊕ nitrite = gram ⊝ bacteria (FA).",
     lines:[["first","Cystitis","{{tmp|TMP-SMX}} or {{nitrofurantoin|nitrofurantoin}}"],["first","Pyelonephritis","Antibiotics"],["note","Pregnancy","{{nitrofurantoin|Nitrofurantoin}} (B&B)"]],
     src:"FA · B&B"},
    { id: "cystitis", parent:"utiall", rel:"type", also:["micro"], alsoG:{micro:"syn"}, g: "uti", name: "Acute cystitis",
      lines: [
        ["first", "Antibiotics", "{{tmp|TMP-SMX}}, {{nitrofurantoin|nitrofurantoin}} (FA)"],
        ["note", "Pregnancy", "{{nitrofurantoin|Nitrofurantoin}} (B&B)"],
        ["note", "Fluoroquinolones", "Not first line — saved for when other options can't be used (FDA safety warnings) !out"]
      ], src: "FA · B&B" },
    { id: "pyelo", parent:"utiall", rel:"type", also:["micro"], alsoG:{micro:"syn"}, g: "uti", name: "Acute pyelonephritis", note: "Fever, flank pain, WBC casts; E. coli most common.",
      lines: [["first", "Treat", "Antibiotics"]],
      src: "FA" },
    {id:"incont", g:"uti", name:"Urinary incontinence",
     note:"Three mechanisms (FA): **stress** — outlet incompetence, leaks with ↑ abdominal pressure (sneezing, lifting); **urgency** — detrusor overactivity, a sudden urge to void; **overflow** — incomplete emptying (detrusor underactivity or outlet obstruction) with a large postvoid residual. Mixed incontinence has features of stress and urgency.",
     lines:[["first","Stress","Pelvic floor (Kegel) exercises, weight loss, pessaries"],["first","Urgency","Kegel exercises, bladder training → {{oab|antimuscarinics or mirabegron}}"],["first","Overflow","Catheterization; relieve the obstruction"]],
     src:"FA"},
    { id: "stressinc", parent:"incont", rel:"type", g: "uti", name: "Stress incontinence",
      lines: [["first", "Treat", "Pelvic floor (Kegel) exercises, weight loss, pessaries"]],
      src: "FA" },
    { id: "urgeinc", parent:"incont", rel:"type", also:["auto"], alsoG:{auto:"ans"}, g: "uti", name: "Urgency incontinence (overactive bladder)",
      lines: [
        ["first", "First", "Kegel exercises, bladder training (timed voiding)"],
        ["next", "Drugs", "{{oab|Antimuscarinics}} (oxybutynin), mirabegron (β3 agonist)"]
      ], src: "FA" },
    { id: "overflow", parent:"incont", rel:"type", g: "uti", name: "Overflow incontinence",
      lines: [["first", "Treat", "Catheterization; relieve the obstruction (e.g., {{alpha1block|α-blockers}} for [[bph|BPH]])"]],
      src: "FA" },

    /* Tumors */
    { id: "rcc", g: "tumor", name: "Renal cell carcinoma",
      lines: [
        ["definitive", "Localized", "Surgery or ablation"],
        ["next", "Metastatic", "Immunotherapy (e.g., ipilimumab; IL-2 = aldesleukin) or targeted therapy — rarely curative"],
        ["avoid", "Resistant to", "Chemotherapy and radiation"]
      ], tip: "Aldesleukin (IL-2) side effects: hypotension, fever, chills (B&B)", src: "FA · B&B" },
    { id: "urothelial", g: "tumor", name: "Urothelial (transitional cell) carcinoma",
      lines: [
        ["definitive", "Treat", "Surgical resection, radiation"],
        ["next", "Chemotherapy", "Platinum-based: cisplatin, carboplatin"]
      ], src: "B&B" },
    { id: "oncocytoma", g: "tumor", name: "Renal oncocytoma",
      lines: [["definitive", "Treat", "Usually resected to rule out renal cell carcinoma"]],
      src: "FA" }
  ],

  /* ───────────────────────── FLASHCARDS ───────────────────────── */
  flash: [
    ["rn1", "f", "p", "Mannitol mechanism?", "Filtered but **not reabsorbed** → ↑ tubular osmolality → water excreted; ↑ serum osmolality → ↓ ICP and intraocular pressure", "d-mannitol"],
    ["rn2", "f", "p", "When is mannitol contraindicated?", "**Heart failure** (pulmonary edema) and **anuria**", "d-mannitol"],
    ["rn3", "f", "p", "Uses of mannitol?", "**Raised ICP**, **raised intraocular pressure**, drug overdose", "d-mannitol"],
    ["rn4", "f", "p", "Acetazolamide mechanism?", "**Carbonic anhydrase** inhibitor in the PCT → NaHCO₃ diuresis, ↓ body HCO₃⁻, alkaline urine", "d-acetazolamide"],
    ["rn5", "f", "p", "Four uses of acetazolamide?", "**Glaucoma**, **altitude sickness**, **idiopathic intracranial hypertension**, metabolic alkalosis", "d-acetazolamide"],
    ["rn6", "f", "p", "Acid–base effect of acetazolamide?", "Non-anion-gap **metabolic acidosis** (proximal RTA) — 'Acid'azolamide", "d-acetazolamide"],
    ["rn7", "c", "p", "Why does acetazolamide help altitude sickness?", "Hypoxia → hyperventilation → **respiratory alkalosis**; acetazolamide's metabolic acidosis offsets it", "d-acetazolamide"],
    ["rn8", "f", "p", "Stone type promoted by acetazolamide?", "**Calcium phosphate** (alkaline urine, less citrate)", "d-acetazolamide"],
    ["rn9", "f", "p", "Which diuretic classes cause metabolic acidosis?", "**Carbonic anhydrase inhibitors** and **K⁺-sparing** diuretics", "c-diurlytes"],
    ["rn10", "f", "p", "Loops vs thiazides — effect on blood calcium?", "Loops **↓** (hypocalcemia); thiazides **↑** (hypercalcemia)", "c-diurlytes"],
    ["rn11", "c", "p", "How do loops and thiazides cause contraction alkalosis?", "Volume loss → ↑ angiotensin II → ↑ **Na⁺/H⁺ exchange** in the PCT → more HCO₃⁻ kept; K⁺ loss also shifts H⁺ into cells", "c-diurlytes"],
    ["rn12", "c", "p", "What is 'paradoxical aciduria'?", "In hypokalemia the collecting tubule swaps **H⁺ (instead of K⁺)** for Na⁺ → acidic urine despite alkalosis", "c-diurlytes"],
    ["rn13", "f", "p", "Diuretic for Liddle syndrome?", "**Amiloride** (blocks ENaC)", "x-liddle"],
    ["rn14", "c", "p", "Why do thiazides help nephrogenic DI?", "Mild volume loss → ↑ proximal Na⁺/water reabsorption → **less water reaches the collecting duct** (paradoxical antidiuresis)", "x-ndi"],
    ["rn15", "f", "p", "Sulfa drug mnemonic?", "**Scary Sulfa Pharm FACTS**: sulfonamide antibiotics, sulfasalazine, probenecid, furosemide, acetazolamide, celecoxib, thiazides, sulfonylureas", "l-sulfa"],
    ["rn16", "f", "p", "Uses of desmopressin?", "**Central DI**, von Willebrand disease, hemophilia A, sleep enuresis", "d-desmopressin"],
    ["rn17", "f", "p", "ADH antagonists for SIADH?", "**Conivaptan, tolvaptan** (V2 blockers), **demeclocycline**", "d-adhant"],
    ["rn18", "f", "p", "What kind of drug is demeclocycline?", "A **tetracycline** that interferes with ADH signaling (causes nephrogenic DI)", "d-adhant"],
    ["rn19", "f", "p", "How do potassium binders work?", "Bind **K⁺ in the colon** in exchange for Na⁺/Ca²⁺ → K⁺ lost in stool (patiromer, SPS, zirconium cyclosilicate)", "d-kbinders"],
    ["rn20", "f", "p", "Sevelamer — use and adverse effects?", "**Hyperphosphatemia in CKD**; hypophosphatemia, GI upset", "d-phosbinders"],
    ["rn21", "f", "p", "Cinacalcet mechanism and adverse effect?", "Sensitizes the **calcium-sensing receptor** → ↓ PTH; causes **hypocalcemia**", "d-cinacalcet"],
    ["rn22", "f", "p", "Epoetin alfa adverse effects?", "**Hypertension**, **thromboembolic events**", "d-epo"],
    ["rn23", "c", "p", "Why are ACE inhibitors renoprotective?", "They dilate the **efferent arteriole** → ↓ intraglomerular pressure → slower damage (e.g., diabetic nephropathy)", "x-diabneph"],
    ["rn24", "c", "p", "How do NSAIDs cause acute kidney injury?", "They block **prostaglandins that dilate the afferent arteriole** → ↓ GFR, especially in low-flow states", "l-lowgfr"],
    ["rn25", "f", "p", "Drugs causing Fanconi syndrome?", "**Cisplatin, ifosfamide, tenofovir**, expired tetracyclines (also lead)", "l-fanconi"],
    ["rn26", "f", "p", "How is cisplatin nephrotoxicity prevented?", "**Amifostine** (free radical scavenger)", "l-fanconi"],
    ["rn27", "f", "p", "Hemorrhagic cystitis — causes and prevention?", "**Cyclophosphamide, ifosfamide** → prevent with **mesna**", "l-hemcyst"],
    ["rn28", "f", "p", "Drugs causing acute interstitial nephritis?", "**5 P's**: diuretics (Pee), NSAIDs (Pain-free), Penicillins/cephalosporins, PPIs, rifamPin (+ sulfa)", "l-ain"],
    ["rn29", "f", "p", "FA's four classic nephrotoxic drugs?", "**Cisplatin, aminoglycosides, amphotericin B, vancomycin**", "l-nephrotox"],
    ["rn30", "f", "p", "Drugs that cause nephrogenic DI?", "**Lithium, demeclocycline** (amphotericin B)", "l-ndi"],
    ["rn31", "f", "p", "Drugs that cause SIADH?", "**Carbamazepine, cyclophosphamide, SSRIs** — Can't Concentrate Serum Sodium", "l-siadhdrugs"],
    ["rn32", "f", "p", "Drugs that cause type 4 RTA?", "**ACEi, ARBs, NSAIDs, heparin, cyclosporine, K⁺-sparing diuretics, TMP-SMX**", "l-rtadrugs"],
    ["rn33", "f", "p", "Drug that classically causes type 1 RTA?", "**Amphotericin B**", "l-rtadrugs"],
    ["rn34", "f", "p", "Drugs that shift K⁺ out of cells?", "**β-blockers, digoxin, succinylcholine**", "l-hik"],
    ["rn35", "f", "p", "Drugs that shift K⁺ into cells?", "**Insulin** and **β2-agonists**", "l-lok"],
    ["rn36", "f", "p", "Drug causes of membranous nephropathy?", "**NSAIDs, penicillamine, gold**", "l-membranous"],
    ["rn37", "f", "p", "Causes of renal papillary necrosis?", "**SAAD papa**: Sickle cell, Analgesics, Acute pyelonephritis, Diabetes", "l-papnec"],
    ["rn38", "f", "p", "Overdoses removed by dialysis?", "**Salicylates, lithium**, methanol/ethylene glycol, isopropyl alcohol, Mg laxatives", "l-dialyzable"],

    ["rn39", "f", "t", "Which nephrotic syndrome responds well to steroids?", "**Minimal change disease**", "x-mcd"],
    ["rn40", "f", "t", "Nephrotic syndromes with a poor steroid response?", "**FSGS, membranous nephropathy, MPGN**", "x-nephrotic2"],
    ["rn41", "f", "t", "Drug class for diabetic nephropathy?", "**ACE inhibitors / ARBs**", "x-diabneph"],
    ["rn42", "f", "t", "Treatment of poststreptococcal GN?", "**Supportive** — it resolves on its own", "x-psgn"],
    ["rn43", "f", "t", "Treatment of acute interstitial nephritis?", "**Stop the offending drug**", "x-ainx"],
    ["rn44", "f", "t", "ATN — electrolyte danger in each phase?", "Oliguric: **hyperkalemia**, acidosis, uremia. Polyuric recovery: **hypokalemia**", "x-atn"],
    ["rn45", "f", "t", "Rhabdomyolysis treatment?", "**Aggressive IV isotonic saline**; correct electrolytes; dialysis if needed", "x-rhabdo"],
    ["rn46", "f", "t", "Indications for dialysis?", "**AEIOU**: Acidemia, Electrolytes (↑K⁺), Intoxication, Overload, Uremic symptoms", "x-dialysis"],
    ["rn47", "f", "t", "Anemia of CKD — treatment?", "**Epoetin alfa**", "x-ckdx"],
    ["rn48", "f", "t", "High phosphate in CKD — treatment?", "**Phosphate binders**: sevelamer, calcium carbonate/acetate, lanthanum", "x-ckdx"],
    ["rn49", "f", "t", "2° hyperparathyroidism in a dialysis patient — drug?", "**Cinacalcet**", "x-ckdx"],
    ["rn50", "f", "t", "Consequences of renal failure mnemonic?", "**MAD HUNGER**: Metabolic Acidosis, Dyslipidemia, High K⁺, Uremia, Na⁺/H₂O retention, Growth retardation, EPO deficiency, Renal osteodystrophy", "x-ckdx"],
    ["rn51", "f", "t", "ADPKD with hypertension — drug?", "**ACE inhibitor or ARB**", "x-adpkd"],
    ["rn52", "f", "t", "First-line treatment for SIADH?", "**Fluid restriction**", "x-siadh"],
    ["rn53", "f", "t", "Risk of correcting hyponatremia too fast?", "**Osmotic demyelination** (> ~10 mEq/L in 24 h)", "x-hypona"],
    ["rn54", "f", "t", "Central DI treatment?", "**Desmopressin**", "x-cdi"],
    ["rn55", "f", "t", "Nephrogenic DI treatment?", "Treat the cause; low-solute diet, **HCTZ, amiloride, indomethacin**", "x-ndi"],
    ["rn56", "c", "t", "How do water restriction and desmopressin separate polydipsia, central DI and nephrogenic DI?", "Water restriction: **polydipsia** urine concentrates, DI doesn't. Desmopressin: **central** DI concentrates, **nephrogenic** barely changes", "c-waterdis"],
    ["rn57", "f", "t", "Hypernatremia treatment?", "**Free water** — by mouth, or IV D5W", "x-hyperna"],
    ["rn58", "f", "t", "Hyperkalemia — first drug to protect the heart?", "**IV calcium gluconate** !out", "x-hyperk"],
    ["rn59", "f", "t", "Hypokalemia that won't correct — what's missing?", "**Magnesium** — replace Mg²⁺ first", "x-hypok"],
    ["rn60", "f", "t", "Treatment of RTA types 1 and 2?", "**Sodium bicarbonate**", "c-rta"],
    ["rn61", "f", "t", "Treatment of RTA type 4?", "**Fludrocortisone**", "x-rta4"],
    ["rn62", "f", "t", "Metabolic alkalosis from vomiting — treatment?", "**IV normal saline** (saline-responsive)", "x-metalk"],
    ["rn63", "f", "t", "Methanol or ethylene glycol poisoning — antidote?", "**Fomepizole** (> ethanol); dialysis if severe", "x-toxalc"],
    ["rn64", "f", "t", "Treatment of apparent mineralocorticoid excess?", "**K⁺-sparing diuretics** or corticosteroids", "x-same"],
    ["rn65", "f", "t", "Prevention of calcium stones?", "**Thiazides**, citrate, low-sodium diet, fluids", "x-castone"],
    ["rn66", "f", "t", "Struvite stone treatment?", "**Treat the infection + surgical removal**", "x-struvite"],
    ["rn67", "f", "t", "Uric acid stone treatment?", "Hydration, **alkalinize urine** (K⁺ citrate/bicarbonate), **allopurinol**", "x-uricstone"],
    ["rn68", "f", "t", "Cystine stone treatment?", "Hydration, **alkalinize urine**, low sodium; **tiopronin/penicillamine** if refractory", "x-cystine"],
    ["rn69", "f", "t", "Antibiotics for acute cystitis?", "**TMP-SMX, nitrofurantoin** (fluoroquinolones); in pregnancy: nitrofurantoin", "x-cystitis"],
    ["rn70", "f", "t", "Drugs for urgency incontinence?", "**Oxybutynin** (antimuscarinic), **mirabegron** (β3 agonist)", "x-urgeinc"],
    ["rn71", "f", "t", "Overflow incontinence from BPH — treatment?", "**Catheterize**; relieve obstruction with **α-blockers**", "x-overflow"],
    ["rn72", "f", "t", "Renal cell carcinoma treatment?", "Localized: **surgery/ablation**. Metastatic: immunotherapy (ipilimumab, IL-2) or targeted therapy. **Resists chemo and radiation**", "x-rcc"],
    ["rn73", "f", "t", "Chemotherapy class for urothelial carcinoma?", "**Platinum-based** (cisplatin, carboplatin)", "x-urothelial"]
  ]
};
