/* Respiratory system — Step 1 Pharm app data
   Sources: First Aid 2024 (FA) respiratory physiology/pathology/pharmacology, FA antituberculous drugs (micro),
   FA cystic fibrosis (biochem), FA drug reactions & PDE inhibitor tables, Boards & Beyond Pulmonary slides (B&B), Pathoma ch. 9.
   Markup: **bold**, {{cardId|label}}, [[diseaseId|label]], trailing " !out" = outside source. */
var SYS = window.SYS = window.SYS || {};
SYS.resp = {
  id: "resp",

  /* ───────────────────────── PHARMACOLOGY: DRUG CARDS ───────────────────────── */
  groups: [
    { id: "airway", name: "Asthma & COPD drugs" },
    { id: "allergy", name: "Allergy, cough & cold" },
    { id: "pah", name: "Pulmonary hypertension drugs" },
    { id: "tb", name: "Antituberculous drugs (RIPE)", order: ["rifamycins", "inh", "pza", "emb"] },
    { id: "cf", name: "Cystic fibrosis" }
  ],

  cards: [
    /* ── Asthma & COPD ── */
    {
      id: "b2ag", g: "airway", title: "β2-agonists", also:["auto"], alsoG:{auto:"sympath"},
      members: [["Short-acting (SABA)", "Albuterol, terbutaline"], ["Long-acting (LABA)", "Salmeterol, formoterol"]],
      moa: ["Activate adenylate cyclase → ↑ **cAMP** → bronchial smooth muscle relaxation"],
      use: [
        "**Albuterol**: acute symptoms (rescue); nebulized in exacerbations",
        "**Salmeterol, formoterol**: maintenance — in asthma **never as monotherapy**, always with an inhaled steroid (B&B)",
        "**Terbutaline**: acute bronchospasm in asthma; tocolysis (FA autonomic table)"
      ],
      ae: [
        "**Tremor**, **arrhythmia**",
        "**Hypokalemia** — β-agonists shift K⁺ into cells (FA renal)",
        "Systemic effects are rare: hypertension, arrhythmia (B&B)"
      ],
      src: "FA · B&B"
    },
    {
      id: "ics", g: "airway", title: "Glucocorticoids (inhaled & systemic)", also:["endo","immuno","msk","gi"], alsoG:{endo: "adr", immuno: "antiinfl", msk: "dmard", gi:"ibd"},
      members: [["Inhaled (ICS)", "Fluticasone, budesonide, beclomethasone"], ["Systemic", "Hydrocortisone, prednisone, prednisolone, methylprednisolone, dexamethasone, triamcinolone"]],
      moa: [
        "Bind the intracellular **glucocorticoid receptor** → change gene transcription (B&B)",
        "Inhibit synthesis of virtually **all cytokines**; inactivate **NF-κB** — the transcription factor that induces TNF-α and other inflammatory mediators",
        "Suppress B- and T-cell function; induce T-cell apoptosis (FA immunology)"
      ],
      use: [
        "**1st-line therapy for chronic asthma** (ICS)", "COPD — added to LAMA + LABA for frequent exacerbations with high blood eosinophils !out",
        "**Exacerbations** of asthma and COPD: oral prednisone or IV methylprednisolone",
        "**Adrenal insufficiency** and **CAH** (replacement); thyroid storm; Graves ophthalmopathy",
        "Many autoimmune and inflammatory disorders; CLL, non-Hodgkin lymphoma (FA immunology)"
      ],
      ae: [
        "ICS: **oral thrush** — use a spacer or rinse the mouth after each use",
        "Systemic: **Cushing syndrome** (exogenous steroids are its most common cause), **osteoporosis**, **avascular necrosis** of the femoral head",
        "**Hyperglycemia**/diabetes, peptic ulcers, psychosis, cataracts, amenorrhea",
        "Immunosuppression — **reactivation of TB and candidiasis** (blocks IL-2)",
        "Demargination of WBCs → artificial **leukocytosis**; ↓ eosinophils and lymphocytes",
        "**Myopathy**, skin thinning and easy bruising (B&B)"
      ],
      avoid: ["**Don't stop abruptly** after chronic use — HPA suppression → **adrenal crisis**; taper, and give stress doses during surgery or serious illness (FA, B&B)"],
      tips: ["Cortisol is **A BIG FIB**: ↑ **A**ppetite, ↑ **B**lood pressure, **I**nsulin resistance, ↑ **G**luconeogenesis/lipolysis/proteolysis, ↓ **F**ibroblast activity, ↓ **I**nflammatory and immune responses, ↓ **B**one formation (FA)"],
      src: "FA · B&B"
    },
    {
      id: "antimusc", g: "airway", title: "Muscarinic antagonists (inhaled)", also:["auto"], alsoG:{auto:"muscant"},
      members: [["Short-acting", "Ipratropium"], ["Long-acting", "Tiotropium"]],
      moa: ["Competitively block **muscarinic receptors** on airway smooth muscle → prevent vagal (ACh) bronchoconstriction"],
      use: ["**COPD** (tiotropium for maintenance; ipratropium ± albuterol in exacerbations)", "Asthma: ipratropium in exacerbations — rarely needed (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "ltra", g: "airway", title: "Leukotriene modifiers",
      members: [["CysLT1 receptor blockers", "Montelukast, zafirlukast"], ["5-lipoxygenase inhibitor", "Zileuton"]],
      moa: [
        "Montelukast, zafirlukast block the **leukotriene receptor (CysLT1)**",
        "Zileuton inhibits **5-lipoxygenase** → less arachidonic acid converted to leukotrienes"
      ],
      use: ["Especially good for **aspirin-induced** and **exercise-induced** asthma", "Alternative or add-on controller in chronic asthma (B&B)"],
      ae: ["Zileuton: **hepatotoxic**", "Montelukast: neuropsychiatric effects (FDA boxed warning) !out"],
      src: "FA · B&B"
    },
    {
      id: "asthmabio", g: "airway", title: "Asthma biologics (monoclonal antibodies)", also: ["immuno"], alsoG: { immuno: "allergy" },
      members: [["Anti-IgE", "Omalizumab"], ["Anti-IL-5 / anti-IL-5Rα", "Mepolizumab, reslizumab / benralizumab"], ["Anti-IL-4Rα", "Dupilumab"]],
      moa: [
        "**Omalizumab** binds mostly unbound serum **IgE** → blocks its binding to FcεRI on mast cells and basophils",
        "**Mepolizumab, reslizumab** (anti-IL-5) and **benralizumab** (anti-IL-5 receptor α) block IL-5–driven eosinophil differentiation, maturation, activation and survival",
        "**Dupilumab** blocks IL-4Rα (IL-4/IL-13 signaling) (FA figure)"
      ],
      use: [
        "Omalizumab: **allergic asthma with ↑ IgE** resistant to inhaled steroids + LABA",
        "Anti-IL-5 drugs: maintenance in **severe eosinophilic asthma**"
      ],
      src: "FA · B&B"
    },
    {
      id: "theophylline", also:["auto"], alsoG:{auto:"pdeinh"}, g: "airway", title: "Theophylline (methylxanthine)",
      members: [["Methylxanthine", "Theophylline"]],
      moa: ["Likely inhibits **phosphodiesterase** → ↓ cAMP breakdown → ↑ cAMP → bronchodilation", "Also **blocks adenosine** receptors"],
      use: ["COPD/asthma — rarely used (refractory disease)"],
      ae: [
        "**Narrow therapeutic index** — levels must be monitored",
        "**Cardiotoxicity**: tachycardia, atrial arrhythmias — the cause of death in overdose (B&B)",
        "**Neurotoxicity**: seizures, headache",
        "GI: nausea, vomiting, abdominal pain"
      ],
      avoid: [
        "**CYP450 substrate** — inhibitors raise levels: **{{h2b|cimetidine}}, ciprofloxacin, erythromycin, clarithromycin, verapamil** (B&B)",
        "Inducers (e.g., St. John's wort, rifampin) lower levels"
      ],
      drugs: ["Classic vignette: patient on theophylline develops SVT and **adenosine fails** to slow the heart — theophylline blocks adenosine receptors (B&B; FA)"],
      src: "FA · B&B"
    },
    {
      id: "roflumilast", also:["auto"], alsoG:{auto:"pdeinh"}, g: "airway", title: "Roflumilast (PDE-4 inhibitor)",
      members: [["PDE-4 inhibitor", "Roflumilast (oral)"]],
      moa: ["Inhibits **PDE-4** → ↑ cAMP in neutrophils, granulocytes and bronchial epithelium → ↓ airway inflammation, some bronchodilation"],
      use: ["**Severe COPD** — reduces exacerbations (not used in asthma)"],
      ae: ["Abdominal pain, **weight loss**", "Depression, anxiety, insomnia"],
      src: "FA · B&B"
    },
    {
      id: "cromolyn", g: "airway", title: "Cromolyn (chromone)", also: ["immuno"], alsoG: { immuno: "allergy" },
      members: [["Mast cell stabilizer", "Cromolyn"]],
      moa: ["Prevents **mast cell degranulation** → less histamine and leukotriene release"],
      use: ["Prevents acute asthma symptoms — rarely used"],
      src: "FA · B&B"
    },

    /* ── Allergy, cough & cold ── */
    {
      id: "h1", g: "allergy", title: "H1-blockers (antihistamines)", also: ["immuno"], alsoG: { immuno: "allergy" },
      members: [["1st generation", "Diphenhydramine, dimenhydrinate, chlorpheniramine, doxylamine"], ["2nd generation", "Loratadine, fexofenadine, desloratadine, cetirizine"]],
      moa: ["Reversible blockers of **H1 histamine receptors** (neutral antagonists or inverse agonists)"],
      use: ["1st generation: allergy, **[[motion|motion sickness]]**, vomiting in pregnancy, **sleep aid**", "2nd generation: allergy"],
      ae: [
        "1st generation: **sedation**, **antimuscarinic** and **anti-α-adrenergic** effects",
        "2nd generation: far less sedating (↓ entry into CNS)"
      ],
      tips: ["1st-gen names contain **-en/-ine** or **-en/-ate**; 2nd-gen names usually end in **-adine** — and '**Se**tirizine' (cetirizine) is a **se**cond-generation drug (FA)"],
      src: "FA"
    },
    {
      id: "decongest", g: "allergy", title: "Nasal decongestants (α-agonists)", also:["auto"], alsoG:{auto:"sympath"},
      members: [["α-adrenergic agonists", "Pseudoephedrine, phenylephrine"]],
      moa: ["Activate **α-adrenergic receptors** in nasal mucosa → local vasoconstriction"],
      use: ["Reduce hyperemia and edema (nasal decongestants)", "Open obstructed eustachian tubes"],
      ae: [
        "**Hypertension**",
        "**Rebound congestion (rhinitis medicamentosa)** if used > 4–6 days; tachyphylaxis",
        "CNS stimulation, anxiety (pseudoephedrine)"
      ],
      src: "FA"
    },
    {
      id: "dxm", g: "allergy", title: "Dextromethorphan",
      members: [["Antitussive", "Dextromethorphan"]],
      moa: ["**NMDA glutamate receptor antagonist**; synthetic codeine analog"],
      use: ["Cough suppression", "With {{bupropion|bupropion}}: fast-acting antidepressant"],
      ae: [
        "High doses: hallucinogenic dissociative, similar to {{ivanes|ketamine}}; mild abuse potential",
        "Mild opioid effect in excess → **{{opioidant|naloxone}}** for overdose",
        "**Serotonin syndrome** with other serotonergic drugs"
      ],
      src: "FA"
    },

    /* ── Pulmonary hypertension ── */
    {
      id: "era", g: "pah", title: "Endothelin receptor antagonists",
      members: [["ERA (oral)", "Bosentan"]],
      moa: ["Competitively block **endothelin-1** receptors → ↓ pulmonary vascular resistance"],
      use: ["**Pulmonary arterial hypertension**"],
      ae: ["**Hepatotoxic** — monitor LFTs", "Teratogenic !out"],
      src: "FA · B&B"
    },
    {
      id: "pde5", g: "pah", title: "PDE-5 inhibitors", also:["auto","repro"], alsoG:{repro: "uro", auto:"pdeinh"},
      members: [["Drugs", "Sildenafil, vardenafil, tadalafil, avanafil"]],
      moa: ["Inhibit **PDE-5** → ↓ cGMP hydrolysis → ↑ **cGMP** → prolonged NO effect: pulmonary vasodilation and ↑ blood flow in the corpus cavernosum"],
      use: ["**Pulmonary arterial hypertension** (sildenafil, oral)", "**Erectile dysfunction**", "BPH (tadalafil only)"],
      ae: ["Facial flushing, headache, dyspepsia", "Sildenafil only: **cyanopia** (blue-tinted vision) — inhibits PDE-6 in the retina", "**Priapism** (FA · B&B)"],
      avoid: ["**Nitrates** (nitroglycerin and others) → severe hypotension"],
      tips: ["'**Hot and sweaty**,' then **headache, heartburn, hypotension** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "prostacyclin", g: "pah", title: "Prostacyclin analogs",
      members: [["PGI2 analogs", "Epoprostenol (IV), iloprost"]],
      moa: ["Act like **prostacyclin (PGI2)** → direct vasodilation of pulmonary and systemic arteries; inhibit platelet aggregation"],
      use: ["**Pulmonary arterial hypertension**"],
      ae: ["Flushing, **jaw pain**"],
      src: "FA · B&B"
    },

    /* ── Antituberculous ── */
    {
      id: "rifamycins", maps:["tbmap"], g: "tb", title: "Rifamycins", also:["micro"], alsoG:{micro:"tb"},
      members: [["Drugs", "Rifampin, rifabutin, rifapentine"]],
      moa: ["Inhibit **DNA-dependent RNA polymerase** → ↓ mRNA synthesis"],
      use: [
        "**Active TB** (RIPE) and **latent TB** (rifamycin-based regimen for 3–4 months)",
        "Leprosy; **meningococcal** prophylaxis; prophylaxis for contacts of children with **H influenzae type b**"
      ],
      ae: [
        "Minor hepatotoxicity; GI upset (B&B)",
        "**Red-orange body fluids** — urine, tears, sweat (harmless)",
        "**Drug interactions — CYP450 induction**"
      ],
      avoid: ["Never alone — **monotherapy rapidly leads to resistance** (RNA polymerase gene mutations)"],
      drugs: ["**Rifabutin** preferred in HIV — less CYP450 induction"],
      tips: ["Rifampin's **4 R's**: **R**NA polymerase inhibitor, **R**amps up CYP450, **R**ed-orange fluids, **R**apid resistance if used alone !out"],
      src: "FA · B&B"
    },
    {
      id: "inh", maps:["tbmap"], g: "tb", title: "Isoniazid (INH)", also:["micro"], alsoG:{micro:"tb"},
      members: [["Antituberculous", "Isoniazid"]],
      moa: ["Inhibits **mycolic acid** synthesis → ↓ cell wall synthesis", "Needs bacterial catalase-peroxidase (**katG**) to become active — katG mutations cause resistance"],
      use: ["Active TB (RIPE)", "Latent TB — alone for 6–9 months; the shorter rifamycin-based regimens are now preferred !out"],
      ae: [
        "**Vitamin B6 deficiency** → peripheral neuropathy, sideroblastic anemia → give with **pyridoxine**",
        "**Hepatotoxicity** (↑ with age and alcohol use)",
        "**CYP450 inhibition**; drug-induced lupus",
        "Overdose → **seizures**, often refractory to {{benzos|benzodiazepines}}"
      ],
      drugs: ["Half-life differs in **fast vs slow acetylators**"],
      tips: ["**INH Injures Neurons and Hepatocytes** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "pza", maps:["tbmap"], g: "tb", title: "Pyrazinamide", also:["micro"], alsoG:{micro:"tb"},
      members: [["Antituberculous", "Pyrazinamide"]],
      moa: ["Mechanism uncertain; works best at **acidic pH** (inside host phagolysosomes)"],
      use: ["Active TB (RIPE)"],
      ae: ["**Hepatotoxicity**", "**Hyperuricemia** → gout flares — competes with uric acid for renal excretion (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "emb", maps:["tbmap"], g: "tb", title: "Ethambutol", also:["micro"], alsoG:{micro:"tb"},
      members: [["Antituberculous", "Ethambutol"]],
      moa: ["Inhibits **arabinosyltransferase** → ↓ arabinogalactan → ↓ cell wall synthesis"],
      use: ["Active TB (RIPE)", "M avium–intracellulare: with azithromycin or clarithromycin"],
      ae: ["**Optic neuropathy**: red-green color blindness, ↓ visual acuity (usually reversible)"],
      tips: ["Pronounce it '**eye**thambutol' (FA)"],
      src: "FA · B&B"
    },

    /* ── Cystic fibrosis ── */
    {
      id: "cfdrugs", g: "cf", title: "Cystic fibrosis drugs",
      members: [["Clear mucus", "Dornase alfa (DNase), inhaled hypertonic saline, N-acetylcysteine"], ["CFTR modulators", "Ivacaftor (potentiator); lumacaftor, tezacaftor (correctors)"], ["Other", "Azithromycin, ibuprofen, pancrelipase"]],
      moa: [
        "**Dornase alfa** (DNase) and inhaled **hypertonic saline** → better mucus clearance",
        "**Potentiators** (ivacaftor) hold the CFTR gate open → Cl⁻ flows",
        "**Correctors** (lumacaftor, tezacaftor) help CFTR fold into its 3-D shape and reach the cell surface"
      ],
      use: [
        "**Azithromycin** prevents acute exacerbations; **ibuprofen** for its anti-inflammatory effect",
        "**Pancrelipase** for pancreatic insufficiency",
        "CFTR modulators: benefit depends on the mutation; B&B ties ivacaftor to **G551D**"
      ],
      drugs: ["Elexacaftor-tezacaftor-ivacaftor (triple combination) now treats most patients — anyone with at least one ΔF508 allele !out"],
      src: "FA · B&B"
    }
  ],

  /* ───────────────────────── PHARMACOLOGY: CROSS-SYSTEM LISTS ───────────────────────── */
  lists: [
    { id: "cyp450", title: "CYP450 inducers, substrates, inhibitors", also:["heme","micro","gi","neuro","auto"], items: [
        "**Inducers**: St. John's wort, {{phenytoin|phenytoin}}, {{barbiturates|phenobarbital}}, modafinil, nevirapine, rifampin, griseofulvin, {{carbamazepine|carbamazepine}}, chronic alcohol overuse",
        "**Substrates**: theophylline, OCPs, anti-epileptics, warfarin",
        "**Inhibitors**: sodium {{valproate|valproate}}, isoniazid, cimetidine, ketoconazole, fluconazole, acute alcohol overuse, chloramphenicol, erythromycin/clarithromycin, sulfonamides, ciprofloxacin, omeprazole, amiodarone, ritonavir, grapefruit juice"],
      tip: "Inducers: **St. John's funny funny (phen-phen) mom never refuses greasy carbs and chronic alcohol** · Substrates: **The OCPs are anti-war** · Inhibitors: **SICK FACES come when I am really drinking grapefruit juice** (FA)",
      note: "An inducer lowers substrate levels (rifampin → OCP failure); an inhibitor raises them (ciprofloxacin → theophylline toxicity).", src: "FA" },
    { id: "pde", also:["auto"], title: "Phosphodiesterase inhibitors", items: [
        "**Nonspecific** — theophylline: COPD/asthma (rarely used)",
        "**PDE-5** — sildenafil, vardenafil, tadalafil, avanafil: erectile dysfunction, pulmonary hypertension, BPH (tadalafil)",
        "**PDE-4** — roflumilast: severe COPD",
        "**PDE-3** — milrinone: acute decompensated HF with cardiogenic shock (inotrope)",
        "**Platelet inhibitors** — cilostazol (PDE-3), dipyridamole (nonspecific): intermittent claudication, stroke/TIA prevention with aspirin"],
      note: "All block cAMP and/or cGMP breakdown. Dipyridamole also blocks adenosine reuptake (used in cardiac stress testing).", src: "FA" },
    { id: "methbdrugs", also:["micro","neuro"], title: "Drugs that cause methemoglobinemia", items: ["Dapsone", "{{localanes|Local anesthetics}} (benzocaine, prilocaine)", "Nitrites", "Nitrates (nitroglycerin, isosorbide)", "Nitric oxide (B&B)"],
      note: "Fe²⁺ oxidized to Fe³⁺ → cyanosis that doesn't improve with O₂, chocolate-colored blood. Treat with **{{metblue|methylene blue}}** and vitamin C.", src: "FA · B&B" },
    { id: "theoint", also:["micro","gi"], title: "Drugs that raise theophylline levels", items: ["Cimetidine", "Ciprofloxacin", "Erythromycin, clarithromycin", "Verapamil"],
      note: "Theophylline is a CYP450 substrate with a narrow therapeutic index — inhibitors push it into the toxic range (arrhythmias, seizures). St. John's wort, an inducer, lowers its level.", src: "B&B · FA" },
    { id: "hepatitis", also:["micro","gi"], title: "Drug-induced hepatitis", items: ["Rifampin", "Isoniazid", "Pyrazinamide", "Statins", "Fibrates"],
      note: "Also hepatotoxic: zileuton, bosentan (monitor LFTs).", src: "FA" }
  ],

  /* ───────────────────────── PHARMACOLOGY: COMPARE TABLES ───────────────────────── */
  compares: [
    {
      id: "airwaycmp", title: "Asthma & COPD drugs at a glance",
      cols: ["", "How", "When", "Key adverse effect"],
      rows: [
        ["SABA (albuterol)", "β2 → ↑ cAMP → bronchodilation", "Rescue; acute attacks", "Tremor, arrhythmia"],
        ["LABA (salmeterol, formoterol)", "Same, long-acting", "Maintenance — always with ICS in asthma", "Tremor, arrhythmia"],
        ["ICS (fluticasone, budesonide)", "Block cytokine synthesis; inactivate NF-κB", "1st-line controller in chronic asthma", "Oral thrush"],
        ["Ipratropium / tiotropium", "Block muscarinic receptors", "COPD (tiotropium long-acting)", "—"],
        ["Montelukast / zafirlukast", "Block CysLT1 receptor", "Aspirin- or exercise-induced asthma", "—"],
        ["Zileuton", "5-lipoxygenase inhibitor", "Alternative controller in asthma", "Hepatotoxicity"],
        ["Omalizumab", "Anti-IgE", "Allergic asthma, ↑ IgE", "—"],
        ["Mepolizumab, reslizumab, benralizumab", "Anti-IL-5 / IL-5Rα", "Severe eosinophilic asthma", "—"],
        ["Theophylline", "PDE inhibitor; adenosine blocker", "Refractory disease (rare)", "Arrhythmias, seizures; CYP450 interactions"],
        ["Roflumilast", "PDE-4 inhibitor", "Severe COPD (fewer exacerbations)", "Weight loss, GI upset, mood changes"],
        ["Cromolyn", "Prevents mast cell degranulation", "Prevention; rarely used", "—"]
      ],
      src: "FA · B&B"
    },
    {
      id: "asthmasteps", tx: true, g: "obst", type: "stairs", title: "Asthma: chronic therapy steps", cap: "Step-up therapy (NAEPP 2020)",
      steps: ["As-needed SABA", "Daily low-dose ICS + as-needed SABA", "Low-dose ICS-formoterol, daily and as needed (SMART)", "Medium-dose ICS-formoterol (SMART)", "Medium- to high-dose ICS-LABA + LAMA", "High-dose ICS-LABA + oral steroids"],
      base: [2, "Alternatives", "LTRA, zileuton, theophylline, cromolyn"],
      note: "US NAEPP 2020 steps for age ≥ 12 — they replace the older B&B ladder. Steps 5–6: consider a biologic — omalizumab (allergic), anti-IL-5 (eosinophilic). LABAs are never used without an ICS. GINA goes further: as-needed low-dose ICS-formoterol instead of SABA alone, even in mild asthma. !out",
      src: "NAEPP 2020 · GINA"
    },
    {
      id: "copdsteps", tx: true, g: "obst", title: "COPD: first therapy by group (GOLD 2024)", cols: ["Group", "Who", "Start with"],
      rows: [
        ["A", "Few symptoms; 0–1 moderate exacerbations a year, no hospital stay", "A bronchodilator — short or long acting"],
        ["B", "More symptoms; same low exacerbation rate", "**LAMA + LABA**"],
        ["E", "≥ 2 moderate exacerbations or ≥ 1 hospitalization a year", "**LAMA + LABA**; add an **ICS** if blood eosinophils ≥ 300"],
        ["Still exacerbating", "Already on LAMA + LABA", "Add an ICS if eosinophils ≥ 100; otherwise {{roflumilast}} (chronic bronchitis, FEV₁ < 50%) or azithromycin !out"]
      ],
      note: "Replaces the older FEV₁-based ladder in B&B. Everyone: stop smoking, vaccinate, pulmonary rehabilitation; long-term O₂ for resting hypoxemia improves survival. !out",
      src: "GOLD 2024"
    },
    {
      id: "tbdrugs", also:["micro"], title: "RIPE — TB drugs",
      cols: ["", "Mechanism", "Signature toxicity", "Remember"],
      rows: [
        ["Rifampin", "Blocks DNA-dependent RNA polymerase", "Red-orange fluids; hepatotoxicity; CYP450 induction", "Never alone (rapid resistance)"],
        ["Isoniazid", "Blocks mycolic acid synthesis (needs katG)", "Neuropathy (B6), hepatotoxicity, lupus, seizures in overdose", "Give pyridoxine; inhibits CYP450"],
        ["Pyrazinamide", "Uncertain; acidic phagolysosome", "Hepatotoxicity, hyperuricemia/gout", "—"],
        ["Ethambutol", "Blocks arabinosyltransferase", "Optic neuropathy (red-green)", "'Eye'thambutol"]
      ],
      note: "Three of the four are hepatotoxic — all but ethambutol.",
      src: "FA · B&B"
    },
    {
      id: "pahcmp", title: "Pulmonary arterial hypertension — three pathways",
      cols: ["", "Pathway", "Example", "Watch for"],
      rows: [
        ["Endothelin receptor antagonist", "Blocks endothelin-1 (a vasoconstrictor)", "Bosentan (oral)", "Hepatotoxicity — monitor LFTs"],
        ["PDE-5 inhibitor", "↑ cGMP → prolongs NO effect", "Sildenafil (oral)", "Never with nitrates"],
        ["Prostacyclin analog", "PGI2 → vasodilation, ↓ platelet aggregation", "Epoprostenol (IV), iloprost", "Flushing, jaw pain"]
      ],
      src: "FA · B&B"
    },
    {
      id: "h1gen", title: "1st vs 2nd generation antihistamines",
      cols: ["", "1st generation", "2nd generation"],
      rows: [
        ["Examples", "Diphenhydramine, dimenhydrinate, chlorpheniramine, doxylamine", "Loratadine, fexofenadine, desloratadine, cetirizine"],
        ["Names", "-en/-ine or -en/-ate", "Usually -adine"],
        ["Enters CNS", "Yes → sedation", "Much less"],
        ["Other effects", "Antimuscarinic, anti-α-adrenergic", "—"],
        ["Uses", "Allergy, motion sickness, vomiting in pregnancy, sleep aid", "Allergy"]
      ],
      src: "FA"
    },
    {
      id: "gaspois", tx: true, g: "gas", dx: ["copois", "cnpois", "methb"], title: "Carbon monoxide vs cyanide vs methemoglobin",
      cols: ["", "Carbon monoxide", "Cyanide", "Methemoglobinemia"],
      rows: [
        ["Exposure", "Motor exhaust, gas heaters, fires", "Fires (burning synthetics), apricot seeds, ingestion", "Dapsone, {{localanes|local anesthetics}}, nitrites"],
        ["Clue", "Headache, confusion; several people in one home; cherry-red skin", "Bitter almond breath; cherry-red skin; ↑ lactate (anion gap acidosis)", "Cyanosis not fixed by O₂; chocolate-colored blood"],
        ["PaO₂", "Normal", "Normal", "Normal"],
        ["O₂–Hb curve", "Left shift", "Normal", "Left shift (remaining Fe²⁺ holds O₂ tightly)"],
        ["Treatment", "100% O₂; hyperbaric O₂ if severe", "{{cyanideant|Hydroxocobalamin}}; nitrites + sodium thiosulfate", "{{metblue|Methylene blue}}, vitamin C"]
      ],
      note: "CO: standard pulse oximetry reads normal — measure carboxyhemoglobin by co-oximetry.",
      src: "FA · B&B"
    },
{id:"vtealgo", type:"algo", tx:true, g:"vasc", also:["heme"], alsoG:{heme:"thromb"}, title:"DVT/PE: treatment algorithm", short:"DVT/PE", cap:"Anticoagulate whoever you can — lyse only massive PE (FA · B&B)",
 steps:[
  {s:"DVT or PE"},
  {q:"Which situation?", br:[
    {lab:"Stable", steps:[
      {a:"**Anticoagulate**", sub:"{{heparin|heparin}} or {{lmwh|LMWH}} → {{warfarin|warfarin}} (B&B), or a DOAC — {{xai|rivaroxaban, apixaban}}, {{dti|dabigatran}} (FA)", at:["dvt","pe"]}]},
    {lab:"Massive PE (shock)", steps:[
      {a:"**Thrombolysis** — {{thrombolytics|tPA}}", at:["pe"]},
      {via:"Then", a:"Anticoagulate"}]},
    {lab:"Can't anticoagulate", steps:[
      {e:"**IVC filter**", sub:"keeps clots from reaching the lungs"}]}]}],
 src:"FA · B&B"}
],

  /* ───────────────────────── TREATMENT REFERENCE ───────────────────────── */
  txGroups: [
    { id: "obst", name: "Obstructive lung disease" },
    { id: "ild", name: "Interstitial lung disease" },
    { id: "vasc", name: "Pulmonary vascular disease" },
    { id: "inf", name: "Infections" },
    { id: "pleura", name: "Pleura & critical care" },
    { id: "sleep", name: "Sleep & breathing control" },
    { id: "gas", name: "Gas poisonings" },
    { id: "cancer", name: "Lung cancer" },
    { id: "allergy", name: "Allergy" }
  ],

  dx: [
    /* Obstructive */
    { id: "asthmachronic", g: "obst", name: "Asthma — chronic therapy", diagram: "asthmasteps",
      lines: [
        ["first", "1st-line controller", "{{ics|Inhaled corticosteroid}} (fluticasone, budesonide)"],
        ["acute", "Rescue", "{{b2ag|SABA}} (albuterol) as needed"],
        ["next", "Step up", "Add a {{b2ag|LABA}} (never alone) and raise the ICS dose; steps 3–4 use one ICS-formoterol inhaler as both controller and reliever (SMART); add a LAMA at step 5, oral steroids at the top step !out"],
        ["next", "Alternatives", "{{ltra|LTRA or zileuton}}, {{theophylline}}, {{asthmabio|omalizumab}}"],
        ["next", "Severe eosinophilic", "{{asthmabio|Anti-IL-5 antibodies}} (mepolizumab, reslizumab, benralizumab)"],
        ["note", "GINA", "Prefers as-needed low-dose ICS-formoterol over SABA alone, even in mild asthma !out"]
      ], src: "FA · B&B" },
    { id: "asthmaacute", parent:"asthmachronic", rel:"comp", g: "obst", name: "Asthma exacerbation",
      lines: [
        ["first", "Treat", "O₂, nebulized {{b2ag|albuterol}}, systemic {{ics|corticosteroids}} (oral prednisone or IV methylprednisolone)"],
        ["next", "Rarely", "{{antimusc|Ipratropium}}, IV magnesium sulfate"]
      ], src: "B&B" },
    { id: "aerd", parent:"asthmachronic", rel:"type", g: "obst", name: "Aspirin-exacerbated respiratory disease", note: "Asthma + nasal polyps + COX-inhibitor sensitivity (Samter's triad) — leukotriene overproduction.",
      lines: [
        ["first", "Treat", "{{ltra|Leukotriene receptor antagonists}} (montelukast, zafirlukast)"],
        ["avoid", "Avoid", "Aspirin and other NSAIDs"]
      ], src: "FA · B&B" },
    { id: "copdchronic", g: "obst", name: "COPD — chronic therapy", diagram: "copdsteps",
      lines: [
        ["first", "Everyone", "**Smoking cessation**, vaccinations, pulmonary rehabilitation; short-acting bronchodilator as needed"],
        ["next", "Step up", "LAMA + LABA ({{antimusc|tiotropium}} + a {{b2ag|LABA}}) for most symptomatic patients; add an {{ics|ICS}} only for frequent exacerbations with high blood eosinophils (GOLD) !out"],
        ["chronic", "Oxygen", "Long-term O₂ if PaO₂ < 55 mm Hg or SaO₂ < 88% — **improves survival**"],
        ["next", "Refractory", "{{roflumilast}} (fewer exacerbations), {{theophylline}}"],
        ["definitive", "End stage", "Lung volume reduction surgery/bullectomy; lung transplant"]
      ], src: "B&B" },
    { id: "copdacute", parent:"copdchronic", rel:"comp", g: "obst", name: "COPD exacerbation",
      lines: [
        ["first", "Treat", "O₂, nebulized {{b2ag|albuterol}} ± {{antimusc|ipratropium}}, systemic {{ics|corticosteroids}}"],
        ["next", "Severe / hospitalized", "Antibiotics: fluoroquinolone or amoxicillin-clavulanate"],
        ["avoid", "Too much O₂", "CO₂ retainers can develop worse hypercapnia and respiratory depression"]
      ], src: "B&B" },
    { id: "abpa", parent:"asthmachronic", rel:"comp", g: "obst", name: "Allergic bronchopulmonary aspergillosis", note: "Asthma or CF patient; eosinophilia, high IgE, brown mucus plugs, bronchiectasis.",
      lines: [["first", "Treat", "Steroids"]],
      src: "B&B · FA" },
    { id: "cf", g: "obst", name: "Cystic fibrosis",
      lines: [
        ["first", "Clear mucus", "Chest physiotherapy, {{cfdrugs|dornase alfa}}, inhaled hypertonic saline (B&B adds N-acetylcysteine)"],
        ["next", "Prevent exacerbations", "Azithromycin; ibuprofen (anti-inflammatory)"],
        ["next", "Fix the channel", "{{cfdrugs|CFTR modulators}} — ivacaftor (potentiator); lumacaftor, tezacaftor (correctors)"],
        ["chronic", "Pancreas & nutrition", "Pancrelipase; vitamins A, D, E, K; vaccinations"],
        ["acute", "Exacerbation", "Antibiotics"],
        ["definitive", "End stage", "Lung transplant"]
      ], src: "FA · B&B" },

    /* Interstitial */
    { id: "sarcoid", g: "ild", name: "Sarcoidosis",
      lines: [
        ["first", "If symptomatic", "{{ics|Glucocorticoids}}"],
        ["next", "Other immunosuppressants", "{{methotrexate}}, {{thiopurines|azathioprine}}, {{mycophenolate}}"],
        ["note", "Often", "Resolves on its own without treatment"]
      ], src: "FA · B&B · Pathoma" },
    { id: "ipf", g: "ild", name: "Idiopathic pulmonary fibrosis",
      lines: [
        ["first", "Slow it", "Anti-fibrotic drugs slow progression"],
        ["note", "Drug names", "Pirfenidone, nintedanib !out"],
        ["definitive", "Definitive", "Lung transplant"],
        ["note", "Rule out first", "Secondary fibrosis — drugs (bleomycin, amiodarone) and radiation"]
      ], src: "Pathoma" },
    { id: "hp", g: "ild", name: "Hypersensitivity pneumonitis", note: "Farmers, bird handlers; mixed type III/IV reaction to inhaled organic antigens.",
      lines: [
        ["first", "Treat", "Avoid the exposure — often self-limited once removed"],
        ["next", "Also", "Steroids"]
      ], src: "FA · B&B" },
    { id: "beryl", g: "ild", name: "Berylliosis",
      lines: [["first", "Steroids", "Noncaseating granulomas → occasionally responsive to glucocorticoids"]],
      src: "FA" },
    { id: "cop", g: "ild", name: "Cryptogenic organizing pneumonia",
      lines: [
        ["first", "Treat", "Glucocorticoids"],
        ["avoid", "Not", "Antibiotics — cultures negative; doesn't respond"]
      ], src: "FA" },

    /* Vascular */
    { id: "pah", g: "vasc", name: "Pulmonary arterial hypertension", note: "Causes include BMPR2 mutation, drugs (amphetamines, cocaine), connective tissue disease, HIV.",
      lines: [["first", "All lower PVR", "{{prostacyclin|Epoprostenol}} (IV) or iloprost, {{era|bosentan}} (oral), {{pde5|sildenafil}} (oral)"]],
      src: "FA · B&B" },
    { id: "pe", parent:"dvt", rel:"comp", diagram: "vtealgo", g: "vasc", also: ["heme"], alsoG: { heme: "thromb" }, name: "Pulmonary embolism",
      lines: [
        ["first", "Anticoagulate", "Direct oral anticoagulants — {{xai|factor Xa inhibitors}} or {{dti|dabigatran}} (FA) — or {{heparin|heparin}}/{{lmwh|LMWH}} bridged to {{warfarin|warfarin}}"],
        ["acute", "Massive PE", "{{thrombolytics|Thrombolysis (tPA)}}"],
        ["next", "Can't anticoagulate", "IVC filter"]
      ], src: "FA · B&B" },
    { id: "dvt", diagram: "vtealgo", g: "vasc", also: ["heme"], alsoG: { heme: "thromb" }, name: "Deep venous thrombosis",
      lines: [
        ["first", "Treat", "{{heparin|Heparin}} or {{lmwh|LMWH}} acutely; direct anticoagulants ({{xai|rivaroxaban, apixaban}}) for treatment and long-term prevention"],
        ["chronic", "Prevention (inpatients)", "{{heparin|Unfractionated heparin}} (SQ) or {{lmwh|LMWH}} (enoxaparin)"],
        ["next", "High risk", "IVC filter to prevent PE"]
      ], tip: "Virchow triad — **SHE**: Stasis, Hypercoagulability, Endothelial damage (FA)", src: "FA · B&B" },
    { id: "decomp", g: "vasc", name: "Decompression sickness (air embolism)",
      lines: [["first", "Treat", "Hyperbaric O₂"]],
      src: "FA" },
    { id: "svc", g: "vasc", name: "Superior vena cava syndrome", note: "Medical emergency — tumor (lung cancer, Pancoast tumor, lymphoma) or thrombosis from catheters and pacemaker wires.",
      lines: [["first", "By cause", "Anticoagulation (thrombus), steroids (lymphoma), chemotherapy/radiation, endovascular stenting"]],
      src: "FA · B&B" },

    /* Infections */
    {id:"pna", g:"inf", also:["micro"], alsoG:{micro:"syn"}, name:"Pneumonia",
     note:"Pick the antibiotic by **setting** (healthy outpatient, comorbidities, hospital-acquired) and by **clues to the organism**. S pneumoniae is the most common cause in adults; the atypicals are Mycoplasma, Chlamydophila and Legionella (FA).",
     lines:[["first","Healthy outpatient","{{macrolides|Macrolide}} or {{tetracyclines|doxycycline}} (B&B)"],["first","Comorbidities","{{fq|Respiratory fluoroquinolone}}, or {{aminopen|amoxicillin}} + {{macrolides|macrolide}}"],["next","Hospital-acquired","Anti-pseudomonal β-lactam, ± MRSA cover"],["note","Organism clues","Aspiration → {{clindamycin|clindamycin}} · Legionella → fluoroquinolone or azithromycin · Pneumocystis → {{tmp|TMP-SMX}}"]],
     tip:"Children (4 wk–18 yr): **Runts May Cough Chunky Sputum** — RSV, Mycoplasma, C trachomatis (infants), C pneumoniae (school age), S pneumoniae (FA)",
     src:"FA · B&B"},
    { id: "capout", parent:"pna", rel:"type", also:["micro"], alsoG:{micro:"syn"}, g: "inf", name: "Pneumonia — community-acquired, healthy outpatient",
      lines: [
        ["first", "Treat (B&B)", "{{macrolides|Azithromycin, clarithromycin}} or {{tetracyclines|doxycycline}} for 3–5 days"],
        ["note", "Current practice", "2019 ATS/IDSA guidance lists amoxicillin first, with macrolides only where pneumococcal resistance is low !out"]
      ], src: "B&B" },
    { id: "capcomorb", parent:"pna", rel:"type", also:["micro"], alsoG:{micro:"syn"}, g: "inf", name: "Pneumonia — community-acquired with comorbidities", note: "COPD, CKD, diabetes, heart failure, alcohol use disorder, or recent antibiotics.",
      lines: [["first", "Treat", "{{fq|Fluoroquinolone}} (levofloxacin), or {{aminopen|amoxicillin}} + {{macrolides|azithromycin}}"]],
      src: "B&B" },
    { id: "hap", parent:"pna", rel:"type", also:["micro"], alsoG:{micro:"syn"}, g: "inf", name: "Pneumonia — hospital-acquired",
      lines: [
        ["first", "Cover Pseudomonas", "{{ceph4|Cefepime}} or {{ceph3|ceftazidime}}, {{carbapenems|imipenem or meropenem}}, or {{antipseudopen|piperacillin-tazobactam}} — often in combination"],
        ["next", "Cover MRSA", "{{vancomycin|Vancomycin}} or {{linezolid|linezolid}} !out"]
      ], src: "B&B" },
    { id: "legionella", parent:"pna", rel:"type", also:["micro"], alsoG:{micro:"gneg"}, g: "inf", name: "Legionella pneumonia", note: "Diarrhea, confusion, hyponatremia; diagnose with urine antigen.",
      lines: [["first", "Treat", "{{fq|Fluoroquinolone}} or {{macrolides|azithromycin}}"]],
      src: "B&B" },
    { id: "aspiration", parent:"pna", rel:"type", also:["micro"], alsoG:{micro:"syn"}, g: "inf", name: "Aspiration pneumonia & lung abscess",
      lines: [
        ["first", "Antibiotic", "{{clindamycin|Clindamycin}} (anaerobes above the diaphragm)"],
        ["next", "Abscess", "Drainage or surgery if needed"],
        ["note", "Chemical pneumonitis", "Hours after aspirating gastric acid — resolves with supportive care"]
      ], src: "FA · B&B" },
    { id: "pcp", parent:"pna", rel:"type", also:["micro"], alsoG:{micro:"fungi"}, g: "inf", name: "Pneumocystis pneumonia",
      lines: [
        ["first", "1st line", "{{tmp|TMP-SMX}}"],
        ["next", "Alternatives", "{{dapsone|Dapsone}}, pentamidine"],
        ["chronic", "Prophylaxis", "{{tmp|TMP-SMX}} when CD4 < 200, or on high-dose steroids/other immunosuppressants"]
      ], src: "B&B" },
    { id: "rsv", also:["micro"], alsoG:{micro:"virus"}, g: "inf", name: "RSV",
      lines: [
        ["first", "Treat", "Supportive care — oxygen, fluids, suction !out"],
        ["chronic", "Prevent (infants)", "{{palivizumab|Palivizumab}} — antibody against the F protein — for premature or high-risk infants (FA)"],
        ["note", "Newer", "Nirsevimab, a longer-acting antibody, is now preferred for infants; ribavirin is no longer routine !out"]
      ], src: "FA · B&B" },
    {id:"tb", g:"inf", also:["micro"], alsoG:{micro:"myco"}, name:"Tuberculosis",
     note:"M tuberculosis. **Latent** — positive PPD or IGRA, no disease, not contagious; **active** — fever, night sweats, weight loss, hemoptysis, upper-lobe cavitation (FA · B&B).",
     lines:[["first","Latent","Rifamycin-based regimen for 3–4 months (FA)"],["next","Latent, alternative","{{inh|Isoniazid}} alone for 6–9 months !out"],["first","Active","**RIPE** — {{rifamycins|rifampin}}, {{inh|isoniazid}}, {{pza|pyrazinamide}}, {{emb|ethambutol}}"],["chronic","With isoniazid","Pyridoxine (vitamin B6)"],["avoid","Never","Monotherapy for active disease — resistance"]],
     src:"FA · B&B"},
    { id: "tblatent", parent:"tb", rel:"type", also:["micro"], alsoG:{micro:"myco"}, g: "inf", name: "Latent TB (positive PPD/IGRA)",
      lines: [["first", "Treat", "Rifamycin-based regimen for 3–4 months (FA)"], ["next", "Alternative", "{{inh|Isoniazid}} alone for 6–9 months !out"]],
      tip: "A positive PPD stays positive for life — don't repeat it (B&B)", src: "FA · B&B" },
    { id: "tbactive", parent:"tb", rel:"type", also:["micro"], alsoG:{micro:"myco"}, g: "inf", name: "Active TB",
      lines: [
        ["first", "RIPE", "{{rifamycins|Rifampin}}, {{inh|isoniazid}}, {{pza|pyrazinamide}}, {{emb|ethambutol}} — sometimes directly observed (DOT)"],
        ["chronic", "With INH", "Pyridoxine (vitamin B6)"],
        ["avoid", "Never", "Monotherapy — resistance"]
      ], src: "FA · B&B" },

    /* Pleura & critical care */
    { id: "ptx", g: "pleura", name: "Pneumothorax (simple)",
      lines: [
        ["first", "Small", "100% O₂ — washes nitrogen out of the blood → faster reabsorption of pleural air"],
        ["definitive", "Large (> 15%)", "Chest tube"]
      ], src: "B&B" },
    { id: "tptx", parent:"ptx", rel:"comp", g: "pleura", name: "Tension pneumothorax", note: "Trachea deviates away; obstructive shock with hypotension, tachycardia, JVD.",
      lines: [["acute", "Immediately", "Needle decompression, then chest tube"]],
      src: "FA · B&B" },
    { id: "effusion", g: "pleura", name: "Pleural effusion",
      lines: [
        ["first", "Diagnose", "Thoracentesis — Light's criteria separate transudate from exudate"],
        ["note", "Transudate", "HF, nephrotic syndrome, cirrhosis — treat the cause; usually no drainage"],
        ["next", "Exudate", "Pneumonia, malignancy — usually needs drainage (↑ infection risk)"]
      ], src: "FA · B&B" },
    { id: "ards", g: "pleura", name: "Acute respiratory distress syndrome",
      lines: [
        ["first", "Treat", "The underlying cause (sepsis is the most common)"],
        ["first", "Ventilate", "Mechanical ventilation with **low tidal volume** and **PEEP**"]
      ], src: "FA · B&B · Pathoma" },
    { id: "nrds", g: "pleura", name: "Neonatal respiratory distress syndrome", also: ["repro"], alsoG: { repro: "preg" },
      lines: [
        ["chronic", "Before birth", "Maternal glucocorticoids"],
        ["note", "Preterm labor", "{{tocolytics|Tocolytics}} buy time for the maternal glucocorticoids (FA)"],
        ["first", "Newborn", "Exogenous surfactant"],
        ["avoid", "Too much O₂", "**RIB**: Retinopathy of prematurity, Intraventricular hemorrhage, Bronchopulmonary dysplasia"]
      ], src: "FA · Pathoma" },

    /* Sleep & breathing control */
    { id: "osa", g: "sleep", name: "Obstructive sleep apnea",
      lines: [
        ["first", "1st line (symptomatic)", "CPAP"],
        ["next", "Also", "Weight loss (slow to help)"],
        ["next", "Other", "Dental devices, hypoglossal nerve stimulation, upper airway surgery (severe disease)"]
      ], src: "FA · B&B" },
    { id: "csa", g: "sleep", name: "Central sleep apnea", note: "CNS injury or toxicity, heart failure, opioids; may show Cheyne-Stokes breathing.",
      lines: [["first", "Treat", "Positive airway pressure"]],
      src: "FA" },
    { id: "ohs", g: "sleep", name: "Obesity hypoventilation syndrome",
      lines: [["first", "Treat", "Weight loss, positive airway pressure"]],
      src: "FA" },
    { id: "altitude", g: "sleep", name: "Altitude sickness",
      lines: [["first", "Drug", "{{acetazolamide}} — the metabolic acidosis it causes offsets the respiratory alkalosis"]],
      src: "FA" },

    /* Gas poisonings */
    { id: "copois", also:["auto"], alsoG:{auto:"tox"}, g: "gas", name: "Carbon monoxide poisoning",
      lines: [
        ["first", "Treat", "100% O₂"],
        ["next", "Severe", "Hyperbaric O₂"]
      ], tip: "Standard pulse oximetry reads normal — measure carboxyhemoglobin (co-oximetry)", src: "FA · B&B" },
    { id: "cnpois", also:["auto"], alsoG:{auto:"tox"}, g: "gas", name: "Cyanide poisoning (fires, apricot seeds)",
      lines: [
        ["first", "Treat", "Decontaminate (remove clothing); **{{cyanideant|hydroxocobalamin}}** (binds cyanide → cyanocobalamin, excreted in urine)"],
        ["next", "Also", "Nitrites (make methemoglobin, which binds cyanide) + sodium thiosulfate (cyanide → thiocyanate)"]
      ], src: "FA · B&B" },
    { id: "methb", also:["neuro","auto"], alsoG:{neuro:"tox", auto:"tox"}, g: "gas", name: "Methemoglobinemia",
      lines: [
        ["first", "Treat", "**{{metblue|Methylene blue}}**, vitamin C"],
        ["note", "Drug causes", "Dapsone, {{localanes|local anesthetics}} (benzocaine), nitrites, nitrates, nitric oxide"]
      ], src: "FA · B&B" },

    /* Cancer */
    { id: "sclc", g: "cancer", name: "Small cell lung cancer",
      lines: [
        ["first", "Treat", "Chemotherapy ± radiation — FA ties etoposide and irinotecan/topotecan to small cell"],
        ["avoid", "Not", "Surgery — usually not resectable (early metastasis)"]
      ], src: "FA · Pathoma · B&B" },
    { id: "nsclc", g: "cancer", name: "Non-small cell lung cancer",
      lines: [
        ["definitive", "Localized", "Surgical resection (usually resectable); large cell carcinoma responds poorly to chemotherapy → removed surgically"],
        ["next", "EGFR mutation", "Erlotinib, gefitinib, afatinib"],
        ["next", "ALK mutation", "Crizotinib, alectinib"],
        ["next", "Immunotherapy", "PD-1 inhibitors (pembrolizumab, nivolumab) or PD-L1 inhibitors (atezolizumab, durvalumab)"],
        ["note", "Also", "Bevacizumab (anti-VEGF)"]
      ], tip: "EGFR and ALK mutations are classic in adenocarcinoma (FA)", src: "FA · Pathoma · B&B" },

    /* Allergy */
    { id: "rhinitis", parent:"allergy", rel:"type", g: "allergy", also: ["immuno"], alsoG: { immuno: "hyper" }, name: "Allergies & nasal congestion",
      lines: [
        ["first", "Allergy", "2nd-generation {{h1|H1-blockers}} (loratadine, fexofenadine, cetirizine) — less sedating"],
        ["next", "Congestion", "{{decongest|Pseudoephedrine or phenylephrine}} — short courses only"],
        ["avoid", "Beyond 4–6 days", "Rebound congestion (rhinitis medicamentosa)"]
      ], src: "FA" }
  ],

  /* ───────────────────────── FLASHCARDS ───────────────────────── */
  flash: [
    ["rs1", "f", "p", "How do β2-agonists bronchodilate?", "Activate adenylate cyclase → **↑ cAMP** → smooth muscle relaxation", "d-b2ag"],
    ["rs2", "f", "p", "Short- vs long-acting β2-agonists?", "Short: **albuterol**. Long: **salmeterol, formoterol**", "d-b2ag"],
    ["rs3", "f", "p", "Rule for LABAs in asthma?", "**Never as monotherapy** — always with an inhaled steroid", "d-b2ag"],
    ["rs4", "f", "p", "β2-agonist adverse effects?", "**Tremor**, arrhythmia, **hypokalemia** (K⁺ shifts into cells)", "d-b2ag"],
    ["rs5", "f", "p", "How do glucocorticoids work in asthma?", "Inhibit synthesis of virtually all cytokines; **inactivate NF-κB**", "d-ics"],
    ["rs6", "f", "p", "1st-line therapy for chronic asthma?", "**Inhaled corticosteroid** (fluticasone, budesonide)", "d-ics"],
    ["rs7", "f", "p", "Common adverse effect of inhaled steroids, and how to prevent it?", "**Oral thrush** — use a spacer or rinse the mouth", "d-ics"],
    ["rs8", "f", "p", "Inhaled muscarinic antagonists — short vs long-acting?", "**Ipratropium** (short), **tiotropium** (long; COPD maintenance)", "d-antimusc"],
    ["rs9", "f", "p", "Montelukast/zafirlukast mechanism?", "Block the **CysLT1 leukotriene receptor**", "d-ltra"],
    ["rs10", "f", "p", "Which asthma types respond especially well to leukotriene blockers?", "**Aspirin-induced** and **exercise-induced** asthma", "d-ltra"],
    ["rs11", "f", "p", "Zileuton — mechanism and toxicity?", "**5-lipoxygenase inhibitor**; **hepatotoxic**", "d-ltra"],
    ["rs12", "f", "p", "Omalizumab — target and use?", "Binds free **IgE**; allergic asthma with ↑ IgE resistant to ICS + LABA", "d-asthmabio"],
    ["rs13", "f", "p", "Biologics for severe eosinophilic asthma?", "Anti-IL-5: **mepolizumab, reslizumab**; anti-IL-5Rα: **benralizumab**", "d-asthmabio"],
    ["rs14", "f", "p", "Theophylline mechanism?", "Inhibits **phosphodiesterase** (↑ cAMP) and **blocks adenosine** receptors", "d-theophylline"],
    ["rs15", "f", "p", "Theophylline toxicity?", "Narrow therapeutic index: **arrhythmias** (cause of death in overdose), **seizures**, nausea/vomiting", "d-theophylline"],
    ["rs16", "c", "p", "Patient on theophylline has SVT and adenosine does nothing — why?", "Theophylline **blocks adenosine receptors**", "d-theophylline"],
    ["rs17", "f", "p", "Drugs that raise theophylline levels?", "**Cimetidine, ciprofloxacin, erythromycin, clarithromycin, verapamil** (CYP450 inhibitors)", "l-theoint"],
    ["rs18", "f", "p", "Roflumilast — mechanism and use?", "**PDE-4 inhibitor** → ↑ cAMP → ↓ airway inflammation; **severe COPD** (fewer exacerbations)", "d-roflumilast"],
    ["rs19", "f", "p", "Roflumilast adverse effects?", "Abdominal pain, **weight loss**, depression, anxiety, insomnia", "d-roflumilast"],
    ["rs20", "f", "p", "Cromolyn mechanism?", "Prevents **mast cell degranulation**", "d-cromolyn"],
    ["rs21", "f", "p", "1st-generation antihistamine adverse effects?", "**Sedation**, antimuscarinic and anti-α-adrenergic effects", "d-h1"],
    ["rs22", "f", "p", "Why are 2nd-generation antihistamines less sedating?", "**Less CNS entry**", "d-h1"],
    ["rs23", "f", "p", "Uses of 1st-generation antihistamines?", "Allergy, **motion sickness**, vomiting in pregnancy, **sleep aid**", "d-h1"],
    ["rs24", "f", "p", "Antihistamine name endings — 1st vs 2nd generation?", "1st: **-en/-ine, -en/-ate** (diphenhydramine). 2nd: **-adine** (loratadine) — and **Se**tirizine is **se**cond", "d-h1"],
    ["rs25", "f", "p", "Decongestant overuse > 4–6 days causes…?", "**Rebound congestion** (rhinitis medicamentosa)", "d-decongest"],
    ["rs26", "f", "p", "Dextromethorphan — mechanism and dangers?", "**NMDA antagonist** (codeine analog); dissociative at high doses; **serotonin syndrome** with serotonergic drugs", "d-dxm"],
    ["rs27", "f", "p", "Dextromethorphan overdose antidote?", "**Naloxone** (mild opioid effect in excess)", "d-dxm"],
    ["rs28", "f", "p", "Bosentan — mechanism and toxicity?", "**Endothelin-1 receptor** antagonist; **hepatotoxic** (monitor LFTs)", "d-era"],
    ["rs29", "f", "p", "PDE-5 inhibitors — contraindication?", "**Nitrates** → severe hypotension", "d-pde5"],
    ["rs30", "f", "p", "Which PDE-5 inhibitor causes cyanopia, and how?", "**Sildenafil** — inhibits **PDE-6** in the retina (blue-tinted vision)", "d-pde5"],
    ["rs31", "f", "p", "Which PDE-5 inhibitor is also used for BPH?", "**Tadalafil**", "d-pde5"],
    ["rs32", "f", "p", "Prostacyclin analogs and their side effects?", "**Epoprostenol, iloprost**; flushing, **jaw pain**", "d-prostacyclin"],
    ["rs33", "f", "p", "Rifampin mechanism?", "Inhibits **DNA-dependent RNA polymerase**", "d-rifamycins"],
    ["rs34", "f", "p", "Rifampin adverse effects?", "**Red-orange body fluids**, minor hepatotoxicity, **CYP450 induction**", "d-rifamycins"],
    ["rs35", "f", "p", "Non-TB uses of rifampin?", "**Meningococcal** prophylaxis, contacts of children with H influenzae type b, leprosy", "d-rifamycins"],
    ["rs36", "f", "p", "Rifamycin preferred in HIV, and why?", "**Rifabutin** — less CYP450 induction", "d-rifamycins"],
    ["rs37", "f", "p", "Isoniazid — mechanism and resistance?", "Blocks **mycolic acid** synthesis; activated by **katG** — katG mutations cause resistance", "d-inh"],
    ["rs38", "f", "p", "Isoniazid toxicities?", "**Neuropathy** (B6), **hepatotoxicity**, sideroblastic anemia, lupus, CYP450 inhibition", "d-inh"],
    ["rs39", "f", "p", "What is given with isoniazid, and why?", "**Pyridoxine (B6)** — prevents neuropathy", "d-inh"],
    ["rs40", "f", "p", "INH overdose presents as…?", "**Seizures**, often refractory to benzodiazepines", "d-inh"],
    ["rs41", "f", "p", "Pyrazinamide toxicities?", "**Hepatotoxicity**, **hyperuricemia** (gout)", "d-pza"],
    ["rs42", "f", "p", "Ethambutol — mechanism and toxicity?", "Inhibits **arabinosyltransferase**; **optic neuropathy** (red-green color blindness)", "d-emb"],
    ["rs43", "f", "p", "CFTR potentiator vs corrector?", "Potentiator (**ivacaftor**) holds the channel open; correctors (**lumacaftor, tezacaftor**) help it fold and reach the surface", "d-cfdrugs"],
    ["rs44", "f", "p", "CYP450 inducers mnemonic?", "**St. John's funny funny (phen-phen) mom never refuses greasy carbs and chronic alcohol**", "l-cyp450"],
    ["rs45", "f", "p", "CYP450 inhibitors mnemonic?", "**SICK FACES come when I am really drinking grapefruit juice**", "l-cyp450"],
    ["rs46", "f", "p", "Classic CYP450 substrates?", "**The OCPs are anti-war**: theophylline, OCPs, anti-epileptics, warfarin", "l-cyp450"],
    ["rs47", "f", "p", "Match the PDE inhibitor: PDE-3, PDE-4, PDE-5?", "PDE-3: **milrinone** (cilostazol). PDE-4: **roflumilast**. PDE-5: **sildenafil, tadalafil**", "l-pde"],
    ["rs48", "f", "p", "Drugs causing methemoglobinemia?", "**Dapsone, local anesthetics (benzocaine), nitrites**, nitrates, nitric oxide", "l-methbdrugs"],
    ["rs49", "f", "p", "TB drugs that cause hepatitis?", "**Rifampin, isoniazid, pyrazinamide** (not ethambutol)", "l-hepatitis"],

    ["rs50", "f", "t", "Asthma exacerbation treatment?", "O₂, **nebulized albuterol**, **systemic corticosteroids**; rarely ipratropium or IV Mg²⁺", "x-asthmaacute"],
    ["rs51", "f", "t", "Aspirin-exacerbated respiratory disease — treat and avoid?", "Treat: **leukotriene receptor antagonists**. Avoid: aspirin/NSAIDs", "x-aerd"],
    ["rs52", "f", "t", "Which chronic COPD therapy improves survival, and when is it given?", "Long-term **oxygen** — PaO₂ < 55 mm Hg or SaO₂ < 88%", "x-copdchronic"],
    ["rs53", "f", "t", "COPD exacerbation treatment?", "O₂, **albuterol ± ipratropium**, **systemic steroids**; antibiotics if severe", "x-copdacute"],
    ["rs54", "f", "t", "ABPA treatment?", "**Steroids**", "x-abpa"],
    ["rs55", "f", "t", "Cystic fibrosis — mucus-clearing therapies?", "**Dornase alfa (DNase)**, inhaled hypertonic saline, chest physiotherapy", "x-cf"],
    ["rs56", "f", "t", "Cystic fibrosis — drugs that prevent exacerbations or inflammation?", "**Azithromycin** (prevents exacerbations), **ibuprofen** (anti-inflammatory)", "x-cf"],
    ["rs57", "f", "t", "Sarcoidosis treatment?", "**Glucocorticoids** if symptomatic (often resolves alone)", "x-sarcoid"],
    ["rs58", "f", "t", "Definitive treatment of IPF?", "**Lung transplant** (anti-fibrotics slow it)", "x-ipf"],
    ["rs59", "f", "t", "Hypersensitivity pneumonitis treatment?", "**Avoid the exposure**; steroids", "x-hp"],
    ["rs60", "f", "t", "Cryptogenic organizing pneumonia responds to…?", "**Glucocorticoids**, not antibiotics", "x-cop"],
    ["rs61", "f", "t", "Three drug classes for pulmonary arterial hypertension?", "**Prostacyclin analogs** (epoprostenol), **endothelin antagonists** (bosentan), **PDE-5 inhibitors** (sildenafil)", "x-pah"],
    ["rs62", "f", "t", "PE treatment?", "**Anticoagulation** (heparin/LMWH → warfarin, or DOAC); tPA if massive; IVC filter if can't anticoagulate", "x-pe"],
    ["rs63", "f", "t", "DVT prophylaxis in hospitalized patients?", "**Unfractionated heparin or LMWH** (enoxaparin)", "x-dvt"],
    ["rs64", "f", "t", "Decompression sickness treatment?", "**Hyperbaric O₂**", "x-decomp"],
    ["rs65", "f", "t", "Healthy outpatient with community-acquired pneumonia (B&B)?", "**Azithromycin, clarithromycin or doxycycline** for 3–5 days", "x-capout"],
    ["rs66", "f", "t", "Community-acquired pneumonia with comorbidities?", "**Levofloxacin**, or amoxicillin + azithromycin", "x-capcomorb"],
    ["rs67", "f", "t", "Legionella treatment?", "**Fluoroquinolone or azithromycin**", "x-legionella"],
    ["rs68", "f", "t", "Aspiration pneumonia / lung abscess antibiotic?", "**Clindamycin** (anaerobes above the diaphragm)", "x-aspiration"],
    ["rs69", "f", "t", "PCP — treatment and prophylaxis?", "**TMP-SMX** (alternatives dapsone, pentamidine); prophylaxis when CD4 < 200", "x-pcp"],
    ["rs70", "f", "t", "RSV prevention in premature infants?", "**Palivizumab** (antibody against the F protein)", "x-rsv"],
    ["rs71", "f", "t", "Latent TB treatment?", "**Rifamycin-based, 3–4 months** (FA) or **isoniazid, 9 months** (B&B)", "x-tblatent"],
    ["rs72", "f", "t", "Active TB regimen?", "**RIPE**: rifampin, isoniazid, pyrazinamide, ethambutol (+ B6)", "x-tbactive"],
    ["rs73", "f", "t", "Tension pneumothorax treatment?", "**Immediate needle decompression**, then chest tube", "x-tptx"],
    ["rs74", "c", "t", "Small pneumothorax — why give 100% O₂?", "Washes nitrogen out of the blood → **faster reabsorption** of pleural air", "x-ptx"],
    ["rs75", "f", "t", "ARDS ventilation strategy?", "**Low tidal volume + PEEP**; treat the cause", "x-ards"],
    ["rs76", "f", "t", "Neonatal RDS — prevention and treatment?", "**Maternal glucocorticoids** before birth; **exogenous surfactant** for the baby", "x-nrds"],
    ["rs77", "f", "t", "Risks of too much O₂ in newborns?", "**RIB**: Retinopathy of prematurity, Intraventricular hemorrhage, Bronchopulmonary dysplasia", "x-nrds"],
    ["rs78", "f", "t", "First-line treatment for symptomatic OSA?", "**CPAP** (plus weight loss)", "x-osa"],
    ["rs79", "f", "t", "CO poisoning treatment?", "**100% O₂**; hyperbaric O₂ if severe", "x-copois"],
    ["rs80", "f", "t", "Cyanide poisoning treatment?", "**Hydroxocobalamin**; nitrites + sodium thiosulfate", "x-cnpois"],
    ["rs81", "f", "t", "Methemoglobinemia treatment?", "**Methylene blue**, vitamin C", "x-methb"],
    ["rs82", "f", "t", "Small cell lung cancer treatment?", "**Chemotherapy ± radiation** — not surgery", "x-sclc"],
    ["rs83", "f", "t", "Targeted drugs in NSCLC?", "EGFR → **erlotinib, gefitinib**; ALK → **crizotinib, alectinib**; PD-1/PD-L1 inhibitors (pembrolizumab)", "x-nsclc"]
  ]
};
