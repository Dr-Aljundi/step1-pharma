/* MSK, skin & rheum — Step 1 Pharm app data
   Sources: First Aid 2024 (FA) musculoskeletal, skin & connective tissue pathology/dermatology/pharmacology
   (+ FA drug reactions, vitamins A & D, skeletal muscle relaxants, malignant hyperthermia, dapsone, sulfasalazine,
   immunosuppressants), Boards & Beyond MSK, Dermatology and Immunology (rheumatology) slides (B&B),
   Pathoma ch. 2 (SLE, Sjögren, scleroderma), 7 (vasculitis), 18–19.
   Connective tissue diseases and skin diseases live here, as FA groups them.
   Shared from other systems: aspirin, methotrexate, thiopurines, cyclophosphamide, rituximab, BRAF inhibitors,
   checkpoint inhibitors, rasburicase (Heme/Onc), raloxifene, minoxidil, finasteride (Reproductive),
   glucocorticoids (Respiratory), calcineurin inhibitors, mycophenolate, TNF-α inhibitors (Immunology).
   Markup: **bold**, {{cardId|label}}, [[diseaseId|label]], trailing " !out" = outside source. */
var SYS = window.SYS = window.SYS || {};
SYS.msk = {
  id: "msk",

  /* ───────────────────────── PHARMACOLOGY: DRUG CARDS ───────────────────────── */
  groups: [
    { id: "analg", name: "NSAIDs, aspirin & acetaminophen", order: ["nsaids", "celecoxib", "aspirin", "acetaminophen"] },
    { id: "bone", name: "Bone & mineral drugs", order: ["bisphos", "teriparatide", "denosumab", "calcitonin", "raloxifene", "vitd"] },
    { id: "gout", name: "Gout drugs", order: ["colchicine", "xoi", "probenecid", "pegloticase", "rasburicase"] },
    { id: "dmard", name: "DMARDs & immunosuppressants", order: ["methotrexate", "leflunomide", "hcq", "sulfasalazine", "ics", "thiopurines", "mycophenolate", "cyclophosphamide", "calcineurin"] },
    { id: "bio", name: "Biologics for joint & skin disease", order: ["tnfi", "psorbio", "rituximab"] },
    { id: "skin", name: "Skin & hair drugs", order: ["acnedrugs", "isotretinoin", "imiquimod", "dapsone", "braf", "checkpoint", "minoxidil", "finasteride"] },
    { id: "muscle", name: "Muscle relaxants", order: ["dantrolene", "musclerelax"] }
  ],

  cards: [
    /* ── NSAIDs & analgesics ── */
    {
      id: "nsaids", g: "analg", title: "NSAIDs (nonselective)", also:["immuno","neuro"], alsoG:{immuno: "antiinfl", neuro:"pain"}, alias: ["NSAIDs", "Ibuprofen", "Naproxen", "Indomethacin", "Ketorolac"],
      members: [["Reversible COX-1 + COX-2 inhibitors", "Ibuprofen, naproxen, indomethacin, ketorolac, diclofenac, meloxicam, piroxicam"]],
      moa: ["**Reversibly** inhibit **COX-1 and COX-2** → block prostaglandin synthesis"],
      use: [
        "Antipyretic, analgesic, **anti-inflammatory**",
        "**Acute gout** (eg, indomethacin), pseudogout, osteoarthritis, rheumatoid arthritis, ankylosing spondylitis (FA · B&B)",
        "**Indomethacin closes a PDA**", "Headache — [[tension|tension-type]] and acute [[migraine|migraine]] (FA)"
      ],
      ae: [
        "**Gastric ulcers**, GI bleeding — prostaglandins protect the gastric mucosa",
        "**Interstitial nephritis**",
        "**Renal ischemia** — prostaglandins dilate the afferent arteriole",
        "↓ Platelet aggregation → bleeding (B&B)",
        "**Aplastic anemia**"
      ],
      drugs: ["**Aspirin** blocks COX **irreversibly**; all other NSAIDs reversibly (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "celecoxib", g: "analg", title: "Celecoxib (COX-2 inhibitor)", also: ["immuno"], alsoG: { immuno: "antiinfl" },
      members: [["Selective COX-2 inhibitor", "Celecoxib"]],
      moa: [
        "**Reversibly, selectively** inhibits **COX-2** — found in inflammatory cells and vascular endothelium; mediates inflammation and pain",
        "**Spares COX-1** → no corrosive effect on the GI lining, and **platelet function is spared** (TXA₂ production depends on COX-1)"
      ],
      use: ["**Rheumatoid arthritis**, **osteoarthritis**"],
      ae: ["↑ **Thrombosis** — ↑ MI and stroke in clinical trials (B&B)", "**Sulfa allergy**"],
      tips: ["“**Se**lecoxib” — **se**lective for COX-2 (FA)"],
      src: "FA · B&B"
    },
    {
      id: "acetaminophen", also:["gi","neuro"], alsoG:{gi:"liver", neuro:"pain"}, g: "analg", title: "Acetaminophen", alias: ["Paracetamol"],
      members: [["Central COX inhibitor", "Acetaminophen"]],
      moa: ["**Reversibly** inhibits COX, **mostly in the CNS**; inactivated peripherally → **not anti-inflammatory**"],
      use: [
        "Antipyretic, analgesic",
        "Used **instead of aspirin** in children with viral infection — avoids **Reye syndrome**",
        "Osteoarthritis pain (FA · B&B)", "[[tension|Tension-type headache]]; [[febrile|febrile seizures]] — for comfort only (FA)"
      ],
      tox: [
        "**Overdose → hepatic necrosis**: the metabolite **NAPQI** depletes glutathione and forms toxic byproducts in the liver",
        "Antidote: **{{nac|N-acetylcysteine}}** — regenerates glutathione"
      ],
      src: "FA · B&B"
    },

    /* ── Bone & mineral ── */
    {
      id: "bisphos", g: "bone", title: "Bisphosphonates", alias: ["Alendronate", "Zoledronate"],
      members: [["Oral (B&B)", "Alendronate, risedronate"], ["IV (B&B)", "Zoledronate, pamidronate, ibandronate"]],
      moa: [
        "**Pyrophosphate analogs** — bind **hydroxyapatite** and accumulate in bone",
        "Taken up by osteoclasts → **inhibit osteoclast activity** and promote **osteoclast apoptosis**"
      ],
      use: [
        "**Osteoporosis** — first line (B&B)",
        "**Hypercalcemia**",
        "**Paget disease of bone**",
        "Metastatic bone disease, osteogenesis imperfecta"
      ],
      ae: [
        "Oral: **esophagitis**, reflux, esophageal ulcers — local mucosal injury",
        "IV: **flu-like reaction** 24–72 h after the infusion — low-grade fever, myalgias (B&B)",
        "**Osteonecrosis of the jaw** — often in the setting of dental disease",
        "**Atypical femoral fractures** — below the lesser trochanter, with little or no trauma"
      ],
      drugs: [
        "Oral dosing: take with **water on an empty stomach** and **stay upright for 30 minutes**; often weekly (B&B)",
        "IV doses are spaced every 3 months to yearly (B&B)"
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "teriparatide", g: "bone", title: "Teriparatide (PTH analog)",
      members: [["Recombinant PTH analog", "Teriparatide"]],
      moa: [
        "**Pulsatile** PTH (once-daily SC bolus) → ↑ **osteoblast** activity → ↑ bone formation",
        "**Continuous** PTH does the opposite: ↑ resorption and serum Ca²⁺ (B&B)",
        "Most other osteoporosis drugs inhibit osteoclasts instead (B&B)"
      ],
      use: ["**Osteoporosis** — ↑ bone growth compared with antiresorptive drugs (eg, bisphosphonates)"],
      ae: [
        "**Transient hypercalcemia**",
        "Dizziness, tachycardia, muscle spasms",
        "Theoretical **osteosarcoma** risk — cancer in rats at high doses; very few human cases (B&B)"
      ],
      src: "FA · B&B"
    },
    {
      id: "denosumab", g: "bone", title: "Denosumab & romosozumab", alias: ["Denosumab", "Romosozumab"],
      members: [["Anti-RANKL", "Denosumab"], ["Sclerostin inhibitor", "Romosozumab"]],
      moa: [
        "**Denosumab**: monoclonal antibody against **RANKL** → osteoblasts can't activate osteoclasts → ↓ bone resorption",
        "**Romosozumab**: monoclonal antibody that inhibits **sclerostin** (FA)",
        "Sclerostin is an osteocyte brake on bone formation → blocking it ↑ formation !out"
      ],
      use: ["**Osteoporosis**"],
      drugs: ["Denosumab is a **human** monoclonal antibody — **-umab** (FA naming)"],
      src: "FA · B&B"
    },
    {
      id: "calcitonin", g: "bone", title: "Calcitonin",
      members: [["Thyroid C-cell hormone", "Calcitonin (salmon)"]],
      moa: ["Hormone of the thyroid **parafollicular (C) cells** → binds osteoclasts → **inhibits bone resorption**"],
      use: ["**Paget disease of bone** (B&B · Pathoma)", "Osteoporosis — rarely used now (weak effect) !out"],
      drugs: ["**Salmon calcitonin** is the form used in humans (B&B)"],
      src: "B&B · Pathoma"
    },
    {
      id: "vitd", g: "bone", title: "Calcium & vitamin D", also: ["endo"], alsoG: { endo: "ca" }, alias: ["Vitamin D", "Calcitriol"],
      members: [["Vitamin D", "Cholecalciferol (D₃), ergocalciferol (D₂)"], ["Active vitamin D", "Calcitriol — 1,25-(OH)₂ D₃"], ["Mineral", "Calcium supplements"]],
      moa: [
        "Vitamin D ↑ intestinal absorption of **Ca²⁺ and PO₄³⁻** → ↑ bone mineralization (at low levels)",
        "Activated by **25-hydroxylation in the liver**, then **1α-hydroxylation in the kidney** (↑ by PTH) → calcitriol",
        "Calcitriol is given when that last step fails — kidney failure, missing PTH !out"
      ],
      use: [
        "**Osteoporosis** — adequate Ca²⁺ and vitamin D for everyone, with weight-bearing exercise",
        "**Rickets / osteomalacia** — vitamin D + calcium supplements (B&B)",
        "**Breastfed infants** — oral vitamin D (FA)",
        "Hypoparathyroidism — calcium + calcitriol (B&B)"
      ],
      ae: ["**Hypervitaminosis D** → hypercalcemia, hypercalciuria, ↓ appetite, stupor (FA)"],
      drugs: ["Best marker of vitamin D status: serum **25-OH vitamin D** — the long-lived storage form (B&B)"],
      src: "FA · B&B · Pathoma"
    },

    /* ── Gout ── */
    {
      id: "colchicine", g: "gout", title: "Colchicine",
      members: [["Microtubule inhibitor", "Colchicine"]],
      moa: ["Binds and stabilizes **tubulin** → blocks **microtubule polymerization** → ↓ **neutrophil chemotaxis** and degranulation (B&B: ↓ WBC migration and phagocytosis)"],
      use: [
        "**Acute gout** and **gout prophylaxis**",
        "**Pseudogout** (CPPD) — acute attacks and prophylaxis",
        "**Pericarditis** and **familial Mediterranean fever** (B&B)"
      ],
      ae: [
        "**GI**: diarrhea, nausea, vomiting, abdominal pain",
        "**Neuromyopathy** — on FA's myopathy list",
        "**Myelosuppression** (agranulocytosis), nephrotoxicity"
      ],
      src: "FA · B&B"
    },
    {
      id: "xoi", g: "gout", title: "Xanthine oxidase inhibitors", also: ["heme"], alsoG: { heme: "support" }, alias: ["Allopurinol", "Febuxostat"],
      members: [["Competitive (B&B)", "Allopurinol"], ["Noncompetitive (B&B)", "Febuxostat"]],
      moa: ["Inhibit **xanthine oxidase** → ↓ hypoxanthine → xanthine → **uric acid**"],
      use: [
        "**Chronic gout** — prevention",
        "Prevent **tumor lysis**–associated urate nephropathy (lymphoma, leukemia)",
        "Febuxostat: 2nd line, if allopurinol isn't tolerated (B&B)"
      ],
      ae: [
        "Allopurinol: GI upset, **hepatotoxicity**, **rash/hypersensitivity**, rarely marrow suppression (B&B)",
        "Allopurinol is a classic cause of **SJS** and **DRESS** (FA drug reactions)"
      ],
      avoid: [
        "**Azathioprine, 6-MP** — inactivated by xanthine oxidase → ↑ levels and toxicity",
        "Starting therapy shifts urate abruptly → **can trigger a flare** → start together with NSAIDs or colchicine (B&B)"
      ],
      tips: ["“All painful flares are preventable” — **Allopurinol, Pegloticase, Febuxostat, Probenecid** for chronic gout (FA)", "“Febu-**xo**-stat makes **X**anthine **O**xidase **stat**ic” (FA)"],
      src: "FA · B&B"
    },
    {
      id: "probenecid", g: "gout", title: "Probenecid (uricosuric)",
      members: [["Uricosuric", "Probenecid"]],
      moa: ["Inhibits **uric acid reabsorption** in the **proximal convoluted tubule** → ↑ urinary excretion"],
      use: [
        "**Chronic gout** — prevention",
        "Also blocks **penicillin secretion** → ↑ penicillin levels — its original purpose (B&B)"
      ],
      ae: ["Can precipitate **uric acid kidney stones**", "**Sulfa allergy** — a sulfa drug"],
      drugs: ["**Aspirin**: high doses (> 2.6 g/day) are uricosuric too, but **low doses ↓ urate excretion** → aspirin isn't used for gout pain (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "pegloticase", g: "gout", title: "Pegloticase",
      members: [["PEGylated recombinant uricase", "Pegloticase"]],
      moa: [
        "Recombinant (porcine) **uricase** → converts **uric acid → allantoin** (more water soluble, excreted by the kidneys)",
        "Polyethylene glycol prolongs its half-life and limits immune reactions (B&B)"
      ],
      use: ["**Severe, refractory chronic gout** — IV infusion every 2 weeks (B&B)"],
      avoid: ["**G6PD deficiency** — hemolysis and methemoglobinemia (also true of rasburicase) !out"],
      drugs: ["Cousin {{rasburicase}}: also a uricase, but not PEGylated → short-acting, more immunogenic; used only for tumor lysis syndrome (B&B)"],
      src: "FA · B&B"
    },

    /* ── DMARDs ── */
    {
      id: "leflunomide", g: "dmard", title: "Leflunomide", also: ["immuno"], alsoG: { immuno: "antiprolif" },
      members: [["Pyrimidine synthesis inhibitor", "Leflunomide"]],
      moa: ["Reversibly inhibits **dihydroorotate dehydrogenase** → ↓ **pyrimidine synthesis** → suppresses T-cell proliferation"],
      use: ["**Rheumatoid arthritis**", "**Psoriatic arthritis**"],
      ae: ["**Diarrhea**", "**Hepatotoxicity** (abnormal LFTs)", "**Hypertension**", "↓ WBCs (B&B)", "**Teratogenic**"],
      src: "FA · B&B"
    },
    {
      id: "hcq", g: "dmard", title: "Hydroxychloroquine", also: ["immuno"], alsoG: { immuno: "antiinfl" }, alias: ["Chloroquine"],
      members: [["Antimalarial immunomodulators", "Hydroxychloroquine, chloroquine"]],
      moa: [
        "Antimalarials with immunosuppressive actions: **block toll-like receptors** in B cells → ↓ activation",
        "Weak bases → ↑ pH inside immune cells → ↓ their activity (B&B)"
      ],
      use: ["**SLE**, **rheumatoid arthritis** (B&B)", "**Porphyria cutanea tarda** — with phlebotomy and sun avoidance (FA)"],
      ae: ["**Retinopathy** — ↓ visual acuity, visual field defects", "**Myopathy**"],
      src: "B&B · FA"
    },
    {
      id: "sulfasalazine", g: "dmard", title: "Sulfasalazine", also:["gi"], alsoG:{gi:"ibd"},
      members: [["Sulfapyridine + 5-ASA", "Sulfasalazine"]],
      moa: ["Combination of **sulfapyridine** (antibacterial) and **5-aminosalicylic acid** (anti-inflammatory) — split and **activated by colonic bacteria**"],
      use: ["**Rheumatoid arthritis** — a DMARD (FA · B&B)", "**Ulcerative colitis**, Crohn disease (colitis component)"],
      ae: ["Malaise, nausea", "**Sulfonamide toxicity** — sulfa allergy", "**Reversible oligospermia**"],
      src: "FA · B&B"
    },

    /* ── Biologics ── */
    {
      id: "psorbio", g: "bio", title: "IL-17 & IL-23 inhibitors (psoriasis biologics)", also: ["immuno"], alsoG: { immuno: "bio" }, alias: ["Ustekinumab", "Secukinumab", "Ixekizumab", "Guselkumab"],
      members: [["IL-12/IL-23", "Ustekinumab"], ["IL-17", "Ixekizumab, secukinumab"], ["IL-17 receptor", "Brodalumab"], ["IL-23", "Guselkumab, risankizumab, tildrakizumab"]],
      moa: [
        "Monoclonal antibodies against **IL-17** (or its receptor), **IL-23**, or the shared **IL-12/IL-23** target (FA table)",
        "IL-23 sustains **Th17 cells**, which make IL-17; IL-12 drives Th1 cells !out"
      ],
      use: ["**Psoriasis**"],
      ae: ["IL-17 blockers: **Candida** infections; can worsen **IBD** !out"],
      drugs: ["Other psoriasis biologics: {{tnfi|TNF-α inhibitors}} — etanercept, adalimumab, infliximab (FA)"],
      src: "FA"
    },

    /* ── Skin & hair ── */
    {
      id: "acnedrugs", g: "skin", title: "Topical acne drugs", alias: ["Benzoyl peroxide", "Retinoids"],
      members: [["Comedolytic, antibacterial", "Benzoyl peroxide"], ["Topical retinoids", "Retin-A (tretinoin)"], ["Topical antibiotics (B&B)", "Clindamycin, erythromycin"]],
      moa: [
        "**Benzoyl peroxide**: breaks down keratin → unblocks pores (**comedolytic**); **bactericidal** to Cutibacterium acnes (B&B)",
        "**Retinoids** (vitamin A derivatives): ↓ keratin production → less follicular plugging (Pathoma)",
        "**Antibiotics**: ↓ *C. acnes* colonization of the skin (B&B)"
      ],
      use: ["**Acne vulgaris** — retinoids, benzoyl peroxide, antibiotics (FA)", "Topical retin-A also for wrinkles (FA)"],
      drugs: ["Severe cystic acne → oral {{isotretinoin}}"],
      tips: ["Retinol is vitamin A — think “**retin-A**,” used topically for wrinkles and **A**cne (FA)"],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "isotretinoin", g: "skin", title: "Isotretinoin (oral retinoid)",
      members: [["13-cis-retinoic acid", "Isotretinoin"]],
      moa: ["Vitamin A derivative; binds nuclear **retinoic acid receptors** (RAR, RXR) → ↓ **keratin production** in follicles → less occlusion (B&B)"],
      use: ["**Severe cystic acne** (FA)"],
      ae: [
        "**Highly teratogenic** — craniofacial (eg, microtia), CNS, cardiac and thymic defects",
        "Vitamin A excess: dry, scaly skin, alopecia, **hepatotoxicity**, arthralgias, **idiopathic intracranial hypertension**"
      ],
      avoid: [
        "**Pregnancy** — a negative pregnancy test and **two forms of contraception** are required before prescribing",
        "**Tetracyclines** — both cause idiopathic intracranial hypertension !out"
      ],
      src: "FA · B&B"
    },
    {
      id: "imiquimod", g: "skin", title: "Imiquimod",
      members: [["Topical TLR-7 agonist", "Imiquimod"]],
      moa: ["Binds **toll-like receptor 7 (TLR-7)** on macrophages, monocytes and dendritic cells → activates them → topical **antitumor immune response**"],
      use: ["**Anogenital warts** (condyloma acuminatum)", "**Actinic keratosis**"],
      ae: ["Itching, burning pain at the application site, rashes"],
      src: "FA"
    },
    {
      id: "dapsone", maps:["folate"], g: "skin", title: "Dapsone", also:["micro"], alsoG:{micro:"dna"},
      members: [["Sulfone (folate synthesis inhibitor)", "Dapsone"]],
      moa: ["Like the sulfonamides (but structurally distinct) → blocks bacterial **folate synthesis** at the dihydropteroate step"],
      use: [
        "**Dermatitis herpetiformis** — with a gluten-free diet",
        "**Leprosy** (lepromatous and tuberculoid)",
        "Pneumocystis jirovecii prophylaxis, or treatment with TMP"
      ],
      ae: ["**Hemolysis in G6PD deficiency**", "**Methemoglobinemia**", "**Agranulocytosis**"],
      src: "FA"
    },

    /* ── Muscle ── */
    {
      id: "dantrolene", g: "muscle", title: "Dantrolene", also:["neuro","psych"], alsoG:{neuro:"anes", psych:"antipsych"},
      members: [["Ryanodine receptor antagonist", "Dantrolene"]],
      moa: ["Blocks the **ryanodine receptor** → prevents **Ca²⁺ release from the sarcoplasmic reticulum** of skeletal muscle — acts **directly on muscle**"],
      use: [
        "**[[mh|Malignant hyperthermia]]** — toxicity of {{inhaled|inhaled anesthetics}} and {{succ|succinylcholine}}",
        "**[[nms|Neuroleptic malignant syndrome]]** — toxicity of {{typicalap|antipsychotics}}"
      ],
      src: "FA · B&B"
    },
    {
      id: "musclerelax", g: "muscle", title: "Spasmolytics (baclofen, cyclobenzaprine, tizanidine)", also:["neuro"], alsoG:{neuro:"neurodeg"}, alias: ["Baclofen", "Cyclobenzaprine", "Tizanidine", "Skeletal muscle relaxants"],
      members: [["GABA-B agonist", "Baclofen"], ["Central, TCA-like", "Cyclobenzaprine"], ["Central α₂-agonist", "Tizanidine"]],
      moa: [
        "**Baclofen**: GABA-B receptor agonist in the **spinal cord** — “acts on the back”",
        "**Cyclobenzaprine**: acts in the CNS, mainly the **brainstem**; structurally related to **TCAs**",
        "**Tizanidine**: centrally acting **α₂-agonist**"
      ],
      use: [
        "Baclofen: **spasticity**, dystonia, [[ms|multiple sclerosis]]",
        "Cyclobenzaprine: **muscle spasms**",
        "Tizanidine: spasticity — [[ms|multiple sclerosis]], [[als|ALS]], [[cp|cerebral palsy]]"
      ],
      ae: ["**Sedation** (baclofen, cyclobenzaprine)", "Cyclobenzaprine: **anticholinergic** effects"],
      src: "FA"
    }
  ],

  /* ───────────────────────── PHARMACOLOGY: DRUG LISTS ───────────────────────── */
  lists: [
    { id: "sjsdrugs", title: "Stevens-Johnson syndrome / TEN", also:["immuno","micro","neuro"], items: ["Anti-epileptics — especially {{lamotrigine|lamotrigine}} (also {{phenytoin|phenytoin}}, {{carbamazepine|carbamazepine}})", "Allopurinol", "Sulfa drugs", "Penicillin"],
      tip: "**Steven Johnson has epileptic allergy to sulfa drugs and penicillin** (FA)", src: "FA" },
    { id: "cutvasc", title: "Cutaneous small-vessel vasculitis", items: ["Penicillins", "Cephalosporins", "Sulfonamides", "{{phenytoin|Phenytoin}}", "Allopurinol"],
      note: "Palpable purpura 7–10 days after the drug (or after infections such as HCV, HIV) — immune complex–mediated leukocytoclastic vasculitis; later organ involvement suggests a systemic vasculitis.", src: "FA" },
    { id: "fatredist", also:["micro"], title: "Fat redistribution", items: ["Protease inhibitors", "Glucocorticoids"], tip: "**Fat P**rotects **G**lutes (FA)", src: "FA" },
    { id: "teeth", also:["micro"], title: "Teeth discoloration", items: ["Tetracyclines"], tip: "**Teeth**racyclines (FA)", src: "FA" },
    { id: "tendon", also:["micro"], title: "Tendon & cartilage damage", items: ["Fluoroquinolones"], src: "FA" },
    { id: "avn", title: "Avascular necrosis — causes", items: ["**C**orticosteroids (glucocorticoids)", "Chronic **A**lcohol overuse", "**S**ickle cell disease", "**T**rauma — femoral neck fracture", "**S**LE", "The **B**ends (decompression sickness)", "**LE**gg-Calvé-Perthes disease", "**G**aucher disease", "**S**lipped capital femoral epiphysis"],
      tip: "**CASTS Bend LEGS** (FA)", note: "Classic site: femoral head — watershed area of the medial circumflex femoral artery. Groin pain, trouble bearing weight.", src: "FA · B&B" }
  ],

  /* ───────────────────────── PHARMACOLOGY: COMPARE TABLES & DIAGRAMS ───────────────────────── */
  compares: [
    {
      id: "coxcmp", title: "COX inhibitors at a glance",
      cols: ["", "COX target", "Anti-inflammatory", "Platelets", "Key adverse effects"],
      rows: [
        ["{{aspirin|Aspirin}}", "COX-1 + COX-2, **irreversible** (acetylation)", "Yes — high doses", "↓ For the platelet's life (7–10 days)", "Bleeding, gastric ulcers, tinnitus, Reye syndrome; reactions in asthma with nasal polyps"],
        ["{{nsaids|Other NSAIDs}}", "COX-1 + COX-2, reversible", "Yes", "↓ (reversible)", "Gastric ulcers, interstitial nephritis, renal ischemia, aplastic anemia"],
        ["{{celecoxib|Celecoxib}}", "**COX-2 only**, reversible", "Yes", "Spared — TXA₂ needs COX-1", "↑ Thrombosis (MI, stroke), sulfa allergy; less GI injury"],
        ["{{acetaminophen|Acetaminophen}}", "COX, mostly in the **CNS**", "**No**", "—", "Overdose → hepatic necrosis (NAPQI); antidote {{nac|N-acetylcysteine}}"]
      ],
      note: "Glucocorticoids act upstream: they inhibit phospholipase A₂ (and NF-κB) → block both prostaglandins and leukotrienes (FA arachidonic acid diagram).",
      src: "FA · B&B"
    },
    {
      id: "aspirindose", type: "bars", title: "Aspirin: effects by dose", cap: "Effects by dose (FA)", unit: "dose",
      cols: [["Low", "< 300 mg/day"], ["Intermediate", "300–2400 mg/day"], ["High", "2400–4000 mg/day"]],
      bars: [[1, "↓ Platelet aggregation (↓ TXA₂)"], [2, "Antipyretic, analgesic"], [3, "Anti-inflammatory"]],
      aside: ["Toxic doses", "Respiratory alkalosis early → mixed metabolic acidosis–respiratory alkalosis; treat with NaHCO₃"],
      note: "Uric acid: low doses ↓ urate excretion (they block secretion only); doses > 2.6 g/day are uricosuric (B&B).",
      src: "FA · B&B"
    },
    {
      id: "oasteps", tx: true, g: "joint", type: "stairs", title: "Osteoarthritis: treatment ladder", cap: "Treatment ladder (FA · B&B)",
      steps: ["Exercise, weight loss, activity modification", "Pain control — acetaminophen, NSAIDs", "Intra-articular glucocorticoid injection — short-term relief", "Total knee or hip replacement"],
      src: "FA · B&B"
    },
    {
      id: "rasteps", tx: true, g: "joint", type: "stairs", title: "Rheumatoid arthritis: treatment ladder", cap: "Treatment ladder (FA · B&B)",
      steps: ["DMARD — methotrexate (also sulfasalazine, leflunomide, hydroxychloroquine)", "Add a biologic — TNF-α inhibitor (infliximab, adalimumab, etanercept)"],
      base: [1, "Symptom relief", "NSAIDs, glucocorticoids"],
      note: "DMARDs protect the joints from destruction (B&B). Screen for latent TB (PPD) before a TNF-α inhibitor.",
      src: "FA · B&B"
    },
    {
      id: "osteosteps", tx: true, g: "bone", type: "stairs", title: "Osteoporosis: treatment ladder", cap: "Treatment ladder (FA · B&B · Pathoma)",
      steps: ["Bisphosphonate — first line", "Alternatives: teriparatide (builds bone), denosumab, raloxifene, romosozumab, calcitonin"],
      base: [1, "Everyone", "Weight-bearing exercise, calcium + vitamin D, stop smoking, avoid heavy alcohol"],
      note: "Pathoma: estrogen replacement is debated and not recommended for osteoporosis; glucocorticoids are contraindicated (they worsen bone loss).",
      src: "FA · B&B · Pathoma"
    },
    {
      id: "osteocmp", title: "Osteoporosis drugs at a glance",
      cols: ["", "Mechanism", "Bone effect", "Key adverse effects & notes"],
      rows: [
        ["{{bisphos|Bisphosphonates}}", "Pyrophosphate analogs → osteoclast inhibition and apoptosis", "↓ Resorption", "Esophagitis (oral); flu-like reaction (IV); jaw osteonecrosis; atypical femur fractures"],
        ["{{teriparatide}}", "Pulsatile PTH → osteoblasts", "**↑ Formation**", "Daily SC; transient hypercalcemia; theoretical osteosarcoma"],
        ["{{denosumab|Denosumab}}", "Antibody against RANKL", "↓ Resorption", "Human monoclonal antibody (-umab)"],
        ["{{denosumab|Romosozumab}}", "Sclerostin inhibitor", "↑ Formation !out", "—"],
        ["{{raloxifene}}", "SERM — estrogen agonist on bone, antagonist in breast and uterus", "↓ Resorption", "Hot flashes, DVT/PE; no endometrial cancer; also prevents breast cancer"],
        ["{{calcitonin}}", "Thyroid C-cell hormone acting on osteoclasts", "↓ Resorption", "Salmon calcitonin; also Paget disease"]
      ],
      src: "FA · B&B"
    },
    {
      id: "goutcmp", title: "Gout drugs at a glance",
      cols: ["", "Use", "Mechanism", "Key adverse effects & cautions"],
      rows: [
        ["{{nsaids|NSAIDs}} (indomethacin)", "Acute", "↓ Prostaglandins", "GI, renal; use salicylates with caution"],
        ["{{ics|Glucocorticoids}}", "Acute", "Anti-inflammatory — oral, intra-articular or parenteral", "—"],
        ["{{colchicine}}", "Acute + prophylaxis", "Binds tubulin → ↓ neutrophil chemotaxis and degranulation", "GI, neuromyopathy, myelosuppression"],
        ["{{xoi|Allopurinol, febuxostat}}", "Chronic", "↓ Uric acid **production** (xanthine oxidase)", "↑ Azathioprine/6-MP toxicity; allopurinol SJS, DRESS"],
        ["{{probenecid}}", "Chronic", "↑ Uric acid **excretion** (blocks PCT reabsorption)", "Uric acid stones; sulfa drug"],
        ["{{pegloticase}}", "Chronic, refractory", "Uricase: uric acid → allantoin", "IV every 2 weeks"]
      ],
      note: "Starting urate-lowering therapy can trigger a flare — cover with NSAIDs or colchicine (B&B). Drugs that raise urate: pyrazinamide, thiazides, furosemide, niacin, cyclosporine (FA).",
      src: "FA · B&B"
    },
    {
      id: "crystals", tx: true, g: "joint", dx: ["gout", "cppd"], title: "Gout vs pseudogout (CPPD)",
      cols: ["", "Gout", "Pseudogout (CPPD)"],
      rows: [
        ["Crystal", "Monosodium urate — **needle-shaped**", "Calcium pyrophosphate — **rhomboid**"],
        ["Birefringence", "**Negative** — yellow when parallel to the light, blue when perpendicular", "**Weakly positive** — **blue when parallel**"],
        ["Classic joint", "Big-toe MTP (podagra)", "Knee"],
        ["Who", "Men; hyperuricemia (90% underexcretion); meat, alcohol, diuretics", "> 50 years, men = women; hemochromatosis, hyperparathyroidism, joint trauma"],
        ["Other findings", "Tophi — ear, olecranon bursa, Achilles tendon", "Chondrocalcinosis on x-ray"],
        ["Acute treatment", "NSAIDs (indomethacin), glucocorticoids, colchicine", "NSAIDs, colchicine, glucocorticoids (intra-articular)"],
        ["Prevention", "Allopurinol, febuxostat, probenecid, pegloticase", "Colchicine"]
      ],
      tip: "The **blue P's** of CPPD: **b**lue when **p**arallel, **p**ositive birefringence, calcium **p**yrophosphate, **p**seudogout (FA)",
      src: "FA · B&B · Pathoma"
    },
    {
      id: "oara", tx: true, g: "joint", dx: ["oa", "ra"], title: "Osteoarthritis vs rheumatoid arthritis",
      cols: ["", "Osteoarthritis", "Rheumatoid arthritis"],
      rows: [
        ["Cause", "Mechanical wear and tear — age, obesity, joint trauma", "Autoimmune — HLA-DR4, women, smoking; RF, anti-CCP (more specific)"],
        ["Pain", "After use, end of day; better with rest", "Morning stiffness > 1 hour; better with use"],
        ["Joints", "Asymmetric, weight-bearing; DIP (Heberden), PIP (Bouchard), 1st CMC — not MCP", "Symmetric; MCP, PIP, wrist — not DIP or 1st CMC"],
        ["Findings", "Osteophytes, subchondral sclerosis and cysts; noninflammatory fluid (WBC < 2000/mm³)", "Pannus, erosions, juxta-articular osteopenia; swan neck, boutonniere, ulnar deviation"],
        ["Systemic", "None", "Fever, fatigue; nodules, ILD, serositis, Felty syndrome, AA amyloidosis"],
        ["Treatment", "Activity modification, acetaminophen, NSAIDs, intra-articular glucocorticoids", "NSAIDs, glucocorticoids, DMARDs (methotrexate, sulfasalazine), biologics (TNF-α inhibitors)"]
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "bonelabs", tx: true, g: "bone", title: "Lab values in bone disorders",
      cols: ["", "Ca²⁺", "PO₄³⁻", "ALP", "PTH", "Treatment / notes"],
      rows: [
        ["[[osteoporosis|Osteoporosis]]", "—", "—", "—", "—", "Normal labs (with low vitamin D: ↑ PTH, normal Ca²⁺); bisphosphonates first"],
        ["[[osteopetrosis|Osteopetrosis]]", "— / ↓", "—", "—", "—", "Bone marrow transplant; Ca²⁺ ↓ in severe disease"],
        ["[[paget|Paget disease of bone]]", "—", "—", "↑", "—", "Bisphosphonates, calcitonin"],
        ["[[hpt1|1° hyperparathyroidism]] (osteitis fibrosa cystica)", "↑", "↓", "↑", "↑", "Primary change: ↑ PTH → parathyroidectomy"],
        ["[[hpt2|2° hyperparathyroidism]] (CKD)", "↓", "↑", "↑", "↑", "Primary change: ↓ Ca²⁺ (CKD: ↓ PO₄³⁻ excretion, ↓ active vitamin D) → phosphate binders, cinacalcet"],
        ["[[rickets|Osteomalacia / rickets]]", "↓", "↓", "↑", "↑", "Vitamin D + calcium"],
        ["Hypervitaminosis D", "↑", "↑", "—", "↓", "Oversupplementation or granulomatous disease (sarcoidosis)"]
      ],
      src: "FA · B&B"
    },
    {
      id: "dmardcmp", title: "DMARDs & rheum immunosuppressants",
      cols: ["", "Mechanism", "Main rheum uses", "Watch for"],
      rows: [
        ["{{methotrexate}}", "Dihydrofolate reductase inhibitor", "RA, psoriasis, vasculitis; steroid-sparing in myositis", "Myelosuppression (leucovorin rescue), hepatotoxicity, mucositis, pulmonary fibrosis, teratogen"],
        ["{{leflunomide}}", "Dihydroorotate dehydrogenase → ↓ pyrimidines", "RA, psoriatic arthritis", "Diarrhea, hepatotoxicity, hypertension, teratogen"],
        ["{{hcq|Hydroxychloroquine}}", "TLR blockade; ↑ pH in immune cells", "SLE, RA", "Retinopathy, myopathy"],
        ["{{sulfasalazine}}", "Sulfapyridine + 5-ASA", "RA (also ulcerative colitis)", "Sulfa toxicity, reversible oligospermia"],
        ["{{thiopurines|Azathioprine}}", "→ 6-MP → ↓ purine synthesis", "RA, SLE; steroid-sparing in myositis", "Myelosuppression; toxic with allopurinol"],
        ["{{mycophenolate}}", "IMP dehydrogenase → ↓ purines", "Glucocorticoid-sparing in rheumatic disease", "GI upset, pancytopenia, invasive CMV"],
        ["{{cyclophosphamide|Cyclophosphamide}}", "Alkylating agent (DNA cross-links)", "Vasculitis (PAN, GPA, MPA, EGPA), SLE, glomerulonephritis", "Myelosuppression, hemorrhagic cystitis (mesna), SIADH"],
        ["{{calcineurin|Cyclosporine}}", "Calcineurin inhibitor → no IL-2", "RA, psoriasis", "Nephrotoxicity, hypertension, gingival hyperplasia, hirsutism"],
        ["{{tnfi|TNF-α inhibitors}}", "Decoy receptor or anti-TNF antibody", "RA, ankylosing spondylitis, psoriasis (antibodies: IBD)", "Latent TB reactivation (screen first), drug-induced lupus"],
        ["{{ics|Glucocorticoids}}", "Inhibit NF-κB and phospholipase A₂", "Flares of nearly all; PMR, giant cell arteritis", "Cushing, osteoporosis, AVN, hyperglycemia"]
      ],
      src: "FA · B&B"
    },
    {
      id: "vasccmp", tx: true, g: "vasc", title: "Vasculitides: treatment summary",
      cols: ["", "Vessels", "Classic clues", "Treatment"],
      rows: [
        ["[[gca|Giant cell (temporal) arteritis]]", "Large", "Female > 50: headache, jaw claudication, ↑ ESR; with PMR", "**High-dose glucocorticoids** — before the biopsy"],
        ["[[takayasu|Takayasu arteritis]]", "Large", "Asian female < 40: weak arm pulses (“pulseless disease”)", "Glucocorticoids"],
        ["[[buerger|Buerger disease]]", "Medium", "Heavy smoker, male < 40: claudication, gangrene, Raynaud", "**Smoking cessation**"],
        ["[[kawasaki|Kawasaki disease]]", "Medium", "Asian child < 4: CRASH and burn; coronary aneurysms", "**IVIG + aspirin**"],
        ["[[pan|Polyarteritis nodosa]]", "Medium", "Hepatitis B; renal microaneurysms; spares the lungs", "Glucocorticoids + cyclophosphamide"],
        ["[[gpa|Granulomatosis with polyangiitis]]", "Small", "Sinuses + lungs + kidneys; PR3-ANCA (c-ANCA)", "Glucocorticoids + rituximab or cyclophosphamide"],
        ["[[mpa|Microscopic polyangiitis]]", "Small", "Lungs + kidneys, no granulomas or nasopharynx; MPO-ANCA (p-ANCA)", "Cyclophosphamide + glucocorticoids"],
        ["[[egpa|Eosinophilic granulomatosis with polyangiitis]]", "Small", "Asthma, sinusitis, eosinophilia, neuropathy; MPO-ANCA, ↑ IgE", "Glucocorticoids + cyclophosphamide (B&B)"],
        ["[[igav|IgA vasculitis]]", "Small", "Child after a URI: buttock/leg purpura, arthralgia, abdominal pain", "Supportive; ± glucocorticoids"]
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "blistercmp", tx: true, g: "blister", dx: ["pemphigus", "bp", "dh"], title: "Autoimmune blistering disorders",
      cols: ["", "Pemphigus vulgaris", "Bullous pemphigoid", "Dermatitis herpetiformis"],
      rows: [
        ["Antibody target", "IgG vs **desmoglein** 3 ± 1 (desmosomes)", "IgG vs **hemidesmosomes** (basement membrane)", "**IgA** at the tips of dermal papillae"],
        ["Blister", "Flaccid, intraepidermal — acantholysis (“row of tombstones”)", "Tense, subepidermal, with eosinophils", "Pruritic grouped papules and vesicles — elbows, knees, buttocks"],
        ["Oral mucosa", "Involved", "Spared", "—"],
        ["Nikolsky sign", "⊕", "⊝", "—"],
        ["Immunofluorescence", "Reticular, around epidermal cells", "Linear, at the dermal-epidermal junction", "IgA deposits in dermal papillae"],
        ["Association", "Older adults; potentially fatal (infection)", "Elderly; less severe", "**Celiac disease**"],
        ["Treatment", "Immunosuppressants", "Immunosuppressants", "**Dapsone** + **gluten-free diet**"]
      ],
      note: "Pemphigus and pemphigoid are type II hypersensitivity reactions. Nikolsky ⊕ also in SJS/TEN and staphylococcal scalded skin syndrome — SSSS splits only the stratum granulosum and spares the mucosa.",
      src: "FA · B&B · Pathoma"
    },
    {
      id: "nmjcmp", also:["neuro"], alsoG:{neuro:"demy"}, tx: true, g: "muscle", dx: ["mg", "lems"], title: "Myasthenia gravis vs Lambert-Eaton",
      cols: ["", "Myasthenia gravis", "Lambert-Eaton (LEMS)"],
      rows: [
        ["Antibody", "Postsynaptic **ACh receptor**", "Presynaptic **voltage-gated Ca²⁺ channel**"],
        ["With muscle use", "**Worsens** (fatigable weakness)", "**Improves**"],
        ["Pattern", "Ptosis, diplopia, bulbar weakness; reflexes spared", "Proximal weakness + **autonomic** symptoms (dry mouth, constipation, impotence); hyporeflexia"],
        ["Associated with", "**Thymoma**, thymic hyperplasia", "**Small cell lung cancer**"],
        ["AChE inhibitor", "**Reverses** symptoms", "Minimal effect"],
        ["Treatment", "{{achei|Pyridostigmine}}, immunosuppressants, thymectomy", "Treat the cancer; amifampridine (↑ ACh release) !out"]
      ],
      tip: "**L** comes before **M** — LEMS hits the presynaptic side (FA)",
      src: "FA · B&B · Pathoma"
    }
  ],

  /* ───────────────────────── TREATMENT REFERENCE ───────────────────────── */
  txGroups: [
    { id: "bone", name: "Bone disorders & bone tumors", order: ["osteoporosis", "osteopetrosis", "rickets", "paget", "osteomyelitis", "bonetumors"] },
    { id: "joint", name: "Osteoarthritis, RA & crystal arthritis", order: ["oa", "ra", "gout", "cppd", "septic"] },
    { id: "spa", name: "Seronegative spondyloarthritis", order: ["ankspond", "psa", "reactive"] },
    { id: "ct", name: "Connective tissue diseases", order: ["sle", "druglupus", "neolupus", "aps", "sclero", "raynaud", "sjogren"] },
    { id: "vasc", name: "Vasculitides", order:["gca","takayasu","buerger","kawasaki","pan","ancavasc","gpa","mpa","egpa","igav"] },
    { id: "muscle", name: "Muscle & neuromuscular junction", order: ["pmr", "fibro", "myositis", "mg", "lems", "mh"] },
    { id: "skin", name: "Inflammatory & pigment skin disorders", order: ["acne", "psoriasis", "eczema", "contact", "sebderm", "urticaria", "lichenplanus", "pityriasis", "vitiligo", "melasma", "alopecia"] },
    { id: "blister", name: "Blistering diseases & severe drug eruptions", order: ["pemphigus", "bp", "dh", "em", "sjs", "ssss"] },
    { id: "skininf", name: "Skin infections", order:["abscess","necfasc","warts","versicolor","tinea","cellulitis","scabies","lice"] },
    { id: "skinca", name: "Skin cancer & vascular tumors", order:["scc","ak","bcc","keratoacanthoma","melanoma","hemangioma"] }
  ],

  dx: [
    /* Bone */
    { id: "osteoporosis", g: "bone", name: "Osteoporosis", diagram: "osteosteps", note: "↓ Trabecular and cortical bone mass with normal mineralization and normal labs. Mostly postmenopausal (estrogen loss → ↑ RANKL, ↓ OPG) or age-related; secondary causes include glucocorticoids, alcohol, smoking, hyperparathyroidism, hyperthyroidism, myeloma, malabsorption. Diagnose by DEXA T-score ≤ −2.5 or a fragility fracture; screen women ≥ 65 once.",
      lines: [
        ["chronic", "Everyone", "Weight-bearing exercise, {{vitd|calcium + vitamin D}}, stop smoking, avoid heavy alcohol"],
        ["first", "First line", "**{{bisphos|Bisphosphonates}}** (B&B)"],
        ["next", "Builds bone", "**{{teriparatide}}** — pulsatile PTH analog"],
        ["next", "Other options", "{{denosumab|Denosumab}} (anti-RANKL), {{raloxifene}} (SERM), {{denosumab|romosozumab}} (sclerostin inhibitor), {{calcitonin}}"],
        ["avoid", "Bone-losing drugs", "**Glucocorticoids** (Pathoma: contraindicated); also depot medroxyprogesterone, GnRH agonists, aromatase inhibitors, anticonvulsants, heparin, {{ppi|PPIs}}, excess thyroid hormone"],
        ["note", "Estrogen", "Hormone replacement for osteoporosis is debated — not recommended (Pathoma)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "osteopetrosis", g: "bone", name: "Osteopetrosis", note: "Defective osteoclasts (eg, carbonic anhydrase II mutation — can't acidify bone) → dense, brittle “stone bone”; marrow crowded out → pancytopenia, extramedullary hematopoiesis; cranial nerve palsies from narrowed foramina.",
      lines: [["definitive", "Treat", "**Bone marrow transplant** — potentially curative, because osteoclasts come from monocytes"]],
      src: "FA · B&B · Pathoma" },
    { id: "rickets", g: "bone", name: "Rickets & osteomalacia", note: "Defective mineralization of osteoid (osteomalacia) or growth-plate cartilage (rickets, children), usually from vitamin D deficiency: ↓ Ca²⁺ and PO₄³⁻, ↑ PTH, ↑ ALP. Rickets: genu varum, rachitic rosary, craniotabes. Osteomalacia: bone pain, pseudofractures (Looser zones).",
      lines: [
        ["first", "Treat", "**{{vitd|Vitamin D + calcium}}** supplements (B&B)"],
        ["chronic", "Prevent", "Oral vitamin D for **breastfed infants**; darker skin and prematurity predispose (FA)"],
        ["note", "Causes", "Little sun, poor diet, malabsorption (celiac disease, CF, IBD), liver or kidney failure (no vitamin D activation)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "paget", g: "bone", name: "Paget disease of bone", note: "↑ Osteoclast activity followed by disordered osteoblast activity → thick but weak “mosaic” bone: isolated ↑ ALP (normal Ca²⁺, PO₄³⁻, PTH); bigger hat size, hearing loss, chalk-stick fractures; high-output heart failure (AV shunts); ↑ osteosarcoma risk.",
      lines: [
        ["first", "Treat", "**{{bisphos|Bisphosphonates}}**"],
        ["next", "Also", "{{calcitonin}} — inhibits osteoclasts (B&B · Pathoma)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "osteomyelitis", also:["micro"], alsoG:{micro:"syn"}, g: "bone", name: "Osteomyelitis", note: "S aureus most often; S epidermidis (prostheses), Salmonella (sickle cell disease), Pseudomonas (plantar puncture wounds, diabetes, IV drug use). Children: hematogenous, to the metaphysis. Diagnose with x-ray, MRI, bone biopsy and cultures.",
      lines: [["first", "Treat", "**Antibiotics** (± surgery)"]],
      src: "FA · Pathoma" },
    { id: "bonetumors", g: "bone", name: "Primary bone tumors", note: "Metastases are more common than primary bone tumors.",
      lines: [
        ["first", "Osteoid osteoma", "Night pain **relieved by NSAIDs or aspirin** — osteoblastoma (> 2 cm, spine) isn't"],
        ["definitive", "Osteosarcoma", "**Surgical resection** (en bloc; limb salvage when possible) **+ chemotherapy** for everyone — often neoadjuvant, since micrometastases are assumed (B&B)"],
        ["first", "Ewing sarcoma", "Aggressive with early metastasis but **chemotherapy-responsive** — surgery, chemotherapy, radiation"],
        ["definitive", "Osteochondroma", "Simple excision; stops growing when the growth plate closes; rarely → chondrosarcoma (B&B)"],
        ["note", "Simple bone cyst", "Observation with serial x-rays — often improves on its own (B&B)"]
      ], tip: "Ewing sarcoma t(11;22): **11 + 22 = 33** — Patrick Ewing's jersey (FA)", src: "FA · B&B · Pathoma" },

    /* Joints */
    { id: "oa", g: "joint", name: "Osteoarthritis", diagram: "oasteps", note: "Mechanical degeneration of articular cartilage — age, obesity, joint trauma. Pain after use, better with rest; osteophytes, Heberden (DIP) and Bouchard (PIP) nodes; noninflammatory synovial fluid.",
      lines: [
        ["first", "Everyone", "Exercise, **weight loss**, activity modification"],
        ["first", "Pain", "**{{acetaminophen}}**, **{{nsaids|NSAIDs}}**"],
        ["next", "Short-term relief", "**Intra-articular {{ics|glucocorticoid}}** injection"],
        ["definitive", "End stage", "**Total knee or hip replacement** (B&B)"]
      ], src: "FA · B&B" },
    { id: "ra", g: "joint", name: "Rheumatoid arthritis", diagram: "rasteps", note: "Autoimmune synovitis → pannus → erosions: symmetric MCP/PIP/wrist, morning stiffness > 1 hour; RF and anti-CCP; HLA-DR4. Extra-articular: nodules, ILD, serositis, anemia of chronic disease, Felty syndrome (splenomegaly + neutropenia), AA amyloidosis, Sjögren, scleritis.",
      lines: [
        ["first", "Symptoms", "**{{nsaids|NSAIDs}}**, **{{ics|glucocorticoids}}**"],
        ["chronic", "DMARD", "**{{methotrexate}}** — protects the joints; others: {{sulfasalazine}}, {{leflunomide}}, {{hcq|hydroxychloroquine}}, {{thiopurines|azathioprine}}, {{calcineurin|cyclosporine}} (B&B)"],
        ["next", "Biologic", "**{{tnfi|TNF-α inhibitors}}** — screen for latent TB first (PPD); {{rituximab}} (anti-CD20)"],
        ["note", "Felty syndrome", "Improves with RA therapy (B&B)"],
        ["note", "Long term", "↑ **Coronary disease** — the leading cause of death; secondary (AA) amyloidosis (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "gout", g: "joint", name: "Gout", note: "Needle-shaped, negatively birefringent urate crystals: podagra, tophi. Hyperuricemia from underexcretion (90%: idiopathic, renal failure, thiazides) or overproduction (Lesch-Nyhan, PRPP excess, tumor lysis); alcohol and von Gierke disease do both. Attacks follow purine-rich meals, alcohol, trauma, surgery, dehydration or diuresis.",
      lines: [
        ["acute", "Attack", "**{{nsaids|NSAIDs}}** (eg, indomethacin), **{{ics|glucocorticoids}}** (oral, intra-articular or parenteral), **{{colchicine}}**"],
        ["chronic", "Prevent", "**{{xoi|Xanthine oxidase inhibitors}}** — allopurinol; febuxostat 2nd line"],
        ["next", "Also", "{{probenecid}} (uricosuric); {{pegloticase}} for severe refractory gout"],
        ["note", "Starting therapy", "Give NSAID or colchicine cover — the urate shift can trigger a flare (B&B)"],
        ["avoid", "Aspirin", "Low-dose salicylates ↓ urate excretion — not used for gout pain"],
        ["avoid", "Interaction", "XO inhibitors + {{thiopurines|azathioprine or 6-MP}} → marrow toxicity"],
        ["avoid", "Urate-raising drugs", "Thiazides, loop diuretics, niacin, pyrazinamide, cyclosporine"]
      ], tip: "Chronic gout: **All painful flares are preventable** — Allopurinol, Pegloticase, Febuxostat, Probenecid (FA)", src: "FA · B&B · Pathoma" },
    { id: "cppd", g: "joint", name: "Calcium pyrophosphate deposition (pseudogout)", note: "Rhomboid, weakly ⊕ birefringent crystals (blue when parallel); chondrocalcinosis; knee most often; age > 50. Linked to hemochromatosis, hyperparathyroidism and joint trauma; flares after surgery (eg, parathyroidectomy).",
      lines: [
        ["acute", "Attack", "**Intra-articular {{ics|glucocorticoid}}**, **{{nsaids|NSAIDs}}**, **{{colchicine}}**"],
        ["chronic", "Prevent attacks", "**{{colchicine}}**"],
        ["note", "Chronic arthropathy", "Pseudo-osteoarthritis — treat like [[oa|osteoarthritis]] (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "septic", also:["micro"], alsoG:{micro:"syn"}, g: "joint", name: "Septic arthritis", note: "Acute monoarthritis is an emergency — exclude septic arthritis and gout. S aureus, streptococci, N gonorrhoeae (young adults); purulent fluid, WBC > 50,000/mm³. Disseminated gonococcal infection: purulent arthritis, or polyarthralgia + tenosynovitis + pustules.",
      lines: [["acute", "Treat", "**Antibiotics** + joint **aspiration and drainage** (± debridement) — prevents irreversible joint damage"]],
      src: "FA · B&B · Pathoma" },

    /* Seronegative spondyloarthritis */
    { id: "ankspond", g: "spa", name: "Ankylosing spondylitis", note: "HLA-B27; young men: inflammatory back pain (better with exercise), sacroiliitis → bamboo spine; enthesitis (heel pain), dactylitis, uveitis, aortic regurgitation, restrictive lung disease.",
      lines: [
        ["first", "Treat", "**{{nsaids|NSAIDs}}**"],
        ["next", "Next", "**{{tnfi|TNF-α inhibitors}}** — infliximab, adalimumab, etanercept"]
      ], src: "FA · B&B · Pathoma" },
    { id: "psa", g: "spa", name: "Psoriatic arthritis", note: "In < 1/3 of psoriasis patients (more with nail disease): asymmetric, DIP joints, dactylitis (“sausage digits”), pencil-in-cup deformity, sacroiliitis, enthesitis.",
      lines: [
        ["first", "Mild", "{{nsaids|NSAIDs}} !out"],
        ["chronic", "DMARD", "**{{leflunomide}}** (FA · B&B)"],
        ["next", "Also", "{{methotrexate}}; biologics — {{tnfi|TNF-α inhibitors}}, {{psorbio|IL-17/IL-23 inhibitors}} — which treat the skin too !out"]
      ], src: "FA · B&B · Pathoma" },
    { id: "reactive", g: "spa", name: "Reactive arthritis", note: "Days to weeks after a GI (Shigella, Salmonella, Yersinia, Campylobacter, C difficile) or Chlamydia infection: asymmetric oligoarthritis (knees), conjunctivitis, urethritis; enthesitis, dactylitis, keratoderma blennorrhagicum.",
      lines: [
        ["note", "Course", "Usually resolves in 6–12 months (B&B)"],
        ["first", "Symptoms", "{{nsaids|NSAIDs}} !out"]
      ], tip: "**Can't see, can't pee, can't bend my knee** (FA)", src: "FA · B&B" },

    /* Connective tissue diseases */
    { id: "sle", g: "ct", name: "Systemic lupus erythematosus", note: "Type III (and II) hypersensitivity: ANA (sensitive), anti-dsDNA and anti-Sm (specific), ↓ C3/C4; early complement deficiency predisposes. Malar or discoid rash, photosensitivity, nonerosive arthritis, serositis, cytopenias, nephritis (diffuse proliferative most common), Libman-Sacks endocarditis, seizures or psychosis.",
      lines: [
        ["chronic", "Everyone", "**Avoid sunlight** — it triggers flares"],
        ["first", "Flares", "**{{ics|Glucocorticoids}}**"],
        ["chronic", "Antimalarial", "{{hcq|Hydroxychloroquine}} (B&B)"],
        ["next", "Severe or refractory", "Other immunosuppressants — {{cyclophosphamide|cyclophosphamide}} (glomerulonephritis), {{thiopurines|azathioprine}}, {{mycophenolate}}"],
        ["note", "Causes of death", "Renal failure, infection (immunosuppression), accelerated coronary disease"],
        ["note", "Pregnancy", "Anti-SSA (Ro) → [[neolupus|neonatal lupus]]; antiphospholipid antibodies → [[aps|APS]]"]
      ], tip: "**RASH OR PAIN**: Rash, Arthritis, Serositis, Hematologic, Oral ulcers, Renal, Photosensitivity, ANA, Immunologic, Neurologic (FA)", src: "FA · B&B · Pathoma" },
    { id: "druglupus", parent:"sle", rel:"type", g: "ct", name: "Drug-induced lupus", note: "Anti-histone antibodies (ANA ⊕ by definition): rash, arthritis, cytopenias; kidney and CNS spared. Hydralazine, procainamide, quinidine, isoniazid; also TNF-α inhibitors.",
      lines: [["first", "Treat", "**Stop the drug** — it resolves"]],
      src: "FA · B&B · Pathoma" },
    { id: "neolupus", parent:"sle", rel:"comp", g: "ct", name: "Neonatal lupus", note: "Maternal anti-SSA (Ro) / anti-SSB (La) cross the placenta (mothers with SLE or Sjögren): annular rash on the face and scalp, transaminitis, cytopenias, **congenital complete heart block**.",
      lines: [
        ["chronic", "Screen", "Check anti-SSA/SSB in pregnant patients with SLE or Sjögren (Pathoma)"],
        ["note", "Heart block", "Often does **not** respond to steroids (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "sclero", g: "ct", name: "Systemic sclerosis (scleroderma)", note: "Autoimmunity + vasculopathy + fibrosis. Diffuse: widespread skin, early visceral disease; anti-Scl-70 (topoisomerase I), anti-RNA polymerase III. Limited: CREST (Calcinosis, Raynaud, Esophageal dysmotility, Sclerodactyly, Telangiectasia), anti-centromere, milder course.",
      lines: [
        ["note", "Approach", "Treat **each organ** — immunosuppressants have little proven benefit (B&B)"],
        ["acute", "Renal crisis", "**{{acei|ACE inhibitors}}** — malignant hypertension + acute kidney injury"],
        ["first", "Raynaud", "**{{ccb|Calcium channel blockers}}**"],
        ["first", "Reflux, dysmotility", "**{{ppi|Proton pump inhibitors}}** (B&B)"],
        ["next", "Pulmonary hypertension", "{{era|Endothelin antagonists}}, {{pde5|PDE-5 inhibitors}}, {{prostacyclin|prostacyclins}} (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "raynaud", g: "ct", name: "Raynaud phenomenon", note: "Small-artery vasospasm with cold or stress: white → blue → red. Raynaud disease = primary; Raynaud syndrome = secondary to MCTD, SLE or CREST (digital ulcers); also in Buerger disease.",
      lines: [["first", "Treat", "**{{ccb|Calcium channel blockers}}**"]],
      src: "FA · B&B" },
    { id: "sjogren", g: "ct", name: "Sjögren syndrome", note: "Lymphocytic destruction of lacrimal and salivary glands: dry eyes, dry mouth, caries, parotid enlargement; ANA, RF, anti-SSA/SSB; often with RA. ↑ B-cell (MALT) lymphoma — persistent unilateral gland swelling.",
      lines: [
        ["first", "Dry mouth", "Good oral hygiene, **artificial saliva**"],
        ["next", "Stimulate saliva", "**{{cholinagon|Pilocarpine}}** — muscarinic agonist (B&B)"],
        ["next", "Extraglandular disease", "Sometimes {{ics|glucocorticoids}} (B&B)"],
        ["note", "Pregnancy", "Anti-SSA → risk of [[neolupus|neonatal lupus]] and heart block"]
      ], src: "FA · B&B · Pathoma" },

    /* Vasculitides */
    { id: "gca", also:["neuro"], alsoG:{neuro:"ha"}, g: "vasc", name: "Giant cell (temporal) arteritis", note: "Female > 50: unilateral headache, temporal artery tenderness, jaw claudication; ↑ ESR (IL-6 tracks activity); focal granulomas. Risk of irreversible blindness (anterior ischemic optic neuropathy). Associated with polymyalgia rheumatica.",
      lines: [
        ["acute", "Treat at once", "**High-dose {{ics|glucocorticoids}}** — **before** the temporal artery biopsy, to prevent blindness"],
        ["note", "Diagnose", "Temporal artery biopsy — lesions are segmental, so take a long segment (Pathoma)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "takayasu", g: "vasc", name: "Takayasu arteritis", note: "Asian female < 40: “pulseless disease” — weak arm pulses, BP differences between limbs, bruits; fever, night sweats, arthritis; granulomatous aortic arch; ↑ ESR.",
      lines: [["first", "Treat", "**{{ics|Glucocorticoids}}**"]],
      src: "FA · B&B · Pathoma" },
    { id: "buerger", g: "vasc", name: "Buerger disease (thromboangiitis obliterans)", note: "Heavy smokers, male < 40: claudication, gangrene and autoamputation of digits, superficial nodular phlebitis, Raynaud phenomenon; segmental thrombosing vasculitis.",
      lines: [["first", "Treat", "**Smoking cessation**"]],
      src: "FA · B&B · Pathoma" },
    { id: "kawasaki", g: "vasc", name: "Kawasaki disease", note: "Asian child < 4 with fever ≥ 5 days: bilateral nonexudative Conjunctivitis, desquamating Rash, cervical Adenopathy, Strawberry tongue, Hand-foot edema and erythema. Feared: **coronary artery aneurysms** → thrombosis or rupture.",
      lines: [
        ["first", "Treat", "**{{ivig|IVIG}}** + **{{aspirin}}**"],
        ["note", "Aspirin in a child", "The one exception to avoiding aspirin in children (Reye syndrome) (B&B)"]
      ], tip: "**CRASH and burn** on a Kawasaki (FA)", src: "FA · B&B · Pathoma" },
    { id: "pan", g: "vasc", name: "Polyarteritis nodosa", note: "Middle-aged men; hepatitis B in 30%: fever, weight loss, abdominal pain and melena, hypertension, neuropathy, skin nodules, renal damage; transmural fibrinoid necrosis of different ages; renal microaneurysms (“string of pearls”); spares the lungs.",
      lines: [["first", "Treat", "**{{ics|Glucocorticoids}} + {{cyclophosphamide|cyclophosphamide}}** — fatal if untreated (Pathoma)"]],
      tip: "PAN usually affects the **SKIN**: Skin, Kidneys, Intestines, Nerves (FA)", src: "FA · B&B · Pathoma" },
    {id:"ancavasc", g:"vasc", name:"ANCA-associated vasculitis",
     note:"Small-vessel vasculitis with ANCA and pauci-immune glomerulonephritis: **GPA** (PR3-ANCA/c-ANCA, granulomas, upper airway), **MPA** (MPO-ANCA/p-ANCA, no granulomas), **EGPA** (asthma, eosinophilia, MPO-ANCA) (FA · Pathoma).",
     lines:[["first","Treat","**{{ics|Glucocorticoids}}** + **{{cyclophosphamide|cyclophosphamide}}** or {{rituximab}}"],["note","Course","Relapses are common (Pathoma)"]],
     src:"FA · B&B · Pathoma"},
    { id: "gpa", parent:"ancavasc", rel:"type", g: "vasc", name: "Granulomatosis with polyangiitis", note: "Upper airway (sinusitis, septal perforation, otitis media) + lungs (hemoptysis, nodules) + kidneys (pauci-immune RPGN); PR3-ANCA (c-ANCA). Formerly Wegener granulomatosis.",
      lines: [
        ["first", "Treat", "**{{ics|Glucocorticoids}}** + **{{rituximab}}** or **{{cyclophosphamide|cyclophosphamide}}**"],
        ["note", "Course", "Relapses are common (Pathoma)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "mpa", parent:"ancavasc", rel:"type", g: "vasc", name: "Microscopic polyangiitis", note: "Like GPA but no nasopharyngeal disease and no granulomas: lungs, kidneys (pauci-immune glomerulonephritis), palpable purpura; MPO-ANCA (p-ANCA).",
      lines: [
        ["first", "Treat", "**{{cyclophosphamide|Cyclophosphamide}} + {{ics|glucocorticoids}}**"],
        ["note", "Course", "Relapses are common (Pathoma)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "egpa", parent:"ancavasc", rel:"type", g: "vasc", name: "Eosinophilic granulomatosis with polyangiitis", note: "Asthma, sinusitis, skin nodules or purpura, peripheral neuropathy (wrist or foot drop); heart, GI and kidney involvement; eosinophilia, ↑ IgE, MPO-ANCA (p-ANCA). Formerly Churg-Strauss syndrome.",
      lines: [["first", "Treat", "**{{ics|Glucocorticoids}}**, **{{cyclophosphamide|cyclophosphamide}}** (B&B)"]],
      src: "B&B · FA · Pathoma" },
    { id: "igav", g: "vasc", name: "IgA vasculitis (Henoch-Schönlein purpura)", note: "The most common childhood vasculitis, often after a URI: palpable purpura on the buttocks and legs, arthralgias, abdominal pain (intussusception); IgA immune complexes, with IgA nephropathy.",
      lines: [
        ["first", "Most", "**Supportive care** — self-limited, but may recur"],
        ["next", "Severe", "{{ics|Glucocorticoids}} (B&B: ± cyclophosphamide, rarely)"]
      ], src: "FA · B&B · Pathoma" },

    /* Muscle & NMJ */
    { id: "pmr", g: "muscle", name: "Polymyalgia rheumatica", note: "Age > 50, women: pain and stiffness of shoulders and hips, worst in the morning; no weakness, normal CK; ↑ ESR and CRP. Associated with giant cell arteritis.",
      lines: [
        ["first", "Treat", "**Low-dose {{ics|glucocorticoids}}** — rapid response"],
        ["note", "Watch for", "[[gca|Giant cell arteritis]] — headache, jaw claudication, visual symptoms"]
      ], src: "FA · B&B" },
    { id: "fibro", g: "muscle", name: "Fibromyalgia", note: "Women 20–50: chronic widespread pain, tender points, stiffness, poor sleep, fatigue, “fibro fog”; normal ESR, CK and muscle biopsy; depression or anxiety common.",
      lines: [
        ["first", "Everyone", "**Regular exercise**"],
        ["first", "Drugs", "Antidepressants — **{{tca|TCAs}}** (amitriptyline), **{{snri|SNRIs}}** (FA)"],
        ["next", "Also", "Neuropathic pain drugs — **{{gabapentinoids|gabapentinoids}}** (FA)"]
      ], src: "FA · B&B" },
    { id: "myositis", g: "muscle", name: "Polymyositis & dermatomyositis", note: "Symmetric proximal muscle weakness, ↑ CK, ANA; anti-Jo-1, anti-SRP, anti-Mi-2. Polymyositis: endomysial CD8⁺ T cells. Dermatomyositis: perimysial CD4⁺ T cells + Gottron papules, heliotrope rash, shawl-and-face rash, mechanic's hands.",
      lines: [
        ["first", "Initial", "**{{ics|Glucocorticoids}}** (prednisone)"],
        ["chronic", "Steroid-sparing", "**{{thiopurines|Azathioprine}}** or **{{methotrexate}}** (B&B)"],
        ["note", "Dermatomyositis", "↑ Risk of **occult malignancy** (mostly adenocarcinomas — ovary, lung, stomach, others) → look for cancer"]
      ], src: "FA · B&B · Pathoma" },
    { id: "mg", also:["neuro","auto"], alsoG:{neuro:"demy", auto:"ans"}, g: "muscle", name: "Myasthenia gravis", note: "Antibodies to the postsynaptic nicotinic ACh receptor: fatigable weakness — ptosis, diplopia, bulbar and respiratory muscles; reflexes spared. Thymic hyperplasia (~85%) or thymoma (~15%).",
      lines: [
        ["first", "Symptoms", "**{{achei|AChE inhibitors}}** — **pyridostigmine** (also neostigmine)"],
        ["chronic", "Disease control", "**Immunosuppressants** (B&B)"],
        ["definitive", "Thymus", "**Thymectomy** — MG often improves or resolves; image the mediastinum (CT or MRI)"],
        ["avoid", "Aminoglycosides", "Neuromuscular blockade — an **absolute contraindication** in MG (FA)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "lems", also:["neuro"], alsoG:{neuro:"demy"}, g: "muscle", name: "Lambert-Eaton myasthenic syndrome", note: "Antibodies to presynaptic voltage-gated Ca²⁺ channels → ↓ ACh release: proximal weakness that improves with use, hyporeflexia, autonomic symptoms (dry mouth, constipation, impotence). Paraneoplastic — small cell lung cancer.",
      lines: [
        ["first", "Treat", "Find and treat the **underlying cancer** (small cell lung cancer)"],
        ["next", "↑ ACh release", "**Amifampridine** (3,4-diaminopyridine) — blocks K⁺ channels → longer depolarization → more ACh released !out"],
        ["note", "AChE inhibitors", "Minimal effect — unlike myasthenia gravis"]
      ], tip: "**L** comes before **M** — LEMS is presynaptic (FA)", src: "FA · B&B · Pathoma" },
    { id: "mh", also:["neuro"], alsoG:{neuro:"tox"}, g: "muscle", name: "Malignant hyperthermia", note: "Potent {{inhaled|inhaled anesthetics}} (sevoflurane, desflurane, isoflurane; classically halothane) or {{succ|succinylcholine}} in susceptible people (RYR1 or DHPR mutation, autosomal dominant) → uncontrolled SR Ca²⁺ release → masseter or generalized rigidity, hypercapnia, tachycardia, hyperthermia, rhabdomyolysis (↑ CK, ↑ K⁺).",
      lines: [
        ["acute", "Treat", "**{{dantrolene}}** — ryanodine receptor antagonist"],
        ["acute", "Also", "Stop the trigger; active cooling !out"]
      ], src: "FA · B&B" },

    /* Inflammatory & pigment skin disorders */
    { id: "acne", g: "skin", name: "Acne vulgaris", note: "↑ Sebum (androgens), abnormal keratinization plugging the follicle (comedones), Cutibacterium acnes, inflammation (papules, pustules, nodules, cysts).",
      lines: [
        ["first", "Topical", "**{{acnedrugs|Benzoyl peroxide}}**, **{{acnedrugs|topical retinoids}}**"],
        ["next", "Inflammatory lesions", "**{{acnedrugs|Antibiotics}}** — clindamycin, erythromycin (B&B)"],
        ["definitive", "Severe cystic acne", "Oral **{{isotretinoin}}** — pregnancy test + 2 forms of contraception"]
      ], src: "FA · B&B · Pathoma" },
    { id: "psoriasis", g: "skin", name: "Psoriasis", note: "Salmon plaques with silvery scale on extensor surfaces and scalp; nail pitting; Auspitz sign. Acanthosis, parakeratosis, Munro microabscesses, thin stratum granulosum; HLA-C. Psoriatic arthritis in < 1/3.",
      lines: [
        ["first", "Skin-directed", "Topical **{{ics|corticosteroids}}** (Pathoma)"],
        ["next", "Phototherapy", "**UV light with psoralen** (PUVA) (Pathoma)"],
        ["next", "Systemic", "{{methotrexate}}, {{calcineurin|cyclosporine}}"],
        ["next", "Biologics", "{{tnfi|TNF-α inhibitors}}; **{{psorbio|IL-17, IL-23 or IL-12/23 inhibitors}}**"]
      ], src: "FA · Pathoma · B&B" },
    { id: "eczema", g: "skin", name: "Atopic dermatitis (eczema)", note: "Pruritic eruption with ↑ IgE in atopic patients (asthma, allergic rhinitis, food allergy); linked to ichthyosis vulgaris (filaggrin). Infants: face and scalp; older children and adults: lichenified flexural plaques.",
      lines: [
        ["first", "Treat", "Emollients + topical {{ics|corticosteroids}} !out"],
        ["next", "Moderate–severe", "{{asthmabio|Dupilumab}} (anti-IL-4Rα) !out"]
      ], src: "FA · B&B · Pathoma" },
    { id: "contact", g: "skin", also: ["immuno"], alsoG: { immuno: "hyper" }, name: "Contact dermatitis", note: "Type IV hypersensitivity (poison ivy, nickel, neomycin) or irritants (detergents): pruritic, oozing, vesicular rash where the skin touched the agent.",
      lines: [["first", "Treat", "**Remove the offending agent** + topical {{ics|glucocorticoids}} if needed"]],
      src: "Pathoma · B&B · FA" },
    { id: "sebderm", g: "skin", name: "Seborrheic dermatitis", note: "Greasy yellow scale on red plaques in sebaceous areas — scalp, face (infant “cradle cap”); Malassezia; extensive disease with HIV or Parkinson disease.",
      lines: [["first", "Treat", "**Topical antifungals** + topical {{ics|glucocorticoids}}"]],
      src: "FA · B&B" },
    { id: "urticaria", g: "skin", also: ["immuno"], alsoG: { immuno: "hyper" }, name: "Urticaria (hives)", note: "Mast cell degranulation → pruritic wheals (superficial dermal edema); usually acute and self-limited. Can be part of anaphylaxis — wheezing, lip or tongue swelling, hypotension.",
      lines: [
        ["first", "Treat", "**{{h1|Antihistamines}}** ± {{ics|steroids}} (B&B)"],
        ["acute", "With anaphylaxis", "**{{pressors|Epinephrine}}** — see [[anaphylaxis]]"]
      ], src: "FA · B&B" },
    { id: "lichenplanus", g: "skin", name: "Lichen planus", note: "6 P's: pruritic, purple, polygonal, planar papules and plaques; Wickham striae (oral); saw-tooth lymphocytic infiltrate at the dermal-epidermal junction.",
      lines: [
        ["note", "Course", "Often resolves on its own over years (B&B)"],
        ["chronic", "Association", "**Hepatitis C** — look for it"]
      ], src: "FA · B&B · Pathoma" },
    { id: "pityriasis", g: "skin", name: "Pityriasis rosea", note: "Herald patch, then a “Christmas tree” eruption of scaly pink plaques with collarette scale on the trunk.",
      lines: [["note", "Course", "**Self-limited** — resolves in 6–8 weeks; usually no treatment"]],
      src: "FA · B&B" },
    { id: "vitiligo", g: "skin", name: "Vitiligo", note: "Autoimmune destruction of melanocytes → irregular patches of complete depigmentation; associated with other autoimmune disorders.",
      lines: [["first", "Treat", "{{ics|Steroids}}, other immunosuppressants (B&B)"]],
      src: "FA · B&B" },
    { id: "melasma", g: "skin", name: "Melasma (chloasma)", note: "Hyperpigmentation with pregnancy (“mask of pregnancy”) or OCPs — estrogen plus UV light; more common in darker skin.",
      lines: [
        ["first", "Treat", "**Sun protection**"],
        ["next", "Lighten", "**Hydroquinone** — inhibits tyrosinase (B&B)"],
        ["note", "Course", "May fade after pregnancy"]
      ], src: "FA · B&B" },
    { id: "alopecia", g: "skin", name: "Androgenetic alopecia (pattern baldness)",
      lines: [
        ["first", "Topical", "**{{minoxidil}}** — direct arteriolar vasodilator"],
        ["next", "Men", "**{{finasteride}}** — 5α-reductase inhibitor (↓ DHT)"]
      ], src: "FA · B&B" },

    /* Blistering diseases & severe drug eruptions */
    { id: "pemphigus", g: "blister", name: "Pemphigus vulgaris", note: "IgG against desmoglein 3 (± 1) — type II hypersensitivity: flaccid intraepidermal bullae (acantholysis), oral involvement, Nikolsky ⊕, reticular immunofluorescence.",
      lines: [
        ["first", "Treat", "**Immunosuppressants** (B&B)"],
        ["first", "In practice", "Systemic {{ics|glucocorticoids}} ± {{rituximab}} !out"],
        ["note", "Prognosis", "Potentially fatal — infection through ruptured bullae and treatment side effects (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "bp", g: "blister", name: "Bullous pemphigoid", note: "IgG against hemidesmosomes (basement membrane) — type II: tense subepidermal blisters with eosinophils, oral mucosa spared, Nikolsky ⊝, linear immunofluorescence. Elderly.",
      lines: [
        ["first", "Treat", "**Immunosuppressants** (B&B)"],
        ["first", "In practice", "Potent topical or systemic {{ics|glucocorticoids}} !out"],
        ["note", "Prognosis", "Less severe than pemphigus — bullae rupture less, fewer infections (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "dh", parent:"celiac", rel:"comp", also:["gi"], alsoG:{gi:"small"}, g: "blister", name: "Dermatitis herpetiformis", note: "Gluten sensitivity (celiac disease): pruritic grouped papules and vesicles on elbows, knees and buttocks; IgA at the tips of dermal papillae, neutrophil microabscesses.",
      lines: [
        ["first", "Treat", "**{{dapsone}}** + **gluten-free diet**"],
        ["note", "Gluten-free diet", "Resolves the rash (Pathoma)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "em", g: "blister", name: "Erythema multiforme", note: "Target lesions (dusky center) a few days to 2 weeks after an infection — HSV (most common), Mycoplasma — or drugs (sulfa, β-lactams, {{phenytoin|phenytoin}}, NSAIDs).",
      lines: [
        ["note", "Course", "Resolves within 2 weeks — usually no treatment (B&B)"],
        ["next", "Severe", "{{ics|Steroids}} or other treatment, rarely (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "sjs", g: "blister", also: ["immuno"], alsoG: { immuno: "hyper" }, name: "Stevens-Johnson syndrome / TEN", note: "Type IV drug reaction: fever and malaise → target lesions, bullae, epidermal necrosis and sloughing at the dermal-epidermal junction, Nikolsky ⊕, mucous membranes involved (90%). SJS-TEN overlap 10–30% of body surface; TEN > 30%. Mortality: SJS 1–5%, TEN 25–35%.",
      lines: [
        ["acute", "Treat", "**Stop the culprit drug**; supportive care as for a burn (fluids, wound care) !out"],
        ["avoid", "Culprits", "Anti-epileptics (especially {{lamotrigine|lamotrigine}}), allopurinol, sulfa drugs, penicillin (FA)"]
      ], tip: "**Steven Johnson has epileptic allergy to sulfa drugs and penicillin** (FA)", src: "FA · B&B · Pathoma" },
    { id: "ssss", also:["micro"], alsoG:{micro:"gpos"}, g: "blister", name: "Staphylococcal scalded skin syndrome", note: "S aureus exfoliative toxin cleaves desmoglein 1 → splits only the stratum granulosum (TEN splits the dermal-epidermal junction): fever, diffuse erythema, sloughing, Nikolsky ⊕, no mucosal involvement. Newborns (3–7 days old) and renal insufficiency; heals without scarring.",
      lines: [["first", "Treat", "**Antibiotics** (B&B)"]],
      src: "FA · B&B" },

    /* Skin infections */
    { id: "abscess", also:["micro"], alsoG:{micro:"gpos"}, g: "skininf", name: "Skin abscess", note: "Walled-off pus in the dermis or subcutis — almost always S aureus: red, painful, tense nodule; can complicate cellulitis.",
      lines: [["first", "Treat", "**Incision and drainage** (B&B)"]],
      src: "FA · B&B" },
    { id: "necfasc", also:["micro"], alsoG:{micro:"syn"}, g: "skininf", name: "Necrotizing fasciitis", note: "Spreads along the fascia — type 1 polymicrobial with anaerobes (diabetes, after surgery), type 2 group A strep: pain out of proportion to the exam, violaceous bullae, crepitus (CO₂, methane), fever, hypotension.",
      lines: [
        ["acute", "Treat", "**Urgent surgical debridement** — a surgical emergency"],
        ["acute", "Also", "Broad-spectrum IV antibiotics !out"]
      ], src: "FA · B&B · Pathoma" },
    { id: "warts", g: "skininf", name: "Warts (verrucae) & condyloma acuminatum", note: "Low-risk HPV: soft, cauliflower-like papules with koilocytosis; condyloma acuminatum on the genitals and anus.",
      lines: [
        ["first", "Anogenital warts", "**{{imiquimod}}** — topical TLR-7 agonist"],
        ["next", "Also", "{{interferons|Interferon-α}} — condyloma acuminatum (FA)"],
        ["first", "Common warts", "Cryotherapy, salicylic acid !out"]
      ], src: "FA" },
    { id: "versicolor", also:["micro"], alsoG:{micro:"fungi"}, g: "skininf", name: "Tinea (pityriasis) versicolor", note: "Malassezia (a yeast, not a dermatophyte): lipid breakdown → acids inhibit tyrosinase → hypopigmented, pink or hyperpigmented patches, often in summer; “spaghetti and meatballs” on KOH.",
      lines: [["first", "Treat", "**Selenium sulfide**; topical and/or oral **antifungals**"]],
      src: "FA" },

    /* Skin cancer & vascular tumors */
    { id: "ak", parent:"scc", rel:"risk", g: "skinca", name: "Actinic keratosis", note: "Premalignant, sun-induced dysplasia: rough, scaly red or brown papules on sun-exposed skin; risk of SCC ∝ degree of dysplasia.",
      lines: [
        ["first", "Treat", "**{{imiquimod}}** (FA)"],
        ["next", "Also", "Cryotherapy, topical 5-fluorouracil !out"]
      ], src: "FA · B&B · Pathoma" },
    { id: "bcc", g: "skinca", name: "Basal cell carcinoma", note: "Most common skin cancer; sun-exposed skin, above the upper lip: pearly papule with rolled borders and telangiectasias, central ulceration; palisading nuclei. Locally invasive, rarely metastasizes.",
      lines: [
        ["first", "Treat", "**Surgical excision**"],
        ["next", "Other options", "Cryotherapy, electrosurgery, radiation, topical chemotherapy (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "scc", g: "skinca", name: "Squamous cell carcinoma of the skin", note: "Sun (UVB), immunosuppression (transplant), arsenic, chronic wounds (Marjolin ulcer); below the lower lip; keratin pearls; precursor actinic keratosis. Locally invasive, rarely metastasizes.",
      lines: [
        ["first", "Treat", "**Surgical excision** — always for high-risk lesions: large, recurrent, special sites, immunosuppressed patients (B&B)"],
        ["next", "Other options", "Cryotherapy, electrosurgery, radiation, topical chemotherapy (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "keratoacanthoma", g: "skinca", name: "Keratoacanthoma", note: "SCC variant: dome-shaped nodule with a keratin-filled center that grows over weeks, then regresses.",
      lines: [["first", "Treat", "**Surgical removal**, or follow for regression (B&B)"]],
      src: "B&B" },
    { id: "melanoma", g: "skinca", name: "Melanoma", note: "Spreads early (lungs, liver, brain); depth (Breslow thickness) predicts metastasis; S-100; often an activating BRAF V600E mutation.",
      lines: [
        ["definitive", "Primary", "**Excision with wide margins**"],
        ["next", "Advanced", "**{{checkpoint|Checkpoint inhibitors}}** (eg, ipilimumab)"],
        ["next", "BRAF V600E", "**{{braf|BRAF inhibitors}}** — vemurafenib, dabrafenib"],
        ["next", "Cytokines", "{{aldesleukin}} (IL-2) and {{interferons|IFN-α}} for metastatic melanoma (FA)"]
      ], tip: "**ABCDE**: Asymmetry, Border irregularity, Color variation, Diameter > 6 mm, Evolution (FA)", src: "FA · B&B · Pathoma" },
    { id: "hemangioma", g: "skinca", name: "Infantile (strawberry) hemangioma", note: "Benign capillary hemangioma: appears in the first weeks of life, grows fast, then involutes from age 1. Cherry angiomas and port-wine stains don't regress.",
      lines: [
        ["note", "Most", "**Involute on their own** — observe"],
        ["first", "Problem lesions", "Propranolol !out"]
      ], src: "FA · B&B" }
  ],

  /* ───────────────────────── FLASHCARDS ─────────────────────────
     [id, "f" fact | "c" concept, "p" pharm | "t" treatment, question, answer, link] */
  flash: [
    ["mk1", "f", "p", "NSAIDs — mechanism?", "**Reversible** inhibition of **COX-1 and COX-2** → ↓ prostaglandins", "d-nsaids"],
    ["mk2", "f", "p", "Key NSAID adverse effects?", "**Gastric ulcers**, **interstitial nephritis**, **renal ischemia**, aplastic anemia, bleeding", "d-nsaids"],
    ["mk3", "c", "p", "Why can NSAIDs drop the GFR?", "Prostaglandins **dilate the afferent arteriole** — blocking them causes renal ischemia", "d-nsaids"],
    ["mk4", "f", "p", "Which NSAID closes a PDA?", "**Indomethacin**", "d-nsaids"],
    ["mk5", "c", "p", "Celecoxib — why less GI injury, and what risk rises?", "Spares **COX-1** (gastric mucosa, platelet TXA₂); ↑ **thrombosis** (MI, stroke)", "d-celecoxib"],
    ["mk6", "f", "p", "Celecoxib — allergy to ask about?", "**Sulfa allergy**", "d-celecoxib"],
    ["mk7", "c", "p", "Why is acetaminophen antipyretic but not anti-inflammatory?", "It inhibits COX **mostly in the CNS** and is inactivated peripherally", "d-acetaminophen"],
    ["mk8", "f", "p", "Acetaminophen overdose — toxic metabolite and antidote?", "**NAPQI** depletes glutathione → hepatic necrosis; **N-acetylcysteine** regenerates glutathione", "d-acetaminophen"],
    ["mk9", "f", "p", "Why acetaminophen, not aspirin, for a child with a viral illness?", "Aspirin → **Reye syndrome**", "d-acetaminophen"],
    ["mk10", "f", "p", "Aspirin effects by dose?", "Low (< 300 mg/day): **antiplatelet**; intermediate: **antipyretic, analgesic**; high (2400–4000): **anti-inflammatory**", "c-aspirindose"],
    ["mk11", "c", "p", "Aspirin overdose — acid-base course and treatment?", "**Respiratory alkalosis** first → mixed **metabolic acidosis + respiratory alkalosis**; treat with **NaHCO₃**", "c-aspirindose"],
    ["mk12", "f", "p", "Bisphosphonates — mechanism?", "**Pyrophosphate analogs** bind hydroxyapatite → inhibit osteoclasts and promote their **apoptosis**", "d-bisphos"],
    ["mk13", "f", "p", "Bisphosphonate adverse effects?", "**Esophagitis** (oral), flu-like reaction (IV), **osteonecrosis of the jaw**, **atypical femoral fractures**", "d-bisphos"],
    ["mk14", "f", "p", "How must oral bisphosphonates be taken?", "With water on an **empty stomach**, then stay **upright for 30 minutes**", "d-bisphos"],
    ["mk15", "f", "p", "Bisphosphonate indications?", "Osteoporosis (1st line), **hypercalcemia**, **Paget disease**, bone metastases, osteogenesis imperfecta", "d-bisphos"],
    ["mk16", "c", "p", "Teriparatide is PTH — why does it build bone?", "**Pulsatile** (once-daily) dosing ↑ osteoblast activity; continuous PTH ↑ resorption", "d-teriparatide"],
    ["mk17", "f", "p", "Teriparatide adverse effects?", "**Transient hypercalcemia**, dizziness, tachycardia, muscle spasms; theoretical **osteosarcoma**", "d-teriparatide"],
    ["mk18", "f", "p", "Denosumab — target?", "**RANKL** (human monoclonal antibody)", "d-denosumab"],
    ["mk19", "f", "p", "Romosozumab — target?", "**Sclerostin**", "d-denosumab"],
    ["mk20", "f", "p", "Calcitonin — source, action, use?", "Thyroid **C cells**; **inhibits osteoclasts**; Paget disease (salmon calcitonin)", "d-calcitonin"],
    ["mk21", "f", "p", "Best serum marker of vitamin D status?", "**25-OH vitamin D** — the storage form", "d-vitd"],
    ["mk22", "f", "p", "Signs of vitamin D excess?", "**Hypercalcemia**, hypercalciuria, ↓ appetite, stupor", "d-vitd"],
    ["mk23", "f", "p", "Colchicine — mechanism?", "Binds **tubulin** → ↓ microtubule polymerization → ↓ **neutrophil chemotaxis** and degranulation", "d-colchicine"],
    ["mk24", "f", "p", "Colchicine uses?", "**Acute gout**, gout and pseudogout **prophylaxis**, **pericarditis**, familial Mediterranean fever", "d-colchicine"],
    ["mk25", "f", "p", "Colchicine adverse effects?", "**GI** (diarrhea), **neuromyopathy**, myelosuppression, nephrotoxicity", "d-colchicine"],
    ["mk26", "f", "p", "Allopurinol vs febuxostat — type of xanthine oxidase inhibition?", "Allopurinol **competitive**, febuxostat **noncompetitive** (B&B)", "d-xoi"],
    ["mk27", "c", "p", "Allopurinol + azathioprine — why dangerous?", "**6-MP** is inactivated by xanthine oxidase → levels rise → **myelosuppression**", "d-xoi"],
    ["mk28", "c", "p", "Why give colchicine or an NSAID when starting allopurinol?", "The abrupt **urate shift can trigger a gout flare**", "d-xoi"],
    ["mk29", "f", "p", "Serious skin reactions to allopurinol?", "**SJS/TEN** and **DRESS**", "d-xoi"],
    ["mk30", "f", "p", "Probenecid — mechanism and drug interaction?", "Blocks **PCT urate reabsorption** (uricosuric); also blocks **penicillin secretion**", "d-probenecid"],
    ["mk31", "f", "p", "Probenecid adverse effects?", "**Uric acid stones**; sulfa allergy", "d-probenecid"],
    ["mk32", "f", "p", "Pegloticase vs rasburicase?", "Both uricases (urate → **allantoin**); PEGylated pegloticase → **refractory gout**; rasburicase → **tumor lysis**", "d-pegloticase"],
    ["mk33", "f", "p", "Leflunomide — target enzyme?", "**Dihydroorotate dehydrogenase** → ↓ pyrimidine synthesis", "d-leflunomide"],
    ["mk34", "f", "p", "Leflunomide adverse effects?", "Diarrhea, **hepatotoxicity**, hypertension, ↓ WBCs, **teratogenic**", "d-leflunomide"],
    ["mk35", "f", "p", "Hydroxychloroquine — key toxicity?", "**Retinopathy** (↓ acuity, field defects); myopathy", "d-hcq"],
    ["mk36", "f", "p", "Sulfasalazine — components and activation?", "**Sulfapyridine** + **5-ASA**, split by **colonic bacteria**", "d-sulfasalazine"],
    ["mk37", "f", "p", "Sulfasalazine adverse effects?", "Malaise, nausea, **sulfonamide toxicity**, **reversible oligospermia**", "d-sulfasalazine"],
    ["mk38", "f", "p", "Ustekinumab — target?", "**IL-12/IL-23**", "d-psorbio"],
    ["mk39", "f", "p", "Secukinumab and ixekizumab — target? Brodalumab?", "**IL-17**; brodalumab — the **IL-17 receptor**", "d-psorbio"],
    ["mk40", "f", "p", "Guselkumab, risankizumab, tildrakizumab — target?", "**IL-23**", "d-psorbio"],
    ["mk41", "f", "p", "Benzoyl peroxide — two actions?", "**Comedolytic** (breaks down keratin) and **bactericidal** to C. acnes", "d-acnedrugs"],
    ["mk42", "f", "p", "Isotretinoin — what's required before prescribing?", "A **negative pregnancy test + two forms of contraception**", "d-isotretinoin"],
    ["mk43", "f", "p", "Isotretinoin — teratogenic defects?", "**Craniofacial** (microtia), CNS, cardiac, thymic", "d-isotretinoin"],
    ["mk44", "f", "p", "Imiquimod — mechanism and uses?", "**TLR-7 agonist** → local immune activation; **anogenital warts**, **actinic keratosis**", "d-imiquimod"],
    ["mk45", "f", "p", "Dapsone uses?", "**Dermatitis herpetiformis**, **leprosy**, Pneumocystis prophylaxis", "d-dapsone"],
    ["mk46", "f", "p", "Dapsone adverse effects?", "**Hemolysis in G6PD deficiency**, **methemoglobinemia**, agranulocytosis", "d-dapsone"],
    ["mk47", "f", "p", "Dantrolene — mechanism and uses?", "Blocks the **ryanodine receptor** → ↓ SR Ca²⁺ release; **malignant hyperthermia**, **NMS**", "d-dantrolene"],
    ["mk48", "f", "p", "Baclofen — mechanism and use?", "**GABA-B agonist** in the spinal cord — spasticity (eg, MS)", "d-musclerelax"],
    ["mk49", "f", "p", "Cyclobenzaprine resembles which drug class?", "**TCAs** — sedation, anticholinergic effects", "d-musclerelax"],
    ["mk50", "f", "p", "Tizanidine — mechanism?", "Central **α₂-agonist** — spasticity", "d-musclerelax"],
    ["mk51", "f", "p", "Drugs that cause SJS?", "**Anti-epileptics** (lamotrigine), **allopurinol**, **sulfa drugs**, **penicillin**", "l-sjsdrugs"],
    ["mk52", "f", "p", "Drugs that cause fat redistribution?", "**Protease inhibitors**, **glucocorticoids**", "l-fatredist"],
    ["mk53", "f", "p", "Teeth discoloration? Tendon rupture?", "**Tetracyclines**; **fluoroquinolones**", "l-teeth"],
    ["mk54", "f", "p", "Causes of avascular necrosis?", "**CASTS Bend LEGS**: Corticosteroids, Alcohol, Sickle cell, Trauma, SLE, Bends, Legg-Calvé-Perthes, Gaucher, SCFE", "l-avn"],
    ["mk55", "f", "p", "Drug triggers of cutaneous small-vessel vasculitis?", "Penicillins, cephalosporins, sulfonamides, phenytoin, allopurinol", "l-cutvasc"],
    ["mk56", "f", "t", "Osteoporosis — first-line drug?", "**Bisphosphonates** (plus Ca²⁺, vitamin D and weight-bearing exercise for all)", "x-osteoporosis"],
    ["mk57", "f", "t", "Osteoporosis drug that builds bone?", "**Teriparatide** (pulsatile PTH)", "x-osteoporosis"],
    ["mk58", "c", "t", "Why avoid glucocorticoids in osteoporosis?", "They ↑ resorption and ↓ formation (↑ RANKL, ↓ OPG) → worse bone loss", "x-osteoporosis"],
    ["mk59", "f", "t", "Osteopetrosis — curative treatment?", "**Bone marrow transplant** — osteoclasts derive from monocytes", "x-osteopetrosis"],
    ["mk60", "f", "t", "Paget disease of bone — treatment?", "**Bisphosphonates**; calcitonin", "x-paget"],
    ["mk61", "f", "t", "Rickets or osteomalacia — treatment?", "**Vitamin D + calcium**", "x-rickets"],
    ["mk62", "f", "t", "Osteoid osteoma vs osteoblastoma — the treatment clue?", "Osteoid osteoma pain is **relieved by NSAIDs/aspirin**; osteoblastoma's isn't", "x-bonetumors"],
    ["mk63", "f", "t", "Osteosarcoma — treatment?", "**Surgical resection + chemotherapy** (often neoadjuvant) for everyone", "x-bonetumors"],
    ["mk64", "f", "t", "Osteoarthritis — first drugs?", "**Acetaminophen**, **NSAIDs** (with exercise and weight loss)", "x-oa"],
    ["mk65", "f", "t", "Rheumatoid arthritis — the classic DMARD?", "**Methotrexate**", "x-ra"],
    ["mk66", "c", "t", "What must you check before starting a TNF-α inhibitor?", "**Latent TB** (PPD) — TNF holds granulomas together", "x-ra"],
    ["mk67", "f", "t", "Felty syndrome?", "RA + **splenomegaly + neutropenia** — improves with RA therapy", "x-ra"],
    ["mk68", "f", "t", "Leading cause of death in RA?", "**Coronary artery disease**", "x-ra"],
    ["mk69", "f", "t", "Acute gout — treatment options?", "**NSAIDs** (indomethacin), **glucocorticoids**, **colchicine**", "x-gout"],
    ["mk70", "f", "t", "Chronic gout — preventive drugs?", "**Allopurinol, pegloticase, febuxostat, probenecid** (“All painful flares are preventable”)", "x-gout"],
    ["mk71", "c", "t", "Why avoid low-dose aspirin for gout?", "It ↓ uric acid **excretion**", "x-gout"],
    ["mk72", "f", "t", "Pseudogout — acute treatment and prophylaxis?", "Acute: intra-articular **glucocorticoid**, NSAIDs, colchicine; prophylaxis: **colchicine**", "x-cppd"],
    ["mk73", "f", "t", "Gout vs pseudogout crystals?", "Gout: **needles**, **negatively** birefringent; CPPD: **rhomboid**, **weakly positive** (blue when parallel)", "c-crystals"],
    ["mk74", "f", "t", "Septic arthritis — management?", "**Antibiotics** + joint **aspiration and drainage** (± debridement)", "x-septic"],
    ["mk75", "f", "t", "Ankylosing spondylitis — treatment?", "**NSAIDs** → **TNF-α inhibitors**", "x-ankspond"],
    ["mk76", "f", "t", "Psoriatic arthritis — the DMARD named in FA?", "**Leflunomide**", "x-psa"],
    ["mk77", "f", "t", "SLE flare — treatment?", "**Glucocorticoids**; avoid sunlight", "x-sle"],
    ["mk78", "f", "t", "SLE — long-term antimalarial?", "**Hydroxychloroquine**", "x-sle"],
    ["mk79", "f", "t", "Leading causes of death in SLE?", "**Renal disease**, **infection**, **cardiovascular disease**", "x-sle"],
    ["mk80", "f", "t", "Drug-induced lupus — antibody and treatment?", "Anti-**histone**; **stop the drug**", "x-druglupus"],
    ["mk81", "c", "t", "Neonatal lupus — feared complication, and does it respond to steroids?", "**Congenital complete heart block** — often **no** response to steroids", "x-neolupus"],
    ["mk82", "f", "t", "Scleroderma renal crisis — treatment?", "**ACE inhibitors**", "x-sclero"],
    ["mk83", "f", "t", "Raynaud phenomenon — treatment?", "**Calcium channel blockers**", "x-raynaud"],
    ["mk84", "f", "t", "Sjögren — drug that stimulates saliva?", "**Pilocarpine** (muscarinic agonist)", "x-sjogren"],
    ["mk85", "f", "t", "Sjögren — malignancy risk?", "**B-cell (MALT) lymphoma** — unilateral parotid swelling", "x-sjogren"],
    ["mk86", "c", "t", "Giant cell arteritis — why give steroids before the biopsy?", "To prevent **blindness** (ischemic optic neuropathy) — high-dose glucocorticoids at once", "x-gca"],
    ["mk87", "f", "t", "Takayasu arteritis — treatment?", "**Glucocorticoids**", "x-takayasu"],
    ["mk88", "f", "t", "Buerger disease — treatment?", "**Smoking cessation**", "x-buerger"],
    ["mk89", "f", "t", "Kawasaki disease — treatment?", "**IVIG + aspirin**", "x-kawasaki"],
    ["mk90", "f", "t", "Kawasaki disease — feared complication?", "**Coronary artery aneurysms**", "x-kawasaki"],
    ["mk91", "f", "t", "Polyarteritis nodosa — treatment and associated virus?", "**Glucocorticoids + cyclophosphamide**; **hepatitis B**", "x-pan"],
    ["mk92", "f", "t", "Granulomatosis with polyangiitis — treatment?", "**Glucocorticoids + rituximab or cyclophosphamide**", "x-gpa"],
    ["mk93", "f", "t", "Microscopic polyangiitis — treatment?", "**Cyclophosphamide + glucocorticoids**", "x-mpa"],
    ["mk94", "f", "t", "IgA vasculitis — treatment?", "**Supportive** (self-limited); glucocorticoids if severe", "x-igav"],
    ["mk95", "f", "t", "Polymyalgia rheumatica — treatment?", "**Low-dose glucocorticoids** — rapid response", "x-pmr"],
    ["mk96", "f", "t", "Fibromyalgia — treatment?", "**Exercise**; TCAs (amitriptyline), SNRIs; gabapentinoids", "x-fibro"],
    ["mk97", "f", "t", "Polymyositis/dermatomyositis — treatment?", "**Glucocorticoids**, then steroid-sparing **azathioprine or methotrexate**", "x-myositis"],
    ["mk98", "f", "t", "Myasthenia gravis — symptomatic drug?", "**Pyridostigmine** (AChE inhibitor)", "x-mg"],
    ["mk99", "f", "t", "Myasthenia gravis — first-line symptomatic drug?", "**Pyridostigmine** (AChE inhibitor); add immunosuppressants and consider thymectomy.", "x-mg"],
    ["mk100", "f", "t", "Antibiotics contraindicated in myasthenia gravis?", "**Aminoglycosides** (neuromuscular blockade)", "x-mg"],
    ["mk101", "f", "t", "Lambert-Eaton — treatment?", "Treat the **small cell lung cancer**; **amifampridine** (3,4-diaminopyridine; K⁺ channel blocker → ↑ ACh release)", "x-lems"],
    ["mk102", "f", "t", "Malignant hyperthermia — treatment?", "**Dantrolene**", "x-mh"],
    ["mk103", "f", "t", "Severe cystic acne — drug?", "Oral **isotretinoin**", "x-acne"],
    ["mk104", "f", "t", "Psoriasis — Pathoma's treatments?", "Topical **corticosteroids**, **UV light + psoralen**, immune-modulating drugs", "x-psoriasis"],
    ["mk105", "f", "t", "Contact dermatitis — treatment?", "**Remove the agent** + topical glucocorticoids", "x-contact"],
    ["mk106", "f", "t", "Seborrheic dermatitis — treatment?", "**Topical antifungals + glucocorticoids**", "x-sebderm"],
    ["mk107", "f", "t", "Lichen planus — associated infection?", "**Hepatitis C**", "x-lichenplanus"],
    ["mk108", "f", "t", "Melasma — treatment?", "Sun protection; **hydroquinone** (tyrosinase inhibitor)", "x-melasma"],
    ["mk109", "f", "t", "Pemphigus vs pemphigoid — Nikolsky sign and target?", "Pemphigus: ⊕, **desmoglein**; pemphigoid: ⊝, **hemidesmosomes**", "c-blistercmp"],
    ["mk110", "f", "t", "Dermatitis herpetiformis — treatment?", "**Dapsone** + **gluten-free diet**", "x-dh"],
    ["mk111", "f", "t", "Erythema multiforme — most common trigger?", "**HSV** (also Mycoplasma, drugs)", "x-em"],
    ["mk112", "f", "t", "TEN vs SJS by body surface area?", "TEN **> 30%**; SJS-TEN overlap 10–30%", "x-sjs"],
    ["mk113", "c", "t", "SSSS vs TEN — where is the split?", "SSSS: **stratum granulosum** only (no mucosa); TEN: **dermal-epidermal junction**", "x-ssss"],
    ["mk114", "f", "t", "Necrotizing fasciitis — treatment?", "**Urgent surgical debridement**", "x-necfasc"],
    ["mk115", "f", "t", "Skin abscess — treatment?", "**Incision and drainage**", "x-abscess"],
    ["mk116", "f", "t", "Tinea versicolor — treatment?", "**Selenium sulfide**; topical or oral antifungals", "x-versicolor"],
    ["mk117", "f", "t", "Anogenital warts — topical drug?", "**Imiquimod**", "x-warts"],
    ["mk118", "f", "t", "Basal cell carcinoma — treatment?", "**Surgical excision**", "x-bcc"],
    ["mk119", "f", "t", "Melanoma — primary treatment?", "**Excision with wide margins**", "x-melanoma"],
    ["mk120", "f", "t", "Advanced melanoma — drug options?", "**Checkpoint inhibitors** (ipilimumab); **BRAF inhibitors** (vemurafenib) for V600E; IL-2, IFN-α", "x-melanoma"],
    ["mk121", "f", "t", "Melanoma — main prognostic factor?", "**Breslow thickness** (depth)", "x-melanoma"],
    ["mk122", "f", "t", "Infantile hemangioma — natural course?", "Grows fast, then **involutes** from age 1", "x-hemangioma"],
    ["mk123", "f", "t", "Androgenetic alopecia — drugs?", "**Minoxidil** (topical), **finasteride**", "x-alopecia"],
    ["mk124", "f", "t", "Actinic keratosis — topical drug in FA?", "**Imiquimod**", "x-ak"]
  ]
};
