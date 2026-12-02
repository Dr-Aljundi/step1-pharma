/* Immunology — Step 1 Pharm app data
   Sources: First Aid 2024 (FA) immunology (immunosuppressants, recombinant cytokines, interferons, passive & active
   immunity, vaccines, hypersensitivity, transfusion reactions, immunodeficiencies, complement disorders, spleen,
   transplant rejection) + FA pharmacology biologic naming, Boards & Beyond Immunology slides (B&B), Pathoma ch. 2.
   Rheumatologic and skin diseases are treated under MSK, skin & rheum; their immune drugs are shared here.
   Shared from other systems: glucocorticoids, H1-blockers, cromolyn, asthma biologics (Respiratory), thiopurines,
   methotrexate, cyclophosphamide, rituximab, G-CSF/GM-CSF, TPO agonists, eculizumab, checkpoint inhibitors (Heme/Onc),
   EPO (Renal), NSAIDs, celecoxib, leflunomide, hydroxychloroquine, psoriasis biologics (MSK).
   Markup: **bold**, {{cardId|label}}, [[diseaseId|label]], trailing " !out" = outside source. */
var SYS = window.SYS = window.SYS || {};
SYS.immuno = {
  id: "immuno",

  /* ───────────────────────── PHARMACOLOGY: DRUG CARDS ───────────────────────── */
  groups: [
    { id: "tcell", name: "Calcineurin & mTOR inhibitors, anti-T-cell antibodies", order: ["calcineurin", "sirolimus", "tcellab"] },
    { id: "antiprolif", name: "Antimetabolite & cytotoxic immunosuppressants", order: ["thiopurines", "mycophenolate", "methotrexate", "leflunomide", "cyclophosphamide"] },
    { id: "antiinfl", name: "Glucocorticoids & anti-inflammatories", order: ["ics", "nsaids", "celecoxib", "hcq"] },
    { id: "bio", name: "Biologics: anti-cytokine & anti-B-cell", order: ["tnfi", "psorbio", "rituximab"] },
    { id: "cytok", name: "Recombinant cytokines & immunotherapy", order: ["interferons", "aldesleukin", "csf", "tpo", "epo", "checkpoint"] },
    { id: "passive", name: "Immune globulins & complement drugs", order:["ivig","c1inh","eculizumab","palivizumab"] },
    { id: "allergy", name: "Allergy drugs", order: ["h1", "cromolyn", "asthmabio"] }
  ],

  cards: [
    /* ── T-cell signaling ── */
    {
      id: "calcineurin", g: "tcell", title: "Calcineurin inhibitors (cyclosporine, tacrolimus)", also: ["msk"], alsoG: { msk: "dmard" }, alias: ["Cyclosporine", "Tacrolimus", "FK506"],
      members: [["Binds cyclophilin", "Cyclosporine"], ["Binds FKBP", "Tacrolimus (FK506)"]],
      moa: [
        "Inhibit **calcineurin**, which normally dephosphorylates **NFAT** → NFAT can't enter the nucleus → no **IL-2** (and other cytokine) transcription → **T-cell activation** blocked",
        "**Cyclosporine** binds **cyclophilin**; **tacrolimus** binds **FK506-binding protein (FKBP)**"
      ],
      use: [
        "Tacrolimus: immunosuppression after **solid organ transplant**",
        "Cyclosporine: **psoriasis**, **rheumatoid arthritis** (FA); organ transplants, autoimmune disease (B&B)"
      ],
      ae: [
        "**Nephrotoxicity** — the main limiting effect (afferent and efferent arteriolar vasoconstriction), worse at high doses or with ↓ renal function",
        "**Hypertension** (salt and water retention), **hyperlipidemia**, **hyperglycemia**",
        "**Neurotoxicity** (tremor), **hyperuricemia/gout**",
        "Tacrolimus: ↑ risk of **diabetes** and neurotoxicity",
        "Cyclosporine only: **gingival hyperplasia**, **hirsutism**"
      ],
      avoid: ["**P450**-metabolized → many interactions; **diltiazem** ↑ cyclosporine levels — the antihypertensive of choice here, allowing a lower dose (B&B)"],
      tips: ["Both calcineurin inhibitors are **highly nephrotoxic** (FA)"],
      src: "FA · B&B"
    },
    {
      id: "sirolimus", g: "tcell", title: "Sirolimus (mTOR inhibitor)", alias: ["Rapamycin", "Everolimus", "mTOR inhibitors"],
      members: [["mTOR inhibitor", "Sirolimus (rapamycin)"], ["Stent coating (B&B)", "Everolimus"]],
      moa: [
        "Binds **FKBP** like tacrolimus, but inhibits **mTOR** — not calcineurin",
        "Blocks the **response to IL-2** → G1–S arrest; blocks T-cell activation and B-cell differentiation"
      ],
      use: ["**Kidney transplant** rejection prophylaxis", "**Drug-eluting coronary stents** — blunts restenosis (B&B)"],
      ae: [
        "“**Pansirtopenia**” — anemia, thrombocytopenia, leukopenia",
        "**Insulin resistance**/hyperglycemia, **hyperlipidemia** (↓ lipoprotein lipase — B&B)",
        "**Not nephrotoxic**"
      ],
      drugs: ["**Synergistic with cyclosporine**"],
      tips: ["Kidney “**sir**-vives”; **Sir Basil's kidney transplant** — sirolimus and basiliximab (FA)"],
      src: "FA · B&B"
    },
    {
      id: "tcellab", g: "tcell", title: "Anti-T-cell antibodies (basiliximab, muromonab-CD3)", alias: ["Basiliximab", "Muromonab-CD3", "OKT3"],
      members: [["Anti-IL-2 receptor", "Basiliximab"], ["Anti-CD3 (OKT3)", "Muromonab-CD3"]],
      moa: [
        "**Basiliximab**: monoclonal antibody that **blocks the IL-2 receptor**",
        "**Muromonab-CD3**: binds the ε chain of **CD3** → blocks T-cell activation and **depletes T cells** (B&B)"
      ],
      use: ["Organ transplantation — rejection prophylaxis (kidney: “Sir Basil's kidney transplant”)"],
      ae: [
        "Basiliximab: **edema**, **hypertension**, **tremor**",
        "Muromonab-CD3: **cytokine release syndrome** after the first or second dose — fever, rigors, GI upset, hypotension, wheezing; reduced by steroid + antihistamine premedication (B&B)"
      ],
      drugs: ["Muromonab-CD3 has been withdrawn from the US market !out"],
      src: "FA · B&B"
    },

    /* ── Antiproliferative ── */
    {
      id: "mycophenolate", g: "antiprolif", title: "Mycophenolate mofetil", also: ["msk"], alsoG: { msk: "dmard" }, alias: ["Mycophenolic acid", "CellCept"],
      members: [["IMP dehydrogenase inhibitor", "Mycophenolate mofetil (mycophenolic acid)"]],
      moa: [
        "Reversibly inhibits **IMP dehydrogenase** → ↓ **purine (GMP) synthesis** in B and T cells",
        "Lymphocytes depend on this pathway; the drug prefers the isoform of activated lymphocytes (B&B)"
      ],
      use: ["**Glucocorticoid-sparing** agent in rheumatic disease (FA)", "Prevention of transplant rejection !out"],
      ae: ["**GI upset** (nausea, cramping)", "**Pancytopenia** (marrow suppression)", "Hypertension", "**Invasive CMV** infection"],
      drugs: ["Less nephrotoxic and neurotoxic (than calcineurin inhibitors)"],
      src: "FA · B&B"
    },

    /* ── Biologics ── */
    {
      id: "tnfi", g: "bio", title: "TNF-α inhibitors", also:["msk","gi"], alsoG:{msk: "bio", gi:"ibd"}, alias: ["Etanercept", "Infliximab", "Adalimumab", "Golimumab", "Anti-TNF"],
      members: [["Decoy receptor (fusion protein)", "Etanercept"], ["Anti-TNF-α monoclonal antibodies", "Infliximab (chimeric), adalimumab, golimumab (B&B)"]],
      moa: [
        "**Etanercept**: recombinant **TNF receptor + IgG1 Fc** fusion protein — a **decoy receptor** that soaks up TNF",
        "**Infliximab, adalimumab, golimumab**: monoclonal antibodies against TNF-α"
      ],
      use: [
        "**Rheumatoid arthritis**, **psoriasis**, **ankylosing spondylitis**",
        "**Inflammatory bowel disease** — FA lists the antibodies (infliximab, adalimumab), not etanercept"
      ],
      ae: [
        "**Infection**, especially **reactivation of latent TB** — TNF builds and holds granulomas → **screen (PPD) before starting** (B&B)",
        "Other infections: bacterial, hepatitis, zoster (B&B)",
        "**Drug-induced lupus**"
      ],
      tips: ["Etaner**cept** inter**cept**s TNF (FA)"],
      src: "FA · B&B"
    },

    /* ── Cytokines ── */
    {
      id: "interferons", also:["micro","neuro"], alsoG:{micro:"hep", neuro:"neurodeg"}, g: "cytok", title: "Interferons (IFN-α, -β, -γ)", alias: ["Interferon-α", "Interferon-β", "Interferon-γ", "IFN"],
      members: [["IFN-α", "Interferon-α"], ["IFN-β", "Interferon-β"], ["IFN-γ", "Interferon-γ"]],
      moa: [
        "Innate antiviral glycoproteins: prime nearby cells to **↓ protein synthesis** (resist viral replication) and **↑ MHC expression** (infected cells get recognized)",
        "Also activate **antitumor immunity**"
      ],
      use: [
        "IFN-α: chronic **hepatitis B** (and C — not preferred), **renal cell carcinoma**, **malignant melanoma**, **Kaposi sarcoma**, **hairy cell leukemia**, **condyloma acuminatum**",
        "IFN-β: **[[ms|multiple sclerosis]]**",
        "IFN-γ: **chronic granulomatous disease**"
      ],
      ae: ["**Flu-like symptoms**", "**Depression**", "**Neutropenia**", "**Myopathy**", "Interferon-induced **autoimmunity**"],
      src: "FA"
    },
    {
      id: "aldesleukin", g: "cytok", title: "Aldesleukin (IL-2)",
      members: [["Recombinant IL-2", "Aldesleukin"]],
      moa: ["Recombinant **interleukin-2** → stimulates growth of helper, cytotoxic and regulatory T cells and NK cells"],
      use: ["**Renal cell carcinoma**", "**Metastatic melanoma**"],
      ae: ["**Capillary leak syndrome** !out"],
      tips: ["**-leukin** = interleukin-2 agonist/analog (FA naming)"],
      src: "FA"
    },

    /* ── Immune globulins & complement ── */
    {
      id: "ivig", also:["neuro"], alsoG:{neuro:"neurodeg"}, g: "passive", title: "Immune globulin (IVIG)", alias: ["IVIG", "Intravenous immunoglobulin", "Hyperimmune globulin"],
      members: [["Pooled IgG", "Intravenous immunoglobulin (IVIG)"], ["Hyperimmune globulins", "Rabies, tetanus, hepatitis B immune globulin"]],
      moa: [
        "Preformed antibodies → **passive immunity**: fast but short (IgG half-life ~3 weeks), no memory",
        "In immune cytopenias it **blocks macrophage Fc receptors** → less destruction of antibody-coated cells"
      ],
      use: [
        "Antibody deficiency — **X-linked agammaglobulinemia** (B&B)",
        "**Kawasaki disease** — with aspirin",
        "**Immune thrombocytopenia** — a fast platelet rise for bleeding",
        "**[[guillain|Guillain-Barré syndrome]]** — IVIG or plasma exchange (FA)", "Exposures: rabies or tetanus immune globulin; **passive + active** immunization together for hepatitis B or rabies exposure"
      ],
      ae: ["Can trigger **anaphylaxis in IgA deficiency** — it carries trace IgA !out"],
      src: "FA · B&B"
    },
    {
      id: "c1inh", g: "passive", title: "C1 esterase inhibitor concentrate", alias: ["C1 inhibitor"],
      members: [["Replacement protein", "C1 esterase inhibitor concentrate"]],
      moa: ["Replaces the missing **C1 inhibitor**, which normally restrains complement and **kallikrein** → ↓ **bradykinin**"],
      use: ["**Hereditary angioedema** (B&B)"],
      drugs: ["Also used in HAE: {{danazol}} (FA)", "**Never give ACE inhibitors** in HAE — they block bradykinin breakdown (FA · B&B)"],
      src: "B&B · FA"
    }
  ],

  /* ───────────────────────── PHARMACOLOGY: DRUG LISTS ───────────────────────── */
  lists: [
    { id: "livevax", title: "Live attenuated vaccines", items: ["Adenovirus (nonattenuated — military recruits)", "Typhoid — oral Ty21a", "Polio — Sabin (oral)", "Varicella", "Smallpox", "BCG", "Yellow fever", "Influenza — intranasal", "MMR", "Rotavirus"],
      tip: "**Attention teachers! Please vaccinate small, Beautiful young infants with MMR routinely!** (FA)",
      note: "Strong cellular + humoral, often lifelong immunity — but they can revert to virulence: contraindicated in pregnancy and immunodeficiency. MMR and varicella can be given to people living with HIV if CD4⁺ ≥ 200/mm³.", src: "FA · B&B" },
    { id: "killedvax", title: "Killed (inactivated) vaccines", items: ["Hepatitis A", "Typhoid — Vi polysaccharide, IM", "Rabies", "Influenza — IM", "Polio — Salk"],
      tip: "**A TRIP could Kill you** (FA)", note: "Safer than live vaccines; mainly humoral, weaker cell-mediated response — boosters usually needed.", src: "FA · B&B" },
    { id: "type3drugs", also:["micro"], title: "Serum sickness & Arthus triggers", items: ["Antitoxins — rabies, tetanus (classically horse serum)", "Monoclonal antibodies — rituximab, infliximab (B&B)", "Penicillin — acts as a hapten", "Arthus (local): booster vaccines (tetanus, diphtheria, hepatitis B), insulin (B&B)"],
      note: "Immune complexes 1–2 weeks after exposure: fever, urticaria or palpable purpura, arthralgias, lymphadenopathy, proteinuria, ↓ C3/C4.", src: "FA · B&B" },
    { id: "dress", title: "DRESS (drug reaction with eosinophilia & systemic symptoms)", also:["msk","micro","neuro"], items: ["{{phenytoin|Phenytoin}}", "{{carbamazepine|Carbamazepine}}", "Minocycline", "Sulfa drugs", "Allopurinol", "Vancomycin"],
      tip: "**DRESSes partially cover my skin and viscera** (FA)", note: "T cell–mediated (type IV) reaction; also called drug-induced hypersensitivity syndrome (DIHS).", src: "FA" }
  ],

  /* ───────────────────────── PHARMACOLOGY: COMPARE TABLES ───────────────────────── */
  compares: [
    {
      id: "isxcmp", title: "Immunosuppressants at a glance",
      cols: ["", "Binds / target", "Blocks", "Key toxicity", "Main use"],
      rows: [
        ["{{calcineurin|Cyclosporine}}", "Cyclophilin → calcineurin", "IL-2 transcription (T-cell activation)", "Nephrotoxicity, HTN, hyperlipidemia, neurotoxicity, **gingival hyperplasia, hirsutism**", "Psoriasis, RA; transplants"],
        ["{{calcineurin|Tacrolimus}}", "FKBP → calcineurin", "IL-2 transcription", "Like cyclosporine, with ↑ **diabetes** and neurotoxicity", "Solid organ transplant"],
        ["{{sirolimus}}", "FKBP → **mTOR**", "Response to IL-2", "Pancytopenia, insulin resistance, hyperlipidemia; **not nephrotoxic**", "Kidney transplant; drug-eluting stents"],
        ["{{tcellab|Basiliximab}}", "IL-2 receptor", "IL-2 signaling", "Edema, HTN, tremor", "Kidney transplant"],
        ["{{thiopurines|Azathioprine}}", "→ 6-MP (activated by HGPRT)", "Purine synthesis", "Pancytopenia; ↑ toxicity with allopurinol", "RA, Crohn disease, glomerulonephritis, other autoimmune disease"],
        ["{{mycophenolate}}", "IMP dehydrogenase", "Purine synthesis in B and T cells", "GI upset, pancytopenia, HTN; invasive CMV", "Glucocorticoid-sparing in rheumatic disease"],
        ["{{ics|Glucocorticoids}}", "Glucocorticoid receptor → ↓ NF-κB", "Many cytokines; induce T-cell apoptosis", "Cushing syndrome, osteoporosis, hyperglycemia, AVN, adrenal suppression", "Autoimmune and inflammatory disease, asthma, CLL, NHL"]
      ],
      note: "Usually combined — more efficacy, less toxicity; long-term suppression ↑ infection and malignancy (FA).",
      src: "FA · B&B"
    },
    {
      id: "mabnames", title: "Biologic drug names",
      cols: ["Ending", "Meaning", "Examples"],
      rows: [
        ["**-ximab**", "Chimeric human–mouse monoclonal antibody", "Rituximab, infliximab, basiliximab"],
        ["**-zumab**", "Humanized monoclonal antibody", "Bevacizumab, omalizumab, eculizumab"],
        ["**-umab**", "Human monoclonal antibody", "Denosumab, adalimumab"],
        ["**-cept**", "Receptor–Fc fusion protein (decoy receptor) !out", "Etanercept"],
        ["**-leukin**", "Interleukin-2 agonist/analog", "Aldesleukin"],
        ["**-kinra**", "Interleukin receptor antagonist", "Anakinra"],
        ["**-ib** (-tinib, -zomib, -ciclib, -parib, -rafenib, -coxib)", "Small-molecule inhibitors of intracellular targets", "Imatinib, bortezomib, palbociclib, olaparib, vemurafenib, celecoxib"]
      ],
      note: "Monoclonal antibodies (-mab) target overexpressed cell-surface receptors; small-molecule inhibitors (-ib) act inside the cell (FA).",
      src: "FA"
    },
    {
      id: "rcytokines", title: "Recombinant cytokines & uses",
      cols: ["Cytokine", "Drug", "Clinical use"],
      rows: [
        ["Erythropoietin", "{{epo|Epoetin alfa}}", "Anemia, especially of renal failure — ↑ hypertension, thromboembolism"],
        ["G-CSF, GM-CSF", "{{csf|Filgrastim, sargramostim}}", "Leukopenia — granulocyte and monocyte recovery"],
        ["Thrombopoietin", "{{tpo|Romiplostim, eltrombopag}}", "Immune thrombocytopenia"],
        ["IL-2", "{{aldesleukin}}", "Renal cell carcinoma, metastatic melanoma"],
        ["IFN-α", "{{interferons|Interferon-α}}", "Chronic hepatitis B (and C), RCC, melanoma, Kaposi sarcoma, hairy cell leukemia, condyloma"],
        ["IFN-β", "{{interferons|Interferon-β}}", "Multiple sclerosis"],
        ["IFN-γ", "{{interferons|Interferon-γ}}", "Chronic granulomatous disease"]
      ],
      src: "FA"
    },
    {
      id: "vaccines", title: "Vaccine types",
      cols: ["", "What it is", "Immunity", "Pros & cons", "Examples"],
      rows: [
        ["Live attenuated", "Weakened organism that grows briefly in the host", "Cellular + humoral; strong, often lifelong", "Can revert to virulence — **not in pregnancy or immunodeficiency**", "MMR, varicella, rotavirus, intranasal flu, yellow fever, BCG, oral polio, oral typhoid, smallpox"],
        ["Killed / inactivated", "Inactivated by heat or chemicals, epitopes intact", "Mainly humoral", "Safer; weaker cellular response; boosters", "Hepatitis A, IM typhoid, rabies, IM flu, Salk polio"],
        ["Subunit, recombinant, polysaccharide, conjugate", "Selected antigens", "Humoral; conjugates add T-cell help and memory", "Fewer reactions; costly; weaker response", "HBV (HBsAg), HPV, acellular pertussis, meningococcus, pneumococcus (PPSV23; PCV13/15/20), Hib, zoster"],
        ["Toxoid", "Denatured toxin with intact receptor-binding site", "Antitoxin antibodies", "Levels wane — boosters", "Tetanus, diphtheria"],
        ["mRNA", "Lipid nanoparticle mRNA → cells make the antigen (spike)", "Cellular + humoral", "High efficacy, safe in pregnancy; common transient reactions; rare myocarditis in young males", "SARS-CoV-2"]
      ],
      note: "PPSV23 polysaccharide = T-cell–independent; conjugating it (PCV) to a protein recruits T-cell help → class switching and memory (FA · B&B).",
      src: "FA · B&B"
    },
    {
      id: "passact", title: "Passive vs active immunity",
      cols: ["", "Passive", "Active"],
      rows: [
        ["Acquired by", "Receiving **preformed antibodies**", "Exposure to antigen"],
        ["Onset", "Rapid", "Slow"],
        ["Duration", "Short — antibody half-life ~3 weeks; no memory", "Long-lasting — memory"],
        ["Examples", "Maternal IgG across the placenta, IgA in breast milk, antitoxins, IVIG, monoclonal antibodies", "Natural infection, vaccines, toxoids"],
        ["Used for", "Dangerous, imminent exposures — rabies, tetanus (B&B)", "Prevention"]
      ],
      note: "Passive + active together for **hepatitis B or rabies** exposure — eg, rabies immune globulin + rabies vaccine.",
      src: "FA · B&B"
    },
    {
      id: "hsr", tx: true, g: "hyper", dx: ["allergy", "anaphylaxis", "serumsick", "contact"], title: "Hypersensitivity types",
      cols: ["", "Mechanism", "Timing", "Classic examples", "Drug examples · treatment"],
      rows: [
        ["Type I — immediate", "Allergen cross-links **IgE** on mast cells → histamine, tryptase, leukotrienes; late phase from recruited eosinophils", "Minutes (late phase hours)", "Anaphylaxis, allergic asthma, rhinitis, urticaria, food allergy", "Penicillin anaphylaxis · {{pressors|epinephrine}}, antihistamines, desensitization"],
        ["Type II — antibody vs cells", "IgG/IgM on cell or matrix antigens → opsonization, complement, ADCC, inflammation, or receptor blockade/activation", "Variable", "AIHA, ITP, hemolytic transfusion reactions, HDN, Goodpasture, rheumatic fever, pemphigus, MG, Graves, hyperacute rejection", "Penicillin, methyldopa, cephalosporins → Coombs ⊕ hemolysis"],
        ["Type III — immune complex", "Antigen–antibody complexes deposit → complement → neutrophils", "1–2 weeks (serum sickness); hours (Arthus)", "SLE, RA, PAN, poststreptococcal GN, IgA vasculitis, reactive arthritis, serum sickness, Arthus reaction", "Antitoxins, monoclonal antibodies, penicillin → serum sickness"],
        ["Type IV — delayed, T cell", "CD8⁺ killing or CD4⁺ Th1 cytokines → macrophages; **no antibodies**", "24–72 h (PPD)", "Contact dermatitis, PPD, acute rejection, GVHD", "DRESS, SJS/TEN, maculopapular drug rash"]
      ],
      tip: "Type I is **first and fast**; type IV is **fourth and last** — the **4 T's**: T cells, Transplant rejection, TB skin test, Touching (FA)",
      src: "FA · B&B · Pathoma"
    },
    {
      id: "rejection", tx: true, g: "tx", dx: ["rejection", "gvhd", "txmaint"], title: "Transplant rejection & GVHD",
      cols: ["", "Onset", "Mechanism", "Features", "Management"],
      rows: [
        ["Hyperacute", "Minutes", "**Preformed** recipient antibodies (ABO, HLA) → complement (type II)", "Graft vessel thrombosis → ischemia, fibrinoid necrosis", "Untreatable — **remove the graft**; prevent by **cross-matching**"],
        ["Acute", "Weeks–months", "Recipient **T cells** vs donor MHC (type IV); humoral form from new antibodies (C4d)", "Vasculitis of graft vessels, dense lymphocytic infiltrate", "**Reversible** — more immunosuppression"],
        ["Chronic", "Months–years", "T cells react to donor peptides on recipient APCs; cellular + humoral", "Arteriosclerosis, fibrosis: chronic allograft nephropathy, bronchiolitis obliterans, accelerated coronary disease, vanishing bile ducts", "—"],
        ["Graft-versus-host", "Varies", "Donor T cells attack the host (type IV)", "Rash, jaundice, diarrhea, hepatosplenomegaly — after bone marrow or liver transplant", "Prevent: HLA matching, irradiated blood products; graft-vs-tumor effect can help in leukemia"]
      ],
      src: "FA · B&B"
    }
  ],

  /* ───────────────────────── TREATMENT REFERENCE ───────────────────────── */
  txGroups: [
    { id: "pid", name: "Immunodeficiencies", order: ["xla", "igad", "cvid", "digeorge", "scid", "hyperigm", "wiskott", "at", "cgd", "asplenia"] },
    { id: "comp", name: "Complement disorders", order: ["hae", "compdef", "pnh"] },
    { id: "hyper", name: "Allergy & hypersensitivity", order:["allergy","anaphylaxis","rhinitis","urticaria","contact","sjs","dress","serumsick","txreact"] },
    { id: "tx", name: "Transplantation", order: ["txmaint", "rejection", "gvhd"] }
  ],

  dx: [
    /* Immunodeficiencies */
    { id: "xla", g: "pid", name: "X-linked (Bruton) agammaglobulinemia", note: "BTK defect → B cells never mature: no B cells, all Ig classes ↓, tiny lymph nodes and tonsils. Boys with recurrent bacterial and enteroviral infections after 6 months, once maternal IgG fades.",
      lines: [
        ["first", "Treat", "**{{ivig|IVIG}}** — antibody replacement (B&B)"],
        ["avoid", "Live vaccines", "**Contraindicated**"]
      ], src: "FA · B&B" },
    { id: "igad", g: "pid", name: "Selective IgA deficiency", note: "The most common primary immunodeficiency — mostly asymptomatic; airway and GI infections (Giardia), autoimmune disease, atopy. ↓ IgA with normal IgG and IgM. False-negative IgA-based celiac tests; false-positive pregnancy tests.",
      lines: [
        ["first", "Symptomatic", "**Prophylactic antibiotics** (B&B)"],
        ["avoid", "Blood products", "**Anaphylaxis** to IgA in transfused blood (anti-IgA antibodies) → give **products without IgA**"],
        ["note", "IVIG", "Not routinely used — it carries trace IgA (same anaphylaxis risk) !out"]
      ], src: "FA · B&B" },
    { id: "cvid", g: "pid", name: "Common variable immunodeficiency", note: "Defective B-cell differentiation → ↓ plasma cells and immunoglobulins with normal B-cell counts; usually diagnosed after puberty, both sexes. Sinopulmonary infections, Giardia; ↑ autoimmune disease, bronchiectasis, lymphoma.",
      lines: [["first", "Treat", "{{ivig|IVIG}} replacement !out"]],
      src: "FA · B&B" },
    { id: "digeorge", g: "pid", name: "Thymic aplasia (DiGeorge syndrome)", note: "22q11 deletion — 3rd and 4th pharyngeal pouches fail: no thymus (↓ T cells, viral and fungal infections, absent thymic shadow), no parathyroids (hypocalcemia, tetany), conotruncal heart defects, abnormal facies, cleft palate.",
      lines: [
        ["definitive", "Immune defect", "**Thymic transplantation** or hematopoietic cell transplantation (B&B)"],
        ["first", "Hypocalcemia", "Treat as [[hypopth|hypoparathyroidism]] — {{vitd|calcium + calcitriol}}"]
      ], tip: "**CATCH-22**: Cardiac defects, Abnormal facies, Thymic hypoplasia, Cleft palate, Hypocalcemia — 22q11 (FA)", src: "FA · B&B" },
    { id: "scid", g: "pid", name: "Severe combined immunodeficiency (SCID)", note: "IL-2Rγ chain defect (most common, X-linked), adenosine deaminase deficiency (autosomal recessive; toxic dATP), RAG mutations. Failure to thrive, chronic diarrhea, thrush; recurrent viral, bacterial, fungal and protozoal infections; no thymic shadow or germinal centers; ↓ TRECs on newborn screening.",
      lines: [
        ["definitive", "Treat", "**Bone marrow (hematopoietic stem cell) transplant** — fatal without it (B&B)"],
        ["next", "ADA deficiency", "Enzyme replacement or gene therapy !out"],
        ["avoid", "Live vaccines", "Contraindicated in immunodeficiency"],
        ["avoid", "Transfusions", "**Irradiate** blood products — prevents GVHD in immunocompromised patients"]
      ], src: "FA · B&B" },
    { id: "hyperigm", g: "pid", name: "Hyper-IgM syndrome", note: "Usually a defective CD40L on T helper cells (X-linked) → no class switching: normal or ↑ IgM, ↓ IgG, IgA, IgE; no germinal centers. Severe pyogenic infections early in life; opportunistic Pneumocystis, Cryptosporidium, CMV.",
      lines: [
        ["first", "Treat", "{{ivig|IVIG}} + Pneumocystis prophylaxis (TMP-SMX) !out"],
        ["definitive", "Cure", "Hematopoietic stem cell transplant !out"]
      ], src: "FA · B&B" },
    { id: "wiskott", g: "pid", name: "Wiskott-Aldrich syndrome", note: "X-linked WAS mutation → leukocytes and platelets can't reorganize actin: thrombocytopenia with small platelets, eczema, recurrent pyogenic infections; ↑ IgE and IgA; ↑ autoimmunity and malignancy.",
      lines: [["definitive", "Treat", "**Bone marrow transplant** (B&B)"]],
      tip: "**WATER**: Wiskott-Aldrich — Thrombocytopenia, Eczema, Recurrent infections (FA)", src: "FA · B&B" },
    { id: "at", g: "pid", name: "Ataxia-telangiectasia", note: "ATM defect (autosomal recessive) → DNA double-strand breaks go unrepaired: cerebellar ataxia, telangiectasias, IgA deficiency with sinopulmonary infections; ↑ AFP; ↑ lymphoma and leukemia.",
      lines: [["avoid", "Radiation", "**Limit x-ray exposure** — cells are hypersensitive to ionizing radiation"]],
      src: "FA · B&B" },
    { id: "cgd", g: "pid", name: "Chronic granulomatous disease", note: "NADPH oxidase defect (X-linked form most common) → no respiratory burst: recurrent infections and granulomas with catalase ⊕ organisms — S aureus, Burkholderia cepacia, Pseudomonas, Serratia, Nocardia, Aspergillus. Abnormal dihydrorhodamine test; NBT test stays colorless.",
      lines: [
        ["first", "Treat", "**{{interferons|Interferon-γ}}** (FA)"],
        ["chronic", "Prophylaxis", "TMP-SMX + itraconazole !out"]
      ], src: "FA · B&B" },
    { id: "asplenia", g: "pid", name: "Asplenia & splenic dysfunction", note: "Splenectomy or sickle cell autosplenectomy: ↓ IgM and complement (C3b) opsonization → encapsulated organisms (S pneumoniae — sepsis; H influenzae b, N meningitidis), also malaria and babesia. Howell-Jolly bodies, target cells, thrombocytosis, lymphocytosis.",
      lines: [["chronic", "Prevent", "**Vaccinate** against encapsulated organisms — **pneumococcus, Hib, meningococcus** — including patients about to have a splenectomy"]],
      src: "FA · B&B" },

    /* Complement */
    { id: "hae", g: "comp", name: "Hereditary angioedema", note: "C1 esterase inhibitor deficiency → unregulated kallikrein → ↑ **bradykinin**: recurrent swelling of skin, GI tract and upper airway, without urticaria, from childhood; airway swelling can be fatal. ↓ C4 (consumed).",
      lines: [
        ["first", "Treat", "**{{c1inh|C1 inhibitor concentrate}}** (B&B)"],
        ["next", "Also", "{{danazol}} (FA)"],
        ["avoid", "ACE inhibitors", "**Never** — they raise bradykinin further ({{acei}})"]
      ], src: "FA · B&B" },
    { id: "compdef", g: "comp", name: "Complement protein deficiencies", note: "Early (C1–C4): ↑ SLE (poor immune-complex clearance) and pyogenic sinus and respiratory infections. C3: severe infections with encapsulated bacteria from infancy, immune-complex glomerulonephritis. Terminal (C5–C9): recurrent **Neisseria** bacteremia and meningitis.",
      lines: [
        ["chronic", "C5–C9 deficiency", "Meningococcal vaccination !out"],
        ["note", "Same risk on drugs", "{{eculizumab}} (anti-C5) creates the same Neisseria susceptibility"]
      ], src: "FA · B&B" },

    /* Allergy & hypersensitivity */
    { id: "anaphylaxis", parent:"allergy", rel:"comp", also:["auto"], alsoG:{auto:"ans"}, g: "hyper", name: "Anaphylaxis", note: "Systemic type I reaction (foods, drugs, insect stings; IgA-deficient patients given blood): itching, diffuse hives, bronchospasm, laryngeal edema (hoarseness), vomiting, cramps, diarrhea, hypotension and shock. Tryptase marks mast cell activation.",
      lines: [
        ["acute", "Treat", "**{{pressors|Epinephrine}}** (B&B)"],
        ["next", "Adjuncts", "{{h1|Antihistamines}}, {{ics|glucocorticoids}} !out"]
      ], src: "FA · B&B" },
    { id: "allergy", g: "hyper", name: "IgE-mediated allergy (type I)", note: "Th2 cells (IL-4) drive class switching to IgE, which sits on mast cells: urticaria, rhinitis, wheezing, conjunctivitis, diarrhea; atopy runs in families. Test with skin prick or intradermal injection (wheal) or allergen-specific serum IgE.",
      lines: [
        ["first", "Symptoms", "**{{h1|H1 antihistamines}}**; {{cromolyn}} (mast cell stabilizer)"],
        ["acute", "Systemic reaction", "**{{pressors|Epinephrine}}** — [[anaphylaxis]]"],
        ["chronic", "Desensitization", "Gradually rising allergen doses → the response shifts from **IgE to blocking IgG** (B&B)"],
        ["next", "Allergic asthma, ↑ IgE", "{{asthmabio|Omalizumab}} (anti-IgE)"]
      ], src: "FA · B&B" },
    { id: "dress", g: "hyper", name: "DRESS (drug reaction with eosinophilia & systemic symptoms)", note: "T cell–mediated (type IV) drug reaction, also called drug-induced hypersensitivity syndrome: rash, eosinophilia, internal organ involvement. {{phenytoin|Phenytoin}}, {{carbamazepine|carbamazepine}}, minocycline, sulfa drugs, allopurinol, vancomycin.",
      lines: [
        ["acute", "Treat", "**Stop the culprit drug** !out"],
        ["next", "Severe", "Systemic {{ics|glucocorticoids}} !out"]
      ], tip: "**DRESSes partially cover my skin and viscera** (FA)", src: "FA" },
    { id: "serumsick", g: "hyper", name: "Serum sickness & Arthus reaction", note: "Type III: antibodies to a foreign protein form immune complexes 1–2 weeks later → fever, urticaria or palpable purpura, arthralgias, lymphadenopathy, proteinuria, ↓ C3/C4. Antitoxins (rabies, tetanus), monoclonal antibodies (rituximab, infliximab), penicillin, hepatitis B. Arthus: a local reaction to an intradermal antigen (vaccine booster, insulin) in a sensitized person.",
      lines: [
        ["first", "Treat", "**Stop the offending agent** — usually self-limited !out"],
        ["next", "Symptoms", "{{h1|Antihistamines}}, {{nsaids|NSAIDs}}; {{ics|glucocorticoids}} if severe !out"]
      ], src: "FA · B&B" },

    /* Transplantation */
    { id: "txmaint", g: "tx", name: "Organ transplant — preventing rejection", note: "Immunosuppressants block lymphocyte activation and proliferation and mainly prevent **acute** rejection by suppressing cellular immunity. Long-term use ↑ infection and malignancy.",
      lines: [
        ["chronic", "Combine", "Drugs are **combined** — more efficacy, less toxicity (FA)"],
        ["chronic", "Calcineurin inhibitor", "**{{calcineurin|Tacrolimus}}** — solid organ transplant (FA); cyclosporine (B&B)"],
        ["next", "Kidney", "**{{sirolimus}}** — synergistic with cyclosporine, not nephrotoxic; **{{tcellab|basiliximab}}** (anti-IL-2 receptor)"],
        ["next", "Others", "{{thiopurines|Azathioprine}} (B&B); {{mycophenolate}}; {{ics|glucocorticoids}}"],
        ["avoid", "Interactions", "Calcineurin inhibitors are **P450**-metabolized; diltiazem ↑ cyclosporine levels (B&B)"],
        ["note", "Infection", "Mycophenolate → invasive **CMV** (FA)"]
      ], tip: "**Sir Basil's kidney transplant** — sirolimus and basiliximab (FA)", src: "FA · B&B" },
    { id: "rejection", parent:"txmaint", rel:"comp", g: "tx", name: "Transplant rejection", note: "Hyperacute (minutes): preformed ABO/HLA antibodies (type II) → graft thrombosis. Acute (weeks–months): T cells against donor MHC (type IV) ± new antibodies (C4d). Chronic (months–years): arteriosclerosis and fibrosis — chronic allograft nephropathy, bronchiolitis obliterans, accelerated coronary disease, vanishing bile duct syndrome.",
      lines: [
        ["chronic", "Prevent hyperacute", "**Cross-matching** before transplant (B&B)"],
        ["definitive", "Hyperacute", "Untreatable — **the graft must be removed**"],
        ["acute", "Acute", "**Reversible** — prevent or reverse with immunosuppressants"],
        ["note", "Chronic", "Cellular + humoral; complex and incompletely understood (B&B)"]
      ], src: "FA · B&B" },
    { id: "gvhd", parent:"txmaint", rel:"comp", g: "tx", name: "Graft-versus-host disease", note: "Immunocompetent donor T cells attack the immunocompromised host (type IV): maculopapular rash, jaundice, diarrhea, hepatosplenomegaly. Mostly after bone marrow and liver transplants (lymphocyte-rich); HLA mismatch ↑ risk.",
      lines: [
        ["chronic", "Prevent", "Close **HLA matching** (HLA-A, -B, -DR, plus -C for marrow); **irradiate blood products** for immunocompromised patients"],
        ["first", "Treat", "Systemic {{ics|glucocorticoids}} !out"],
        ["note", "Upside", "**Graft-versus-tumor** effect after marrow transplant for leukemia"]
      ], src: "FA · B&B" }
  ],

  /* ───────────────────────── FLASHCARDS ─────────────────────────
     [id, "f" fact | "c" concept, "p" pharm | "t" treatment, question, answer, link] */
  flash: [
    ["im1", "f", "p", "Cyclosporine — binds what, blocks what?", "Binds **cyclophilin** → inhibits **calcineurin** → no **IL-2** transcription", "d-calcineurin"],
    ["im2", "f", "p", "Tacrolimus — binding protein?", "**FKBP** (FK506-binding protein) → calcineurin inhibition", "d-calcineurin"],
    ["im3", "f", "p", "Calcineurin inhibitors — main dose-limiting toxicity?", "**Nephrotoxicity**", "d-calcineurin"],
    ["im4", "f", "p", "Adverse effects of cyclosporine but not tacrolimus?", "**Gingival hyperplasia** and **hirsutism**", "d-calcineurin"],
    ["im5", "f", "p", "Tacrolimus or cyclosporine — more diabetes and neurotoxicity?", "**Tacrolimus**", "d-calcineurin"],
    ["im6", "c", "p", "Why is diltiazem paired with cyclosporine?", "Treats its **hypertension** and **raises its levels** (P450) → lower dose", "d-calcineurin"],
    ["im7", "f", "p", "Sirolimus — mechanism?", "Binds **FKBP** but inhibits **mTOR** → blocks the response to **IL-2**", "d-sirolimus"],
    ["im8", "f", "p", "Sirolimus adverse effects?", "**Pancytopenia** (“pansirtopenia”), **insulin resistance**, **hyperlipidemia** — **not nephrotoxic**", "d-sirolimus"],
    ["im9", "f", "p", "Sirolimus uses?", "**Kidney transplant** prophylaxis; **drug-eluting stents**", "d-sirolimus"],
    ["im10", "f", "p", "Basiliximab — target and adverse effects?", "**IL-2 receptor**; edema, hypertension, tremor", "d-tcellab"],
    ["im11", "f", "p", "Muromonab-CD3 (OKT3) — key adverse effect?", "**Cytokine release syndrome** after the first doses", "d-tcellab"],
    ["im12", "f", "p", "Mycophenolate — target enzyme?", "**IMP dehydrogenase** → ↓ purine synthesis in lymphocytes", "d-mycophenolate"],
    ["im13", "f", "p", "Mycophenolate — infection association?", "**Invasive CMV**", "d-mycophenolate"],
    ["im14", "f", "p", "Azathioprine — active metabolite and dangerous interaction?", "**6-MP**; **allopurinol/febuxostat** (block its breakdown by xanthine oxidase)", "d-thiopurines"],
    ["im15", "c", "p", "Glucocorticoids — main immunosuppressive mechanism?", "Inhibit **NF-κB** → ↓ transcription of many cytokines; induce T-cell apoptosis", "d-ics"],
    ["im16", "c", "p", "Why do glucocorticoids raise the WBC count?", "**Demargination** of neutrophils — an artificial leukocytosis", "d-ics"],
    ["im17", "f", "p", "Risk of stopping chronic glucocorticoids abruptly?", "**Adrenal insufficiency / crisis** — taper instead", "d-ics"],
    ["im18", "f", "p", "Etanercept — what is it?", "**TNF receptor–IgG1 Fc fusion protein** — a decoy receptor (“intercepts TNF”)", "d-tnfi"],
    ["im19", "f", "p", "Infliximab and adalimumab — what are they?", "**Monoclonal antibodies** against TNF-α (infliximab is chimeric)", "d-tnfi"],
    ["im20", "c", "p", "TNF-α inhibitors — why screen for TB first?", "TNF builds and **maintains granulomas** → latent TB reactivates", "d-tnfi"],
    ["im21", "f", "p", "TNF-α inhibitors in IBD — which ones?", "The **antibodies** — infliximab, adalimumab", "d-tnfi"],
    ["im22", "f", "p", "IFN-γ — classic use?", "**Chronic granulomatous disease**", "d-interferons"],
    ["im23", "f", "p", "IFN-β — use?", "**Multiple sclerosis**", "d-interferons"],
    ["im24", "f", "p", "IFN-α — uses?", "Chronic **hepatitis B** (and C), **renal cell carcinoma**, **melanoma**, Kaposi sarcoma, hairy cell leukemia, condyloma", "d-interferons"],
    ["im25", "f", "p", "Interferon adverse effects?", "**Flu-like** symptoms, **depression**, neutropenia, myopathy, autoimmunity", "d-interferons"],
    ["im26", "f", "p", "Aldesleukin — what, and for which cancers?", "Recombinant **IL-2**; **renal cell carcinoma**, **metastatic melanoma**", "d-aldesleukin"],
    ["im27", "f", "p", "Filgrastim vs sargramostim?", "Filgrastim = **G-CSF**; sargramostim = **GM-CSF** — neutropenia recovery", "d-csf"],
    ["im28", "f", "p", "Romiplostim and eltrombopag — use?", "**Immune thrombocytopenia** (TPO receptor agonists)", "d-tpo"],
    ["im29", "f", "p", "Checkpoint inhibitor targets?", "**PD-1** (pembrolizumab, nivolumab), **PD-L1** (atezolizumab), **CTLA-4** (ipilimumab)", "d-checkpoint"],
    ["im30", "f", "p", "Checkpoint inhibitors — typical adverse effects?", "**Autoimmunity** — dermatitis, colitis, hepatitis, pneumonitis, endocrinopathies", "d-checkpoint"],
    ["im31", "c", "p", "How does IVIG raise platelets in ITP?", "Blocks **macrophage Fc receptors** → less destruction (fast but brief)", "d-ivig"],
    ["im32", "f", "p", "IVIG uses?", "**XLA** and other antibody deficiencies, **Kawasaki**, **ITP**; hyperimmune globulin for rabies, tetanus, hepatitis B", "d-ivig"],
    ["im33", "f", "p", "Passive immunity — how long does it last?", "Short — antibody half-life **~3 weeks**, no memory", "c-passact"],
    ["im34", "f", "p", "C1 esterase inhibitor concentrate — use?", "**Hereditary angioedema**", "d-c1inh"],
    ["im35", "f", "p", "Eculizumab — target and infection risk?", "**C5**; **Neisseria** (meningococcal) infections", "d-eculizumab"],
    ["im36", "f", "p", "Omalizumab — mechanism?", "Binds free **IgE** → blocks its binding to FcεRI on mast cells and basophils", "d-asthmabio"],
    ["im37", "f", "p", "Cromolyn — mechanism?", "Prevents **mast cell degranulation**", "d-cromolyn"],
    ["im38", "f", "p", "1st- vs 2nd-generation antihistamines?", "1st (diphenhydramine): **sedating**, antimuscarinic; 2nd (loratadine, fexofenadine, cetirizine): little CNS entry", "d-h1"],
    ["im39", "f", "p", "Antibody names: -ximab, -zumab, -umab?", "**Chimeric**, **humanized**, **human**", "c-mabnames"],
    ["im40", "f", "p", "-leukin vs -kinra?", "**-leukin**: IL-2 agonist (aldesleukin); **-kinra**: IL receptor antagonist (anakinra)", "c-mabnames"],
    ["im41", "f", "p", "Live attenuated vaccines?", "Adenovirus, oral typhoid, Sabin polio, varicella, smallpox, BCG, yellow fever, intranasal flu, **MMR**, rotavirus", "l-livevax"],
    ["im42", "f", "p", "Who shouldn't get live vaccines?", "**Pregnant** and **immunodeficient** patients (MMR, varicella OK in HIV with CD4⁺ ≥ 200)", "l-livevax"],
    ["im43", "f", "p", "Killed vaccines?", "**A TRIP could Kill you**: hepatitis A, typhoid (Vi, IM), rabies, IM influenza, Salk polio", "l-killedvax"],
    ["im44", "c", "p", "Why conjugate a polysaccharide vaccine to a protein?", "The protein recruits **T-cell help** → class switching and **memory** (Hib, pneumococcus, meningococcus)", "c-vaccines"],
    ["im45", "f", "p", "Toxoid vaccines?", "**Tetanus**, **diphtheria** — boosters needed", "c-vaccines"],
    ["im46", "f", "p", "Drugs that cause DRESS?", "Phenytoin, carbamazepine, **minocycline**, **sulfa drugs**, **allopurinol**, vancomycin", "l-dress"],
    ["im47", "f", "p", "Triggers of serum sickness?", "**Antitoxins** (rabies, tetanus), **monoclonal antibodies**, **penicillin**", "l-type3drugs"],
    ["im48", "f", "t", "X-linked agammaglobulinemia — treatment and vaccine rule?", "**IVIG**; **no live vaccines**", "x-xla"],
    ["im49", "c", "t", "Selective IgA deficiency — transfusion danger?", "**Anaphylaxis** from anti-IgA antibodies → give blood products **without IgA**", "x-igad"],
    ["im50", "f", "t", "Selective IgA deficiency — lab pitfalls?", "False-**negative** IgA-based celiac tests; false-**positive** pregnancy tests", "x-igad"],
    ["im51", "f", "t", "CVID vs XLA?", "CVID: **normal B-cell count**, later onset, both sexes; XLA: **no B cells**, boys from 6 months", "x-cvid"],
    ["im52", "f", "t", "DiGeorge — treatment of the immune defect?", "**Thymic transplantation** or hematopoietic cell transplantation", "x-digeorge"],
    ["im53", "f", "t", "SCID — definitive treatment?", "**Bone marrow (stem cell) transplant**", "x-scid"],
    ["im54", "f", "t", "SCID — newborn screening test?", "↓ **TRECs** (T-cell receptor excision circles)", "x-scid"],
    ["im55", "c", "t", "Why irradiate blood for a SCID patient?", "Kills donor T cells → prevents **GVHD**", "x-scid"],
    ["im56", "f", "t", "Wiskott-Aldrich — triad and cure?", "**Thrombocytopenia, eczema, recurrent infections**; **bone marrow transplant**", "x-wiskott"],
    ["im57", "f", "t", "Ataxia-telangiectasia — what to avoid?", "**Ionizing radiation** — limit x-rays", "x-at"],
    ["im58", "f", "t", "Chronic granulomatous disease — cytokine therapy?", "**Interferon-γ**", "x-cgd"],
    ["im59", "f", "t", "CGD — organisms?", "**Catalase ⊕**: S aureus, Burkholderia cepacia, Pseudomonas, Serratia, Nocardia, Aspergillus", "x-cgd"],
    ["im60", "f", "t", "Asplenia — vaccines?", "**Pneumococcus**, **Hib**, **meningococcus**", "x-asplenia"],
    ["im61", "f", "t", "Hyper-IgM syndrome — usual defect?", "**CD40L** on T helper cells → no class switching", "x-hyperigm"],
    ["im62", "f", "t", "Hereditary angioedema — treatment, and which drug to avoid?", "**C1 inhibitor concentrate**, danazol; **never ACE inhibitors**", "x-hae"],
    ["im63", "f", "t", "Hereditary angioedema — mediator and key lab?", "**Bradykinin**; **↓ C4**", "x-hae"],
    ["im64", "f", "t", "Terminal complement (C5–C9) deficiency — infections?", "Recurrent **Neisseria** bacteremia and meningitis", "x-compdef"],
    ["im65", "f", "t", "Early complement (C1–C4) deficiency — disease association?", "**SLE**", "x-compdef"],
    ["im66", "f", "t", "Anaphylaxis — treatment?", "**Epinephrine**", "x-anaphylaxis"],
    ["im67", "f", "t", "Marker of mast cell activation?", "**Tryptase**", "x-anaphylaxis"],
    ["im68", "c", "t", "How does allergen desensitization work?", "Rising allergen doses shift the response from **IgE to blocking IgG**", "x-allergy"],
    ["im69", "f", "t", "Serum sickness — timing and complement levels?", "**1–2 weeks** after exposure; **↓ C3/C4**", "x-serumsick"],
    ["im70", "f", "t", "Arthus reaction?", "A **local** type III reaction to intradermal antigen in a sensitized person (eg, vaccine booster)", "x-serumsick"],
    ["im71", "f", "t", "Type IV hypersensitivity — the 4 T's?", "**T cells**, **Transplant rejection**, **TB skin test**, **Touching** (contact dermatitis)", "c-hsr"],
    ["im72", "f", "t", "Type II drug reactions?", "**Penicillin**, **methyldopa**, cephalosporins → Coombs ⊕ hemolysis", "c-hsr"],
    ["im73", "f", "t", "Hyperacute rejection — mechanism and management?", "**Preformed antibodies** (type II); remove the graft; prevent by **cross-matching**", "x-rejection"],
    ["im74", "f", "t", "Acute rejection — mechanism and treatment?", "**T cells** vs donor MHC (type IV); **reversible** with immunosuppression", "x-rejection"],
    ["im75", "f", "t", "Chronic rejection — lung? liver?", "**Bronchiolitis obliterans**; **vanishing bile duct syndrome**", "x-rejection"],
    ["im76", "f", "t", "GVHD — classic triad?", "**Rash**, **jaundice**, **diarrhea** (+ hepatosplenomegaly)", "x-gvhd"],
    ["im77", "f", "t", "GVHD prevention in immunocompromised transfusion recipients?", "**Irradiate** blood products", "x-gvhd"],
    ["im78", "f", "t", "“Sir Basil's kidney transplant”?", "**Sirolimus** and **basiliximab**", "x-txmaint"],
    ["im79", "c", "t", "Why combine immunosuppressants after transplant?", "More efficacy with **less toxicity** from each drug", "x-txmaint"],
    ["im80", "f", "t", "Transfusion reaction in an IgA-deficient patient?", "**Anaphylaxis** — anti-IgA vs donor IgA", "x-txreact"],
    ["im81", "f", "t", "Febrile nonhemolytic transfusion reaction — prevention?", "**Leukoreduction** of blood products", "x-txreact"],
    ["im82", "f", "t", "DRESS — mechanism?", "**T cell–mediated** (type IV); also called drug-induced hypersensitivity syndrome", "x-dress"],
    ["im83", "f", "t", "Urticaria — treatment?", "**Antihistamines** ± steroids; epinephrine if anaphylaxis", "x-urticaria"]
  ]
};
