/* Heme / Onc — Step 1 Pharm app data
   Sources: First Aid 2024 (FA) hematology & oncology physiology/pathology/pharmacology (+ FA drug reactions, antidotes,
   immunology recombinant cytokines & immunosuppressants, biochemistry vitamins & nucleotide synthesis, GI hemochromatosis,
   MSK antiphospholipid syndrome), Boards & Beyond Hematology slides (B&B), Pathoma ch. 4–6.
   Shared from other systems: desmopressin, EPO (Renal), tamoxifen, raloxifene, aromatase inhibitors (Reproductive),
   DVT and PE (Respiratory), xanthine oxidase inhibitors (MSK).
   Markup: **bold**, {{cardId|label}}, [[diseaseId|label]], trailing " !out" = outside source. */
var SYS = window.SYS = window.SYS || {};
SYS.heme = {
  id: "heme",

  /* ───────────────────────── PHARMACOLOGY: DRUG CARDS ───────────────────────── */
  groups: [
    { id: "anticoag", name: "Anticoagulants", order: ["heparin", "lmwh", "dti", "xai", "warfarin"] },
    { id: "antiplt", name: "Antiplatelets", order: ["aspirin", "p2y12", "gp2b3a", "pdei"] },
    { id: "lysis", name: "Thrombolytics, reversal & hemostatic drugs", order: ["thrombolytics", "reversal", "antifibrinolytics", "desmopressin", "factors"] },
    { id: "marrow", name: "Anemia & blood cell drugs", order: ["iron", "b12folate", "epo", "csf", "tpo", "eculizumab", "antid", "ironchel", "leadchel"] },
    { id: "antimetab", name: "Antimetabolites", order: ["methotrexate", "fu", "cytarabine", "thiopurines", "cladribine", "hydroxyurea"] },
    { id: "alkyl", name: "Alkylating agents & platinum", order: ["cyclophosphamide", "nitrosoureas", "busulfan", "procarbazine", "platinum"] },
    { id: "dnaabx", name: "Antitumor antibiotics & topoisomerase inhibitors", order: ["anthracyclines", "bleomycin", "dactinomycin", "topo1", "topo2"] },
    { id: "mt", name: "Microtubule inhibitors", order: ["vinca", "taxanes"] },
    { id: "mab", name: "Monoclonal antibodies", order: ["rituximab", "trastuzumab", "bevacizumab", "cetuximab", "alemtuzumab", "checkpoint"] },
    { id: "smi", name: "Small-molecule targeted drugs", order: ["imatinib", "egfrtki", "ruxolitinib", "bortezomib", "braf", "palbociclib", "olaparib", "atra"] },
    { id: "hormonal", name: "Hormonal cancer therapy", order: ["tamoxifen", "raloxifene", "aromatase"] },
    { id: "support", name: "Chemotherapy rescue & supportive drugs", order: ["rescue", "rasburicase", "xoi", "antiemetics"] }
  ],

  cards: [
    /* ── Anticoagulants ── */
    {
      id: "heparin", g: "anticoag", title: "Heparin (unfractionated)", alias: ["Unfractionated heparin"],
      members: [["Unfractionated heparin (UFH)", "Heparin — IV or SC"]],
      moa: [
        "Activates **antithrombin** → ↓ action mainly of **thrombin (IIa)** and **factor Xa**",
        "Acts in the blood: rapid onset, short half-life"
      ],
      use: [
        "**Immediate anticoagulation**: PE, DVT, acute coronary syndrome/MI",
        "DVT prophylaxis in hospitalized patients — SC (B&B)",
        "**Pregnancy** — doesn't cross the placenta",
        "**Renal insufficiency** — preferred over LMWH, which is renally cleared",
        "Heart–lung bypass: high doses, reversed with protamine afterward (B&B)"
      ],
      ae: [
        "**Bleeding** → reverse with **protamine sulfate**",
        "**Heparin-induced thrombocytopenia (HIT)** — see below",
        "**Osteoporosis** with long-term use",
        "Drug–drug interactions; **type 4 RTA** (hyperkalemia)",
        "Mild ↑ AST/ALT (B&B)"
      ],
      drugs: [
        "**HIT type 1**: mild (platelets > 100,000/mm³), transient, nonimmune drop in the first 2 days — not significant",
        "**HIT type 2**: IgG against **heparin–PF4** complexes, 5–10 days in → platelets activated and removed → **thrombocytopenia + thrombosis**. Highest risk with UFH. Stop heparin, start an alternative such as **argatroban** ({{dti|direct thrombin inhibitor}}); **fondaparinux** is safe (doesn't bind PF4)",
        "Monitor the **PTT**; UFH also ↑ thrombin time, and ↑ PT at high doses (B&B)",
        "**Antithrombin deficiency** → heparin resistance: the PTT barely rises with standard doses (FA · Pathoma)",
        "**Bridging**: heparin is started with warfarin to cover warfarin's early hypercoagulable phase"
      ],
      tips: ["Hepar**IN** → **IN**trinsic pathway → PTT (B&B)"],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "lmwh", g: "anticoag", title: "LMWH & fondaparinux", alias: ["Low-molecular-weight heparin", "LMWH"],
      members: [["Low-molecular-weight heparins", "Enoxaparin, dalteparin"], ["Factor Xa–only", "Fondaparinux"]],
      moa: ["Work through antithrombin like heparin, but act **mainly on factor Xa**; **fondaparinux acts only on Xa**"],
      use: ["DVT/PE treatment and prophylaxis — weight-based SC dosing, no titrating (B&B)"],
      ae: [
        "Bleeding — **not easily reversible** (protamine works poorly on LMWH — B&B)",
        "HIT — less often than with UFH, but still possible (B&B); fondaparinux doesn't interact with PF4 → safe in HIT"
      ],
      avoid: ["**Renal insufficiency** — renally cleared; use with caution (UFH preferred)"],
      drugs: ["Usually no monitoring; if needed (obesity, renal failure), check **anti-Xa levels** — the PTT is insensitive and the thrombin time unaffected (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "dti", g: "anticoag", title: "Direct thrombin inhibitors",
      members: [["IV", "Argatroban, bivalirudin"], ["Oral", "Dabigatran"]],
      moa: ["Bind and inhibit **thrombin (factor IIa)** directly — no antithrombin needed"],
      use: [
        "**HIT** — stop heparin, start a direct thrombin inhibitor",
        "Venous thromboembolism; **atrial fibrillation** (dabigatran, oral)",
        "Acute coronary syndromes, coronary interventions (bivalirudin — B&B)"
      ],
      ae: ["**Bleeding** — reverse dabigatran with **idarucizumab**"],
      drugs: [
        "Prolong PT, PTT **and thrombin time** — only UFH and DTIs prolong the thrombin time (B&B)",
        "Dabigatran needs no INR checks (fixed dosing); the PTT is often followed with IV agents (B&B)"
      ],
      tips: ["Use in HIT, when heparin is **BAD** for the patient: **B**ivalirudin, **A**rgatroban, **D**abigatran (FA)"],
      src: "FA · B&B"
    },
    {
      id: "xai", g: "anticoag", title: "Direct factor Xa inhibitors", alias: ["DOACs"],
      members: [["Oral", "Apixaban, rivaroxaban, edoxaban"]],
      moa: ["Directly inhibit (“**ban**”) **factor Xa**"],
      use: ["**DVT/PE** treatment and prophylaxis", "**Stroke prophylaxis in atrial fibrillation** — an alternative to warfarin"],
      ae: ["**Bleeding** → reverse with **andexanet alfa**"],
      drugs: ["No PT/INR monitoring — fixed dosing; can ↑ PT and PTT, but not the thrombin time (B&B)", "Downside vs warfarin: cost (B&B)"],
      tips: ["Apixa**ban**, rivaroxa**ban** — they **ban** Xa (FA)"],
      src: "FA · B&B"
    },
    {
      id: "warfarin", g: "anticoag", title: "Warfarin",
      members: [["Vitamin K antagonist", "Warfarin (oral)"]],
      moa: [
        "Inhibits **vitamin K epoxide reductase** (VKORC1) → no γ-carboxylation of factors **II, VII, IX, X** and **proteins C and S**",
        "Acts in the liver; slow onset (limited by the half-lives of existing factors — factor VII falls first, B&B); long half-life"
      ],
      use: ["**Chronic anticoagulation**: VTE prophylaxis and treatment, **stroke prevention in atrial fibrillation**, **mechanical heart valves** (B&B)", "DOACs are now preferred for VTE and non-valvular AF; warfarin stays the drug for mechanical valves and moderate–severe mitral stenosis !out"],
      ae: [
        "**Bleeding** → **vitamin K** (slow) ± **FFP or PCC** (rapid)",
        "**Teratogenic** — crosses the placenta (use heparin in pregnancy)",
        "**Skin/tissue necrosis** in the first few days (protein C deficiency, large doses): protein C's short half-life → it falls before II and X → brief **hypercoagulable** state",
        "**Drug interactions** — metabolized by CYP2C9; diet (vitamin K) and antibiotics (↓ gut vitamin K → ↑ INR — B&B) also shift its effect"
      ],
      drugs: [
        "Monitor **PT/INR** — therapeutic INR 2–3 (B&B)",
        "**Heparin bridging** at the start prevents early clots and skin necrosis; in atrial fibrillation (no active clot) warfarin is often started alone (B&B)",
        "VKORC1 gene polymorphisms change the dose a patient needs"
      ],
      tips: ["**The ex-PresidenT went to war(farin)** — extrinsic pathway, PT (FA)"],
      src: "FA · B&B · Pathoma"
    },

    /* ── Antiplatelets ── */
    {
      id: "aspirin", g: "antiplt", title: "Aspirin", also:["msk","neuro"], alsoG:{msk: "analg", neuro:"stroke"},
      members: [["Irreversible COX inhibitor", "Aspirin (acetylsalicylic acid)"]],
      moa: ["**Irreversibly** blocks **COX-1 and COX-2** → ↓ **TXA₂** for the platelet's lifespan (7–10 days); also ↓ prostaglandins (B&B)"],
      use: [
        "**Acute coronary syndrome**, coronary stenting",
        "↓ Incidence or recurrence of **[[tia|thrombotic stroke]]**; secondary prevention of MI and stroke (B&B)",
        "Also: high-risk essential thrombocythemia (B&B), preeclampsia prophylaxis, Kawasaki disease (the exception to avoiding aspirin in children — B&B)"
      ],
      ae: [
        "**Bleeding**; **gastric ulcers** (COX maintains the GI mucosa — B&B)",
        "**Tinnitus** — salicylate effect, high doses (B&B)",
        "Allergic reactions; renal injury",
        "**Reye syndrome** in children — liver failure, encephalopathy",
        "Hemolysis in G6PD deficiency (FA drug reactions)"
      ],
      drugs: ["Other NSAIDs inhibit COX **reversibly** (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "p2y12", also:["neuro"], alsoG:{neuro:"stroke"}, g: "antiplt", title: "P2Y12 (ADP receptor) blockers", alias: ["ADP receptor blockers"],
      members: [["Thienopyridines (irreversible)", "Clopidogrel, prasugrel, ticlopidine"], ["Reversible", "Ticagrelor"]],
      moa: ["Block the platelet **ADP (P2Y12) receptor** → ↓ ADP-induced expression of **GpIIb/IIIa** → ↓ aggregation"],
      use: ["Same as aspirin — ACS, stenting, stroke; **dual antiplatelet therapy** with aspirin", "Patients with **aspirin allergy** — e.g., [[tia|stroke prevention]] (B&B)"],
      ae: ["**Bleeding**", "Thienopyridines: rare **TTP** (B&B)", "Ticagrelor: **dyspnea** (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "gp2b3a", g: "antiplt", title: "GpIIb/IIIa inhibitors",
      members: [["IV", "Eptifibatide, tirofiban"], ["Antibody Fab fragment (B&B)", "Abciximab"]],
      moa: ["Block **GpIIb/IIIa** — the **fibrinogen receptor** — on activated platelets → no platelet cross-linking"],
      use: ["**Unstable angina / ACS**, **percutaneous coronary intervention**"],
      ae: ["**Bleeding**", "**Thrombocytopenia** — can appear within hours; check the platelet count (B&B)"],
      drugs: ["Glanzmann thrombasthenia is the inherited version — no functional GpIIb/IIIa"],
      tips: ["Epti**fib**atide, tiro**fib**an block the **fib**rinogen receptor (FA)"],
      src: "FA · B&B"
    },
    {
      id: "pdei", also:["auto"], alsoG:{auto:"pdeinh"}, g: "antiplt", title: "Cilostazol, dipyridamole (PDE inhibitors)", alias: ["Cilostazol", "Dipyridamole"],
      members: [["PDE-3 inhibitors", "Cilostazol, dipyridamole"]],
      moa: [
        "Block **phosphodiesterase** → ↓ cAMP hydrolysis → ↑ **cAMP** in platelets → ↓ aggregation",
        "Also **vasodilate**: cilostazol raises cAMP in vascular smooth muscle; dipyridamole also blocks adenosine uptake → ↑ adenosine (B&B)"
      ],
      use: [
        "**Intermittent claudication** — peripheral arterial disease (cilostazol)",
        "**Stroke prevention** — dipyridamole with aspirin (B&B)",
        "**Cardiac stress testing** (dipyridamole)",
        "Prevention of coronary stent restenosis"
      ],
      ae: ["**Headache**, **facial flushing**, **hypotension**, nausea, abdominal pain"],
      src: "FA · B&B"
    },

    /* ── Thrombolytics, reversal & hemostatic drugs ── */
    {
      id: "thrombolytics", also:["neuro"], alsoG:{neuro:"stroke"}, g: "lysis", title: "Thrombolytics", alias: ["tPA", "Alteplase"],
      members: [["Plasminogen activators", "Alteplase (tPA), reteplase (rPA), tenecteplase (TNK-tPA)"], ["Older agents (B&B)", "Streptokinase, urokinase"]],
      moa: ["Convert **plasminogen → plasmin** (directly or indirectly) → plasmin cleaves **fibrin** clots and thrombin", "↑ PT, ↑ PTT; platelet count unchanged"],
      use: ["Early **MI**, early **[[istroke|ischemic stroke]]**, high-risk **PE**"],
      ae: ["**Bleeding** — the major risk"],
      avoid: ["Active bleeding, history of **intracranial bleeding**, recent surgery, known bleeding diathesis, **severe hypertension**"],
      drugs: ["Reversal (nonspecific): {{antifibrinolytics}} (aminocaproic acid, tranexamic acid), platelet transfusion, factor replacement (cryoprecipitate, FFP, PCC)"],
      src: "FA · B&B"
    },
    {
      id: "reversal", also:["auto"], alsoG:{auto:"antidote"}, g: "lysis", title: "Anticoagulant reversal agents", alias: ["Protamine", "Vitamin K", "Idarucizumab", "Andexanet alfa"],
      members: [["Heparin", "Protamine sulfate"], ["Warfarin", "Vitamin K (slow); PCC or FFP (rapid)"], ["Dabigatran", "Idarucizumab"], ["Factor Xa inhibitors", "Andexanet alfa"]],
      moa: [
        "**Protamine**: ⊕ charged peptide that binds ⊝ charged heparin; less effective for LMWH (B&B)",
        "**Vitamin K**: lets the liver γ-carboxylate II, VII, IX, X, C and S again — slow",
        "**PCC** (II, VII, IX, X, proteins C and S) and **FFP** (all factors): replace factors immediately",
        "**Idarucizumab**: monoclonal antibody Fab fragments that bind dabigatran",
        "**Andexanet alfa**: recombinant, modified, inactive factor Xa — a decoy"
      ],
      use: [
        "Bleeding or overdose on the matching anticoagulant; protamine after heart–lung bypass (B&B)",
        "Vitamin K: **vitamin K deficiency**; given to **all newborns at birth** (Pathoma)"
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "antifibrinolytics", g: "lysis", title: "Antifibrinolytics", alias: ["Aminocaproic acid", "Tranexamic acid"],
      members: [["Antifibrinolytics", "Aminocaproic acid, tranexamic acid"]],
      moa: ["Inhibit **plasminogen activation** → less plasmin → less breakdown of formed clots (B&B · Pathoma)"],
      use: [
        "Reversal of **thrombolytic** bleeding",
        "Adjunct in **hemophilia** and **von Willebrand disease** (B&B)",
        "**Disorders of fibrinolysis** — eg, after radical prostatectomy (urokinase release) or in cirrhosis (↓ α2-antiplasmin) (Pathoma)"
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "factors", g: "lysis", title: "Clotting factor replacement & emicizumab", alias: ["Emicizumab", "Factor VIII concentrate"],
      members: [["Factor concentrates", "Factor VIII, factor IX, factor XI, vWF concentrate"], ["Bispecific antibody", "Emicizumab"]],
      moa: ["Replace the missing factor", "Emicizumab bridges factors IXa and X — doing factor VIII's job !out"],
      use: [
        "**Hemophilia A**: factor VIII concentrate (recombinant — Pathoma), **emicizumab**; {{desmopressin}} for mild disease",
        "**Hemophilia B**: factor IX concentrate · **Hemophilia C**: factor XI concentrate",
        "**von Willebrand disease**: vWF concentrate"
      ],
      drugs: ["**Cryoprecipitate** (factor VIII, fibrinogen, XIII, vWF, fibronectin) — an obsolete hemophilia A therapy, now used mainly as a **fibrinogen** source in DIC and massive transfusion (B&B)"],
      src: "FA · B&B · Pathoma"
    },

    /* ── Anemia & blood cell drugs ── */
    {
      id: "iron", g: "marrow", title: "Iron supplements", alias: ["Ferrous sulfate"],
      members: [["Oral", "Ferrous sulfate"], ["IV (rarely needed — B&B)", "IV iron"]],
      moa: ["Replace iron for heme; non-heme iron is absorbed as Fe²⁺ in the duodenum — helped by vitamin C, hurt by low stomach acid ({{ppi|PPIs}}, gastrectomy) (B&B)"],
      use: ["**Iron deficiency anemia** — usually oral (B&B · Pathoma)", "Prenatal vitamins contain iron and folate (B&B)"],
      ae: ["Pill esophagitis (FA)", "**Overdose** (a child eating adult tablets): GI bleeding, anion gap acidosis, multiorgan failure → [[ironpoison|chelation]]"],
      avoid: ["Separate from **levothyroxine** — iron ↓ its absorption"],
      drugs: ["Anemia of chronic disease does **not** respond to iron (B&B)"],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "b12folate", g: "marrow", title: "Vitamin B12 & folic acid", alias: ["Folic acid", "Folate", "Vitamin B12", "Cobalamin"],
      members: [["Vitamin B12", "Cobalamin"], ["Vitamin B9", "Folic acid (folate)"]],
      moa: [
        "Both needed for **DNA synthesis**: folate (as THF) carries one-carbon units; B12 moves the methyl group from methyl-THF to homocysteine → methionine",
        "B12 is also the cofactor for methylmalonyl-CoA mutase — needed for myelin"
      ],
      use: [
        "**Megaloblastic anemia** from the matching deficiency",
        "Folic acid **≥ 1 month before conception and throughout pregnancy** → ↓ neural tube defects; **high-dose folate** with antiepileptics",
        "↑ Folate needs: hemolytic anemia, pregnancy"
      ],
      avoid: ["**Folate alone in B12 deficiency** — corrects the anemia but **not** the neurologic damage"],
      drugs: [
        "B12 deficiency (pernicious anemia, ileal resection, metformin, veganism) takes **years** to appear — large liver stores; folate deficiency takes **weeks to months**",
        "Folate antagonists: methotrexate, trimethoprim, {{phenytoin|phenytoin}}"
      ],
      src: "FA · Pathoma"
    },
    {
      id: "csf", g: "marrow", title: "Myeloid growth factors (G-CSF, GM-CSF)", also: ["immuno"], alsoG: { immuno: "cytok" }, alias: ["Filgrastim", "Sargramostim"],
      members: [["G-CSF", "Filgrastim"], ["GM-CSF", "Sargramostim"]],
      moa: ["Recombinant colony-stimulating factors → ↑ granulocyte (and monocyte) production"],
      use: ["**Neutropenia** (eg, after chemotherapy) — recovery of granulocyte and monocyte counts", "Marrow stimulation in **aplastic anemia**, with EPO (FA · B&B · Pathoma)"],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "tpo", g: "marrow", title: "Thrombopoietin receptor agonists", also: ["immuno"], alsoG: { immuno: "cytok" }, alias: ["Romiplostim", "Eltrombopag"],
      members: [["TPO analog", "Romiplostim"], ["TPO receptor agonist", "Eltrombopag"]],
      moa: ["Stimulate the TPO receptor on megakaryocytes → ↑ platelet production"],
      use: ["**Immune thrombocytopenia (ITP)**"],
      tips: ["Think “**el-thrombo-pag**” (FA)"],
      src: "FA"
    },
    {
      id: "eculizumab", g: "marrow", title: "Eculizumab", also: ["immuno"], alsoG: { immuno: "passive" },
      members: [["Anti-complement antibody", "Eculizumab"]],
      moa: ["Monoclonal antibody against **C5** → no C5a/C5b, no **membrane attack complex**"],
      use: ["**Paroxysmal nocturnal hemoglobinuria** — stops intravascular hemolysis; stable Hb, fewer transfusions (B&B)"],
      ae: ["↑ **Neisseria (meningococcal)** infections — vaccinate first !out"],
      drugs: ["Doesn't stop **extravascular** hemolysis — C3 fragments still opsonize RBCs, so mild anemia can persist (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "antid", g: "marrow", title: "Anti-D immune globulin (RhoGAM)", also: ["repro"], alsoG: { repro: "preg" }, alias: ["RhoGAM"],
      members: [["IgG against Rh(D)", "Anti-D immune globulin"]],
      moa: ["Anti-D IgG coats fetal D⊕ RBCs in the mother's blood → rapid macrophage clearance before she makes her own anti-D (B&B)"],
      use: ["**Rh⊝ pregnant patient** with a possibly Rh⊕ fetus: give in the **3rd trimester** and **early postpartum** → prevents Rh hemolytic disease in later pregnancies"],
      src: "FA · B&B"
    },
    {
      id: "ironchel", g: "marrow", title: "Iron chelators", also:["auto","gi"], alsoG:{gi:"liver", auto:"antidote"}, alias: ["Deferoxamine", "Deferasirox"],
      members: [["Chelators", "Deferoxamine, deferasirox, deferiprone"]],
      moa: ["Bind iron so it can be excreted"],
      use: [
        "**Acute iron poisoning** (with gastric lavage)",
        "**Chronic iron overload** — transfusion-dependent anemias (β-thalassemia major, sickle cell disease) and hemochromatosis when phlebotomy isn't possible (anemia)"
      ],
      ae: ["Deferasirox: Fanconi syndrome (B&B renal)"],
      src: "FA · B&B"
    },
    {
      id: "leadchel", g: "marrow", title: "Lead chelators", also:["auto"], alsoG:{auto:"antidote"}, alias: ["Succimer", "Dimercaprol", "EDTA"],
      members: [["Chelators", "Succimer (DMSA), calcium disodium EDTA, dimercaprol, penicillamine"]],
      moa: ["Bind lead → excreted"],
      use: ["**Lead poisoning** — after removing the exposure (B&B)", "Dimercaprol and succimer also treat [[heavymetal|**arsenic** and **mercury** poisoning]]"],
      tips: ["Lead poisoning in **PEDS** patients: **P**enicillamine, **E**DTA, **D**imercaprol, **S**uccimer (FA)"],
      src: "FA · B&B"
    },

    /* ── Antimetabolites ── */
    {
      id: "methotrexate", g: "antimetab", title: "Methotrexate", also:["msk","immuno","gi"], alsoG:{msk: "dmard", immuno: "antiprolif", gi:"ibd"},
      members: [["Folic acid analog", "Methotrexate (MTX)"]],
      moa: ["Competitively inhibits **dihydrofolate reductase** → ↓ THF → ↓ **dTMP** → ↓ DNA synthesis (S phase)"],
      use: [
        "Cancer: **ALL**, lymphomas, **choriocarcinoma**, sarcomas",
        "**Ectopic pregnancy**; medical abortion (with misoprostol)",
        "**Rheumatoid arthritis**, psoriasis, IBD, vasculitis — a steroid-sparing immunosuppressant (B&B)"
      ],
      ae: [
        "**Myelosuppression** — reversible with **leucovorin rescue**",
        "**Hepatotoxicity**; **mucositis** (mouth ulcers)",
        "**Pulmonary fibrosis** — lung injury, usually a hypersensitivity reaction (B&B)",
        "**Folate deficiency** → megaloblastic anemia; **teratogenic** (neural tube defects)",
        "**Nephrotoxicity**"
      ],
      drugs: ["{{rescue|Leucovorin}} (folinic acid) becomes THF without needing dihydrofolate reductase → rescues normal cells (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "fu", g: "antimetab", title: "5-Fluorouracil (5-FU)", alias: ["5-FU", "Fluorouracil", "Capecitabine"],
      members: [["Pyrimidine analog", "5-Fluorouracil"], ["Oral prodrug", "Capecitabine"]],
      moa: ["Bioactivated to **5-FdUMP** → inhibits **thymidylate synthase** → ↓ dTMP → ↓ DNA synthesis (“thymineless death” — B&B)", "Effect **enhanced by leucovorin**"],
      use: ["**Colon cancer**, pancreatic cancer (B&B: also breast)", "Topical: **actinic keratosis**, **basal cell carcinoma**"],
      ae: [
        "**Myelosuppression**",
        "**Palmar-plantar erythrodysesthesia** (hand-foot syndrome)",
        "Nausea, vomiting, diarrhea, mucositis; rarely **coronary vasospasm**, cerebellar ataxia (B&B)"
      ],
      tips: ["Leucovorin **rescues** from methotrexate but **boosts** 5-FU (FA)"],
      src: "FA · B&B"
    },
    {
      id: "cytarabine", g: "antimetab", title: "Cytarabine (ara-C)", alias: ["Ara-C"],
      members: [["Pyrimidine analog", "Cytarabine (arabinofuranosyl cytidine)"]],
      moa: ["Cytidine analog → **DNA chain termination**; inhibits **DNA polymerase**"],
      use: ["**Leukemias (AML)**, lymphomas — effective only in blood cancers (B&B)"],
      ae: ["**Myelosuppression**", "Nausea, vomiting; high doses → **neurotoxicity** (cerebellar ataxia, confusion, neuropathy) (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "thiopurines", g: "antimetab", title: "Thiopurines (azathioprine, 6-MP)", also:["immuno","msk","gi"], alsoG:{immuno: "antiprolif", msk: "dmard", gi:"ibd"}, alias: ["Azathioprine", "6-Mercaptopurine", "6-MP"],
      members: [["Prodrug", "Azathioprine"], ["Purine analogs", "6-Mercaptopurine, 6-thioguanine"]],
      moa: ["Purine (thiol) analogs → ↓ **de novo purine synthesis** (↓ IMP, AMP, GMP)", "Azathioprine → **6-MP**, which is activated by **HGPRT**"],
      use: [
        "**ALL**",
        "Immunosuppression: **rheumatoid arthritis**, **IBD**, SLE, prevention of organ rejection, steroid-refractory disease, weaning from glucocorticoids"
      ],
      ae: ["**Myelosuppression**", "GI and **liver** toxicity — abnormal LFTs, anorexia, nausea"],
      avoid: ["**Allopurinol, febuxostat** — 6-MP is inactivated by **xanthine oxidase**; blocking it ↑ toxicity"],
      tips: ["Pronounce “azathio-**purine**” (FA)"],
      src: "FA · B&B"
    },
    {
      id: "cladribine", g: "antimetab", title: "Cladribine, pentostatin (purine analogs)", alias: ["Cladribine", "Pentostatin"],
      members: [["Purine analogs", "Cladribine (2-CdA), pentostatin"]],
      moa: ["Purine (adenosine) analogs that **can't be processed by adenosine deaminase** → interfere with DNA synthesis; highly toxic to lymphocytes (B&B)", "Cladribine is cell cycle **nonspecific**"],
      use: ["**Hairy cell leukemia** — the drug of choice (B&B)"],
      ae: ["**Myelosuppression**"],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "hydroxyurea", g: "antimetab", title: "Hydroxyurea",
      members: [["Ribonucleotide reductase inhibitor", "Hydroxyurea (oral)"]],
      moa: ["Inhibits **ribonucleotide reductase** → no deoxynucleotides → ↓ DNA synthesis", "↑ **Fetal hemoglobin (HbF)** — mechanism unclear (B&B)"],
      use: ["**Myeloproliferative disorders**: **polycythemia vera**, essential thrombocythemia, CML", "**Sickle cell disease** (↑ HbF)"],
      ae: ["**Severe myelosuppression**", "**Megaloblastic anemia**"],
      src: "FA · B&B"
    },

    /* ── Alkylating agents & platinum ── */
    {
      id: "cyclophosphamide", g: "alkyl", title: "Cyclophosphamide, ifosfamide (nitrogen mustards)", also: ["msk", "immuno"], alsoG: { msk: "dmard", immuno: "antiprolif" }, alias: ["Cyclophosphamide", "Ifosfamide", "Nitrogen mustards"],
      members: [["Nitrogen mustards", "Cyclophosphamide, ifosfamide"], ["Others (B&B)", "Mechlorethamine, melphalan, chlorambucil"]],
      moa: [
        "**Cross-link DNA** (alkylate guanine N7 — B&B); cell cycle **nonspecific**",
        "**Prodrugs** — activated by liver P450 (cyclophosphamide → phosphoramide mustard); **acrolein** is the toxic byproduct"
      ],
      use: [
        "Solid tumors, **leukemia**, **lymphomas**",
        "Rheumatic disease — **SLE**, granulomatosis with polyangiitis; glomerulonephritis — a powerful immunosuppressant (B&B)",
        "Ifosfamide: germ cell cancer, sarcomas (B&B)"
      ],
      ae: [
        "**Myelosuppression**",
        "**Hemorrhagic cystitis** and bladder cancer (acrolein) → prevent with **mesna** + hydration",
        "**SIADH**",
        "Ifosfamide: **Fanconi syndrome** (proximal tubule toxicity), encephalopathy (B&B)"
      ],
      tips: ["**CY**clophosphamide → hemorrhagic **cy**stitis (FA)"],
      src: "FA · B&B"
    },
    {
      id: "nitrosoureas", g: "alkyl", title: "Nitrosoureas", alias: ["Carmustine", "Lomustine"],
      members: [["Nitrosoureas", "Carmustine (BCNU), lomustine (CCNU)"], ["Others (B&B)", "Streptozotocin, semustine"]],
      moa: ["Cross-link DNA; **bioactivated by the liver**", "Lipid soluble → **cross the blood–brain barrier**"],
      use: ["**Brain tumors**, including glioblastoma multiforme"],
      ae: ["**CNS toxicity** — convulsions, dizziness, ataxia", "Myelosuppression; rarely pulmonary fibrosis or interstitial nephritis (B&B)"],
      tips: ["Put **nitro** in your **Mustang** and travel the **globe** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "busulfan", g: "alkyl", title: "Busulfan",
      members: [["Alkylating agent", "Busulfan"]],
      moa: ["Cross-links DNA"],
      use: ["**Ablates the bone marrow before stem cell transplant**"],
      ae: ["**Severe myelosuppression** (almost always)", "**Pulmonary fibrosis**", "**Skin hyperpigmentation**", "Seizures at high doses (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "procarbazine", g: "alkyl", title: "Procarbazine, dacarbazine", alias: ["Procarbazine", "Dacarbazine"],
      members: [["Weak MAO inhibitor", "Procarbazine"], ["Alkylating agent (B&B)", "Dacarbazine"]],
      moa: ["Procarbazine: mechanism unknown — a weak **MAO inhibitor**", "Dacarbazine: alkylating agent (B&B)"],
      use: ["**Hodgkin lymphoma** — procarbazine in MOPP, dacarbazine in **ABVD** (B&B)", "Brain tumors (procarbazine)"],
      ae: ["Procarbazine: myelosuppression, pulmonary toxicity, leukemia, **disulfiram-like reaction**"],
      src: "FA · B&B"
    },
    {
      id: "platinum", g: "alkyl", title: "Platinum compounds", alias: ["Cisplatin", "Carboplatin", "Oxaliplatin"],
      members: [["Platinum agents", "Cisplatin, carboplatin, oxaliplatin"]],
      moa: ["**Cross-link DNA** like alkylating agents; cell cycle **nonspecific**"],
      use: ["Solid tumors — **testicular**, bladder, **ovarian**, GI, **lung**, head and neck (B&B); lymphomas"],
      ae: [
        "**Nephrotoxicity** (eg, Fanconi syndrome) — cisplatin's dose-limiting effect; prevent with **amifostine** and IV saline; carboplatin is less nephrotoxic (B&B)",
        "**Peripheral neuropathy**",
        "**Ototoxicity**",
        "Nausea, vomiting — up to 90% (B&B)"
      ],
      src: "FA · B&B"
    },

    /* ── Antitumor antibiotics & topoisomerase inhibitors ── */
    {
      id: "anthracyclines", g: "dnaabx", title: "Anthracyclines", alias: ["Doxorubicin", "Daunorubicin"],
      members: [["Anthracyclines", "Doxorubicin (Adriamycin), daunorubicin"], ["Others (B&B)", "Idarubicin, epirubicin, mitoxantrone"]],
      moa: ["**Free radicals**, **DNA intercalation**, **topoisomerase II** inhibition → DNA breaks", "G2/M phase specific (FA)"],
      use: ["**Solid tumors** (breast; childhood neuroblastoma, Ewing sarcoma, osteosarcoma — B&B), **leukemias**, **lymphomas** (Hodgkin: ABVD)"],
      ae: [
        "**Dilated cardiomyopathy** — often **irreversible** (free radical necrosis of myocytes); prevent with **dexrazoxane**; screen with echocardiograms (B&B)",
        "**Myelosuppression**"
      ],
      src: "FA · B&B"
    },
    {
      id: "bleomycin", g: "dnaabx", title: "Bleomycin",
      members: [["Antitumor antibiotic", "Bleomycin"]],
      moa: ["Induces **free radicals** (with oxygen and iron) → DNA strand breaks", "G2/M phase specific — accumulates in G2"],
      use: ["**Testicular** (germ cell) cancer, **Hodgkin lymphoma** (ABVD)", "Head and neck, skin squamous cell, cervical and vulvar cancers (B&B)"],
      ae: [
        "**Pulmonary fibrosis** — dose-limiting; starts as pneumonitis; risk ↑ with age > 70, lung disease (B&B)",
        "**Skin hyperpigmentation** (“flagellate erythema” — B&B)"
      ],
      drugs: ["Lungs and skin have little **bleomycin hydrolase** to inactivate it — hence the toxicity there (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "dactinomycin", g: "dnaabx", title: "Dactinomycin (actinomycin D)", alias: ["Actinomycin D"],
      members: [["Antitumor antibiotic", "Dactinomycin"]],
      moa: ["**Intercalates into DNA** → blocks **RNA synthesis**; cell cycle nonspecific"],
      use: ["Childhood tumors: **Wilms tumor**, **Ewing sarcoma**, **rhabdomyosarcoma**", "High-risk molar pregnancy, choriocarcinoma (B&B)"],
      ae: ["**Myelosuppression**"],
      src: "FA · B&B"
    },
    {
      id: "topo1", g: "dnaabx", title: "Topoisomerase I inhibitors", alias: ["Irinotecan", "Topotecan"],
      members: [["Camptothecins", "Irinotecan, topotecan"]],
      moa: ["Inhibit **topoisomerase I** → single-strand breaks aren't resealed → DNA degradation; arrest in S and G2"],
      use: ["**Colon** cancer (irinotecan); **ovarian** and **small cell lung** cancer (topotecan)"],
      ae: ["**Severe myelosuppression**", "**Severe diarrhea** → volume depletion (B&B)"],
      tips: ["“**-tecone**” → topoisomerase **one** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "topo2", g: "dnaabx", title: "Topoisomerase II inhibitors", alias: ["Etoposide", "Teniposide"],
      members: [["Podophyllotoxins", "Etoposide, teniposide"]],
      moa: ["Inhibit **topoisomerase II** → double-strand breaks aren't resealed → arrest in S and G2"],
      use: ["**Testicular** cancer, **small cell lung** cancer, leukemia, lymphoma"],
      ae: ["**Myelosuppression**, **alopecia**; nausea, vomiting (B&B)"],
      tips: ["“**-bothside**” → topoisomerase **II** cuts both strands (FA)"],
      src: "FA · B&B"
    },

    /* ── Microtubule inhibitors ── */
    {
      id: "vinca", g: "mt", title: "Vinca alkaloids", alias: ["Vincristine", "Vinblastine"],
      members: [["Vinca alkaloids", "Vincristine, vinblastine"]],
      moa: ["Bind **β-tubulin** → block **polymerization** → no mitotic spindle → metaphase arrest (M phase)"],
      use: ["Solid tumors (breast, germ cell — B&B), leukemias, **Hodgkin** (vinblastine in ABVD) and non-Hodgkin lymphomas"],
      ae: [
        "**Vincristine**: **neurotoxicity** — axonal sensory and motor neuropathy (dose-limiting); **constipation**, including ileus",
        "**Vinblastine**: **myelosuppression**",
        "SIADH — rare (B&B)"
      ],
      tips: ["Vin**crist**ine **crisps** the nerves; vin**blast**ine **blasts** the marrow (FA)"],
      src: "FA · B&B"
    },
    {
      id: "taxanes", g: "mt", title: "Taxanes", alias: ["Paclitaxel", "Docetaxel"],
      members: [["Taxanes", "Paclitaxel, docetaxel"]],
      moa: ["**Hyperstabilize** polymerized microtubules → the spindle can't break down → anaphase can't occur (M phase)"],
      use: ["**Ovarian** and **breast** cancer; lung, head and neck, prostate, bladder (B&B)"],
      ae: [
        "**Myelosuppression**",
        "**Neuropathy** — burning paresthesias (B&B)",
        "**Hypersensitivity** (up to 30%) — premedicate with glucocorticoids + antihistamines; albumin-bound paclitaxel avoids it (B&B)"
      ],
      tips: ["**Taxes stabilize** society (FA)"],
      src: "FA · B&B"
    },

    /* ── Monoclonal antibodies ── */
    {
      id: "rituximab", g: "mab", title: "Rituximab", also: ["immuno", "msk"], alsoG: { immuno: "bio", msk: "bio" },
      members: [["Anti-CD20", "Rituximab"]],
      moa: ["Monoclonal antibody against **CD20** → **B-cell depletion**"],
      use: [
        "**Non-Hodgkin lymphoma** (DLBCL, follicular), **CLL**",
        "Autoimmune: **rheumatoid arthritis**, **ITP**, **TTP**, **AIHA**, multiple sclerosis"
      ],
      ae: [
        "**Infusion reaction** — cytokine release when it binds B cells",
        "Opportunistic infections: **PML** (JC virus), **hepatitis B reactivation**, Pneumocystis, CMV (B&B)"
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "trastuzumab", g: "mab", title: "Trastuzumab",
      members: [["Anti-HER2", "Trastuzumab"], ["Antibody–drug conjugate", "Ado-trastuzumab emtansine (T-DM1)"]],
      moa: ["Monoclonal antibody against **HER2** (a tyrosine kinase receptor) → ↓ tumor growth; antibody-dependent cell-mediated cytotoxicity"],
      use: ["**HER2⊕ breast cancer** (25–30% of breast cancers — B&B), gastric cancer"],
      ae: ["**Dilated cardiomyopathy** — often **reversible**, not dose-dependent, no myocyte necrosis (unlike anthracyclines) (B&B)"],
      drugs: ["Antibody–drug conjugates deliver a cytotoxic drug only to antigen-bearing tumor cells → ↑ efficacy, ↓ toxicity (FA)"],
      tips: ["**Don't Trast HER, she will break your heart** (FA)"],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "bevacizumab", g: "mab", title: "Bevacizumab",
      members: [["Anti-VEGF", "Bevacizumab"]],
      moa: ["Monoclonal antibody against **VEGF(-A)** → ↓ angiogenesis"],
      use: ["**Colorectal cancer**, **renal cell carcinoma**, **non–small cell lung cancer**", "Angioproliferative retinopathy (B&B: {{antivegf|ranibizumab}} is the eye drug)"],
      ae: ["**Hemorrhage** and **blood clots** (arterial — MI, stroke, TIA — B&B)", "**Impaired wound healing**", "**Hypertension** — less VEGF-driven NO vasodilation (B&B)"],
      src: "FA · B&B"
    },
    {
      id: "cetuximab", g: "mab", title: "Cetuximab, panitumumab (anti-EGFR)", alias: ["Cetuximab", "Panitumumab"],
      members: [["Anti-EGFR antibodies", "Cetuximab, panitumumab"]],
      moa: ["Bind the extracellular domain of **EGFR** → block EGF signaling"],
      use: ["**Metastatic colorectal cancer** — **wild-type RAS** only (KRAS-mutant tumors don't respond — B&B)", "**Head and neck** cancer; NSCLC (B&B)"],
      ae: ["**Acne-like rash**", "Diarrhea, ↑ LFTs"],
      src: "FA · B&B"
    },
    {
      id: "alemtuzumab", also:["neuro"], alsoG:{neuro:"neurodeg"}, g: "mab", title: "Alemtuzumab",
      members: [["Anti-CD52", "Alemtuzumab"]],
      moa: ["Monoclonal antibody against **CD52**"],
      use: ["**CLL**", "[[ms|Multiple sclerosis]]"],
      ae: ["↑ **Infections** and **autoimmunity** (eg, ITP)"],
      src: "FA"
    },
    {
      id: "checkpoint", g: "mab", title: "Immune checkpoint inhibitors", also: ["immuno", "msk"], alsoG: { immuno: "cytok", msk: "skin" }, alias: ["Pembrolizumab", "Nivolumab", "Ipilimumab"],
      members: [["Anti-PD-1", "Pembrolizumab, nivolumab, cemiplimab"], ["Anti-PD-L1", "Atezolizumab, durvalumab, avelumab"], ["Anti-CTLA-4", "Ipilimumab"]],
      moa: ["Block the T-cell “brakes” **PD-1/PD-L1** or **CTLA-4** → T cells attack the tumor"],
      use: ["Various tumors — **NSCLC**, **renal cell carcinoma**, **melanoma**, urothelial carcinoma"],
      ae: ["↑ **Autoimmunity**: dermatitis, enterocolitis, hepatitis, pneumonitis, endocrinopathies"],
      src: "FA"
    },

    /* ── Small-molecule targeted drugs ── */
    {
      id: "imatinib", g: "smi", title: "BCR-ABL inhibitors (imatinib)", alias: ["Imatinib", "Tyrosine kinase inhibitors"],
      members: [["BCR-ABL tyrosine kinase inhibitors", "Imatinib, dasatinib, nilotinib, bosutinib"]],
      moa: ["Block the **BCR-ABL** tyrosine kinase (Philadelphia chromosome) and other kinases such as **c-KIT**"],
      use: ["**CML** — chronic phase; long-term control, not cure; transplant after failure (B&B)", "Philadelphia⊕ **ALL**", "**GIST** (c-KIT mutations — with surgery, B&B)"],
      ae: ["**Fluid retention** — peripheral or periorbital edema, sometimes pulmonary (B&B)", "Myelosuppression, ↑ LFTs, myalgias, rash"],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "egfrtki", g: "smi", title: "EGFR & ALK inhibitors", alias: ["Erlotinib", "Gefitinib", "Crizotinib"],
      members: [["EGFR tyrosine kinase inhibitors", "Erlotinib, gefitinib, afatinib"], ["ALK inhibitors", "Alectinib, crizotinib"]],
      moa: ["Oral inhibitors of the **EGFR** tyrosine kinase or of **ALK**"],
      use: ["**Non–small cell lung cancer**"],
      ae: ["EGFR inhibitors: **acne-like rash** (face, neck, upper torso — may signal drug effect), diarrhea (B&B)", "ALK inhibitors: edema, rash, diarrhea"],
      src: "FA · B&B"
    },
    {
      id: "ruxolitinib", g: "smi", title: "Ruxolitinib (JAK1/2 inhibitor)",
      members: [["JAK inhibitor", "Ruxolitinib"]],
      moa: ["Inhibits **JAK1/2** — JAK2 is mutated in polycythemia vera and in 30–50% of essential thrombocythemia and myelofibrosis"],
      use: ["**Polycythemia vera**", "Myelofibrosis !out"],
      ae: ["Bruises, ↑ LFTs"],
      src: "FA"
    },
    {
      id: "bortezomib", g: "smi", title: "Proteasome inhibitors", alias: ["Bortezomib"],
      members: [["Proteasome inhibitors", "Bortezomib, ixazomib, carfilzomib"]],
      moa: ["Inhibit the **proteasome** → abnormal proteins pile up → **G2–M arrest** and apoptosis"],
      use: ["**Multiple myeloma**, **mantle cell lymphoma**"],
      ae: ["**Peripheral neuropathy**", "**Herpes zoster reactivation** (↓ T-cell activation)"],
      src: "FA"
    },
    {
      id: "braf", g: "smi", title: "BRAF & MEK inhibitors", also: ["msk"], alsoG: { msk: "skin" }, alias: ["Vemurafenib", "Dabrafenib", "Trametinib"],
      members: [["BRAF inhibitors", "Vemurafenib, encorafenib, dabrafenib"], ["Paired MEK inhibitor", "Trametinib"]],
      moa: ["Inhibit mutant **BRAF** kinase; often given with a **MEK** inhibitor"],
      use: ["**Melanoma**"],
      ae: ["Rash, fatigue, nausea, diarrhea"],
      src: "FA"
    },
    {
      id: "palbociclib", g: "smi", title: "Palbociclib (CDK4/6 inhibitor)",
      members: [["CDK4/6 inhibitor", "Palbociclib"]],
      moa: ["Inhibits **cyclin-dependent kinase 4/6** → **G1–S arrest** → apoptosis"],
      use: ["**Breast cancer**"],
      ae: ["Myelosuppression, pneumonitis"],
      src: "FA"
    },
    {
      id: "olaparib", g: "smi", title: "Olaparib (PARP inhibitor)",
      members: [["PARP inhibitor", "Olaparib"]],
      moa: ["Inhibits **poly(ADP-ribose) polymerase** → ↓ DNA repair"],
      use: ["**Breast**, **ovarian**, pancreatic and prostate cancers"],
      ae: ["Myelosuppression, edema, diarrhea"],
      src: "FA"
    },
    {
      id: "atra", g: "smi", title: "All-trans retinoic acid & arsenic trioxide", alias: ["ATRA", "Arsenic trioxide"],
      members: [["Vitamin A derivative", "All-trans retinoic acid (ATRA)"], ["Differentiating agent", "Arsenic trioxide"]],
      moa: ["**Differentiation therapy**: ATRA binds the abnormal **retinoic acid receptor** (PML-RARα from t(15;17)) → **promyelocytes mature** (and then die)"],
      use: ["**Acute promyelocytic leukemia (APL)**"],
      drugs: ["APL often presents with **DIC** — promyelocyte granules (Auer rods) are released"],
      src: "FA · B&B · Pathoma"
    },

    /* ── Chemotherapy rescue & supportive drugs ── */
    {
      id: "rescue", g: "support", title: "Chemoprotectants (leucovorin, mesna, dexrazoxane, amifostine)", alias: ["Leucovorin", "Mesna", "Dexrazoxane", "Amifostine"],
      members: [["Folate rescue", "Leucovorin (folinic acid)"], ["Bladder", "Mesna"], ["Heart", "Dexrazoxane"], ["Kidney", "Amifostine"]],
      moa: [
        "**Leucovorin**: a tetrahydrofolate precursor — bypasses dihydrofolate reductase",
        "**Mesna**: sulfhydryl compound that binds **acrolein** in the urine",
        "**Dexrazoxane**: **iron chelator** → fewer anthracycline free radicals",
        "**Amifostine**: **free radical scavenger**"
      ],
      use: [
        "Leucovorin → **methotrexate** myelosuppression (“rescue”); also **enhances 5-FU**",
        "Mesna → **hemorrhagic cystitis** from cyclophosphamide/ifosfamide",
        "Dexrazoxane → **anthracycline cardiotoxicity**",
        "Amifostine → **nephrotoxicity** from platinum compounds"
      ],
      src: "FA · B&B"
    },
    {
      id: "rasburicase", g: "support", title: "Rasburicase", also: ["msk"], alsoG: { msk: "gout" },
      members: [["Recombinant uricase", "Rasburicase"]],
      moa: ["Converts **uric acid → allantoin**"],
      use: ["**Tumor lysis syndrome** — prevention and treatment, with aggressive hydration and {{xoi|allopurinol}}"],
      src: "FA"
    },
    {
      id: "antiemetics", g: "support", title: "Antiemetics for chemotherapy", also:["gi"], alsoG:{gi:"emesis"}, alias: ["Ondansetron", "Aprepitant", "Metoclopramide"],
      members: [["5-HT3 antagonists", "Ondansetron, granisetron"], ["D2 antagonists", "Prochlorperazine, metoclopramide"], ["NK1 antagonists", "Aprepitant, fosaprepitant"]],
      moa: ["Block the receptors that trigger vomiting: **5-HT3**, **D2**, **NK1** (substance P)"],
      use: ["**Acute** nausea and vomiting (within 1–2 h of chemotherapy): 5-HT3 and D2 antagonists", "**Delayed** nausea and vomiting (> 24 h): NK1 antagonists"],
      src: "FA"
    }
  ],

  /* ───────────────────────── PHARMACOLOGY: LISTS ───────────────────────── */
  lists: [
    { id: "agranulo", also:["micro","neuro","psych"], title: "Agranulocytosis", items: ["Dapsone", "{{clozapine|Clozapine}}", "{{carbamazepine|Carbamazepine}}", "Propylthiouracil", "Methimazole", "Ganciclovir", "Colchicine"],
      tip: "**D**rugs **c**an **c**ause **p**retty **m**ajor **g**ranulocytes **c**ollapse (FA)", src: "FA" },
    { id: "aplasticdrugs", also:["micro","neuro"], title: "Aplastic anemia", items: ["{{carbamazepine|Carbamazepine}}", "Methimazole", "NSAIDs", "Benzene", "Chloramphenicol", "Propylthiouracil", "Alkylating agents, antimetabolites (FA aplastic anemia causes)"],
      tip: "**C**an't **m**ake **N**ew **b**lood **c**ells **p**roperly (FA)", src: "FA · B&B" },
    { id: "g6pddrugs", also:["micro"], title: "Hemolysis in G6PD deficiency", items: ["Sulfonamides", "Dapsone", "Primaquine", "Aspirin", "Nitrofurantoin", "Isoniazid, quinidine; rarely acetaminophen (B&B)"],
      note: "Non-drug triggers: fava beans, infection. Heinz bodies and bite cells; G6PD activity can read falsely normal during the attack.", src: "FA · B&B" },
    { id: "megadrugs", also:["micro","neuro"], title: "Megaloblastic anemia", items: ["Hydroxyurea", "{{phenytoin|Phenytoin}}", "Methotrexate", "Sulfa drugs (trimethoprim)", "5-FU (B&B)", "Zidovudine (B&B)"],
      tip: "**You're having a mega blast with PMS** — Phenytoin, Methotrexate, Sulfa drugs (FA)", src: "FA · B&B" }
  ],

  /* ───────────────────────── PHARMACOLOGY: COMPARE TABLES & DIAGRAMS ───────────────────────── */
  compares: [
    {
      id: "itpsteps", tx: true, g: "bleed", type: "stairs", title: "ITP: treatment ladder", cap: "Treatment ladder (FA · B&B · Pathoma)",
      steps: ["Glucocorticoids (IVIG for bleeding — fast but short-lived)", "Rituximab or a TPO receptor agonist (eltrombopag, romiplostim)", "Splenectomy — refractory ITP"],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "aihasteps", tx: true, g: "hemolytic", type: "stairs", title: "Warm AIHA: treatment ladder", cap: "Treatment ladder (FA · B&B)",
      steps: ["Glucocorticoids", "Rituximab (other immunosuppressants)", "Splenectomy — refractory"],
      note: "Cold AIHA: avoid cold; rituximab.", src: "FA · B&B"
    },
    {
      id: "pvsteps", tx: true, g: "leuk", type: "stairs", title: "Polycythemia vera: treatment ladder", cap: "Treatment ladder (FA · Pathoma)",
      steps: ["Phlebotomy", "Hydroxyurea", "Ruxolitinib (JAK1/2 inhibitor)"],
      src: "FA · Pathoma"
    },
    {
      id: "anticoagcmp", title: "Anticoagulants at a glance",
      cols: ["", "Target", "Route", "Monitoring", "Reversal", "Key points"],
      rows: [
        ["{{heparin|Unfractionated heparin}}", "Antithrombin → IIa and Xa", "IV, SC", "PTT", "Protamine", "Pregnancy, renal failure; HIT risk"],
        ["{{lmwh|LMWH, fondaparinux}}", "Antithrombin → mainly Xa (fondaparinux: Xa only)", "SC (B&B)", "Usually none (anti-Xa)", "Not easily reversible", "Renally cleared; fondaparinux safe in HIT"],
        ["{{dti|Argatroban, bivalirudin}}", "Thrombin (IIa), directly", "IV", "PTT often followed (B&B)", "—", "HIT"],
        ["{{dti|Dabigatran}}", "Thrombin (IIa), directly", "Oral", "None", "Idarucizumab", "Atrial fibrillation, VTE"],
        ["{{xai|Apixaban, rivaroxaban, edoxaban}}", "Factor Xa, directly", "Oral", "None", "Andexanet alfa", "Atrial fibrillation, VTE"],
        ["{{warfarin|Warfarin}}", "Vitamin K epoxide reductase (II, VII, IX, X, C, S)", "Oral", "PT/INR", "Vitamin K; PCC or FFP", "Teratogenic; many interactions"]
      ],
      src: "FA · B&B"
    },
    {
      id: "hepwarf", title: "Heparin vs warfarin",
      cols: ["", "Heparin", "Warfarin"],
      rows: [
        ["Route", "Parenteral (IV, SC)", "Oral"],
        ["Site of action", "Blood", "Liver"],
        ["Onset", "Rapid (seconds)", "Slow — limited by the half-lives of existing factors"],
        ["Duration", "Hours", "Days"],
        ["Monitoring", "PTT (intrinsic pathway)", "PT/INR (extrinsic pathway)"],
        ["Crosses placenta", "No", "Yes (teratogenic)"],
        ["Reversal", "Protamine sulfate", "Vitamin K (slow); PCC or FFP (rapid)"]
      ],
      note: "Start heparin with warfarin (“bridging”): warfarin depletes short-lived protein C first → a brief hypercoagulable state.",
      src: "FA"
    },
    {
      id: "coaglabs", title: "Which clotting tests each drug prolongs",
      cols: ["", "PT/INR", "PTT", "Thrombin time", "Notes"],
      rows: [
        ["{{heparin|Unfractionated heparin}}", "↑ at high doses", "**↑** — monitored", "↑", "Hepar**IN** → **IN**trinsic"],
        ["{{lmwh|LMWH}}", "—", "Insensitive", "Normal", "Check anti-Xa levels if needed"],
        ["{{xai|Factor Xa inhibitors}}", "Can ↑", "Can ↑", "Normal", "No routine monitoring"],
        ["{{dti|Direct thrombin inhibitors}}", "↑", "↑", "↑", "Only UFH and DTIs ↑ the thrombin time"],
        ["{{warfarin|Warfarin}}", "**↑** — monitored (INR 2–3)", "Less sensitive", "Normal", "Factor VII falls first; only the PT sees it"],
        ["{{thrombolytics|Thrombolytics}}", "↑", "↑", "—", "Platelet count unchanged (FA)"]
      ],
      src: "B&B · FA"
    },
    {
      id: "antipltcmp", title: "Antiplatelets at a glance",
      cols: ["", "Mechanism", "Use", "Adverse effects"],
      rows: [
        ["{{aspirin|Aspirin}}", "Irreversibly blocks COX → ↓ TXA₂", "ACS, stenting, stroke prevention", "Gastric ulcers, tinnitus, allergy, renal injury, Reye syndrome"],
        ["{{p2y12|Clopidogrel, prasugrel, ticagrelor}}", "Block ADP (P2Y12) receptor → ↓ GpIIb/IIIa expression", "Same as aspirin; dual antiplatelet therapy", "Bleeding; TTP (thienopyridines), dyspnea (ticagrelor) (B&B)"],
        ["{{gp2b3a|Eptifibatide, tirofiban}}", "Block GpIIb/IIIa (fibrinogen receptor)", "Unstable angina, PCI", "Bleeding, thrombocytopenia"],
        ["{{pdei|Cilostazol, dipyridamole}}", "Block PDE → ↑ cAMP in platelets", "Claudication, stroke prevention, stress testing, stent restenosis", "Nausea, headache, flushing, hypotension, abdominal pain"]
      ],
      note: "All work by ↓ platelet aggregation.",
      src: "FA · B&B"
    },
    {
      id: "pltdis", tx: true, g: "bleed", title: "ITP, TTP, HUS, DIC",
      cols: ["", "Mechanism", "Platelets", "PT/PTT", "Treatment"],
      rows: [
        ["[[itp|ITP]]", "Anti-GpIIb/IIIa antibodies → splenic destruction", "↓", "Normal", "Glucocorticoids, IVIG, rituximab, TPO agonists, splenectomy"],
        ["[[ttp|TTP]]", "↓ ADAMTS13 → large vWF multimers → microthrombi", "↓", "Normal", "Plasma exchange, glucocorticoids, rituximab"],
        ["[[hus|HUS]]", "Shiga toxin (E coli O157:H7) → endothelial damage", "↓", "Normal", "Supportive care"],
        ["[[dic|DIC]]", "Widespread clotting-factor activation → consumption", "↓", "**↑**", "Treat the cause; FFP, cryoprecipitate, platelets"]
      ],
      note: "TTP and HUS share a triad — thrombocytopenia, MAHA (schistocytes), acute kidney injury; TTP adds fever and neurologic signs, HUS bloody diarrhea. Normal PT/PTT separates them from DIC.",
      src: "FA · B&B · Pathoma"
    },
    {
      id: "transfusion", title: "Blood products",
      cols: ["Component", "Effect", "Use"],
      rows: [
        ["Packed RBCs", "↑ Hb and O₂-carrying capacity (~1 g/dL Hb, ~3% Hct per unit)", "Acute blood loss, severe anemia"],
        ["Platelets", "↑ Platelet count", "Significant bleeding from thrombocytopenia or platelet dysfunction"],
        ["FFP / PCC", "↑ Clotting factors — FFP has all; PCC has II, VII, IX, X, C, S", "Cirrhosis, immediate anticoagulation reversal"],
        ["Cryoprecipitate", "Fibrinogen, factor VIII, factor XIII, vWF, fibronectin", "Fibrinogen or factor VIII deficiency (DIC, massive transfusion — B&B)"],
        ["Albumin", "↑ Intravascular volume and oncotic pressure", "After paracentesis; therapeutic plasmapheresis"]
      ],
      note: "Risks: infection (low), transfusion reactions, TACO, TRALI, iron overload, hypocalcemia (citrate chelates Ca²⁺), hyperkalemia (lysed RBCs in old units).",
      src: "FA · B&B"
    },
    {
      id: "txreactions", tx: true, g: "transf", alsoG: {immuno: "hyper"}, dx: ["txreact"], title: "Transfusion reactions", also: ["immuno"],
      cols: ["Reaction", "Cause", "Clues", "Management"],
      rows: [
        ["Acute hemolytic", "Preformed antibodies against donor RBCs (type II) — usually ABO mismatch from a clerical error", "Fever, chills, flank pain, oozing IV sites, dark urine; DAT ⊕; can cause DIC", "Stop the transfusion; prevent with typing, crossmatch, careful ID"],
        ["Anaphylactic", "Type I — IgA-deficient recipient with anti-IgA", "Hives, angioedema, wheezing, hypotension", "Stop; {{pressors|epinephrine}}, antihistamines"],
        ["Febrile nonhemolytic", "Cytokines (IL-1) from WBCs in stored blood", "Fever and chills only", "Leukoreduced products"],
        ["TRALI", "Donor products activate the recipient's lung neutrophils", "Sudden hypoxemia, fever, infiltrates — noncardiogenic edema, hypotension", "Stop the transfusion"],
        ["TACO", "Volume overload", "Pulmonary edema with hypertension", "—"]
      ],
      src: "B&B · FA"
    },
    {
      id: "chemoclasses", title: "Chemotherapy classes: target & cell cycle",
      cols: ["Class", "Drugs", "Target", "Cell cycle"],
      rows: [
        ["Antimetabolites", "{{methotrexate|Methotrexate}}, {{fu|5-FU}}, {{cytarabine|cytarabine}}, {{thiopurines|thiopurines}}, {{hydroxyurea|hydroxyurea}}, {{cladribine|cladribine}}", "Nucleotide synthesis — MTX/5-FU ↓ thymidine; thiopurines ↓ purines; hydroxyurea blocks ribonucleotide reductase", "S phase (cladribine: nonspecific)"],
        ["Alkylating agents", "{{cyclophosphamide|Nitrogen mustards}}, {{nitrosoureas|nitrosoureas}}, {{busulfan|busulfan}}, {{procarbazine|procarbazine}}", "Cross-link DNA", "Nonspecific"],
        ["Platinum compounds", "{{platinum|Cisplatin, carboplatin, oxaliplatin}}", "Cross-link DNA", "Nonspecific"],
        ["Antitumor antibiotics", "{{bleomycin|Bleomycin}}, {{anthracyclines|anthracyclines}}, {{dactinomycin|dactinomycin}}", "Bleomycin: strand breaks; anthracyclines, dactinomycin: intercalation", "Bleomycin, anthracyclines: G2/M; dactinomycin: nonspecific"],
        ["Topoisomerase inhibitors", "{{topo1|Irinotecan, topotecan}} (I); {{topo2|etoposide, teniposide}} (II)", "Topoisomerase I or II → DNA breaks", "S and G2 arrest"],
        ["Microtubule inhibitors", "{{vinca|Vinca alkaloids}}, {{taxanes|taxanes}}", "Vinca block polymerization; taxanes block disassembly", "M phase"]
      ],
      note: "Nearly all cytotoxic drugs cause myelosuppression, GI toxicity (nausea, vomiting, mucositis) and alopecia (FA).",
      src: "FA · B&B"
    },
    {
      id: "chemotox", title: "Signature chemotherapy toxicities",
      cols: ["Organ", "Drugs", "Prevention / note"],
      rows: [
        ["Heart — dilated cardiomyopathy", "{{anthracyclines|Doxorubicin, daunorubicin}}; {{trastuzumab|trastuzumab}}", "Dexrazoxane for anthracyclines (often irreversible); trastuzumab's is often reversible"],
        ["Lungs — fibrosis", "{{bleomycin|Bleomycin}}, {{busulfan|busulfan}}; also methotrexate, carmustine", "Bleomycin's is dose-limiting"],
        ["Kidney", "{{platinum|Cisplatin}}, {{cyclophosphamide|ifosfamide}} (Fanconi), {{methotrexate|methotrexate}}", "Amifostine + IV saline for cisplatin"],
        ["Bladder — hemorrhagic cystitis", "{{cyclophosphamide|Cyclophosphamide, ifosfamide}}", "Mesna + hydration"],
        ["Nerves — neuropathy", "{{vinca|Vincristine}}, {{platinum|platinum compounds}}, {{taxanes|taxanes}}, {{bortezomib|bortezomib}}", "Vincristine's is dose-limiting"],
        ["Ears", "{{platinum|Cisplatin, carboplatin}}", "—"],
        ["Marrow", "Nearly all — notably {{vinca|vinblastine}}, {{busulfan|busulfan}}, {{hydroxyurea|hydroxyurea}}, {{topo1|topoisomerase I inhibitors}}", "Filgrastim, epoetin alfa; leucovorin for methotrexate"],
        ["Skin", "{{bleomycin|Bleomycin}}, {{busulfan|busulfan}} (hyperpigmentation); {{fu|5-FU}} (hand-foot syndrome); {{egfrtki|EGFR inhibitors}} (acne-like rash)", "—"],
        ["Liver", "{{methotrexate|Methotrexate}}, {{thiopurines|thiopurines}}", "—"],
        ["Brain", "{{nitrosoureas|Nitrosoureas}}, high-dose {{cytarabine|cytarabine}}, {{cyclophosphamide|ifosfamide}} (encephalopathy)", "—"]
      ],
      src: "FA · B&B"
    },
    {
      id: "mabs", title: "Anticancer monoclonal antibodies (FA table)",
      cols: ["", "Target", "Use", "Adverse effects"],
      rows: [
        ["{{alemtuzumab|Alemtuzumab}}", "CD52", "CLL, multiple sclerosis", "↑ Infections, autoimmunity (ITP)"],
        ["{{bevacizumab|Bevacizumab}}", "VEGF", "Colorectal, renal cell, NSCLC; angioproliferative retinopathy", "Hemorrhage, clots, poor wound healing"],
        ["{{cetuximab|Cetuximab, panitumumab}}", "EGFR", "Metastatic colorectal (wild-type RAS), head and neck", "Rash, ↑ LFTs, diarrhea"],
        ["{{rituximab|Rituximab}}", "CD20", "NHL, CLL, RA, ITP, TTP, AIHA, MS", "Infusion reaction"],
        ["{{trastuzumab|Trastuzumab}}", "HER2", "Breast, gastric cancer", "Dilated cardiomyopathy (often reversible)"],
        ["{{checkpoint|Pembrolizumab, nivolumab, cemiplimab}}", "PD-1", "NSCLC, RCC, melanoma, urothelial carcinoma", "Autoimmunity"],
        ["{{checkpoint|Atezolizumab, durvalumab, avelumab}}", "PD-L1", "Same tumors", "Autoimmunity"],
        ["{{checkpoint|Ipilimumab}}", "CTLA-4", "Same tumors", "Autoimmunity"]
      ],
      note: "Cleared by macrophages, not by the kidneys or liver (FA). Infusion reactions come with the 1st or 2nd dose — antihistamines, steroids (B&B).",
      src: "FA · B&B"
    },
    {
      id: "smis", title: "Small-molecule inhibitors (FA table)",
      cols: ["", "Target", "Use", "Adverse effects"],
      rows: [
        ["{{egfrtki|Alectinib, crizotinib}}", "ALK", "NSCLC", "Edema, rash, diarrhea"],
        ["{{egfrtki|Erlotinib, gefitinib, afatinib}}", "EGFR", "NSCLC", "Rash, diarrhea"],
        ["{{imatinib|Imatinib, dasatinib, nilotinib}}", "BCR-ABL, c-KIT", "CML, ALL, GIST", "Myelosuppression, ↑ LFTs, edema, myalgias"],
        ["{{ruxolitinib|Ruxolitinib}}", "JAK1/2", "Polycythemia vera", "Bruises, ↑ LFTs"],
        ["{{bortezomib|Bortezomib, ixazomib, carfilzomib}}", "Proteasome", "Multiple myeloma, mantle cell lymphoma", "Neuropathy, herpes zoster reactivation"],
        ["{{braf|Vemurafenib, encorafenib, dabrafenib}}", "BRAF (+ a MEK inhibitor)", "Melanoma", "Rash, fatigue, nausea, diarrhea"],
        ["{{palbociclib|Palbociclib}}", "CDK4/6", "Breast cancer", "Myelosuppression, pneumonitis"],
        ["{{olaparib|Olaparib}}", "PARP", "Breast, ovarian, pancreatic, prostate", "Myelosuppression, edema, diarrhea"]
      ],
      src: "FA"
    },
    {
      id: "cancerdrugs", tx: true, g: "cancer", title: "Cancers and their signature drugs",
      cols: ["Cancer", "Signature drugs"],
      rows: [
        ["Breast", "{{tamoxifen|Tamoxifen}}, {{aromatase|aromatase inhibitors}} (ER⊕); {{trastuzumab|trastuzumab}} (HER2⊕); {{taxanes|taxanes}}, {{anthracyclines|anthracyclines}}; {{palbociclib|palbociclib}}, {{olaparib|olaparib}}"],
        ["Colorectal", "{{fu|5-FU}} (+ leucovorin), {{topo1|irinotecan}}; {{bevacizumab|bevacizumab}}; {{cetuximab|cetuximab}} (wild-type RAS)"],
        ["Lung — NSCLC", "{{egfrtki|EGFR and ALK inhibitors}}; bevacizumab; {{checkpoint|checkpoint inhibitors}}; {{platinum|platinum compounds}}"],
        ["Lung — small cell", "{{topo2|Etoposide}}, {{topo1|topotecan}}, platinum compounds"],
        ["Testicular", "Platinum compounds (cisplatin), {{bleomycin|bleomycin}}, etoposide"],
        ["Ovarian", "Platinum compounds, taxanes, topotecan, olaparib"],
        ["Brain (glioblastoma)", "{{nitrosoureas|Nitrosoureas}} (carmustine, lomustine); {{procarbazine|procarbazine}}"],
        ["Melanoma", "{{braf|BRAF + MEK inhibitors}}; checkpoint inhibitors; aldesleukin (IL-2)"],
        ["Renal cell carcinoma", "Bevacizumab; checkpoint inhibitors; aldesleukin (IL-2), IFN-α"],
        ["Wilms, Ewing, rhabdomyosarcoma", "{{dactinomycin|Dactinomycin}}"],
        ["GIST", "{{imatinib|Imatinib}} (c-KIT)"],
        ["Head and neck", "Cetuximab; bleomycin (B&B)"],
        ["Hodgkin lymphoma", "ABVD — doxorubicin, bleomycin, {{vinca|vinblastine}}, dacarbazine"],
        ["B-cell NHL, CLL", "{{rituximab|Rituximab}}; {{alemtuzumab|alemtuzumab}} (CLL)"],
        ["Myeloma, mantle cell lymphoma", "{{bortezomib|Proteasome inhibitors}}"],
        ["CML", "Imatinib (BCR-ABL)"],
        ["APL", "{{atra|ATRA + arsenic trioxide}}"],
        ["Hairy cell leukemia", "{{cladribine|Cladribine, pentostatin}}"],
        ["ALL", "{{methotrexate|Methotrexate}}, {{thiopurines|6-MP}}; BCR-ABL inhibitors if Philadelphia⊕"],
        ["AML", "{{cytarabine|Cytarabine}}"],
        ["Choriocarcinoma", "Methotrexate (B&B: or actinomycin D)"]
      ],
      note: "Built from the “clinical use” columns of FA's oncology tables (IL-2 and IFN-α from FA immunology).",
      src: "FA · B&B"
    },
    {
      id: "nucsyn", title: "Drugs that block nucleotide synthesis", also: ["immuno", "micro"],
      cols: ["Enzyme or step blocked", "Drugs", "Effect"],
      rows: [
        ["Dihydrofolate reductase", "{{methotrexate|Methotrexate}} (humans), trimethoprim (bacteria), pyrimethamine (protozoa)", "↓ THF → ↓ dTMP"],
        ["Thymidylate synthase", "{{fu|5-FU}}", "↓ dTMP"],
        ["Ribonucleotide reductase", "{{hydroxyurea|Hydroxyurea}}", "No deoxynucleotides"],
        ["De novo purine synthesis", "{{thiopurines|6-MP, azathioprine}}", "↓ IMP, AMP, GMP"],
        ["IMP dehydrogenase", "Mycophenolate, ribavirin", "↓ Guanine nucleotides"],
        ["Adenosine deaminase can't process them", "{{cladribine|Cladribine, pentostatin}}", "Toxic to lymphocytes"],
        ["DNA polymerase / chain elongation", "{{cytarabine|Cytarabine}}", "Chain termination"]
      ],
      src: "FA · B&B"
    },
    {
      id: "mpncmp", dx:["mpn"], tx: true, g: "leuk", title: "Myeloproliferative neoplasms",
      cols: ["", "RBCs", "WBCs", "Platelets", "Marker", "Treatment"],
      rows: [
        ["[[pv|Polycythemia vera]]", "↑", "↑", "↑", "JAK2 ⊕", "Phlebotomy → hydroxyurea → ruxolitinib"],
        ["[[et|Essential thrombocythemia]]", "—", "—", "↑", "JAK2 ⊕ (30–50%)", "High risk: hydroxyurea + aspirin (B&B)"],
        ["[[mf|Myelofibrosis]]", "↓", "Variable", "Variable", "JAK2 ⊕ (30–50%)", "Stem cell transplant (B&B)"],
        ["[[cml|CML]]", "↓", "↑", "↑", "BCR-ABL (Philadelphia) ⊕", "Imatinib"]
      ],
      src: "FA · B&B · Pathoma"
    }
  ],

  /* ───────────────────────── TREATMENT REFERENCE ───────────────────────── */
  txGroups: [
    { id: "thromb", name: "Thrombosis & anticoagulation", order: ["dvt", "pe", "hit", "aps", "thrombophilia", "anticoagbleed"] },
    { id: "bleed", name: "Bleeding & platelet disorders", order:["hemophilia","vwd","vitk","coagliver","factorinhib","thrombocytopenia","itp","ttp","hus","dic","fibrinolysis"] },
    { id: "anemia", name: "Anemias", order:["microcytic","ida","acd","lead","sideroblastic","thal","megalo","b12def","folatedef","orotic","aplastic"] },
    { id: "hemolytic", name: "Hemolytic anemias", order:["spherocytosis","g6pd","pnh","sickle","aiha","warmaiha","coldaiha","drughemolysis","hdn"] },
    { id: "porph", name: "Porphyrias & iron overload", order: ["aip", "pct", "ironpoison", "ironoverload"] },
    { id: "transf", name: "Transfusion", order: ["txreact"] },
    { id: "leuk", name: "Leukemias & myeloproliferative neoplasms", order:["all","aml","apl","mpn","cml","cll","hairy","pv","et","mf"] },
    { id: "lymph", name: "Lymphomas & plasma cell disorders", order:["hodgkin","nhl","dlbcl","follicular","malt","mantle","myeloma","waldenstrom","alamyloid"] },
    { id: "support", name: "Chemotherapy complications", order: ["tls", "cinv", "cytopenias", "chemoprotect"] },
    { id: "cancer", name: "Cancer treatment overview", order: [] }
  ],

  dx: [
    /* Thrombosis & anticoagulation */
    { id: "hit", g: "thromb", name: "Heparin-induced thrombocytopenia (HIT)", note: "Type 2: IgG against heparin–PF4 complexes, 5–10 days after starting heparin → platelets activated and cleared → thrombocytopenia (> 50% drop) with arterial and venous thrombosis. Highest risk with unfractionated heparin.",
      lines: [
        ["acute", "Stop", "**All heparin**"],
        ["next", "Alternative anticoagulant", "A **{{dti|direct thrombin inhibitor}}** — argatroban, bivalirudin — or {{lmwh|fondaparinux}}, which doesn't bind PF4 (FA)"],
        ["next", "Also safe", "{{lmwh|Fondaparinux}} — doesn't interact with PF4"],
        ["note", "Type 1", "Mild (> 100,000/mm³), transient, nonimmune drop in the first 2 days — not significant"]
      ], tip: "When heparin is **BAD** for the patient: **B**ivalirudin, **A**rgatroban, **D**abigatran (FA)", src: "FA · B&B · Pathoma" },
    { id: "aps", g: "thromb", also: ["msk"], alsoG: { msk: "ct" }, name: "Antiphospholipid syndrome", note: "Lupus anticoagulant, anticardiolipin or anti-β2 glycoprotein I antibodies + arterial or venous thrombosis or recurrent pregnancy loss; often with SLE. Lupus anticoagulant prolongs the PTT (not corrected by mixing); anticardiolipin → false-positive VDRL/RPR.",
      lines: [["chronic", "Treat", "**Systemic anticoagulation**"]],
      src: "FA · B&B" },
    { id: "thrombophilia", g: "thromb", name: "Hereditary thrombophilias", note: "Factor V Leiden (resists activated protein C), prothrombin G20210A, protein C or S deficiency, antithrombin deficiency.",
      lines: [
        ["first", "With a clot", "Anticoagulate as for [[dvt|DVT/PE]]"],
        ["avoid", "Protein C or S deficiency", "Starting {{warfarin}} alone → **warfarin skin necrosis** — start with heparin"],
        ["note", "Antithrombin deficiency", "**Heparin resistance** — the PTT barely rises with standard doses; high-dose heparin, then warfarin (Pathoma)"],
        ["note", "Workup", "Testing is controversial — rarely changes management (B&B)"]
      ], tip: "Protein **C** **C**ancels and protein **S** **S**tops coagulation (FA)", src: "FA · B&B · Pathoma" },
    { id: "anticoagbleed", g: "thromb", name: "Bleeding on anticoagulants",
      lines: [
        ["acute", "Heparin", "**{{reversal|Protamine sulfate}}**"],
        ["acute", "Warfarin", "**Vitamin K** (slow) ± **PCC or FFP** (rapid)"],
        ["acute", "Dabigatran", "**Idarucizumab**"],
        ["acute", "Factor Xa inhibitors", "**Andexanet alfa**"],
        ["acute", "Thrombolytics", "{{antifibrinolytics|Antifibrinolytics}} (aminocaproic acid, tranexamic acid), platelets, cryoprecipitate, FFP, PCC"]
      ], src: "FA · B&B" },

    /* Bleeding & platelet disorders */
    { id: "hemophilia", g: "bleed", name: "Hemophilia A, B, C", note: "A: factor VIII (X-linked). B: factor IX (X-linked; Christmas disease). C: factor XI (autosomal recessive). Hemarthroses and deep bleeding; ↑ PTT with normal PT, platelets and bleeding time.",
      lines: [
        ["first", "Hemophilia A", "**Factor VIII concentrate**, **emicizumab** ({{factors}})"],
        ["next", "Mild hemophilia A", "**{{desmopressin}}** — releases factor VIII and vWF from endothelial Weibel-Palade bodies (B&B)"],
        ["first", "Hemophilia B", "**Factor IX concentrate**"],
        ["first", "Hemophilia C", "**Factor XI concentrate**"],
        ["next", "Adjunct", "{{antifibrinolytics|Aminocaproic acid}} (B&B)"]
      ], tip: "Hemophilia **A**te (eight) (FA)", src: "FA · B&B · Pathoma" },
    { id: "vwd", g: "bleed", name: "von Willebrand disease", note: "Most common inherited bleeding disorder (mostly autosomal dominant): mucosal bleeding, menorrhagia, epistaxis; ↑ bleeding time, ± ↑ PTT (vWF protects factor VIII); abnormal ristocetin test.",
      lines: [
        ["first", "Treat", "**{{desmopressin}}** — releases vWF from the endothelium"],
        ["next", "Also", "**vWF concentrate** ({{factors}})"],
        ["next", "Adjunct", "{{antifibrinolytics|Aminocaproic acid}} (B&B)"]
      ], tip: "vWF carries factor VIII — **volksWagen Factories make gr8 cars** (FA)", src: "FA · B&B · Pathoma" },
    { id: "vitk", g: "bleed", name: "Vitamin K deficiency", note: "↓ Factors II, VII, IX, X and proteins C and S: ↑ PT (± PTT), normal bleeding time. Causes: newborns (sterile gut), long-term antibiotics, malabsorption, warfarin.",
      lines: [
        ["first", "Treat", "**Vitamin K** ({{reversal|reversal agents}})"],
        ["chronic", "Newborns", "Vitamin K injection for every newborn at birth (Pathoma)"],
        ["acute", "Severe bleeding", "Add **FFP or PCC** for immediate factor replacement"]
      ], src: "FA · B&B · Pathoma" },
    { id: "coagliver", g: "bleed", name: "Coagulopathy of liver disease or massive transfusion", note: "Liver disease: ↓ factor synthesis (PT most sensitive) and ↓ platelets (↓ thrombopoietin, splenic sequestration). Massive transfusion: packed RBCs and saline dilute the factors.",
      lines: [
        ["first", "Replace factors", "**Fresh frozen plasma** — contains every clotting factor"],
        ["next", "Low fibrinogen", "Cryoprecipitate"]
      ], src: "FA · B&B · Pathoma" },
    { id: "factorinhib", parent:"hemophilia", rel:"type", g: "bleed", name: "Acquired factor VIII inhibitor", note: "Autoantibody (malignancy, postpartum, autoimmune disease) → bleeds like hemophilia A; the ↑ PTT does **not** correct on a mixing study.",
      lines: [["first", "Treat", "**Prednisone** ({{ics|glucocorticoids}}) (B&B)"]],
      src: "B&B · FA" },
    { id: "itp", parent:"thrombocytopenia", rel:"cause", g: "bleed", name: "Immune thrombocytopenia (ITP)", diagram: "itpsteps", note: "Anti-GpIIb/IIIa antibodies → splenic macrophages destroy platelets; ↑ megakaryocytes on biopsy; a diagnosis of exclusion. Children usually respond well; adults often relapse (Pathoma).",
      lines: [
        ["first", "Initial", "**{{ics|Glucocorticoids}}**"],
        ["acute", "Bleeding", "**{{ivig|IVIG}}** — blocks macrophage Fc receptors; raises platelets fast, but briefly"],
        ["next", "Next", "**{{rituximab}}** or a **{{tpo|TPO receptor agonist}}** (eltrombopag, romiplostim)"],
        ["definitive", "Refractory", "**Splenectomy** — removes the antibody source and the site of destruction"]
      ], src: "FA · B&B · Pathoma" },
    { id: "ttp", parent:"thrombocytopenia", rel:"cause", g: "bleed", name: "Thrombotic thrombocytopenic purpura (TTP)", note: "↓ ADAMTS13 (usually an acquired autoantibody) → huge vWF multimers → platelet microthrombi: thrombocytopenia, MAHA (schistocytes), kidney injury, fever, neurologic signs; normal PT/PTT. Thienopyridines can trigger it (B&B).",
      lines: [
        ["acute", "Urgent", "**Plasma exchange** — removes the antibody; follow the platelet count"],
        ["first", "Add", "**{{ics|Glucocorticoids}}**, **{{rituximab}}**"],
        ["avoid", "Drug trigger", "Stop a thienopyridine ({{p2y12|clopidogrel, ticlopidine}}) if it caused the TTP"]
      ], src: "FA · B&B · Pathoma" },
    { id: "hus", parent:"thrombocytopenia", rel:"cause", g: "bleed", name: "Hemolytic-uremic syndrome (HUS)", note: "Usually children after Shiga toxin–producing E coli O157:H7 (bloody diarrhea): thrombocytopenia, MAHA, acute kidney injury; normal PT/PTT.",
      lines: [["first", "Treat", "**Supportive care**"]],
      src: "FA" },
    { id: "dic", g: "bleed", name: "Disseminated intravascular coagulation (DIC)", note: "Causes — SSSTOP: heat Stroke, Snake bites, Sepsis (gram ⊝), Trauma, Obstetric complications, acute Pancreatitis; also malignancy (APL), transfusion. ↑ PT/PTT/thrombin time, ↓ platelets, ↓ fibrinogen, ↑ D-dimer, schistocytes.",
      lines: [
        ["first", "Key", "**Treat the underlying cause**"],
        ["next", "Bleeding", "**FFP** to replace factors; **cryoprecipitate** for low fibrinogen; RBCs and platelets as needed"]
      ], src: "FA · B&B · Pathoma" },
    { id: "fibrinolysis", g: "bleed", name: "Disorders of fibrinolysis", note: "Excess plasmin — after radical prostatectomy (urokinase) or in cirrhosis (↓ α2-antiplasmin): bleeding like DIC with ↑ PT/PTT and fibrinogen split products, but **no D-dimers**.",
      lines: [["first", "Treat", "**{{antifibrinolytics|Aminocaproic acid}}** — blocks plasminogen activation"]],
      src: "Pathoma" },
    { id: "thrombocytopenia", g: "bleed", name: "Severe thrombocytopenia (any cause)", note: "Bleeding usually starts below ~10,000/µL (B&B). Causes: ↓ production (chemotherapy, leukemia, sepsis), sequestration (splenomegaly), destruction (ITP, TTP, drugs).",
      lines: [
        ["first", "Bleeding or very low count", "**Platelet transfusion**"],
        ["note", "Drug causes", "Heparin, quinidine, ganciclovir, vancomycin, linezolid (FA)"]
      ], src: "B&B · FA" },

    /* Anemias */
    {id:"microcytic", g:"anemia", name:"Microcytic anemia",
     note:"MCV < 80 fL — not enough hemoglobin made: **iron deficiency**, **anemia of chronic disease**, **thalassemia**, **sideroblastic anemia**, **lead poisoning**. Iron studies separate them: iron deficiency has ↓ ferritin and ↑ TIBC; chronic disease has ↑ ferritin and ↓ TIBC (FA · Pathoma).",
     lines:[["first","Iron deficiency","{{iron|Oral iron}} — and find the source of blood loss"],["first","Chronic disease","Treat the underlying disease (± {{epo|EPO}}); iron won't help"],["chronic","Thalassemia major","Transfusions + {{ironchel|iron chelation}}"],["first","Sideroblastic","Pyridoxine (vitamin B6); remove alcohol or lead"],["first","Lead","Remove the exposure; {{leadchel|chelation}}"]],
     tip:"Microcytic causes: **TAILS** — Thalassemia, Anemia of chronic disease, Iron deficiency, Lead, Sideroblastic !out",
     src:"FA · B&B · Pathoma"},
    { id: "ida", parent:"microcytic", rel:"type", g: "anemia", name: "Iron deficiency anemia", note: "Microcytic, hypochromic: ↓ iron, ↓ ferritin, ↑ TIBC, ↑ RDW, ↑ free erythrocyte protoporphyrin. An adult man or a postmenopausal woman needs a colon cancer workup (B&B).",
      lines: [
        ["first", "Treat", "**{{iron|Oral iron}}** (ferrous sulfate)"],
        ["next", "Rarely", "IV iron (B&B)"],
        ["note", "Find the cause", "Chronic blood loss (GI, menstrual), malabsorption, pregnancy, hookworms"]
      ], src: "Pathoma · B&B · FA" },
    { id: "acd", parent:"microcytic", rel:"type", g: "anemia", name: "Anemia of chronic disease", note: "Inflammation → ↑ hepcidin → iron trapped in macrophages: ↓ iron, ↓ TIBC, ↑ ferritin; normocytic or microcytic.",
      lines: [
        ["first", "First line", "**Treat the underlying disease**"],
        ["next", "Consider", "Erythropoiesis-stimulating agents — {{epo|EPO}} (eg, in CKD)"],
        ["note", "Transfusion", "Use judiciously"],
        ["avoid", "Won't help", "Iron supplements (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "lead", parent:"microcytic", rel:"cause", also:["auto"], alsoG:{auto:"tox"}, g: "anemia", name: "Lead poisoning", note: "Inhibits ferrochelatase and ALA dehydratase → microcytic anemia with basophilic stippling and ringed sideroblasts. LLEEAAD: Lead lines, Encephalopathy, Erythrocyte stippling, Abdominal colic, sideroblastic Anemia, wrist and foot Drop.",
      lines: [
        ["first", "First", "**Remove the exposure** (B&B)"],
        ["first", "Chelate", "**{{leadchel|Succimer}}**, calcium disodium **EDTA**, **dimercaprol** ({{copper|penicillamine}})"]
      ], src: "FA · B&B" },
    { id: "sideroblastic", parent:"microcytic", rel:"type", g: "anemia", name: "Sideroblastic anemia", note: "Defective heme synthesis → iron trapped in mitochondria (ringed sideroblasts); iron-overload labs. Causes: X-linked ALA synthase defect, alcohol (most common reversible), lead, vitamin B6 deficiency (isoniazid), copper deficiency, linezolid, MDS.",
      lines: [
        ["first", "Treat", "**Pyridoxine (vitamin B6)** — cofactor for ALA synthase"],
        ["note", "Reversible causes", "Stop alcohol; remove lead; give B6 with isoniazid"]
      ], src: "FA · B&B" },
    { id: "thal", parent:"microcytic", rel:"type", g: "anemia", name: "Thalassemia (β-major, HbH disease)", note: "β-major: severe microcytic anemia with target cells, marrow expansion ('crew cut' skull, 'chipmunk' face), extramedullary hematopoiesis; symptomatic after 6 months as HbF falls.",
      lines: [
        ["chronic", "β-thalassemia major", "Lifelong **blood transfusions**"],
        ["chronic", "Iron overload", "**{{ironchel|Iron chelation}}** — 2° hemochromatosis from transfusions"],
        ["next", "HbH disease", "Transfusions; **splenectomy** (B&B)"],
        ["note", "Minor forms", "Mild or no anemia — often found incidentally (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    {id:"megalo", g:"anemia", name:"Megaloblastic anemia",
     note:"Impaired DNA synthesis → macrocytic RBCs and hypersegmented neutrophils. **B12 deficiency** — ↑ methylmalonic acid, neurologic signs; **folate deficiency** — normal methylmalonic acid, no neurologic signs; **orotic aciduria** — responds to neither (FA · Pathoma).",
     lines:[["first","B12 deficiency","**Vitamin B12** ({{b12folate}})"],["first","Folate deficiency","**Folic acid**"],["first","Orotic aciduria","**Uridine monophosphate**"],["avoid","Folate alone","In B12 deficiency it fixes the anemia but not the nerve damage"]],
     src:"FA · Pathoma"},
    { id: "b12def", parent:"megalo", rel:"type", also:["gi","neuro"], alsoG:{gi:"stomach", neuro:"demy"}, g: "anemia", name: "Vitamin B12 deficiency", note: "Pernicious anemia (most common), ileal disease or resection, metformin, veganism, Diphyllobothrium latum: megaloblastic anemia, ↑ methylmalonic acid, ↑ homocysteine, neurologic signs (subacute combined degeneration).",
      lines: [
        ["first", "Treat", "**Vitamin B12** ({{b12folate}})"],
        ["avoid", "Avoid", "**Folate alone** — fixes the anemia, not the nerves"],
        ["note", "Timing", "Takes years to develop (large liver stores); long-standing deficiency → irreversible nerve damage"]
      ], src: "FA · Pathoma" },
    { id: "folatedef", parent:"megalo", rel:"type", g: "anemia", name: "Folate deficiency", note: "Alcohol, malnutrition, pregnancy, hemolytic anemia, drugs (methotrexate, trimethoprim, {{phenytoin|phenytoin}}): megaloblastic anemia, ↑ homocysteine, normal methylmalonic acid, no neurologic signs.",
      lines: [
        ["first", "Treat", "**Folic acid** ({{b12folate}})"],
        ["chronic", "Pregnancy", "Folic acid from ≥ 1 month before conception through pregnancy → ↓ neural tube defects"]
      ], src: "FA · Pathoma" },
    { id: "orotic", parent:"megalo", rel:"type", g: "anemia", name: "Orotic aciduria", note: "UMP synthase defect (autosomal recessive): megaloblastic anemia that doesn't respond to folate or B12, orotic acid in urine, no hyperammonemia.",
      lines: [["first", "Treat", "**Uridine monophosphate** or uridine triacetate — bypasses the blocked enzyme"]],
      src: "FA" },
    { id: "aplastic", g: "anemia", name: "Aplastic anemia", note: "Stem cell failure → pancytopenia with a hypocellular, fatty marrow. Causes: radiation, viruses (hepatitis, EBV, HIV), Fanconi anemia, idiopathic (T-cell mediated), drugs (benzene, chloramphenicol, alkylating agents, antimetabolites, {{carbamazepine|carbamazepine}}, methimazole/PTU).",
      lines: [
        ["first", "First", "**Stop the offending agent**"],
        ["first", "Support", "RBC and platelet **transfusions**"],
        ["next", "Immunosuppression", "**Antithymocyte globulin**, **{{calcineurin|cyclosporine}}**"],
        ["next", "Marrow stimulation", "{{epo|EPO}}, {{csf|GM-CSF, G-CSF}}"],
        ["definitive", "Definitive", "**Bone marrow transplant** (allograft)"]
      ], src: "FA · B&B · Pathoma" },

    /* Hemolytic anemias */
    { id: "spherocytosis", g: "hemolytic", name: "Hereditary spherocytosis", note: "Membrane skeleton defects (ankyrin, band 3, spectrin) → spherocytes, ↑ MCHC, splenomegaly, pigment gallstones; aplastic crisis with parvovirus B19. Abnormal EMA binding and osmotic fragility tests.",
      lines: [["definitive", "Treat", "**Splenectomy** — hemolysis stops, but spherocytes persist and **Howell-Jolly bodies** appear"]],
      src: "FA · B&B · Pathoma" },
    { id: "g6pd", g: "hemolytic", name: "G6PD deficiency", note: "X-linked; ↓ NADPH → oxidant hemolysis a few days after a trigger (back pain, hemoglobinuria); Heinz bodies, bite cells.",
      lines: [
        ["first", "Treat", "**Avoid triggers**"],
        ["avoid", "Triggers", "Sulfonamides, dapsone, primaquine, nitrofurantoin, aspirin; isoniazid, quinidine (B&B); fava beans; infection"]
      ], tip: "“**Stress** makes me eat **bites** of **fava** beans with **Heinz** ketchup” (FA)", src: "FA · B&B" },
    { id: "pnh", g: "hemolytic", also: ["immuno"], alsoG: { immuno: "comp" }, name: "Paroxysmal nocturnal hemoglobinuria (PNH)", note: "Acquired PIGA mutation → no GPI anchor → no CD55 (DAF) or CD59 → complement lysis, worse at night: Coombs ⊝ intravascular hemolysis, pancytopenia, venous thrombosis (Budd-Chiari — the leading cause of death, B&B).",
      lines: [
        ["first", "Treat", "**{{eculizumab}}** — blocks C5"],
        ["note", "Iron", "Iron is lost in the urine — iron deficiency is common (B&B)"]
      ], src: "FA · B&B" },
    { id: "sickle", g: "hemolytic", name: "Sickle cell anemia", note: "HbS (Glu→Val) polymerizes when deoxygenated: pain crises, acute chest syndrome, autosplenectomy (encapsulated infections, Salmonella osteomyelitis), stroke, priapism, papillary necrosis, aplastic crisis (parvovirus B19).",
      lines: [
        ["chronic", "Disease-modifying", "**{{hydroxyurea}}** — ↑ HbF"],
        ["acute", "Pain crisis", "**Hydration** + pain medication (B&B)"],
        ["acute", "Acute chest syndrome", "Fluids, pain control, **antibiotics**, oxygen, bronchodilators, transfusion as needed (B&B)"],
        ["chronic", "Prevent infection", "**Immunizations** — S pneumoniae, H influenzae (B&B)"],
        ["next", "Transfusions", "As needed — iron overload → {{ironchel|chelation}}"],
        ["definitive", "Curative", "**Bone marrow transplant** (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    {id:"aiha", g:"hemolytic", name:"Autoimmune hemolytic anemia",
     note:"Antibodies against the patient's own RBCs; direct Coombs (DAT) ⊕. **Warm** — IgG, extravascular hemolysis, spherocytes (SLE, CLL, drugs); **cold** — IgM + complement, agglutination in cold fingers and toes (Mycoplasma, mononucleosis, CLL) (FA · Pathoma).",
     lines:[["first","Warm","**{{ics|Glucocorticoids}}** → {{rituximab}} → splenectomy"],["first","Cold","**Avoid cold** → {{rituximab}}"],["first","Drug-induced","**Stop the drug**"]],
     tip:"Warm weather is **G**ood — warm AIHA is IgG",
     src:"FA · B&B · Pathoma"},
    { id: "warmaiha", parent:"aiha", rel:"type", g: "hemolytic", name: "Warm autoimmune hemolytic anemia", diagram: "aihasteps", note: "IgG → extravascular hemolysis (spherocytes); DAT ⊕ for IgG. Seen with SLE, CLL, drugs (β-lactams, α-methyldopa). “Warm weather is Good.”",
      lines: [
        ["first", "First line", "**{{ics|Glucocorticoids}}**"],
        ["next", "Next", "**{{rituximab}}** (B&B: immunosuppressants)"],
        ["definitive", "Refractory", "**Splenectomy**"],
        ["avoid", "Drug-induced", "Stop the drug — α-methyldopa, penicillins, cephalosporins"]
      ], src: "FA · B&B · Pathoma" },
    { id: "coldaiha", parent:"aiha", rel:"type", g: "hemolytic", name: "Cold agglutinin disease (cold AIHA)", note: "IgM + complement agglutinate RBCs in cold extremities (painful blue fingers and toes); DAT ⊕ for C3 only. Seen with Mycoplasma pneumoniae, infectious mononucleosis, CLL.",
      lines: [
        ["first", "Treat", "**Avoid cold** — stay warm"],
        ["next", "Drug", "**{{rituximab}}** (B&B: immunosuppressants)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "drughemolysis", parent:"aiha", rel:"cause", g: "hemolytic", name: "Drug-induced hemolytic anemia", note: "Immune (penicillins, cephalosporins, methyldopa → spherocytes, DAT ⊕) or oxidant (bite cells; worse in G6PD deficiency).",
      lines: [
        ["first", "First", "**Stop the offending drug**"],
        ["next", "If needed", "{{ics|Steroids}}, IVIG; splenectomy if necessary (Pathoma)"]
      ], src: "FA · Pathoma" },
    { id: "hdn", g: "hemolytic", also: ["repro"], alsoG: { repro: "preg" }, name: "Hemolytic disease of the fetus and newborn", note: "Rh: an Rh⊝ mother sensitized at her first delivery makes anti-D IgG → hemolysis in later Rh⊕ babies (hydrops fetalis, kernicterus). ABO: a type O mother's anti-A/anti-B IgG → mild jaundice, even in a first baby.",
      lines: [
        ["chronic", "Prevent Rh disease", "**{{antid|Anti-D immune globulin}}** to Rh⊝ patients in the **3rd trimester** and early **postpartum** (if the baby is Rh⊕)"],
        ["first", "ABO disease", "**Phototherapy** or exchange transfusion"]
      ], src: "FA · B&B" },

    /* Porphyrias & iron overload */
    { id: "aip", g: "porph", name: "Acute intermittent porphyria", note: "Porphobilinogen deaminase deficiency (autosomal dominant) → ↑ ALA and porphobilinogen. 5 P's: Painful abdomen, Port wine–colored Pee, Polyneuropathy, Psychological disturbances, Precipitated by drugs (CYP450 inducers), alcohol, starvation.",
      lines: [
        ["acute", "Attack", "**Hemin** + **glucose** — inhibit hepatic ALA synthase"],
        ["avoid", "Avoid", "CYP450 inducers (eg, {{barbiturates|phenobarbital}}, griseofulvin), alcohol, smoking, fasting (B&B)"]
      ], src: "FA · B&B" },
    { id: "pct", g: "porph", name: "Porphyria cutanea tarda", note: "Uroporphyrinogen decarboxylase deficiency — the most common porphyria: blistering photosensitive skin, tea-colored urine; worse with alcohol, hepatitis C, HIV; behaves like an iron-overload disease (B&B).",
      lines: [
        ["first", "Treat", "**Phlebotomy** (↓ iron stores), **sun avoidance**"],
        ["next", "Also", "Antimalarials — **{{hcq|hydroxychloroquine}}**"]
      ], src: "FA · B&B" },
    { id: "ironpoison", also:["auto"], alsoG:{auto:"tox"}, g: "porph", name: "Acute iron poisoning", note: "Children swallowing adult iron tablets: abdominal pain, vomiting, GI bleeding, radiopaque pills on x-ray → anion gap acidosis and multiorgan failure; later GI scarring.",
      lines: [["acute", "Treat", "**{{ironchel|Chelation}}** (deferoxamine, deferasirox) + **gastric lavage**"]],
      src: "FA" },
    { id: "ironoverload", g: "porph", also:["gi"], alsoG:{gi:"liver"}, name: "Chronic iron overload (hemochromatosis, transfusions)", note: "Hereditary hemochromatosis or repeated transfusions (thalassemia, sickle cell): cirrhosis, diabetes, bronze skin, cardiomyopathy, hypogonadism, arthropathy.",
      lines: [
        ["first", "No anemia", "**Repeated phlebotomy**"],
        ["first", "Anemic (transfusion-dependent)", "**{{ironchel|Chelation}}** — deferasirox, deferoxamine, deferiprone"]
      ], src: "FA" },

    /* Transfusion */
    { id: "txreact", g: "transf", also: ["immuno"], alsoG: { immuno: "hyper" }, name: "Transfusion reactions", note: "Acute hemolytic (ABO mismatch: fever, flank pain, oozing, DAT ⊕), anaphylactic (IgA-deficient recipient), febrile nonhemolytic (cytokines from stored WBCs), TRALI (lung neutrophil activation → noncardiogenic edema, hypotension), TACO (volume overload → edema with hypertension).",
      lines: [
        ["acute", "Any reaction", "**Stop the transfusion** (B&B)"],
        ["acute", "Anaphylaxis", "**{{pressors|Epinephrine}}**, {{h1|antihistamines}} (B&B)"],
        ["chronic", "Febrile reactions", "**Leukoreduced** products (B&B)"],
        ["chronic", "Hemolytic reactions", "Type and screen, crossmatch, careful patient identification — most are clerical errors (B&B)"],
        ["note", "Other risks", "Infection, iron overload, hypocalcemia (citrate), hyperkalemia (old units)"]
      ], src: "FA · B&B" },

    /* Leukemias & myeloproliferative neoplasms */
    { id: "all", g: "leuk", name: "Acute lymphoblastic leukemia (ALL)", note: "Children (Down syndrome); TdT+ lymphoblasts; T-ALL → mediastinal mass. t(12;21) better, t(9;22) worse prognosis.",
      lines: [
        ["first", "Treat", "**Chemotherapy** — the most responsive leukemia (cure > 80% — B&B); eg {{methotrexate}}, {{thiopurines|6-MP}}"],
        ["chronic", "Sanctuary sites", "**CNS and testes** need extra prophylaxis — radiation or chemotherapy (B&B · Pathoma)"],
        ["next", "Philadelphia⊕", "Add a {{imatinib|BCR-ABL inhibitor}}"]
      ], src: "FA · B&B · Pathoma" },
    { id: "aml", g: "leuk", name: "Acute myeloid leukemia (AML)", note: "Older adults; myeloblasts with Auer rods (MPO+); risk ↑ after alkylating agents, radiation, benzene, myeloproliferative disease, Down syndrome; leukostasis.",
      lines: [
        ["first", "Chemotherapy", "**{{cytarabine}}** — AML is its main use"],
        ["note", "APL subtype", "Treated differently → [[apl]]"]
      ], src: "FA · B&B" },
    { id: "apl", parent:"aml", rel:"type", g: "leuk", name: "Acute promyelocytic leukemia (APL)", note: "t(15;17) → PML-RARα; promyelocytes packed with Auer rods → **DIC** is a common presentation.",
      lines: [
        ["first", "Treat", "**{{atra|All-trans retinoic acid}}** + **arsenic trioxide** → promyelocytes mature"],
        ["acute", "DIC", "Support with FFP, cryoprecipitate, platelets ([[dic]])"]
      ], src: "FA · B&B · Pathoma" },
    {id:"mpn", g:"leuk", name:"Myeloproliferative neoplasms",
     note:"Malignant overgrowth of myeloid lines: **polycythemia vera** (RBCs, JAK2), **essential thrombocythemia** (platelets), **primary myelofibrosis** (marrow fibrosis, teardrop cells), **CML** (BCR-ABL, granulocytes) (FA).",
     lines:[["first","Polycythemia vera","**Phlebotomy** → {{hydroxyurea}} → {{ruxolitinib}}"],["first","Essential thrombocythemia","{{hydroxyurea}} + {{aspirin}} in high-risk patients"],["definitive","Myelofibrosis","Stem cell transplant"],["first","CML","{{imatinib|Imatinib}} — BCR-ABL tyrosine kinase inhibitor"]],
     src:"FA · B&B"},
    { id: "cml", parent:"mpn", rel:"type", g: "leuk", name: "Chronic myeloid leukemia (CML)", note: "t(9;22) BCR-ABL: ↑ granulocytes and basophils, splenomegaly, ↓ LAP; can progress to blast crisis (AML > ALL).",
      lines: [
        ["first", "First line", "**{{imatinib|Imatinib}}** (or dasatinib, nilotinib) — long-term control, not cure"],
        ["definitive", "After TKI failure", "**Bone marrow transplant** (B&B)"],
        ["note", "Other uses", "{{hydroxyurea}} is also listed for CML (FA)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "cll", g: "leuk", name: "Chronic lymphocytic leukemia / small lymphocytic lymphoma", note: "Age > 60; CD5+ CD20+ CD23+ B cells, smudge cells; warm AIHA; Richter transformation to DLBCL.",
      lines: [
        ["first", "Many patients", "**Observation** — no treatment until needed (B&B)"],
        ["next", "When treated", "**{{rituximab}}** (anti-CD20), **{{alemtuzumab}}** (anti-CD52); {{ics|glucocorticoids}}"]
      ], src: "FA · B&B · Pathoma" },
    { id: "hairy", g: "leuk", name: "Hairy cell leukemia", note: "Older men; TRAP+ B cells with hairlike projections, BRAF mutation; massive splenomegaly, pancytopenia, dry tap.",
      lines: [["first", "Treat", "**{{cladribine|Cladribine}}** (2-CdA) or pentostatin — excellent response"]],
      src: "FA · B&B · Pathoma" },
    { id: "pv", parent:"mpn", rel:"type", g: "leuk", name: "Polycythemia vera", diagram: "pvsteps", note: "JAK2 mutation → ↑ RBC mass with ↓ EPO; aquagenic pruritus, erythromelalgia, thrombosis (Budd-Chiari).",
      lines: [
        ["first", "First line", "**Phlebotomy**"],
        ["next", "Second line", "**{{hydroxyurea}}**"],
        ["next", "Also", "**{{ruxolitinib}}** (JAK1/2 inhibitor)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "et", parent:"mpn", rel:"type", g: "leuk", name: "Essential thrombocythemia", note: "Megakaryocyte and platelet proliferation (JAK2+ in 30–50%): bleeding and thrombosis, erythromelalgia; most patients have no complications (B&B).",
      lines: [["first", "High-risk patients", "**{{hydroxyurea}}** + **{{aspirin}}** (B&B)"]],
      src: "B&B · FA" },
    { id: "mf", parent:"mpn", rel:"type", g: "leuk", name: "Primary myelofibrosis", note: "Atypical megakaryocytes → ↑ TGF-β (Pathoma: PDGF) → marrow fibrosis: dry tap, teardrop RBCs, massive splenomegaly.",
      lines: [
        ["definitive", "Treat", "**Stem cell transplant** (B&B)"],
        ["next", "Drug", "{{ruxolitinib}} (JAK1/2 inhibitor) !out"]
      ], src: "B&B · FA · Pathoma" },

    /* Lymphomas & plasma cell disorders */
    { id: "hodgkin", g: "lymph", name: "Hodgkin lymphoma", note: "Reed-Sternberg cells (CD15+ CD30+); bimodal age; EBV; contiguous spread — stage predicts prognosis; limited disease is highly curable.",
      lines: [
        ["first", "Treat", "**Chemotherapy + radiation** (B&B)"],
        ["note", "ABVD", "**A**driamycin ({{anthracyclines|doxorubicin}}), **B**leomycin ({{bleomycin}}), **V**inblastine ({{vinca|vinca alkaloid}}), **D**acarbazine ({{procarbazine|dacarbazine}}) (B&B)"],
        ["note", "MOPP (older)", "Mechlorethamine, Oncovin (vincristine), Procarbazine, Prednisone (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    {id:"nhl", g:"lymph", name:"Non-Hodgkin lymphoma",
     note:"B- or T-cell lymphomas without Reed-Sternberg cells. **Diffuse large B-cell** is the most common in adults; follicular and MALT are indolent; DLBCL and mantle cell are aggressive (FA · Pathoma).",
     lines:[["first","CD20+ B-cell lymphomas","{{rituximab}} (anti-CD20) (B&B)"],["first","Gastric MALT","**Eradicate H pylori** — the lymphoma may regress"],["first","Follicular, no symptoms","Observation"],["next","Mantle cell","{{bortezomib|Proteasome inhibitors}}"]],
     src:"FA · B&B · Pathoma"},
    { id: "dlbcl", parent:"nhl", rel:"type", g: "lymph", name: "Diffuse large B-cell lymphoma", note: "The most common non-Hodgkin lymphoma in adults; aggressive; may arise from follicular lymphoma or CLL (Richter).",
      lines: [["first", "Drug", "**{{rituximab}}** (anti-CD20) — used in CD20+ B-cell lymphomas (B&B)"]],
      src: "B&B · FA" },
    { id: "follicular", parent:"nhl", rel:"type", g: "lymph", name: "Follicular lymphoma", note: "t(14;18) → BCL-2 overexpression: indolent, waxing and waning painless lymphadenopathy; may transform to DLBCL; hard to cure.",
      lines: [
        ["first", "No symptoms", "**Observation** — not every patient needs treatment"],
        ["next", "Symptomatic", "**{{rituximab}}** or low-dose chemotherapy (Pathoma)"]
      ], src: "Pathoma · B&B · FA" },
    { id: "malt", parent:"nhl", rel:"type", also:["gi"], alsoG:{gi:"stomach"}, g: "lymph", name: "Gastric MALT lymphoma (marginal zone)", note: "t(11;18); chronic inflammation — H pylori gastritis, Sjögren syndrome, Hashimoto thyroiditis.",
      lines: [["first", "H pylori–associated", "**Eradicate H pylori** — the lymphoma may regress"]],
      src: "FA · Pathoma" },
    { id: "mantle", parent:"nhl", rel:"type", g: "lymph", name: "Mantle cell lymphoma", note: "t(11;14) cyclin D1, CD5+; aggressive, usually late-stage at presentation.",
      lines: [["first", "Drug", "**{{bortezomib|Proteasome inhibitors}}** (bortezomib) — FA lists mantle cell lymphoma as a use"]],
      src: "FA" },
    { id: "myeloma", g: "lymph", name: "Multiple myeloma", note: "Monoclonal plasma cells (IgG > IgA): CRAB — hyperCalcemia, Renal insufficiency, Anemia, Bone lytic lesions; Bence Jones proteinuria, rouleaux; AL amyloidosis, infections.",
      lines: [["first", "Drug", "**{{bortezomib|Proteasome inhibitors}}** — bortezomib, ixazomib, carfilzomib"]],
      src: "FA" },
    { id: "waldenstrom", g: "lymph", name: "Waldenström macroglobulinemia (hyperviscosity)", note: "Monoclonal IgM: hyperviscosity (headache, blurry vision, bleeding, 'sausage-link' retinal veins), neuropathy, lymphadenopathy, hepatosplenomegaly.",
      lines: [["acute", "Hyperviscosity", "**Emergent plasmapheresis** — a medical emergency (B&B)"]],
      src: "B&B · FA" },
    { id: "alamyloid", parent:"myeloma", rel:"comp", g: "lymph", name: "AL amyloidosis", note: "Amyloid made of light chains from a plasma cell clone — alone or with myeloma, Waldenström, lymphoma.",
      lines: [["definitive", "Treat", "**Stem cell transplantation** (B&B)"]],
      src: "B&B" },

    /* Chemotherapy complications */
    { id: "tls", g: "support", name: "Tumor lysis syndrome", note: "Usually at the start of treatment for leukemias and lymphomas: ↑ K⁺ (arrhythmias), ↑ PO₄³⁻ → ↓ Ca²⁺ (tetany, seizures), ↑ uric acid → acute kidney injury.",
      lines: [
        ["first", "Prevent and treat", "**Aggressive hydration**"],
        ["first", "Uric acid", "**{{xoi|Allopurinol}}** (↓ production); **{{rasburicase}}** (uric acid → allantoin)"]
      ], src: "FA" },
    { id: "cinv", also:["gi"], alsoG:{gi:"sx"}, g: "support", name: "Chemotherapy-induced nausea and vomiting",
      lines: [
        ["acute", "Acute (within 1–2 h)", "**{{antiemetics|5-HT3 antagonists}}** (ondansetron, granisetron); {{d2ant|D2 antagonists}} (prochlorperazine, metoclopramide)"],
        ["chronic", "Delayed (> 24 h)", "**{{antiemetics|NK1 antagonists}}** (aprepitant, fosaprepitant)"]
      ], src: "FA" },
    { id: "cytopenias", g: "support", name: "Chemotherapy-induced cytopenias", note: "Nearly every cytotoxic drug causes myelosuppression; an ANC < 500/µL means a high infection risk (B&B).",
      lines: [
        ["first", "Neutropenia", "**{{csf|Filgrastim}}** (G-CSF), sargramostim (GM-CSF)"],
        ["first", "Anemia", "**{{epo|Epoetin alfa}}**"],
        ["first", "Bleeding or very low platelets", "Platelet transfusion"]
      ], src: "FA · B&B" },
    { id: "chemoprotect", g: "support", name: "Preventing organ toxicity of chemotherapy",
      lines: [
        ["chronic", "Methotrexate", "**{{rescue|Leucovorin}}** rescue"],
        ["chronic", "Cyclophosphamide, ifosfamide", "**{{rescue|Mesna}}** + hydration → no hemorrhagic cystitis"],
        ["chronic", "Anthracyclines", "**{{rescue|Dexrazoxane}}**; echocardiograms (B&B)"],
        ["chronic", "Cisplatin", "**{{rescue|Amifostine}}** + IV saline → less nephrotoxicity"],
        ["chronic", "Taxanes", "Premedicate with glucocorticoids + antihistamines (B&B)"]
      ], src: "FA · B&B" }
  ],

  /* ───────────────────────── FLASHCARDS ───────────────────────── */
  flash: [
    ["hm1", "c", "p", "Heparin mechanism?", "Activates **antithrombin** → ↓ thrombin (IIa) and factor Xa", "d-heparin"],
    ["hm2", "f", "p", "Which test monitors unfractionated heparin?", "**PTT** (hepar-IN → INtrinsic)", "d-heparin"],
    ["hm3", "f", "p", "Heparin reversal?", "**Protamine sulfate** (⊕ peptide binds ⊝ heparin)", "d-heparin"],
    ["hm4", "f", "p", "Heparin adverse effects?", "Bleeding, **HIT**, **osteoporosis** (long term), type 4 RTA, drug interactions", "d-heparin"],
    ["hm5", "c", "p", "HIT type 2 — mechanism and timing?", "IgG against **heparin–PF4** complexes, **5–10 days** in → platelet activation, removal and **thrombosis**", "d-heparin"],
    ["hm6", "f", "p", "Anticoagulant of choice in pregnancy?", "**Heparin** — doesn't cross the placenta", "d-heparin"],
    ["hm7", "f", "p", "Anticoagulant preferred in renal insufficiency?", "**Unfractionated heparin** (LMWH is renally cleared)", "d-lmwh"],
    ["hm8", "f", "p", "LMWH and fondaparinux — main target?", "**Factor Xa** (fondaparinux: Xa only)", "d-lmwh"],
    ["hm9", "f", "p", "How do you monitor LMWH if needed?", "**Anti-Xa levels** (PTT is insensitive)", "d-lmwh"],
    ["hm10", "f", "p", "Which heparin-type drug is safe in HIT?", "**Fondaparinux** — doesn't interact with PF4", "d-lmwh"],
    ["hm11", "f", "p", "Direct thrombin inhibitors?", "**Bivalirudin, argatroban, dabigatran** (oral)", "d-dti"],
    ["hm12", "f", "p", "Drug for HIT?", "**Argatroban** (direct thrombin inhibitor) — heparin is BAD", "d-dti"],
    ["hm13", "f", "p", "Dabigatran reversal?", "**Idarucizumab** (monoclonal Fab fragments)", "d-dti"],
    ["hm14", "f", "p", "Which anticoagulants prolong the thrombin time?", "Only **UFH** and **direct thrombin inhibitors** (B&B)", "c-coaglabs"],
    ["hm15", "f", "p", "Direct factor Xa inhibitors and reversal?", "**Apixaban, rivaroxaban, edoxaban** → **andexanet alfa**", "d-xai"],
    ["hm16", "f", "p", "Warfarin mechanism?", "Inhibits **vitamin K epoxide reductase** → no γ-carboxylation of II, VII, IX, X, C, S", "d-warfarin"],
    ["hm17", "f", "p", "Warfarin monitoring?", "**PT/INR** (extrinsic; target INR 2–3)", "d-warfarin"],
    ["hm18", "f", "p", "Warfarin reversal — slow vs fast?", "**Vitamin K** (slow); **PCC or FFP** (rapid)", "d-warfarin"],
    ["hm19", "c", "p", "Why can warfarin cause skin necrosis early on?", "**Protein C** has a short half-life → falls first → transient **hypercoagulable** state", "d-warfarin"],
    ["hm20", "c", "p", "Why bridge warfarin with heparin?", "Covers warfarin's early hypercoagulable phase (protein C drops first)", "d-warfarin"],
    ["hm21", "f", "p", "Which CYP metabolizes warfarin?", "**CYP2C9** — many drug interactions", "d-warfarin"],
    ["hm22", "f", "p", "Which clotting factor falls first on warfarin?", "**Factor VII** (shortest half-life) — only the PT sees it", "d-warfarin"],
    ["hm23", "f", "p", "Aspirin mechanism?", "**Irreversibly** blocks COX-1/2 → ↓ **TXA₂** for the platelet's life", "d-aspirin"],
    ["hm24", "f", "p", "Aspirin adverse effects?", "Gastric ulcers, bleeding, **tinnitus**, allergy, renal injury, **Reye syndrome** in children", "d-aspirin"],
    ["hm25", "f", "p", "Clopidogrel mechanism?", "Blocks the **ADP (P2Y12)** receptor → ↓ GpIIb/IIIa expression", "d-p2y12"],
    ["hm26", "f", "p", "Rare serious adverse effect of thienopyridines?", "**TTP** (B&B)", "d-p2y12"],
    ["hm27", "f", "p", "Ticagrelor — unique adverse effect?", "**Dyspnea** (B&B); it's a reversible P2Y12 blocker", "d-p2y12"],
    ["hm28", "f", "p", "Eptifibatide, tirofiban — target and use?", "**GpIIb/IIIa** (fibrinogen receptor); unstable angina, PCI", "d-gp2b3a"],
    ["hm29", "f", "p", "Cilostazol, dipyridamole — mechanism?", "Block **PDE** → ↑ **cAMP** in platelets (also vasodilate)", "d-pdei"],
    ["hm30", "f", "p", "Cilostazol's main use?", "**Intermittent claudication**", "d-pdei"],
    ["hm31", "f", "p", "Thrombolytic mechanism?", "Plasminogen → **plasmin** → cleaves fibrin; ↑ PT, ↑ PTT, platelets unchanged", "d-thrombolytics"],
    ["hm32", "f", "p", "Thrombolytic contraindications?", "Active bleeding, **prior intracranial bleed**, recent surgery, bleeding diathesis, **severe hypertension**", "d-thrombolytics"],
    ["hm33", "f", "p", "How do you reverse thrombolytic bleeding?", "**Aminocaproic acid** or tranexamic acid; platelets, cryoprecipitate, FFP, PCC", "d-antifibrinolytics"],
    ["hm34", "f", "p", "Aminocaproic acid mechanism?", "Inhibits **plasminogen activation** → less clot breakdown", "d-antifibrinolytics"],
    ["hm35", "c", "p", "How does desmopressin help hemophilia A and vWD?", "Releases **vWF and factor VIII** from endothelial Weibel-Palade bodies", "d-desmopressin"],
    ["hm36", "f", "p", "What does cryoprecipitate contain?", "**Fibrinogen**, factor VIII, factor XIII, vWF, fibronectin", "c-transfusion"],
    ["hm37", "f", "p", "PCC contains?", "Factors **II, VII, IX, X** + proteins C and S", "c-transfusion"],
    ["hm38", "f", "p", "Iron deficiency anemia treatment?", "**Oral iron** (ferrous sulfate); IV rarely", "d-iron"],
    ["hm39", "c", "p", "Why not give folate alone for B12 deficiency?", "Fixes the anemia but **not the neurologic damage**", "d-b12folate"],
    ["hm40", "f", "p", "Drugs that cause folate deficiency?", "**Methotrexate, trimethoprim, phenytoin**", "d-b12folate"],
    ["hm41", "f", "p", "Epoetin alfa adverse effects?", "**Hypertension**, **thromboembolic events**", "d-epo"],
    ["hm42", "f", "p", "Filgrastim vs sargramostim?", "**G-CSF** vs **GM-CSF** — for neutropenia", "d-csf"],
    ["hm43", "f", "p", "TPO receptor agonists and use?", "**Romiplostim, eltrombopag** — immune thrombocytopenia", "d-tpo"],
    ["hm44", "f", "p", "Eculizumab — target and use?", "**C5** (terminal complement) — PNH", "d-eculizumab"],
    ["hm45", "f", "p", "When is anti-D immune globulin given?", "Rh⊝ pregnant patient: **3rd trimester** and **early postpartum**", "d-antid"],
    ["hm46", "f", "p", "Iron chelators?", "**Deferoxamine, deferasirox, deferiprone**", "d-ironchel"],
    ["hm47", "f", "p", "Lead poisoning chelators?", "**PEDS**: Penicillamine, EDTA, Dimercaprol, Succimer", "d-leadchel"],
    ["hm48", "f", "p", "Methotrexate mechanism?", "Inhibits **dihydrofolate reductase** → ↓ dTMP", "d-methotrexate"],
    ["hm49", "f", "p", "Methotrexate adverse effects?", "**Myelosuppression**, hepatotoxicity, **mucositis**, pulmonary fibrosis, nephrotoxicity, teratogenic", "d-methotrexate"],
    ["hm50", "c", "p", "How does leucovorin rescue from methotrexate?", "Converted to THF **without needing DHFR**", "d-methotrexate"],
    ["hm51", "f", "p", "Non-cancer uses of methotrexate?", "**Ectopic pregnancy**, abortion (with misoprostol), **RA**, psoriasis, IBD, vasculitis", "d-methotrexate"],
    ["hm52", "f", "p", "5-FU mechanism?", "→ 5-FdUMP → inhibits **thymidylate synthase**", "d-fu"],
    ["hm53", "f", "p", "5-FU — signature adverse effect?", "**Hand-foot syndrome** (palmar-plantar erythrodysesthesia); myelosuppression", "d-fu"],
    ["hm54", "c", "p", "Leucovorin's effect on 5-FU?", "**Enhances** it (vs rescuing from methotrexate)", "d-fu"],
    ["hm55", "f", "p", "Cytarabine — mechanism and use?", "Pyrimidine analog → chain termination, inhibits DNA polymerase; **AML**, lymphomas", "d-cytarabine"],
    ["hm56", "c", "p", "Why lower 6-MP/azathioprine with allopurinol?", "6-MP is inactivated by **xanthine oxidase** — blocking it ↑ toxicity", "d-thiopurines"],
    ["hm57", "f", "p", "Azathioprine activation?", "→ **6-MP**, activated by **HGPRT**", "d-thiopurines"],
    ["hm58", "f", "p", "Drug of choice for hairy cell leukemia?", "**Cladribine** (or pentostatin)", "d-cladribine"],
    ["hm59", "f", "p", "Hydroxyurea mechanism?", "Inhibits **ribonucleotide reductase**", "d-hydroxyurea"],
    ["hm60", "f", "p", "Hydroxyurea uses?", "**Polycythemia vera**, ET, CML; **sickle cell disease** (↑ HbF)", "d-hydroxyurea"],
    ["hm61", "f", "p", "Which antimetabolite is cell cycle nonspecific?", "**Cladribine** (the rest are S-phase specific)", "c-chemoclasses"],
    ["hm62", "f", "p", "Cyclophosphamide — key toxicity and prevention?", "**Hemorrhagic cystitis** (acrolein) → **mesna** + hydration", "d-cyclophosphamide"],
    ["hm63", "f", "p", "Cyclophosphamide activation?", "Prodrug — **liver P450**", "d-cyclophosphamide"],
    ["hm64", "f", "p", "Ifosfamide — extra toxicities?", "**Fanconi syndrome**, encephalopathy (plus hemorrhagic cystitis)", "d-cyclophosphamide"],
    ["hm65", "f", "p", "Nitrosoureas — use and why?", "**Brain tumors (GBM)** — lipid soluble, cross the BBB", "d-nitrosoureas"],
    ["hm66", "f", "p", "Busulfan — use and toxicities?", "Marrow ablation before transplant; **pulmonary fibrosis**, hyperpigmentation, severe myelosuppression", "d-busulfan"],
    ["hm67", "f", "p", "Procarbazine — unusual adverse effect?", "**Disulfiram-like reaction** (weak MAO inhibitor)", "d-procarbazine"],
    ["hm68", "f", "p", "Platinum compounds — toxicities?", "**Nephrotoxicity** (prevent with amifostine), **neuropathy**, **ototoxicity**", "d-platinum"],
    ["hm69", "f", "p", "Platinum compound with less nephrotoxicity?", "**Carboplatin** (B&B)", "d-platinum"],
    ["hm70", "f", "p", "Anthracycline mechanism?", "**Free radicals**, **DNA intercalation**, **topoisomerase II** inhibition", "d-anthracyclines"],
    ["hm71", "f", "p", "Anthracycline cardiotoxicity — prevention?", "**Dexrazoxane** (iron chelator)", "d-anthracyclines"],
    ["hm72", "f", "p", "Bleomycin — uses and toxicity?", "**Testicular** cancer, **Hodgkin**; **pulmonary fibrosis**, hyperpigmentation", "d-bleomycin"],
    ["hm73", "c", "p", "Why does bleomycin damage the lungs and skin?", "Little **bleomycin hydrolase** there to inactivate it", "d-bleomycin"],
    ["hm74", "f", "p", "Dactinomycin uses?", "**Wilms**, **Ewing sarcoma**, **rhabdomyosarcoma**", "d-dactinomycin"],
    ["hm75", "f", "p", "Irinotecan, topotecan — target and toxicity?", "**Topoisomerase I**; severe myelosuppression, **diarrhea**", "d-topo1"],
    ["hm76", "f", "p", "Etoposide — target and uses?", "**Topoisomerase II**; testicular, small cell lung cancer, leukemia, lymphoma", "d-topo2"],
    ["hm77", "f", "p", "Vinca alkaloid mechanism?", "Bind **β-tubulin** → block **polymerization** → no spindle (M phase)", "d-vinca"],
    ["hm78", "f", "p", "Vincristine vs vinblastine toxicity?", "Vincristine **crisps the nerves** (+ constipation); vinblastine **blasts the marrow**", "d-vinca"],
    ["hm79", "f", "p", "Taxane mechanism?", "**Hyperstabilize** microtubules → no breakdown → no anaphase", "d-taxanes"],
    ["hm80", "f", "p", "Taxane adverse effects?", "Myelosuppression, neuropathy, **hypersensitivity**", "d-taxanes"],
    ["hm81", "f", "p", "Rituximab — target and uses?", "**CD20**; NHL, CLL, RA, ITP, TTP, AIHA, MS", "d-rituximab"],
    ["hm82", "f", "p", "Rituximab — serious infections (B&B)?", "**PML** (JC virus), **hepatitis B reactivation**", "d-rituximab"],
    ["hm83", "c", "p", "Trastuzumab vs anthracycline cardiotoxicity?", "Trastuzumab: often **reversible**, not dose-dependent; anthracyclines: dose-related, often irreversible", "d-trastuzumab"],
    ["hm84", "f", "p", "Bevacizumab — target and adverse effects?", "**VEGF**; hemorrhage, clots, poor wound healing, hypertension", "d-bevacizumab"],
    ["hm85", "c", "p", "When does cetuximab fail in colorectal cancer?", "**KRAS/RAS-mutant** tumors — works only with wild-type RAS", "d-cetuximab"],
    ["hm86", "f", "p", "Alemtuzumab — target and uses?", "**CD52**; CLL, multiple sclerosis", "d-alemtuzumab"],
    ["hm87", "f", "p", "Checkpoint inhibitor adverse effects?", "**Autoimmunity**: dermatitis, colitis, hepatitis, pneumonitis, endocrinopathies", "d-checkpoint"],
    ["hm88", "f", "p", "Imatinib — targets and uses?", "**BCR-ABL**, c-KIT; **CML**, Ph⊕ ALL, **GIST**", "d-imatinib"],
    ["hm89", "f", "p", "Imatinib — common adverse effect (B&B)?", "**Fluid retention** (periorbital, peripheral edema)", "d-imatinib"],
    ["hm90", "f", "p", "Erlotinib — target, use, adverse effect?", "**EGFR** TKI; NSCLC; **acne-like rash**", "d-egfrtki"],
    ["hm91", "f", "p", "Ruxolitinib — target and use?", "**JAK1/2**; polycythemia vera", "d-ruxolitinib"],
    ["hm92", "f", "p", "Bortezomib — mechanism and uses?", "**Proteasome** inhibitor; **multiple myeloma**, mantle cell lymphoma", "d-bortezomib"],
    ["hm93", "f", "p", "Bortezomib adverse effects?", "**Peripheral neuropathy**, **herpes zoster** reactivation", "d-bortezomib"],
    ["hm94", "f", "p", "Vemurafenib — target and use?", "**BRAF** (± MEK inhibitor); **melanoma**", "d-braf"],
    ["hm95", "f", "p", "Palbociclib — target?", "**CDK4/6** → G1–S arrest; breast cancer", "d-palbociclib"],
    ["hm96", "f", "p", "Olaparib — target?", "**PARP** (DNA repair); breast, ovarian, pancreatic, prostate", "d-olaparib"],
    ["hm97", "f", "p", "APL treatment?", "**All-trans retinoic acid + arsenic trioxide** — promyelocytes mature", "d-atra"],
    ["hm98", "f", "p", "Mesna — mechanism and use?", "Binds **acrolein** → prevents hemorrhagic cystitis", "d-rescue"],
    ["hm99", "f", "p", "Amifostine use?", "Free radical scavenger → prevents **platinum nephrotoxicity**", "d-rescue"],
    ["hm100", "f", "p", "Rasburicase mechanism?", "Uric acid → **allantoin**", "d-rasburicase"],
    ["hm101", "f", "p", "Antiemetics for acute vs delayed chemo vomiting?", "Acute: **5-HT3** (ondansetron), D2 antagonists; delayed: **NK1** (aprepitant)", "d-antiemetics"],
    ["hm102", "f", "p", "Chemo drugs that cause pulmonary fibrosis?", "**Bleomycin, busulfan**; methotrexate, carmustine", "c-chemotox"],
    ["hm103", "f", "p", "Chemo drugs that cause cardiotoxicity?", "**Doxorubicin, daunorubicin**; **trastuzumab**", "c-chemotox"],
    ["hm104", "f", "p", "Chemo drugs that cause peripheral neuropathy?", "**Vincristine**, platinum compounds, taxanes, bortezomib", "c-chemotox"],
    ["hm105", "f", "p", "M-phase–specific chemo drugs?", "**Vinca alkaloids**, **taxanes**", "c-chemoclasses"],
    ["hm106", "f", "p", "Drugs that cause agranulocytosis?", "Dapsone, **clozapine**, carbamazepine, **PTU, methimazole**, ganciclovir, colchicine", "l-agranulo"],
    ["hm107", "f", "p", "Drugs that cause aplastic anemia?", "Carbamazepine, methimazole, NSAIDs, benzene, **chloramphenicol**, PTU", "l-aplasticdrugs"],
    ["hm108", "f", "p", "Drugs that trigger G6PD hemolysis?", "**Sulfonamides, dapsone, primaquine**, aspirin, nitrofurantoin", "l-g6pddrugs"],
    ["hm109", "f", "p", "Drugs that cause megaloblastic anemia?", "**Hydroxyurea, phenytoin, methotrexate, sulfa drugs**", "l-megadrugs"],
    ["hm110", "f", "t", "HIT management?", "Stop all heparin → **argatroban** (DTI); fondaparinux is safe", "x-hit"],
    ["hm111", "f", "t", "Antiphospholipid syndrome treatment?", "**Systemic anticoagulation**", "x-aps"],
    ["hm112", "f", "t", "Hemophilia A treatment?", "**Factor VIII concentrate**, **emicizumab**; desmopressin for mild disease", "x-hemophilia"],
    ["hm113", "f", "t", "Hemophilia B treatment?", "**Factor IX concentrate**", "x-hemophilia"],
    ["hm114", "f", "t", "von Willebrand disease treatment?", "**Desmopressin**, vWF concentrate (± aminocaproic acid)", "x-vwd"],
    ["hm115", "f", "t", "Acquired factor VIII inhibitor treatment (B&B)?", "**Prednisone**", "x-factorinhib"],
    ["hm116", "f", "t", "ITP treatment ladder?", "**Glucocorticoids** (IVIG for bleeding) → rituximab / TPO agonists → **splenectomy**", "x-itp"],
    ["hm117", "f", "t", "TTP treatment?", "**Plasma exchange**, glucocorticoids, rituximab", "x-ttp"],
    ["hm118", "f", "t", "HUS treatment?", "**Supportive care**", "x-hus"],
    ["hm119", "f", "t", "DIC treatment?", "**Treat the cause**; FFP, cryoprecipitate (low fibrinogen), platelets", "x-dic"],
    ["hm120", "f", "t", "Disorder of fibrinolysis (eg, after prostatectomy) — treatment?", "**Aminocaproic acid**", "x-fibrinolysis"],
    ["hm121", "f", "t", "Anemia of chronic disease — first-line treatment?", "**Treat the underlying disease**; consider EPO (CKD); iron doesn't help", "x-acd"],
    ["hm122", "f", "t", "Sideroblastic anemia treatment?", "**Pyridoxine (B6)**", "x-sideroblastic"],
    ["hm123", "f", "t", "β-thalassemia major treatment?", "Lifelong **transfusions** + **iron chelation**", "x-thal"],
    ["hm124", "f", "t", "Orotic aciduria treatment?", "**Uridine** (monophosphate or triacetate)", "x-orotic"],
    ["hm125", "f", "t", "Aplastic anemia treatment?", "Stop the cause; transfusions; **antithymocyte globulin + cyclosporine**; EPO/G-CSF; **bone marrow transplant**", "x-aplastic"],
    ["hm126", "f", "t", "Hereditary spherocytosis treatment?", "**Splenectomy** (spherocytes persist; Howell-Jolly bodies appear)", "x-spherocytosis"],
    ["hm127", "f", "t", "PNH treatment?", "**Eculizumab**", "x-pnh"],
    ["hm128", "f", "t", "Sickle cell disease — disease-modifying drug?", "**Hydroxyurea** (↑ HbF); bone marrow transplant is curative", "x-sickle"],
    ["hm129", "f", "t", "Warm AIHA treatment?", "**Glucocorticoids** → rituximab → splenectomy", "x-warmaiha"],
    ["hm130", "f", "t", "Cold AIHA treatment?", "**Avoid cold**; rituximab", "x-coldaiha"],
    ["hm131", "f", "t", "ABO hemolytic disease of the newborn — treatment?", "**Phototherapy** or exchange transfusion", "x-hdn"],
    ["hm132", "f", "t", "Acute intermittent porphyria attack?", "**Hemin + glucose**", "x-aip"],
    ["hm133", "f", "t", "Porphyria cutanea tarda treatment?", "**Phlebotomy**, sun avoidance, hydroxychloroquine", "x-pct"],
    ["hm134", "f", "t", "Acute iron poisoning treatment?", "**Chelation** (deferoxamine) + gastric lavage", "x-ironpoison"],
    ["hm135", "f", "t", "Anaphylactic transfusion reaction — who and treatment?", "**IgA-deficient** recipient; stop, **epinephrine**, antihistamines", "x-txreact"],
    ["hm136", "f", "t", "Prevent febrile nonhemolytic transfusion reactions?", "**Leukoreduced** products", "x-txreact"],
    ["hm137", "f", "t", "APL — which complication must you watch for?", "**DIC**", "x-apl"],
    ["hm138", "f", "t", "CML first-line drug?", "**Imatinib** (BCR-ABL TKI)", "x-cml"],
    ["hm139", "f", "t", "Hodgkin regimen?", "**ABVD**: doxorubicin, bleomycin, vinblastine, dacarbazine", "x-hodgkin"],
    ["hm140", "f", "t", "Gastric MALT lymphoma — first step?", "**Eradicate H pylori**", "x-malt"],
    ["hm141", "f", "t", "Multiple myeloma drug class?", "**Proteasome inhibitors** (bortezomib)", "x-myeloma"],
    ["hm142", "f", "t", "Hyperviscosity (Waldenström) — emergency treatment?", "**Plasmapheresis**", "x-waldenstrom"],
    ["hm143", "f", "t", "Polycythemia vera treatment?", "**Phlebotomy** → hydroxyurea → ruxolitinib", "x-pv"],
    ["hm144", "f", "t", "Tumor lysis syndrome — prevention?", "**Hydration**, **allopurinol**, **rasburicase**", "x-tls"],
    ["hm145", "c", "t", "ALL — why add CNS and testicular prophylaxis?", "**Sanctuary sites** — chemotherapy penetrates poorly", "x-all"]
  ]
};
