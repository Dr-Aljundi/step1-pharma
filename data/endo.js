/* Endocrine system — Step 1 Pharm app data
   Sources: First Aid 2024 (FA) endocrine physiology/pathology/pharmacology (+ FA immunology glucocorticoids,
   FA GI octreotide, FA neuro prolactinoma & dopamine agonists, FA drug reactions), Boards & Beyond Endocrine slides (B&B),
   Pathoma ch. 15. The deck's reproductive-hormone section is kept for the Reproductive system.
   Markup: **bold**, {{cardId|label}}, [[diseaseId|label]], trailing " !out" = outside source. */
var SYS = window.SYS = window.SYS || {};
SYS.endo = {
  id: "endo",

  /* ───────────────────────── PHARMACOLOGY: DRUG CARDS ───────────────────────── */
  groups: [
    { id: "dm", name: "Diabetes drugs", order: ["insulin", "metformin", "sulfonylureas", "meglitinides", "tzd", "glp1", "dpp4", "sglt2", "agi", "pramlintide", "glucagon"] },
    { id: "thy", name: "Thyroid drugs", order: ["levothyroxine", "thionamides", "iodide", "rai"] },
    { id: "pit", name: "Pituitary & ADH drugs", order: ["dopag", "octreotide", "gh", "oxytocin", "desmopressin", "adhant"] },
    { id: "adr", name: "Adrenal & steroid drugs", order: ["ics", "fludrocortisone", "ksparing", "steroidinh"] },
    { id: "ca", name: "Parathyroid & CKD mineral drugs", order: ["cinacalcet", "phosbinders", "kbinders", "vitd"] }
  ],

  cards: [
    /* ── Diabetes ── */
    {
      id: "insulin", g: "dm", title: "Insulin",
      members: [["Rapid acting (no lag)", "Lispro, aspart, glulisine"], ["Short acting", "Regular"], ["Intermediate acting", "NPH"], ["Long acting", "Detemir, glargine"], ["Very long acting", "Degludec"]],
      moa: [
        "Binds the **insulin receptor** (tyrosine kinase activity)",
        "Liver: ↑ glucose storage as glycogen · Muscle: ↑ glycogen and protein synthesis · Fat: ↑ TG storage",
        "Cell membrane: ↑ **K⁺ uptake** into cells"
      ],
      use: [
        "**Type 1 DM** — always; type 2 DM in advanced disease; gestational DM if diet and exercise fail",
        "**Regular insulin** — the only insulin given **IV** (B&B): **DKA**, HHS, **hyperkalemia (with glucose)**, stress hyperglycemia (sliding scale)",
        "Rapid acting before meals; NPH, glargine, detemir as background (basal) insulin (B&B)"
      ],
      ae: [
        "**Hypoglycemia** — the main adverse effect: tremor, palpitations, sweating, anxiety → seizures, coma (B&B)",
        "**Weight gain**",
        "Lipodystrophy at injection sites; hypersensitivity reactions (rare)"
      ],
      drugs: [
        "Rapid-acting analogs have modified amino acids → fewer hexamers → faster absorption; NPH = regular insulin + neutral protamine → slower absorption (B&B)",
        "Glargine precipitates at body pH → slow, steady release; detemir has a fatty-acid side chain that binds albumin (B&B)",
        "Generally safe with any comorbidity, including renal and heart failure (B&B)"
      ],
      tips: ["Rapid acting = no **LAG**: **L**ispro, **A**spart, **G**lulisine (FA)"],
      src: "FA · B&B"
    },
    {
      id: "metformin", g: "dm", title: "Metformin (biguanide)",
      members: [["Biguanide", "Metformin (oral)"]],
      moa: [
        "Inhibits mitochondrial **glycerol-3-phosphate dehydrogenase** → ↓ hepatic **gluconeogenesis** and ↓ glucagon action",
        "↑ glycolysis and peripheral glucose uptake → ↑ **insulin sensitivity**"
      ],
      use: ["**1st-line drug for type 2 DM**", "Doesn't depend on β cells — still works in advanced disease (B&B)"],
      ae: [
        "**GI upset** (most common); metallic taste (B&B)",
        "**Lactic acidosis** — rare but life-threatening",
        "**Vitamin B12 deficiency**",
        "Weight loss (often desired); rarely causes hypoglycemia (B&B)"
      ],
      avoid: [
        "**Renal insufficiency** (lactic acidosis); also liver disease or alcohol overuse, acute heart failure, hypoxia, serious acute illness (B&B)",
        "Hold during acute illness and for **IV contrast** studies (B&B)"
      ],
      src: "FA · B&B"
    },
    {
      id: "sulfonylureas", g: "dm", title: "Sulfonylureas",
      members: [["1st generation", "Chlorpropamide, tolbutamide"], ["2nd generation", "Glipizide, glyburide"], ["3rd generation (B&B)", "Glimepiride"]],
      moa: ["Close **ATP-sensitive K⁺ channels** in pancreatic β cells → depolarization → Ca²⁺ influx → **insulin release** (insulin secretagogues)"],
      use: ["Type 2 DM — they release the patient's own insulin, so β cells must still work"],
      ae: [
        "**Hypoglycemia** — the most common adverse effect (↑ risk in renal insufficiency, with exercise or skipped meals)",
        "**Weight gain**",
        "1st generation only: **disulfiram-like reaction** with alcohol (rarely used)",
        "Chlorpropamide: hyponatremia (↑ ADH activity) (B&B)"
      ],
      tips: ["Disul**fi**ram-like reaction with **fi**rst-generation sulfonylureas (FA)"],
      src: "FA · B&B"
    },
    {
      id: "meglitinides", g: "dm", title: "Meglitinides (glinides)",
      members: [["Drugs", "Repaglinide, nateglinide"]],
      moa: ["Same as sulfonylureas: close β-cell **K⁺ channels** → insulin release (different, sulfur-free structure)"],
      use: ["Type 2 DM — short acting, taken **before meals** (B&B)", "No sulfur → usable with a sulfa allergy (B&B)"],
      ae: ["**Hypoglycemia** (↑ risk in renal insufficiency), weight gain"],
      src: "FA · B&B"
    },
    {
      id: "tzd", g: "dm", title: "Thiazolidinediones (glitazones)",
      members: [["TZDs", "Pioglitazone, rosiglitazone"]],
      moa: [
        "Activate **PPAR-γ** (a nuclear receptor, paired with RXR) → ↑ **insulin sensitivity** and ↑ **adiponectin** → regulates glucose metabolism and fatty acid storage",
        "↑ GLUT-4 transcription (B&B)"
      ],
      use: ["Type 2 DM — onset is delayed by several weeks"],
      ae: [
        "**Weight gain**, **edema** (renal Na⁺ retention) → **heart failure**",
        "↑ risk of **fractures**",
        "Hepatotoxicity — troglitazone was withdrawn for liver failure (B&B)"
      ],
      avoid: ["**Advanced heart failure** — fluid retention (B&B)"],
      tips: ["Glitazones act on PPAR-**γ**; fibrates act on PPAR-**α** (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "glp1", g: "dm", title: "GLP-1 analogs",
      members: [["Injectable (SQ)", "Exenatide, liraglutide, semaglutide"]],
      moa: ["Act like the gut incretin **GLP-1**: ↑ **glucose-dependent** insulin release, ↓ glucagon release, ↓ gastric emptying, ↑ satiety"],
      use: ["Type 2 DM — weight loss often desired"],
      ae: ["**Nausea, vomiting**, diarrhea", "**Pancreatitis**", "Weight loss; ↑ satiety"],
      avoid: ["Personal or family history of medullary thyroid carcinoma or MEN 2 (FDA boxed warning) !out"],
      src: "FA · B&B"
    },
    {
      id: "dpp4", g: "dm", title: "DPP-4 inhibitors (gliptins)",
      members: [["Oral", "Linagliptin, saxagliptin, sitagliptin"]],
      moa: ["Inhibit **DPP-4**, the enzyme that inactivates GLP-1 → ↓ glucagon release, ↓ gastric emptying, ↑ glucose-dependent insulin release"],
      use: ["Type 2 DM — oral, once daily (B&B)"],
      ae: ["**Respiratory and urinary infections**", "**Weight neutral**; ↑ satiety"],
      src: "FA · B&B"
    },
    {
      id: "sglt2", g: "dm", title: "SGLT2 inhibitors (gliflozins)", also: ["cardio"], alsoG: { cardio: "hfdrugs" },
      members: [["Oral", "Canagliflozin, dapagliflozin, empagliflozin"]],
      moa: ["Block **SGLT2** in the **proximal convoluted tubule** (it reabsorbs ~90% of filtered glucose — B&B) → glucose lost in urine; mild osmotic diuresis"],
      use: ["Type 2 DM", "**Heart failure**: improve symptoms and mortality in select patients (FA cardio)"],
      ae: [
        "**Glucosuria → UTIs, vulvovaginal candidiasis**",
        "Dehydration → **orthostatic hypotension**",
        "Weight loss",
        "Euglycemic DKA !out"
      ],
      avoid: ["**Renal insufficiency** — efficacy falls as GFR falls"],
      tips: ["Glucose **flows in** urine — glif**lozin** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "agi", g: "dm", title: "α-glucosidase inhibitors",
      members: [["Oral", "Acarbose, miglitol"]],
      moa: ["Inhibit intestinal **brush-border α-glucosidases** → delayed carbohydrate hydrolysis and glucose absorption → ↓ **postprandial** hyperglycemia"],
      use: ["Type 2 DM — taken **before meals** (B&B)"],
      ae: ["**GI upset, bloating** — flatulence, diarrhea"],
      avoid: ["Renal insufficiency — not recommended"],
      src: "FA · B&B"
    },
    {
      id: "pramlintide", g: "dm", title: "Amylin analog (pramlintide)",
      members: [["Amylin analog", "Pramlintide"]],
      moa: ["Acts like **amylin** (co-secreted with insulin by β cells): ↓ glucagon release, ↓ gastric emptying, ↑ satiety"],
      use: ["Type 1 or type 2 DM — SQ with meals, **always alongside insulin** (B&B)"],
      ae: ["**Hypoglycemia** — lower the insulin dose (B&B); nausea"],
      tips: ["Amylin is the peptide that deposits as **amyloid** in type 2 diabetic islets (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "glucagon", also:["auto"], alsoG:{auto:"antidote"}, g: "dm", title: "Glucagon",
      members: [["Hormone (injectable)", "Glucagon"]],
      moa: [
        "Gs-coupled receptor → adenylyl cyclase → ↑ **cAMP** → liver glycogenolysis and gluconeogenesis",
        "In the heart it raises cAMP at a **different site from β receptors** → works when β receptors are blocked (B&B)"
      ],
      use: [
        "**Severe hypoglycemia**: IV dextrose first; **IM glucagon** when IV access isn't available (B&B, FA)",
        "**β-blocker overdose** — drug of choice (B&B)"
      ],
      src: "FA · B&B"
    },

    /* ── Thyroid ── */
    {
      id: "levothyroxine", g: "thy", title: "Levothyroxine, liothyronine",
      members: [["Synthetic T4", "Levothyroxine"], ["Synthetic T3", "Liothyronine"]],
      moa: ["Thyroid hormone replacement — **T4** (levothyroxine) or **T3** (liothyronine)"],
      use: [
        "**Hypothyroidism**, myxedema; hypopituitarism (replacement)",
        "Levothyroxine is preferred; titrate until **TSH** is normal (B&B)"
      ],
      ae: [
        "Too much → hyperthyroid: **tachycardia, heat intolerance, tremors, arrhythmias**",
        "Liothyronine is absorbed fast → hyperthyroid symptoms more likely (B&B)"
      ],
      avoid: ["Separate from **{{antacids|antacids}}, bile acid resins, ferrous sulfate** (↓ absorption)"],
      drugs: ["May be misused for weight loss — tell exogenous from endogenous hyperthyroidism with TSH-receptor antibodies, radioactive iodine uptake and thyroid blood flow on ultrasound"],
      tips: ["**Levo** = 4 letters → T**4**; **lio** = 3 letters → T**3** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "thionamides", g: "thy", title: "Thionamides (PTU, methimazole)",
      members: [["Thionamides", "Propylthiouracil (PTU), methimazole"]],
      moa: [
        "Block **thyroid peroxidase** → no oxidation of iodide, organification or coupling (MIT/DIT) → ↓ hormone synthesis",
        "**PTU** also blocks **5′-deiodinase** → ↓ peripheral T4 → T3 conversion"
      ],
      use: [
        "**Hyperthyroidism** — controls symptoms, often before definitive therapy (B&B)",
        "**Pregnancy**: **PTU in the 1st trimester** (methimazole is teratogenic); **methimazole in the 2nd and 3rd** (PTU hepatotoxicity)",
        "**Thyroid storm**: PTU"
      ],
      ae: [
        "**Skin rash** (common), **agranulocytosis** (rare — fever or infection soon after starting; improves when stopped), aplastic anemia, **hepatotoxicity**",
        "PTU: **ANCA-positive vasculitis**",
        "Methimazole: possible teratogen — **aplasia cutis**"
      ],
      avoid: ["Not a treatment for Graves ophthalmopathy (that gets glucocorticoids)"],
      tips: ["**P**TU in the **P**rimary (first) trimester; **P**TU blocks **P**eripheral conversion (FA)"],
      src: "FA · B&B"
    },
    {
      id: "iodide", g: "thy", title: "Iodide (potassium iodide, Lugol iodine)",
      members: [["Stable iodide", "Potassium iodide (SSKI), Lugol iodine"]],
      moa: ["A large iodide load inhibits **organification** → ↓ T4 synthesis — the **Wolff-Chaikoff effect**"],
      use: [
        "**Thyroid storm** (one of the 4 P's)",
        "Protects the thyroid during radioactive MIBG scans — the gland takes up stable iodide instead (B&B)"
      ],
      ae: [
        "Iodine excess → **hypothyroidism** when the gland fails to 'escape' (pre-existing thyroid disease) (B&B)",
        "Iodine load → **hyperthyroidism** (Jod-Basedow) with iodine deficiency or toxic nodules — iodide expectorants, CT contrast, amiodarone (B&B, FA)"
      ],
      src: "FA · B&B"
    },
    {
      id: "rai", g: "thy", title: "Radioactive iodine (I-131)",
      members: [["Radioisotope", "Iodine-131 (oral)"]],
      moa: [
        "Concentrated by the thyroid like normal iodide → **β-emission** destroys thyroid tissue over weeks",
        "Small dose → uptake scan (hot vs cold nodules); large dose → ablation"
      ],
      use: [
        "**Graves disease**, toxic adenoma, toxic multinodular goiter (definitive therapy)",
        "**Papillary and follicular cancer** — ablates remaining tissue or metastases after thyroidectomy"
      ],
      ae: ["**Hypothyroidism** after ablation (Pathoma)"],
      avoid: ["**Pregnancy and breastfeeding**"],
      src: "B&B · Pathoma"
    },

    /* ── Pituitary & ADH ── */
    {
      id: "dopag", g: "pit", title: "Dopamine agonists (cabergoline, bromocriptine)", 
      members: [["D2 agonists", "Cabergoline, bromocriptine (ergot)"]],
      moa: ["Stimulate **D2 receptors** on lactotrophs → ↓ **prolactin** release (dopamine is the main brake on prolactin)"],
      use: [
        "**Prolactinoma** — first line; shrinks the tumor",
        "**Acromegaly** (cabergoline) if surgery doesn't cure",
        "**Parkinson disease** — bromocriptine is now rarely used (toxicity) (FA neuro)"
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "octreotide", g: "pit", title: "Somatostatin analogs (octreotide)", also:["gi"], alsoG:{gi:"liver"},
      members: [["Long-acting somatostatin analog", "Octreotide"]],
      moa: ["Acts like **somatostatin**: suppresses GH and many GI hormones; inhibits splanchnic vasodilatory hormones (↓ splanchnic blood flow)"],
      use: [
        "**Acromegaly**",
        "**Carcinoid syndrome**, **VIPoma**, gastrinoma, **glucagonoma**",
        "**Acute variceal bleeding**"
      ],
      ae: ["Nausea, cramps, **steatorrhea**", "↑ **gallstones** — inhibits CCK"],
      src: "FA · B&B"
    },
    {
      id: "gh", g: "pit", title: "Growth hormone (somatropin)",
      members: [["Recombinant GH", "Somatropin"]],
      moa: ["Replaces GH → JAK2 signaling → the liver makes **IGF-1**, which mediates growth (B&B)"],
      use: ["**GH deficiency**, **Turner syndrome**", "Hypopituitarism (part of replacement)", "Monitor with serum **IGF-1** (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "oxytocin", g: "pit", title: "Oxytocin", also: ["repro"], alsoG: { repro: "preg" },
      members: [["Synthetic oxytocin", "Oxytocin (Pitocin)"]],
      moa: ["Stimulates **uterine contraction** (receptors increase near term) and milk let-down (B&B)"],
      use: ["**Induction of labor**", "**Control of uterine (postpartum) hemorrhage**"],
      ae: ["Hyponatremia — FA lists oxytocin among the exogenous hormones that cause SIADH"],
      src: "FA · B&B"
    },

    /* ── Adrenal ── */
    {
      id: "fludrocortisone", g: "adr", title: "Fludrocortisone",
      members: [["Mineralocorticoid", "Fludrocortisone"]],
      moa: ["Synthetic **aldosterone** analog, with some glucocorticoid effect"],
      use: ["Mineralocorticoid replacement in **primary adrenal insufficiency**", "Salt-wasting CAH, with glucocorticoids (B&B)"],
      ae: ["Like glucocorticoids, plus **edema**, worsened **heart failure**, hyperpigmentation"],
      tips: ["**Fluid**rocortisone retains **fluid** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "steroidinh", g: "adr", title: "Adrenal enzyme inhibitors (ketoconazole, metyrapone)",
      members: [["Azole antifungal", "Ketoconazole"], ["11β-hydroxylase inhibitor", "Metyrapone"]],
      moa: [
        "**Ketoconazole**: blocks **cholesterol desmolase** (first step), 17α-hydroxylase and **17,20-lyase** → ↓ cortisol and androgens (B&B, FA)",
        "**Metyrapone**: blocks **11β-hydroxylase** → ↓ cortisol (FA)"
      ],
      use: ["**Cushing syndrome** when surgery isn't an option (Pathoma, B&B)"],
      ae: ["Ketoconazole: **gynecomastia** (↓ androgens)"],
      drugs: ["Metyrapone stimulation test: no ACTH rise points to secondary or tertiary adrenal insufficiency (Pathoma)"],
      src: "B&B · FA · Pathoma"
    }
  ],

  /* ───────────────────────── PHARMACOLOGY: CROSS-SYSTEM LISTS ───────────────────────── */
  lists: [
    { id: "steroidsyn", title: "Drugs that block steroid synthesis", also: ["repro"], items: [
        "Ketoconazole — cholesterol desmolase, 17α-hydroxylase, 17,20-lyase → ↓ cortisol and androgens (Cushing; gynecomastia)",
        "Spironolactone, abiraterone — 17,20-lyase → ↓ androgens",
        "Metyrapone — 11β-hydroxylase → ↓ cortisol",
        "Anastrozole, letrozole, exemestane — aromatase → ↓ estrogens",
        "Finasteride — 5α-reductase → ↓ DHT",
        "Licorice (glycyrrhetinic acid) — blocks cortisol → cortisone (11β-HSD) → cortisol acts like aldosterone"],
      src: "FA · B&B" },
    { id: "t4t3", title: "Drugs that block peripheral T4 → T3 conversion", items: ["PTU", "β-blockers (propranolol)", "Glucocorticoids", "Amiodarone (B&B)"],
      note: "All three of FA's agents are part of thyroid storm treatment. Methimazole does NOT block conversion.", src: "FA · B&B" },
    { id: "tbg", title: "Drugs that change TBG", items: ["↑ TBG: estrogen — OCPs, pregnancy → ↑ total T3/T4 (free hormone stays normal)", "↓ TBG: glucocorticoid (steroid) use; nephrotic syndrome; liver failure (B&B)"],
      note: "TBG binds most T3/T4; only free hormone acts — so TSH stays normal when TBG alone changes.", src: "FA · B&B" },
    { id: "hypoglyc", title: "Diabetes drugs that cause hypoglycemia", items: ["Insulin", "Sulfonylureas", "Meglitinides", "Pramlintide (given with insulin)"],
      note: "Metformin rarely causes hypoglycemia (B&B). GLP-1 analogs and DPP-4 inhibitors release insulin only when glucose is high (glucose-dependent).", src: "FA · B&B" },
    { id: "dmweight", title: "Diabetes drugs and weight", items: ["Weight gain: insulin, sulfonylureas, meglitinides, pioglitazone", "Weight loss: metformin, GLP-1 analogs, SGLT2 inhibitors", "Weight neutral: DPP-4 inhibitors"],
      note: "↑ satiety: GLP-1 analogs, DPP-4 inhibitors, pramlintide.", src: "FA" },
    { id: "dmrenal", title: "Diabetes drugs in renal insufficiency", items: ["Metformin — lactic acidosis (avoid with low GFR)", "Sulfonylureas, meglitinides — ↑ hypoglycemia", "SGLT2 inhibitors — less effective as GFR falls", "α-glucosidase inhibitors — not recommended"],
      note: "Insulin is generally safe with any comorbidity (B&B).", src: "FA · B&B" }
  ],

  /* ───────────────────────── PHARMACOLOGY: COMPARE TABLES & DIAGRAMS ───────────────────────── */
  compares: [
    {
      id: "t2steps", tx: true, g: "dm", type: "stairs", title: "Type 2 diabetes: step-up therapy", cap: "Step-up therapy (FA · B&B · Pathoma)",
      steps: ["Lifestyle — weight loss, diet, exercise", "Add metformin (1st-line drug)", "Add other oral or injectable drugs", "Insulin (β cells failing)"],
      note: "Current ADA guidance adds a GLP-1 analog or SGLT2 inhibitor early — regardless of A1c — when there's atherosclerotic disease, heart failure or CKD. !out",
      src: "FA · B&B · Pathoma"
    },
    {
      id: "dmdrugs", title: "Diabetes drugs at a glance",
      cols: ["", "Main action", "Hypoglycemia", "Weight", "Watch for"],
      rows: [
        ["Insulin", "Replaces insulin", "Yes", "Gain", "Hypoglycemia, lipodystrophy"],
        ["Metformin", "↓ Hepatic gluconeogenesis", "Rare (B&B)", "Loss", "GI upset, lactic acidosis, B12 deficiency; avoid in renal failure"],
        ["Sulfonylureas / meglitinides", "Close β-cell K⁺ channels → insulin release", "Yes", "Gain", "Disulfiram-like reaction (1st-gen sulfonylureas)"],
        ["Pioglitazone", "PPAR-γ → ↑ insulin sensitivity", "Low", "Gain", "Edema, HF, fractures; slow onset"],
        ["GLP-1 analogs", "Incretin: glucose-dependent insulin, ↓ glucagon, ↓ gastric emptying", "Low (glucose-dependent)", "Loss", "Nausea, vomiting, pancreatitis"],
        ["DPP-4 inhibitors", "Stop GLP-1 breakdown", "Low (glucose-dependent)", "Neutral", "Respiratory and urinary infections"],
        ["SGLT2 inhibitors", "Glucose lost in urine (PCT)", "Low", "Loss", "UTIs, yeast infections, orthostatic hypotension"],
        ["α-glucosidase inhibitors", "↓ Carbohydrate absorption", "Low", "—", "Bloating, flatulence"],
        ["Pramlintide", "Amylin: ↓ glucagon, ↓ gastric emptying", "Yes (with insulin)", "—", "Nausea; ↑ satiety"]
      ],
      note: "Low = rarely causes hypoglycemia on its own; added to insulin or a secretagogue, any of these can. !out",
      src: "FA · B&B"
    },
    {
      id: "insulins", title: "Insulin types (B&B timing)",
      cols: ["", "Examples", "Onset", "Peak", "Duration", "Typical use"],
      rows: [
        ["Rapid acting", "Lispro, aspart, glulisine", "15 min", "1 h", "2–4 h", "Before meals"],
        ["Short acting", "Regular", "30 min", "2–3 h", "3–6 h", "Sliding scale; the only IV insulin — DKA, HHS, hyperkalemia"],
        ["Intermediate", "NPH", "—", "4–8 h", "12–16 h", "Background insulin"],
        ["Long acting", "Glargine", "1–1.5 h", "No real peak", "11–24 h", "Once-daily background insulin"],
        ["Long acting", "Detemir", "1–2 h", "—", "> 12 h", "Background insulin, once or twice daily"],
        ["Very long acting", "Degludec (FA)", "—", "—", "—", "Background insulin"]
      ],
      src: "B&B · FA"
    },
    {
      id: "thionam", title: "PTU vs methimazole",
      cols: ["", "PTU", "Methimazole"],
      rows: [
        ["Blocks thyroid peroxidase", "Yes", "Yes"],
        ["Blocks peripheral T4 → T3 (5′-deiodinase)", "Yes", "No"],
        ["Pregnancy", "1st trimester", "2nd and 3rd trimesters"],
        ["Distinctive toxicity", "Hepatotoxicity; ANCA-positive vasculitis", "Teratogen (aplasia cutis)"],
        ["Shared toxicity", "Rash, agranulocytosis, aplastic anemia", "Rash, agranulocytosis, aplastic anemia"],
        ["Thyroid storm", "Preferred (one of the 4 P's)", "—"]
      ],
      src: "FA · B&B"
    },
    {
      id: "dkahhs", tx: true, g: "dm", dx:["dka", "hhs","dm"], title: "DKA vs HHS",
      cols: ["", "Diabetic ketoacidosis", "Hyperosmolar hyperglycemic state"],
      rows: [
        ["Typical patient", "Type 1; infection or missed insulin", "Older type 2 who can't drink enough"],
        ["Insulin", "Absent", "Present — enough to block ketosis"],
        ["Glucose", "High", "Very high (often > 600 mg/dL)"],
        ["Ketones / pH", "Ketones; anion gap metabolic acidosis", "No ketones; normal pH"],
        ["Osmolality", "↑", "> 320 mOsm/kg → lethargy, focal deficits, seizures"],
        ["Potassium", "Serum normal or ↑, total body ↓", "Serum normal or ↑, total body ↓"],
        ["Treatment", "IV fluids, IV insulin, K⁺ (add glucose as it falls)", "Same — IV fluids, IV insulin, K⁺"]
      ],
      src: "FA · B&B"
    },
    {
      id: "adrins", tx: true, g: "adr", dx: ["adrinsuff", "adrcrisis"], title: "Adrenal insufficiency: primary vs secondary/tertiary",
      cols: ["", "Primary (Addison)", "Secondary / tertiary"],
      rows: [
        ["Problem", "Adrenal gland (autoimmune, TB, metastases, Waterhouse-Friderichsen)", "Pituitary ACTH (2°) or hypothalamic CRH (3°) — most often stopping chronic steroids"],
        ["ACTH", "↑", "↓ or inappropriately normal"],
        ["Aldosterone", "↓ → hyperkalemia, hypotension, acidosis", "Preserved → no hyperkalemia"],
        ["Skin", "Hyperpigmentation (↑ MSH)", "No hyperpigmentation"],
        ["Treatment", "Glucocorticoid + mineralocorticoid (fludrocortisone)", "Glucocorticoid"]
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "cushingcmp", tx: true, g: "adr", dx: ["cushing"], title: "Cushing syndrome: cause and treatment",
      cols: ["", "ACTH", "High-dose dexamethasone", "Treatment"],
      rows: [
        ["Exogenous glucocorticoids (most common)", "↓", "—", "Taper the steroid if possible"],
        ["Pituitary adenoma (Cushing disease)", "↑", "Suppresses", "Transsphenoidal resection"],
        ["Ectopic ACTH (small cell lung cancer, carcinoid)", "↑↑", "No suppression", "Resect the source"],
        ["Adrenal adenoma, carcinoma, hyperplasia", "↓", "—", "Resect the adrenal lesion"]
      ],
      note: "When surgery isn't an option: ketoconazole or metyrapone.",
      src: "Pathoma · FA · B&B"
    },
    {
      id: "cah", tx: true, g: "adr", also: ["repro"], alsoG: {repro: "dsd"}, dx: ["cah"], title: "Congenital adrenal hyperplasia",
      cols: ["", "21-hydroxylase", "11β-hydroxylase", "17α-hydroxylase"],
      rows: [
        ["How common", "Most common (~90%)", "Less common", "Less common"],
        ["Blood pressure, K⁺", "↓ BP, ↑ K⁺ (salt wasting)", "↑ BP, ↓ K⁺ (11-deoxycorticosterone)", "↑ BP, ↓ K⁺"],
        ["Sex hormones", "↑ — virilization of XX", "↑ — virilization of XX", "↓ — XY atypical genitalia; XX no puberty"],
        ["Key lab", "↑ 17-hydroxyprogesterone, ↑ renin", "↓ renin", "↓ androstenedione"],
        ["Treatment", "Glucocorticoids + fludrocortisone", "Glucocorticoids", "Glucocorticoids + sex steroids"]
      ],
      tip: "Enzyme **starts with 1** → hypertension; enzyme **ends with 1** → virilization in females (FA)",
      src: "FA · Pathoma · B&B"
    },
    {
      id: "aldomimic", tx: true, g: "adr", dx: ["hyperaldo", "liddle", "same", "gra"], title: "Hyperaldosteronism and its mimics",
      cols: ["", "Aldosterone", "Renin", "Treatment"],
      rows: [
        ["Primary (adenoma or bilateral hyperplasia)", "↑", "↓", "Adenoma: adrenalectomy. Bilateral: spironolactone or eplerenone"],
        ["Secondary (renovascular, HF, cirrhosis)", "↑", "↑", "Treat the cause"],
        ["Glucocorticoid-remediable aldosteronism", "↑", "↓", "Dexamethasone"],
        ["Liddle syndrome (overactive ENaC)", "↓", "↓", "Amiloride or triamterene — spironolactone doesn't work"],
        ["Apparent mineralocorticoid excess / licorice", "↓", "↓", "K⁺-sparing diuretics or corticosteroids; stop licorice"]
      ],
      note: "All cause hypertension, hypokalemia and metabolic alkalosis.",
      src: "Pathoma · FA · B&B"
    },
    {
      id: "calcium", tx: true, g: "ca", dx:["hpt1", "hpt2", "hpt3", "hypopth", "fhh","hpt"], title: "Calcium & PTH disorders",
      cols: ["", "Ca²⁺", "PO₄³⁻", "PTH", "Treatment"],
      rows: [
        ["1° hyperparathyroidism", "↑", "↓", "↑", "Parathyroidectomy; cinacalcet if surgery fails"],
        ["2° hyperparathyroidism (CKD)", "↓", "↑", "↑", "Phosphate binders; cinacalcet on dialysis"],
        ["3° hyperparathyroidism", "↑", "—", "↑↑", "Often parathyroidectomy"],
        ["Hypoparathyroidism", "↓", "↑", "↓", "Calcium + calcitriol; recombinant PTH"],
        ["Pseudohypoparathyroidism 1A", "↓", "↑", "↑", "—"],
        ["Familial hypocalciuric hypercalcemia", "Mild ↑", "—", "Normal or ↑", "Usually none (low urinary Ca²⁺)"]
      ],
      tip: "Calcium and PTH moving the **same direction** = a parathyroid problem (B&B)",
      src: "FA · B&B · Pathoma"
    },
    {
      id: "men", tx: true, g: "net", dx: ["men2", "pheo", "zes", "insulinoma"], title: "MEN syndromes",
      cols: ["", "MEN 1", "MEN 2A", "MEN 2B"],
      rows: [
        ["Tumors", "Pituitary, parathyroid, pancreatic (gastrinoma, insulinoma, VIPoma, glucagonoma)", "Medullary thyroid carcinoma, pheochromocytoma, parathyroid hyperplasia", "Medullary thyroid carcinoma, pheochromocytoma, mucosal neuromas"],
        ["Gene", "MEN1 (menin, tumor suppressor)", "RET (proto-oncogene)", "RET"],
        ["Other", "Angiofibromas, collagenomas, meningiomas", "No physical findings", "Marfanoid habitus"],
        ["Key treatment", "—", "Prophylactic thyroidectomy", "Prophylactic thyroidectomy"]
      ],
      tip: "MEN 1 = **3 P's**; MEN 2A = **2 P's, 1 M**; MEN 2B = **1 P, 2 M's** (FA)",
      src: "FA · B&B · Pathoma"
    },
{id:"dkaalgo", type:"algo", tx:true, g:"dm", title:"DKA: treatment algorithm", short:"DKA", cap:"Fluids, insulin and potassium — then add glucose (FA · B&B)",
 steps:[
  {s:"Diabetic ketoacidosis", sub:"hyperglycemia + ketones + anion gap metabolic acidosis"},
  {a:"**IV fluids**", sub:"volume depleted from the osmotic diuresis"},
  {a:"**IV insulin** + **K⁺**", chips:["{{insulin|Regular insulin}}"], sub:"serum K⁺ may look high, but total body K⁺ is low — insulin drives K⁺ into cells", side:["Serum K⁺ low before insulin?","replace K⁺ first, then start insulin !out","avoid"]},
  {via:"As glucose falls", a:"**Add glucose** — keep the insulin running", sub:"until the acidosis (anion gap) resolves"},
  {warn:"Watch for cerebral edema (children), arrhythmias, hypophosphatemia"}],
 src:"FA · B&B"},
{id:"pheoalgo", type:"algo", tx:true, g:"adr", title:"Pheochromocytoma: treatment order", short:"Pheochromocytoma", cap:"A before B, then surgery (FA)",
 steps:[
  {s:"Pheochromocytoma", sub:"episodic HTN, headache, palpitations, sweating; ↑ metanephrines"},
  {a:"**1. α-blockade first**", chips:["{{alphablock|Phenoxybenzamine}}"], sub:"irreversible α-antagonist"},
  {via:"Only after α-blockade", a:"**2. β-blocker**", chips:["{{bb|Propranolol}}"], sub:"controls the tachycardia", side:["β-blocker first?","unopposed α-stimulation → hypertensive crisis","avoid"]},
  {e:"**3. Adrenalectomy**", sub:"tumor resection — definitive"}],
 src:"FA · B&B"}
],

  /* ───────────────────────── TREATMENT REFERENCE ───────────────────────── */
  txGroups: [
    { id: "dm", name: "Diabetes" },
    { id: "thy", name: "Thyroid" },
    { id: "pit", name: "Pituitary & ADH" },
    { id: "adr", name: "Adrenal" },
    { id: "ca", name: "Parathyroid & calcium" },
    { id: "net", name: "Neuroendocrine tumors & MEN" }
  ],

  dx: [
    /* Diabetes */
    {id:"dm", g:"dm", name:"Diabetes mellitus",
     note:"**Type 1** — autoimmune β-cell destruction, no insulin; **type 2** — insulin resistance, then β-cell failure; **gestational** — in pregnancy. Diagnosis: HbA1c ≥ 6.5%, fasting glucose ≥ 126 mg/dL, 2-hour OGTT ≥ 200 mg/dL, or random glucose ≥ 200 mg/dL with symptoms (FA).",
     lines:[["first","Type 1","{{insulin|Insulin}} — always"],["first","Type 2","Lifestyle + {{metformin}}; add other agents; {{insulin|insulin}} once β cells fail"],["first","Gestational","Nutrition and exercise → {{insulin|insulin}}"],["acute","Emergencies","DKA and HHS → IV fluids, IV insulin, K⁺; hypoglycemia → glucose, IV dextrose or {{glucagon}}"],["chronic","Kidneys","{{acei|ACEi}} or {{arb|ARB}} for diabetic nephropathy"]],
     src:"FA · B&B"},
    { id: "t1dm", parent:"dm", rel:"type", g: "dm", name: "Type 1 diabetes", note: "Autoimmune β-cell destruction (HLA-DR3/DR4); children; DKA common.",
      lines: [
        ["first", "Always", "{{insulin|Insulin}} — lifelong; rapid acting before meals plus background insulin (B&B)"],
        ["next", "Add-on", "{{pramlintide}} with meals, always alongside insulin (B&B)"],
        ["note", "Everyone", "Education on diet, exercise, glucose monitoring and complications"]
      ], src: "FA · B&B · Pathoma" },
    { id: "t2dm", parent:"dm", rel:"type", g: "dm", name: "Type 2 diabetes", diagram: "t2steps", note: "Insulin resistance, then β-cell failure; obesity; islet amyloid.",
      lines: [
        ["first", "Start", "Lifestyle — weight loss, diet, exercise (a 3–6 month trial if A1c isn't markedly high — B&B)"],
        ["first", "1st-line drug", "{{metformin}}"],
        ["next", "Add", "{{glp1|GLP-1 analogs}}, {{sglt2|SGLT2 inhibitors}}, {{dpp4|DPP-4 inhibitors}}, {{sulfonylureas}}, {{meglitinides}}, {{tzd|pioglitazone}}, {{agi|α-glucosidase inhibitors}}"],
        ["definitive", "Advanced disease", "{{insulin|Insulin}} once β cells fail"],
        ["avoid", "Renal failure", "{{metformin}} (lactic acidosis); sulfonylureas (↑ hypoglycemia); SGLT2 inhibitors lose efficacy"],
        ["avoid", "Advanced heart failure", "{{tzd|Pioglitazone}} (fluid retention); metformin (lactic acidosis) (B&B)"],
        ["note", "Target", "A1c ≤ 7% for many patients (B&B)"],
        ["note", "Current practice", "ADA adds a GLP-1 analog or SGLT2 inhibitor early — regardless of A1c — with atherosclerotic disease, heart failure or CKD !out"]
      ], src: "FA · B&B · Pathoma" },
    { id: "gdm", parent:"dm", rel:"type", g: "dm", name: "Gestational diabetes", also: ["repro"], alsoG: { repro: "preg" },
      lines: [
        ["first", "First", "Nutrition therapy and exercise"],
        ["next", "If those fail", "{{insulin|Insulin}}"]
      ], tip: "Screened with an oral glucose tolerance test (B&B)", src: "FA · B&B" },
    { id: "dka", parent:"dm", rel:"comp", diagram: "dkaalgo", g: "dm", name: "Diabetic ketoacidosis", note: "Type 1, often after infection or missed insulin: anion gap acidosis, ketones, Kussmaul breathing, fruity breath, abdominal pain.",
      lines: [
        ["acute", "Treat", "**IV fluids**, **IV insulin** (regular), and **K⁺**"],
        ["note", "Potassium", "Serum K⁺ may be high, but total body K⁺ is low — insulin drives K⁺ into cells → replace K⁺"],
        ["next", "As glucose falls", "Add glucose and keep insulin running until the acidosis resolves"],
        ["note", "Complications", "Cerebral edema (children), mucormycosis, arrhythmias, hypophosphatemia"]
      ], src: "FA · B&B · Pathoma" },
    { id: "hhs", parent:"dm", rel:"comp", g: "dm", name: "Hyperosmolar hyperglycemic state", note: "Older type 2 patients: glucose often > 600 mg/dL, osmolality > 320 mOsm/kg, no ketones, normal pH.",
      lines: [["acute", "Treat", "Like DKA — **IV fluids**, IV insulin, K⁺"]],
      src: "FA · B&B" },
    { id: "hypogly", parent:"dm", rel:"comp", g: "dm", name: "Hypoglycemia on insulin or secretagogues",
      lines: [
        ["first", "Awake", "Simple carbohydrates — glucose tablets, fruit juice"],
        ["acute", "Unconscious", "**IV dextrose** first; **IM {{glucagon}}** if there's no IV access"]
      ], tip: "Always check the glucose in an unconscious patient (B&B)", src: "FA · B&B" },

    /* Thyroid */
    { id: "hypothy", g: "thy", name: "Hypothyroidism (incl. Hashimoto)", note: "Hashimoto: most common cause where iodine is sufficient; anti-TPO and antithyroglobulin antibodies.",
      lines: [["first", "Treat", "{{levothyroxine|Levothyroxine}} (synthetic T4) — titrate to a normal TSH"]],
      src: "FA · B&B" },
    {id:"hyperthy", g:"thy", name:"Hyperthyroidism (thyrotoxicosis)",
     note:"↑ T3/T4: heat intolerance, sweating, weight loss, tremor, tachycardia or AF, warm moist skin. Causes: **Graves disease**, toxic multinodular goiter or toxic adenoma, thyroiditis (FA · B&B).",
     lines:[["first","Symptoms","{{bb|β-blocker}} — propranolol (also ↓ T4 → T3)"],["first","Overproduction","{{thionamides|Methimazole or PTU}} — Graves disease, toxic nodules"],["definitive","Definitive","{{rai|Radioactive iodine}} or surgery"],["note","Thyroiditis","Releases stored hormone rather than making more, so thionamides don't help — it's mild and self-limited !out"],["acute","Thyroid storm","The 4 P's — propranolol, PTU, prednisolone, potassium iodide"]],
     src:"FA · B&B"},
    { id: "graves", parent:"hyperthy", rel:"type", g: "thy", name: "Graves disease",
      lines: [
        ["first", "Symptoms", "{{bb|β-blockers}} — propranolol (also ↓ T4 → T3)"],
        ["first", "Block synthesis", "{{thionamides|Methimazole or PTU}} — often to prepare for definitive therapy"],
        ["definitive", "Definitive", "{{rai|Radioactive iodine ablation}} or thyroidectomy"],
        ["note", "Pregnancy", "PTU in the 1st trimester; methimazole in the 2nd and 3rd"]
      ], src: "FA · B&B · Pathoma" },
    { id: "graveseye", parent:"graves", rel:"comp", g: "thy", name: "Graves ophthalmopathy",
      lines: [
        ["first", "Treat", "{{ics|Glucocorticoids}}"],
        ["next", "Moderate–severe", "IV glucocorticoids; **teprotumumab** (IGF-1 receptor antibody) !out"], ["definitive", "Lasting changes", "Orbital radiation or surgery (B&B)"],
        ["note", "Note", "Thionamides don't treat it; it can worsen even as the hyperthyroidism improves (B&B)"]
      ], src: "FA · B&B" },
    { id: "storm", parent:"hyperthy", rel:"comp", g: "thy", name: "Thyroid storm", note: "Hyperthyroidism tipped over by acute stress (infection, surgery, childbirth): fever, delirium, tachyarrhythmia (cause of death).",
      lines: [
        ["acute", "The 4 P's", "{{bb|β-blockers}} (**p**ropranolol), **P**TU ({{thionamides}}), **p**rednisolone ({{ics|glucocorticoids}}), **p**otassium iodide ({{iodide|Lugol iodine}})"],
        ["note", "Why each", "Propranolol blocks catecholamine effects and T4 → T3; PTU blocks synthesis and T4 → T3; steroids ↓ T4 → T3 and cover possible adrenal insufficiency (B&B); iodide shuts down synthesis (Wolff-Chaikoff)"]
      ], tip: "**4 P's**: Propranolol, PTU, Prednisolone, Potassium iodide (FA)", src: "FA · B&B · Pathoma" },
    { id: "toxicnod", parent:"hyperthy", rel:"type", g: "thy", name: "Toxic adenoma / toxic multinodular goiter", note: "Nodules with TSH-receptor mutations that work on their own — 'hot' on the uptake scan, rarely malignant.",
      lines: [["definitive", "Treat", "{{rai|Radioactive iodine}} or surgery"]],
      src: "B&B · FA" },
    { id: "dequervain", parent:"hyperthy", rel:"type", g: "thy", name: "Subacute (de Quervain) thyroiditis", note: "After a viral infection: tender thyroid, jaw pain, ↑ ESR; hyper → eu → hypo → euthyroid.",
      lines: [
        ["first", "Pain", "Anti-inflammatories — {{aspirin}}, {{nsaids|NSAIDs}}, {{ics|steroids}}"],
        ["note", "Thyroid symptoms", "Usually mild and self-limited — resolves in weeks"]
      ], src: "B&B · FA" },
    { id: "thycancer", g: "thy", name: "Thyroid cancer",
      lines: [
        ["definitive", "Treat", "**Thyroidectomy** (nodules diagnosed by fine-needle aspiration)"],
        ["next", "Papillary, follicular", "Plus {{rai|radioactive iodine}} to ablate remaining tissue or metastases (B&B)"],
        ["chronic", "RET mutation (MEN 2)", "**Prophylactic thyroidectomy** for medullary carcinoma, usually before age 5 (B&B)"],
        ["avoid", "Surgical risks", "Hypocalcemia (parathyroids removed); recurrent laryngeal nerve injury → hoarseness"]
      ], src: "FA · B&B · Pathoma" },

    /* Pituitary & ADH */
    { id: "prolactinoma", also:["neuro"], alsoG:{neuro:"tumor"}, g: "pit", name: "Prolactinoma", note: "Most common functioning pituitary adenoma: galactorrhea, amenorrhea, ↓ bone density (women); ↓ libido, infertility (men).",
      lines: [
        ["first", "1st line", "{{dopag|Dopamine agonists}} — cabergoline, bromocriptine (shrink the tumor)"],
        ["definitive", "Larger lesions", "Transsphenoidal resection"]
      ], src: "FA · B&B · Pathoma" },
    { id: "acromegaly", g: "pit", name: "Acromegaly", note: "↑ IGF-1 and GH not suppressed by oral glucose; HFpEF is the most common cause of death.",
      lines: [
        ["definitive", "First", "Pituitary adenoma resection"],
        ["next", "If not cured", "{{octreotide}} (somatostatin analog), **pegvisomant** (GH receptor antagonist), or {{dopag|dopamine agonists}} (cabergoline)"],
        ["next", "Also", "Radiation (B&B)"],
        ["note", "Goal", "Normal IGF-1; bone changes don't regress (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "hypopit", g: "pit", name: "Hypopituitarism (incl. Sheehan, apoplexy)", note: "Sheehan: postpartum hemorrhage → pituitary infarct (failure to lactate). Apoplexy: sudden headache, diplopia, shock.",
      lines: [
        ["first", "Replace", "{{ics|Glucocorticoids}}, {{levothyroxine|thyroxine}}, sex steroids, {{gh|growth hormone}}"],
        ["note", "Order", "Give glucocorticoids before thyroid hormone — thyroxine first can trigger adrenal crisis !out"]
      ], src: "FA · B&B" },
    { id: "ghdef", parent:"hypopit", rel:"type", g: "pit", name: "Growth hormone deficiency", note: "Children: failure to grow. Also used in Turner syndrome.",
      lines: [["first", "Treat", "{{gh|Synthetic growth hormone}}; monitor IGF-1"]],
      src: "FA · B&B" },

    /* Adrenal */
    { id: "cushing", g: "adr", name: "Cushing syndrome", note: "Screen: 24-h urine free cortisol, late-night salivary cortisol, 1 mg overnight dexamethasone test; then serum ACTH.",
      lines: [
        ["first", "Exogenous steroids (most common)", "Taper the steroid if possible"],
        ["definitive", "Pituitary adenoma", "Transsphenoidal resection; bilateral adrenalectomy if refractory (risk: Nelson syndrome)"],
        ["definitive", "Ectopic ACTH or adrenal tumor", "Resect the source"],
        ["next", "If surgery isn't an option", "{{steroidinh|Ketoconazole or metyrapone}}"]
      ], src: "Pathoma · B&B · FA" },
    { id: "adrinsuff", g: "adr", name: "Adrenal insufficiency (chronic)", note: "Primary: ↑ ACTH → hyperpigmentation; ↓ aldosterone → hyperkalemia, hypotension. Causes: autoimmune (West), TB (developing world).",
      lines: [
        ["first", "Primary (Addison)", "Glucocorticoid ({{ics|e.g., hydrocortisone}}) + mineralocorticoid ({{fludrocortisone}})"],
        ["first", "Secondary / tertiary", "Glucocorticoid alone — aldosterone is preserved"],
        ["chronic", "Stress", "'Stress-dose' steroids for surgery, infection, trauma (B&B)"],
        ["avoid", "Never", "Stop chronic steroids abruptly — taper (HPA suppression → adrenal crisis)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "adrcrisis", parent:"adrinsuff", rel:"comp", g: "adr", name: "Acute adrenal crisis", note: "Shock, hypoglycemia, vomiting, abdominal pain — stress in someone with adrenal insufficiency or on chronic steroids; Waterhouse-Friderichsen (meningococcemia).",
      lines: [
        ["acute", "Treat", "High-dose IV {{ics|glucocorticoids}} (hydrocortisone) with IV fluids !out"],
        ["chronic", "Prevent", "Stress-dose steroids in at-risk patients during surgery, infection, trauma (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "cah", g: "adr", name: "Congenital adrenal hyperplasia", also: ["repro"], alsoG: { repro: "dsd" }, note: "Newborn screening: ↑ 17-hydroxyprogesterone (21- and 11β-hydroxylase deficiency).",
      lines: [
        ["first", "All forms", "{{ics|Glucocorticoids}} — replace cortisol and lower ACTH → stops the overproduction"],
        ["next", "21-hydroxylase (salt wasting)", "Add a mineralocorticoid ({{fludrocortisone}})"],
        ["next", "17α-hydroxylase", "Sex steroids as needed"]
      ], tip: "Enzyme **starts with 1** → hypertension; **ends with 1** → virilization in females (FA)", src: "FA · Pathoma · B&B" },
    { id: "gra", parent:"hyperaldo", rel:"type", g: "adr", name: "Glucocorticoid-remediable aldosteronism", note: "Autosomal dominant: aldosterone synthase made in the fasciculata under ACTH control → child with HTN, hypokalemia; high aldosterone, low renin.",
      lines: [["first", "Treat", "Dexamethasone ({{ics|glucocorticoid}}) — suppresses ACTH"]],
      src: "Pathoma" },
    { id: "pheo", also:["auto"], alsoG:{auto:"ans"}, diagram: "pheoalgo", g: "adr", name: "Pheochromocytoma", note: "Episodic HTN, headache, palpitations, sweating, pallor; ↑ metanephrines. Rule of 10's.",
      lines: [
        ["first", "Before surgery: A", "**α-blockade first** — **{{alphablock|phenoxybenzamine}}** (irreversible α-antagonist)"],
        ["next", "Then: B", "{{bb|β-blockers}} (propranolol) — only after α-blockade"],
        ["definitive", "Definitive", "Adrenalectomy (tumor resection)"],
        ["avoid", "Never", "A β-blocker before the α-blocker → unopposed α → hypertensive crisis"]
      ], tip: "**A before B** (FA)", src: "FA · B&B · Pathoma" },

    /* Parathyroid & calcium */
    {id:"hpt", g:"ca", name:"Hyperparathyroidism",
     note:"**Primary** — usually an adenoma: ↑ Ca²⁺, ↑ PTH, ↓ phosphate. **Secondary** — CKD: ↓ Ca²⁺ and ↑ phosphate drive ↑ PTH (renal osteodystrophy). **Tertiary** — glands become autonomous after long-standing secondary disease: ↑ Ca²⁺, very ↑ PTH (FA · B&B).",
     lines:[["definitive","Primary","**Parathyroidectomy**; {{cinacalcet}} if surgery fails"],["first","Secondary (CKD)","{{phosbinders|Phosphate binders}}; {{cinacalcet}} on hemodialysis"],["definitive","Tertiary","Often parathyroidectomy"]],
     tip:"Primary: **stones, thrones, bones, groans, psychiatric overtones**",
     src:"FA · B&B"},
    { id: "hpt1", parent:"hpt", rel:"type", g: "ca", name: "Primary hyperparathyroidism", note: "↑ Ca²⁺, ↑ PTH, ↓ phosphate — 'stones, thrones, bones, groans, psychiatric overtones.'",
      lines: [
        ["definitive", "Treat", "**Parathyroidectomy** (usually an adenoma)"],
        ["next", "Surgery fails / carcinoma", "{{cinacalcet}}"],
        ["avoid", "Surgical risks", "Post-op hypocalcemia (suppressed remaining glands); recurrent laryngeal nerve injury"]
      ], src: "FA · B&B · Pathoma" },
    { id: "hpt2", parent:"hpt", rel:"type", g: "ca", name: "Secondary hyperparathyroidism (CKD)", note: "↓ Ca²⁺, ↑ phosphate, ↑ PTH, ↑ ALP → renal osteodystrophy.",
      lines: [
        ["first", "Lower phosphate", "{{phosbinders|Phosphate binders}} (sevelamer)"],
        ["next", "On hemodialysis", "{{cinacalcet}}"]
      ], src: "FA · B&B" },
    { id: "hpt3", parent:"hpt", rel:"type", g: "ca", name: "Tertiary hyperparathyroidism", note: "Autonomous glands after long-standing kidney failure: very high PTH, ↑ Ca²⁺.",
      lines: [["definitive", "Treat", "Often parathyroidectomy"]],
      src: "B&B · FA" },
    { id: "hypopth", g: "ca", name: "Hypoparathyroidism", note: "Usually after thyroid or neck surgery; also autoimmune (APS-1), DiGeorge. Tetany, Chvostek and Trousseau signs.",
      lines: [
        ["first", "Treat", "{{vitd|Calcium + calcitriol}} (active vitamin D)"],
        ["next", "Also", "Recombinant human PTH"]
      ], src: "B&B · FA" },
    { id: "fhh", g: "ca", name: "Familial hypocalciuric hypercalcemia", note: "Defective Ca²⁺-sensing receptor: mild hypercalcemia, normal or ↑ PTH, LOW urinary calcium.",
      lines: [["note", "Usually", "No treatment needed (B&B)"]],
      src: "B&B · FA" },

    /* Neuroendocrine tumors & MEN */
    { id: "insulinoma", g: "net", name: "Insulinoma", note: "Whipple triad; ↑ insulin and ↑ C-peptide (exogenous insulin gives low C-peptide); ~10% MEN 1.",
      lines: [["definitive", "Treat", "Surgical resection"]],
      src: "FA · Pathoma" },
    { id: "glucagonoma", g: "net", name: "Glucagonoma", note: "6 D's: dermatitis (necrolytic migratory erythema), diabetes, DVT, declining weight, depression, diarrhea.",
      lines: [["first", "Treat", "{{octreotide}}, surgical resection"]],
      src: "FA · B&B" },
    { id: "somatostatinoma", g: "net", name: "Somatostatinoma", note: "Diabetes, steatorrhea, gallstones, achlorhydria.",
      lines: [
        ["definitive", "Treat", "Surgical resection"],
        ["next", "Symptoms", "{{octreotide|Somatostatin analogs}}"]
      ], src: "FA" },
    { id: "carcinoid", also:["gi"], alsoG:{gi:"net"}, g: "net", name: "Carcinoid syndrome", note: "Once 5-HT bypasses the liver (usually liver metastases): flushing, diarrhea, wheezing, right-sided valve disease, ↑ urinary 5-HIAA.",
      lines: [
        ["definitive", "Treat", "Surgical resection"],
        ["first", "Symptom control", "{{octreotide}}, or telotristat (tryptophan hydroxylase inhibitor)"]
      ], src: "FA · B&B" },
    { id: "zes", also:["gi"], alsoG:{gi:"net"}, g: "net", name: "Zollinger-Ellison syndrome (gastrinoma)", note: "Recurrent, multiple ulcers (even jejunal), diarrhea; positive secretin stimulation test; may be MEN 1.",
      lines: [
        ["first", "Acid", "{{ppi|Proton pump inhibitors}} (FA)"],
        ["definitive", "Tumor", "Surgical resection; {{octreotide}} (FA lists gastrinoma among its uses)"]
      ], src: "FA" },
    { id: "men2", g: "net", name: "MEN 2A / 2B", note: "RET mutation: medullary thyroid carcinoma (nearly 100%), pheochromocytoma; 2A adds parathyroid hyperplasia, 2B adds mucosal neuromas and a marfanoid habitus.",
      lines: [
        ["chronic", "RET carriers", "**Prophylactic thyroidectomy**, usually before age 5 (B&B)"],
        ["note", "Pheochromocytoma", "α-blockade before any surgery"]
      ], src: "FA · B&B · Pathoma" }
  ],

  /* ───────────────────────── FLASHCARDS ───────────────────────── */
  flash: [
    ["en1", "f", "p", "Rapid-acting insulins?", "**Lispro, aspart, glulisine** — no LAG", "d-insulin"],
    ["en2", "f", "p", "Which insulin can be given IV, and when?", "**Regular** — DKA, HHS, hyperkalemia (with glucose)", "d-insulin"],
    ["en3", "f", "p", "Long-acting (basal) insulins?", "**Glargine, detemir** (degludec is very long acting)", "d-insulin"],
    ["en4", "f", "p", "Main adverse effects of insulin?", "**Hypoglycemia**, weight gain, lipodystrophy", "d-insulin"],
    ["en5", "c", "p", "How does insulin treat hyperkalemia?", "Drives **K⁺ into cells**; given with glucose to prevent hypoglycemia", "d-insulin"],
    ["en6", "f", "p", "Metformin mechanism?", "Inhibits mitochondrial glycerol-3-phosphate dehydrogenase → **↓ hepatic gluconeogenesis**; ↑ insulin sensitivity", "d-metformin"],
    ["en7", "f", "p", "First-line drug for type 2 diabetes?", "**Metformin**", "d-metformin"],
    ["en8", "f", "p", "Metformin adverse effects?", "**GI upset**, **lactic acidosis**, **B12 deficiency**; weight loss", "d-metformin"],
    ["en9", "f", "p", "When must metformin be avoided or held?", "**Renal insufficiency** (lactic acidosis), acute illness, **IV contrast**, liver disease, acute HF", "d-metformin"],
    ["en10", "f", "p", "Sulfonylurea mechanism?", "Close β-cell **ATP-sensitive K⁺ channels** → depolarization → Ca²⁺ influx → insulin release", "d-sulfonylureas"],
    ["en11", "f", "p", "Sulfonylurea adverse effects?", "**Hypoglycemia** (worse in renal failure), **weight gain**; disulfiram-like reaction (1st generation)", "d-sulfonylureas"],
    ["en12", "f", "p", "2nd-generation sulfonylureas?", "**Glipizide, glyburide**", "d-sulfonylureas"],
    ["en13", "f", "p", "Meglitinides — names and key features?", "**Repaglinide, nateglinide** — same mechanism as sulfonylureas; short acting, before meals; OK with sulfa allergy", "d-meglitinides"],
    ["en14", "f", "p", "Pioglitazone mechanism?", "**PPAR-γ** agonist → ↑ insulin sensitivity, ↑ adiponectin", "d-tzd"],
    ["en15", "f", "p", "Pioglitazone adverse effects?", "**Weight gain, edema, HF**, ↑ fractures; delayed onset", "d-tzd"],
    ["en16", "f", "p", "Diabetes drug to avoid in advanced heart failure?", "**Pioglitazone** (fluid retention) — and metformin", "d-tzd"],
    ["en17", "f", "p", "GLP-1 analogs — names?", "**Exenatide, liraglutide, semaglutide**", "d-glp1"],
    ["en18", "f", "p", "GLP-1 analog effects?", "↑ glucose-dependent insulin, ↓ glucagon, ↓ gastric emptying, ↑ satiety", "d-glp1"],
    ["en19", "f", "p", "GLP-1 analog adverse effects?", "**Nausea, vomiting, pancreatitis**; weight loss", "d-glp1"],
    ["en20", "f", "p", "DPP-4 inhibitors — mechanism and names?", "Block breakdown of GLP-1; **sitagliptin, saxagliptin, linagliptin**", "d-dpp4"],
    ["en21", "f", "p", "DPP-4 inhibitor adverse effects?", "**Respiratory and urinary infections**; weight neutral", "d-dpp4"],
    ["en22", "f", "p", "SGLT2 inhibitor mechanism?", "Block glucose reabsorption in the **proximal convoluted tubule** → glucosuria", "d-sglt2"],
    ["en23", "f", "p", "SGLT2 inhibitor adverse effects?", "**UTIs, vulvovaginal candidiasis**, dehydration (orthostatic hypotension); weight loss", "d-sglt2"],
    ["en24", "f", "p", "Diabetes drug class that also improves heart failure outcomes?", "**SGLT2 inhibitors** (select patients)", "d-sglt2"],
    ["en25", "f", "p", "α-glucosidase inhibitors — names, mechanism, side effects?", "**Acarbose, miglitol** — block brush-border α-glucosidases → ↓ postprandial glucose; bloating, flatulence", "d-agi"],
    ["en26", "f", "p", "Pramlintide — what is it and how is it given?", "**Amylin analog**: ↓ glucagon, ↓ gastric emptying; SQ with meals, always with insulin", "d-pramlintide"],
    ["en27", "f", "p", "Uses of glucagon as a drug?", "**Severe hypoglycemia** (IM, no IV access) and **β-blocker overdose**", "d-glucagon"],
    ["en28", "c", "p", "Why does glucagon work in β-blocker overdose?", "Raises cardiac **cAMP** through its own receptor, bypassing the blocked β receptors", "d-glucagon"],
    ["en29", "f", "p", "Diabetes drugs that cause hypoglycemia?", "**Insulin, sulfonylureas, meglitinides** (pramlintide with insulin)", "l-hypoglyc"],
    ["en30", "f", "p", "Diabetes drugs that cause weight loss?", "**Metformin, GLP-1 analogs, SGLT2 inhibitors**", "l-dmweight"],
    ["en31", "f", "p", "Diabetes drugs that cause weight gain?", "**Insulin, sulfonylureas, meglitinides, pioglitazone**", "l-dmweight"],
    ["en32", "f", "p", "Levothyroxine vs liothyronine?", "Levothyroxine = **T4** (levo, 4 letters); liothyronine = **T3** (lio, 3 letters)", "d-levothyroxine"],
    ["en33", "f", "p", "Drugs that reduce levothyroxine absorption?", "**Antacids, bile acid resins, ferrous sulfate**", "d-levothyroxine"],
    ["en34", "f", "p", "Thionamide mechanism?", "Block **thyroid peroxidase** (oxidation, organification, coupling); PTU also blocks **5′-deiodinase**", "d-thionamides"],
    ["en35", "f", "p", "Which thionamide in which trimester?", "**PTU — 1st trimester**; **methimazole — 2nd and 3rd**", "d-thionamides"],
    ["en36", "f", "p", "Serious adverse effects of thionamides?", "**Agranulocytosis**, aplastic anemia, hepatotoxicity; rash (common)", "d-thionamides"],
    ["en37", "f", "p", "PTU-specific adverse effects?", "**Hepatotoxicity**, **ANCA-positive vasculitis**", "d-thionamides"],
    ["en38", "f", "p", "Methimazole teratogenic effect?", "**Aplasia cutis**", "d-thionamides"],
    ["en39", "c", "p", "Patient started on methimazole develops fever and sore throat — what to check?", "**WBC count** — agranulocytosis; stop the drug", "d-thionamides"],
    ["en40", "f", "p", "What is the Wolff-Chaikoff effect?", "A large iodide load **inhibits organification** → ↓ thyroid hormone synthesis", "d-iodide"],
    ["en41", "f", "p", "Iodine-induced hyperthyroidism (Jod-Basedow) — causes?", "Iodine load (CT contrast, iodide expectorants, amiodarone) with iodine deficiency or toxic nodules", "d-iodide"],
    ["en42", "f", "p", "Uses of radioactive iodine (I-131)?", "**Graves**, toxic nodules, ablation after thyroidectomy for **papillary/follicular cancer**", "d-rai"],
    ["en43", "f", "p", "Contraindications to radioactive iodine?", "**Pregnancy and breastfeeding**", "d-rai"],
    ["en44", "f", "p", "Drugs that block peripheral T4 → T3 conversion?", "**PTU, propranolol, glucocorticoids** (amiodarone)", "l-t4t3"],
    ["en45", "c", "p", "OCP user: total T4 high, free T4 and TSH normal — why?", "Estrogen **↑ TBG** → more bound hormone; free hormone unchanged", "l-tbg"],
    ["en46", "f", "p", "Dopamine agonists for prolactinoma?", "**Cabergoline, bromocriptine** — ↓ prolactin via D2, shrink the tumor", "d-dopag"],
    ["en47", "f", "p", "Uses of octreotide?", "**Acromegaly, carcinoid syndrome, VIPoma, gastrinoma, glucagonoma, variceal bleeding**", "d-octreotide"],
    ["en48", "f", "p", "Octreotide adverse effects?", "Nausea, cramps, **steatorrhea**, **gallstones** (↓ CCK)", "d-octreotide"],
    ["en49", "f", "p", "Uses of growth hormone?", "**GH deficiency, Turner syndrome**", "d-gh"],
    ["en50", "f", "p", "Uses of oxytocin?", "**Labor induction**, control of **postpartum hemorrhage**", "d-oxytocin"],
    ["en51", "f", "p", "Fludrocortisone — what and when?", "Aldosterone analog — mineralocorticoid replacement in **primary adrenal insufficiency**", "d-fludrocortisone"],
    ["en52", "f", "p", "Fludrocortisone adverse effects?", "**Edema**, worsened HF, hyperpigmentation — it retains fluid", "d-fludrocortisone"],
    ["en53", "f", "p", "Ketoconazole — adrenal effects?", "Blocks desmolase and **17,20-lyase** → ↓ cortisol and androgens; **gynecomastia**", "d-steroidinh"],
    ["en54", "f", "p", "Metyrapone mechanism and use?", "Blocks **11β-hydroxylase** → ↓ cortisol; Cushing when surgery isn't an option", "d-steroidinh"],
    ["en55", "f", "p", "Which drug blocks 5α-reductase? Aromatase?", "**Finasteride**; **anastrozole, letrozole, exemestane**", "l-steroidsyn"],
    ["en56", "c", "p", "How does licorice cause hypertension and hypokalemia?", "Glycyrrhetinic acid blocks **11β-HSD** → cortisol isn't inactivated and acts on aldosterone receptors", "l-steroidsyn"],
    ["en57", "f", "p", "Systemic glucocorticoid adverse effects?", "**Cushing syndrome, osteoporosis, hyperglycemia**, avascular necrosis, peptic ulcers, psychosis, cataracts, TB reactivation", "d-ics"],
    ["en58", "c", "p", "Why taper chronic steroids instead of stopping them?", "**HPA suppression** → adrenal atrophy → abrupt stop causes **adrenal crisis**", "d-ics"],
    ["en59", "f", "p", "Why do glucocorticoids raise the WBC count?", "**Demargination** of neutrophils (artificial leukocytosis)", "d-ics"],
    ["en60", "f", "p", "Cortisol functions mnemonic?", "**A BIG FIB**: ↑ Appetite, ↑ BP, Insulin resistance, Gluconeogenesis, ↓ Fibroblasts, ↓ Inflammation/Immunity, ↓ Bone formation", "d-ics"],

    ["en61", "f", "t", "Type 1 diabetes treatment?", "Lifelong **insulin** (± pramlintide)", "x-t1dm"],
    ["en62", "f", "t", "Type 2 diabetes — order of therapy?", "**Lifestyle → metformin → add oral/injectable drugs → insulin**", "x-t2dm"],
    ["en63", "f", "t", "Gestational diabetes treatment?", "Nutrition and exercise; **insulin** if they fail", "x-gdm"],
    ["en64", "f", "t", "DKA treatment?", "**IV fluids, IV insulin, K⁺**; add glucose as it falls", "x-dka"],
    ["en65", "c", "t", "DKA: serum K⁺ is high — why still give K⁺?", "**Total body K⁺ is depleted**; insulin will drive K⁺ into cells → hypokalemia", "x-dka"],
    ["en66", "f", "t", "HHS — how is it different from DKA, and how is it treated?", "Very high glucose and osmolality, **no ketones or acidosis**; treat like DKA (fluids, insulin, K⁺)", "x-hhs"],
    ["en67", "f", "t", "Unconscious hypoglycemic patient without IV access?", "**IM glucagon** (IV dextrose if access)", "x-hypogly"],
    ["en68", "f", "t", "Hypothyroidism treatment?", "**Levothyroxine**, titrated to TSH", "x-hypothy"],
    ["en69", "f", "t", "Graves disease treatment?", "**β-blockers** + **thionamides**; definitive **radioactive iodine** or surgery", "x-graves"],
    ["en70", "f", "t", "Graves ophthalmopathy treatment?", "**Glucocorticoids** (radiation, surgery if severe)", "x-graveseye"],
    ["en71", "f", "t", "Thyroid storm treatment?", "**4 P's**: Propranolol, PTU, Prednisolone, Potassium iodide", "x-storm"],
    ["en72", "f", "t", "Toxic adenoma / multinodular goiter treatment?", "**Radioactive iodine** or surgery", "x-toxicnod"],
    ["en73", "f", "t", "De Quervain thyroiditis treatment?", "**Anti-inflammatories** (aspirin, NSAIDs, steroids); self-limited", "x-dequervain"],
    ["en74", "f", "t", "Papillary thyroid cancer treatment?", "**Thyroidectomy + radioactive iodine**", "x-thycancer"],
    ["en75", "f", "t", "RET mutation carrier (MEN 2) — what to do?", "**Prophylactic thyroidectomy** (medullary carcinoma)", "x-men2"],
    ["en76", "f", "t", "Prolactinoma treatment?", "**Cabergoline or bromocriptine**; surgery for larger lesions", "x-prolactinoma"],
    ["en77", "f", "t", "Acromegaly treatment?", "**Resection**; if not cured → **octreotide, pegvisomant**, or cabergoline", "x-acromegaly"],
    ["en78", "f", "t", "Hypopituitarism treatment?", "Replace hormones: **glucocorticoids, thyroxine, sex steroids, GH**", "x-hypopit"],
    ["en79", "f", "t", "Cushing disease (pituitary) treatment?", "**Transsphenoidal resection**", "x-cushing"],
    ["en80", "f", "t", "Cushing syndrome when surgery isn't possible?", "**Ketoconazole or metyrapone**", "x-cushing"],
    ["en81", "f", "t", "Primary adrenal insufficiency treatment?", "**Glucocorticoid + fludrocortisone**", "x-adrinsuff"],
    ["en82", "f", "t", "Secondary adrenal insufficiency — needs a mineralocorticoid?", "**No** — aldosterone is preserved; glucocorticoid alone", "x-adrinsuff"],
    ["en83", "f", "t", "CAH treatment?", "**Glucocorticoids** (+ fludrocortisone in salt-wasting 21-hydroxylase; sex steroids in 17α-hydroxylase)", "x-cah"],
    ["en84", "f", "t", "Primary hyperaldosteronism — adenoma vs bilateral hyperplasia?", "Adenoma: **adrenalectomy**; bilateral: **spironolactone or eplerenone**", "c-aldomimic"],
    ["en85", "f", "t", "Glucocorticoid-remediable aldosteronism treatment?", "**Dexamethasone**", "x-gra"],
    ["en86", "f", "t", "Pheochromocytoma — pre-op order?", "**α-blocker (phenoxybenzamine) first, then β-blocker**, then surgery — A before B", "x-pheo"],
    ["en87", "f", "t", "Primary hyperparathyroidism treatment?", "**Parathyroidectomy**; cinacalcet if surgery fails", "x-hpt1"],
    ["en88", "f", "t", "Secondary hyperparathyroidism of CKD — drugs?", "**Phosphate binders** (sevelamer); **cinacalcet** on dialysis", "x-hpt2"],
    ["en89", "f", "t", "Hypoparathyroidism treatment?", "**Calcium + calcitriol**; recombinant PTH", "x-hypopth"],
    ["en90", "f", "t", "Carcinoid syndrome — symptom control?", "**Octreotide** or **telotristat**; resect the tumor", "x-carcinoid"],
    ["en91", "f", "t", "Glucagonoma treatment?", "**Octreotide**, surgical resection", "x-glucagonoma"],
    ["en92", "f", "t", "Insulinoma treatment?", "**Surgical resection**", "x-insulinoma"]
  ]
};
