/* Reproductive system — Step 1 Pharm app data
   Sources: First Aid 2024 (FA) reproductive embryology/pathology/pharmacology (+ FA GI misoprostol, FA drug reactions,
   FA antimicrobials in pregnancy, FA electrolytes, FA neuro cerebral palsy), Boards & Beyond Reproductive slides plus the
   reproductive-hormone section of the Endocrine deck (B&B), Pathoma ch. 13, 14, 16.
   Shared from other systems: PDE-5 inhibitors (Respiratory), oxytocin, gestational DM, CAH (Endocrine),
   magnesium, K⁺-sparing diuretics, hypertension in pregnancy (Cardiovascular), NRDS (Respiratory).
   Markup: **bold**, {{cardId|label}}, [[diseaseId|label]], trailing " !out" = outside source. */
var SYS = window.SYS = window.SYS || {};
SYS.repro = {
  id: "repro",

  /* ───────────────────────── PHARMACOLOGY: DRUG CARDS ───────────────────────── */
  groups: [
    { id: "gnrh", name: "GnRH drugs", order: ["gnrh", "degarelix"] },
    { id: "estro", name: "Estrogens, SERMs & aromatase inhibitors", order: ["estrogens", "clomiphene", "tamoxifen", "raloxifene", "aromatase"] },
    { id: "prog", name: "Contraception, progestins & antiprogestins", order: ["contraception", "progestins", "antiprogestins"] },
    { id: "andro", name: "Androgens & antiandrogens", order: ["testosterone", "danazol", "finasteride", "flutamide", "abiraterone", "ksparing"] },
    { id: "preg", name: "Labor & delivery drugs", order: ["oxytocin", "misoprostol", "tocolytics", "magnesium", "antid"] },
    { id: "uro", name: "Prostate, erection & hair-loss drugs", order: ["tamsulosin", "pde5", "minoxidil"] }
  ],

  cards: [
    /* ── GnRH drugs ── */
    {
      id: "gnrh", g: "gnrh", title: "GnRH agonists", alias: ["GnRH analogs"],
      members: [["GnRH analogs", "Leuprolide, goserelin, nafarelin, histrelin"]],
      moa: [
        "**Pulsatile** dosing → act like GnRH → ↑ LH/FSH",
        "**Continuous** dosing → brief agonist effect (**tumor flare**), then pituitary GnRH receptors **downregulate** → ↓ LH/FSH → ↓ estrogen (females), ↓ testosterone (males)",
        "Synthetic GnRH that resists breakdown (D-amino acid substitution) → occupies receptors longer (B&B)"
      ],
      use: [
        "Continuous: **prostate cancer**, **uterine fibroids**, **endometriosis**, **central precocious puberty**",
        "Pulsatile: **infertility** — an infusion pump mimics normal pulses to trigger an LH surge (rarely done — B&B)"
      ],
      ae: [
        "**Hypogonadism** — ↓ libido, erectile dysfunction; low estradiol mimics **menopause** (B&B)",
        "Nausea, vomiting",
        "Osteoporosis, gynecomastia (FA drug reactions)"
      ],
      drugs: ["Prostate cancer: an androgen receptor blocker ({{flutamide|flutamide}}) is often added at the start to blunt the flare !out"],
      tips: ["**Leu**prolide can be used in **lieu** of GnRH (FA)", "**P**ulsatile for **p**regnancy, **c**ontinuous for **c**ancer (FA)"],
      src: "FA · B&B"
    },
    {
      id: "degarelix", g: "gnrh", title: "Degarelix (GnRH antagonist)",
      members: [["GnRH receptor antagonist", "Degarelix"]],
      moa: ["Blocks pituitary GnRH receptors → ↓ LH/FSH → ↓ testosterone", "**No start-up flare** — unlike GnRH agonists"],
      use: ["**Prostate cancer**"],
      ae: ["**Hot flashes**", "**Liver toxicity**", "Gynecomastia (FA drug reactions)"],
      src: "FA"
    },

    /* ── Estrogens, SERMs & aromatase inhibitors ── */
    {
      id: "estrogens", g: "estro", title: "Estrogens", alias: ["Hormone replacement therapy"],
      members: [["Synthetic estrogen", "Ethinyl estradiol"], ["Menopausal HRT (B&B)", "Estradiol — oral or transdermal"]],
      moa: ["Bind **estrogen receptors**"],
      use: [
        "**Hypogonadism** or **ovarian failure** (eg, Swyer syndrome — B&B)",
        "**Contraception** — combined with a progestin ({{contraception|combined OCPs}})",
        "**Hormone replacement therapy** after menopause — relieves hot flashes, improves bone density (B&B)"
      ],
      ae: [
        "↑ **Endometrial cancer** when given without a progestin → add a progestin if the uterus is intact",
        "Bleeding in postmenopausal patients",
        "**Hepatic adenoma**",
        "Breast tenderness",
        "↑ **Thrombi** — estrogen ↑ clotting factors → mostly DVT/PE, rarely stroke or MI (B&B)",
        "HRT: ↑ breast cancer; ↑ DVT, stroke, MI (B&B)"
      ],
      avoid: [
        "**Age > 35 and smoking** — ↑ cardiovascular events",
        "↑ Cardiovascular risk: history of **VTE**, CAD, stroke",
        "**Migraine**, especially with aura",
        "**Breast cancer**",
        "**Liver disease**"
      ],
      src: "FA · B&B"
    },
    {
      id: "clomiphene", g: "estro", title: "Clomiphene (SERM)",
      members: [["Selective estrogen receptor modulator", "Clomiphene"]],
      moa: ["Estrogen receptor **antagonist at the hypothalamus** → blocks normal negative feedback → ↑ LH and FSH from the pituitary → **ovulation**"],
      use: ["**Infertility due to anovulation** (eg, **PCOS**) (FA)", "In PCOS, {{aromatase|letrozole}} is now preferred !out"],
      ae: ["**Hot flashes**", "**Ovarian enlargement**", "**Multiple simultaneous pregnancies**", "**Visual disturbances**"],
      src: "FA"
    },
    {
      id: "tamoxifen", g: "estro", title: "Tamoxifen (SERM)", also: ["heme"], alsoG: { heme: "hormonal" },
      members: [["Selective estrogen receptor modulator", "Tamoxifen"]],
      moa: ["**Antagonist at the breast**", "**Partial agonist at the uterus and bone**"],
      use: [
        "**ER/PR⊕ breast cancer** — treatment and prevention of recurrence",
        "**LCIS** — chemoprevention, with close follow-up (B&B · Pathoma)",
        "Prevents **gynecomastia** in patients on prostate cancer therapy"
      ],
      ae: [
        "**Hot flashes**",
        "↑ **Thromboembolic events**, especially with smoking",
        "**Endometrial cancer** — the uterine agonist effect also causes endometrial hyperplasia and **polyps** (up to 36% — B&B)"
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "raloxifene", g: "estro", title: "Raloxifene (SERM)", also: ["heme", "msk"], alsoG: { heme: "hormonal", msk: "bone" },
      members: [["Selective estrogen receptor modulator", "Raloxifene"]],
      moa: ["**Antagonist at the breast and uterus**", "**Agonist at bone**"],
      use: ["**Osteoporosis** — its primary use", "Breast cancer prevention (B&B)"],
      ae: ["Hot flashes", "↑ Thromboembolic events, especially with smoking", "**No ↑ endometrial cancer** (vs tamoxifen)"],
      tips: ["No endometrial cancer risk, so you can “**relax**” — **ral**oxifene (FA)"],
      src: "FA"
    },
    {
      id: "aromatase", g: "estro", title: "Aromatase inhibitors", also: ["heme"], alsoG: { heme: "hormonal" },
      members: [["Drugs", "Anastrozole, letrozole, exemestane"]],
      moa: ["Inhibit **aromatase** → ↓ peripheral conversion of androgens to estrogen"],
      use: ["**ER⊕ breast cancer in postmenopausal females**", "Ovulation induction in PCOS — letrozole is now first line !out"],
      ae: ["**Osteoporosis** → ↑ fracture risk (FA drug reactions · B&B)"],
      drugs: ["Why postmenopausal: after menopause, estrogen (estrone) comes mainly from aromatase in fat converting androstenedione (FA · B&B)"],
      src: "FA · B&B"
    },

    /* ── Contraception, progestins & antiprogestins ── */
    {
      id: "contraception", g: "prog", title: "Contraceptives", alias: ["Combined oral contraceptives", "Oral contraceptives", "OCPs"],
      members: [["Combined (estrogen + progestin)", "Pill (OCP), transdermal patch, vaginal ring"], ["Progestin only", "Mini pill, depot medroxyprogesterone, implant, progestin IUD"], ["Hormone free", "Copper IUD"]],
      moa: [
        "Hormonal: ↓ GnRH → ↓ LH/FSH → no estrogen surge → **no LH surge** → no ovulation (B&B: the progestin suppresses LH, the estrogen suppresses FSH)",
        "Progestins also **thicken cervical mucus** (↓ sperm entry) and **thin the endometrium** (less suitable for implantation)",
        "**Copper IUD**: local inflammation **toxic to sperm and ova** → prevents fertilization and implantation"
      ],
      use: [
        "Contraception — depot medroxyprogesterone is injected every 3 months (B&B)",
        "Combined OCPs also treat **PCOS** (↓ LH, ↑ SHBG → ↓ androgens; prevent endometrial hyperplasia), **endometriosis** (1st line — B&B), **primary dysmenorrhea**"
      ],
      ae: [
        "Combined: **breakthrough bleeding** (most common), mild **hypertension**, **VTE** — DVT/PE, rarely stroke or MI (B&B)",
        "Progestin-only pill: irregular bleeding or spotting; must be taken at the same time daily (± 3 h) — but no estrogen risks (B&B)",
        "Cancer (B&B — conflicting data): may ↓ endometrial and ovarian cancer; may ↑ breast, cervical, liver cancer",
        "IUDs: ↑ **abnormal uterine bleeding**"
      ],
      avoid: [
        "Combined: **smokers > 35 years**, history of **DVT/PE** (B&B) — plus the other {{estrogens|estrogen}} contraindications",
        "IUD insertion: **active STI**"
      ],
      drugs: [
        "Combined pills cause less breakthrough bleeding than progestin-only pills — estrogen stabilizes the endometrium (B&B)",
        "Surgical: vasectomy (no sperm in the ejaculate), tubal ligation (sperm can't reach the ova) — **irreversible**"
      ],
      src: "FA · B&B"
    },
    {
      id: "progestins", g: "prog", title: "Progestins",
      members: [["Drugs", "Levonorgestrel, medroxyprogesterone, etonogestrel, norethindrone, megestrol"]],
      moa: ["Bind **progesterone receptors** → ↓ endometrial growth, ↑ vascularization; **thicken cervical mucus**"],
      use: [
        "**Contraception** — pill, IUD, implant, depot injection",
        "**Endometrial cancer**; low-risk **endometrial hyperplasia** (B&B)",
        "**Abnormal uterine bleeding**",
        "**Endometriosis** — the key component of OCPs (B&B)",
        "Added to estrogen HRT when the uterus is intact — prevents endometrial hyperplasia (FA · B&B)"
      ],
      ae: ["Depot medroxyprogesterone: **osteoporosis** (FA drug reactions)", "Progestin-only pill: irregular bleeding, spotting (B&B)"],
      drugs: ["**Progestin challenge** — bleeding after withdrawal means estrogen is present and the outflow tract is open: excludes anatomic defects (eg, Asherman syndrome) and anovulation without estrogen, pointing to anovulation with estrogen (classic: PCOS). No bleeding → low estrogen or an outflow problem (FA · B&B)"],
      src: "FA · B&B"
    },
    {
      id: "antiprogestins", g: "prog", title: "Antiprogestins",
      members: [["Progesterone receptor antagonists", "Mifepristone, ulipristal"]],
      moa: ["Competitive inhibitors of progestins at **progesterone receptors** → block progesterone's effects on the uterus, prevent implantation (B&B)"],
      use: [
        "**Mifepristone + {{misoprostol}}** → **termination of pregnancy** (medical abortion in > 90% — B&B)",
        "**Ulipristal** → **emergency contraception**"
      ],
      src: "FA · B&B"
    },

    /* ── Androgens & antiandrogens ── */
    {
      id: "testosterone", g: "andro", title: "Testosterone (androgens)", alias: ["Testosterone supplements", "Anabolic steroids"],
      members: [["Androgens", "Testosterone, methyltestosterone"]],
      moa: ["**Agonists at androgen receptors**"],
      use: ["**Hypogonadism**; development of **2° sex characteristics** — ↑ muscle mass, ↑ bone density (B&B)"],
      ae: [
        "**Virilization** in females",
        "**Testicular atrophy** in males — suppresses LH → ↓ intratesticular testosterone → ↓ **spermatogenesis** (B&B)",
        "**Premature closure of epiphyseal plates**",
        "↑ **LDL**, ↓ **HDL**",
        "↑ **Hematocrit** (erythrocytosis), acne, balding, worsening **BPH** (B&B)",
        "Thrombotic complications (FA drug reactions)",
        "Anabolic steroid misuse: also azoospermia and **gynecomastia** (↑ conversion to estradiol) (B&B)"
      ],
      src: "FA · B&B"
    },
    {
      id: "danazol", g: "andro", title: "Danazol",
      members: [["Synthetic androgen", "Danazol"]],
      moa: ["**Partial agonist at androgen receptors** (weak androgen and progestin activity — B&B)", "Inhibits the **LH surge** → anovulation; suppresses ovarian function (B&B)"],
      use: ["**Endometriosis** — rarely used because of side effects (B&B)", "**Hereditary angioedema**"],
      ae: [
        "Androgenic: **weight gain**, **edema**, **acne**, **hirsutism**, **masculinization** (deep voice, ↓ breast size — B&B)",
        "↓ **HDL**",
        "**Hepatotoxicity**",
        "**Idiopathic intracranial hypertension** (pseudotumor cerebri)",
        "Hot flashes — low estrogen (B&B)"
      ],
      src: "FA · B&B"
    },
    {
      id: "finasteride", g: "andro", title: "Finasteride (5α-reductase inhibitor)", also: ["msk"], alsoG: { msk: "skin" }, alias: ["5α-reductase inhibitors"],
      members: [["5α-reductase inhibitor", "Finasteride"]],
      moa: ["Inhibits **5α-reductase** → ↓ conversion of testosterone to **DHT**"],
      use: ["**BPH** — slow onset; takes months (B&B · Pathoma)", "**Male-pattern baldness**", "Hirsutism in **PCOS**"],
      ae: ["**Gynecomastia**", "**Sexual dysfunction**"],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "flutamide", g: "andro", title: "Flutamide, bicalutamide (androgen receptor blockers)", alias: ["Androgen receptor inhibitors"],
      members: [["Nonsteroidal androgen receptor blockers", "Flutamide, bicalutamide"]],
      moa: ["**Competitive inhibitors at the androgen receptor** → ↓ steroid binding"],
      use: ["**Prostate cancer** — advanced disease, with continuous GnRH agonists (Pathoma · B&B)", "Hirsutism in **PCOS** (flutamide)"],
      ae: ["**Gynecomastia**", "**Sexual dysfunction**"],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "abiraterone", g: "andro", title: "Abiraterone",
      members: [["Androgen synthesis inhibitor", "Abiraterone"]],
      moa: ["Inhibits **17α-hydroxylase/17,20-lyase** → ↓ steroid (androgen) synthesis"],
      use: ["**Prostate cancer**"],
      ae: ["**Hypertension**, **hypokalemia** — ↑ mineralocorticoids (the same picture as 17α-hydroxylase deficiency)"],
      drugs: ["**Ketoconazole** blocks the same enzyme — also used for prostate cancer; causes gynecomastia"],
      src: "FA"
    },

    /* ── Labor & delivery drugs ── */
    {
      id: "misoprostol", g: "preg", title: "Misoprostol", also:["gi"], alsoG:{gi:"acid"},
      members: [["PGE1 analog", "Misoprostol"]],
      moa: [
        "Synthetic **PGE1 analog**",
        "Uterus: induces **contractions**, **ripens the cervix** (FA · B&B)",
        "Stomach: ↑ gastric mucous barrier, ↓ acid production"
      ],
      use: [
        "**Termination of pregnancy** — with {{antiprogestins|mifepristone}}",
        "**Induction of labor** (off-label) — ripens the cervix",
        "Prevents **NSAID-induced peptic ulcers** (NSAIDs block PGE1 production)"
      ],
      ae: ["**Diarrhea**"],
      avoid: ["**Abortifacient** — as an ulcer drug, contraindicated in patients of childbearing potential"],
      src: "FA · B&B"
    },
    {
      id: "tocolytics", g: "preg", title: "Tocolytics",
      members: [["β2-agonist", "Terbutaline"], ["Ca²⁺ channel blocker", "Nifedipine"], ["NSAID", "Indomethacin"]],
      moa: [
        "**Relax the uterus** → ↓ contraction frequency",
        "Terbutaline: β2 → ↑ cAMP → uterine smooth muscle relaxation"
      ],
      use: ["**Preterm labor** — buys time to give **maternal glucocorticoids** (fetal lung maturity) or to **transfer** the patient to a center with obstetric care"],
      drugs: ["Each class has its own card: {{b2ag|β2-agonists}}, {{ccb|calcium channel blockers}}"],
      src: "FA · B&B"
    },

    /* ── Prostate, erection & hair-loss drugs ── */
    {
      id: "tamsulosin", g: "uro", title: "Tamsulosin (α1-blocker)", also:["auto"], alsoG:{auto:"sympatholytic"}, alias: ["α1-blockers"],
      members: [["α1A/D-selective blocker", "Tamsulosin"]],
      moa: ["α1-antagonist **selective for α1A/D receptors in the prostate** (vs vascular α1B) → ↓ smooth muscle tone → ↑ urine flow"],
      use: ["**BPH**"],
      ae: [
        "α1-blocker class: 1st-dose **orthostatic hypotension**, dizziness, headache — least with tamsulosin (uroselective — B&B)",
        "**Priapism** — α-blockers are a classic drug cause (B&B)"
      ],
      drugs: [
        "The one α1-blocker **not** used for hypertension",
        "**{{alpha1block|Terazosin}}** also treats BPH, but it blocks vascular α1B receptors too → lowers BP; tamsulosin is chosen for normotensive patients (Pathoma)"
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "minoxidil", g: "uro", title: "Minoxidil", also: ["cardio", "msk"], alsoG: { cardio: "antihtn", msk: "skin" },
      members: [["Direct arteriolar vasodilator", "Minoxidil"]],
      moa: ["**Direct arteriolar vasodilator**"],
      use: ["**Androgenetic alopecia** (pattern baldness)", "**Severe refractory hypertension**"],
      ae: ["Hypertrichosis; reflex tachycardia and fluid retention when taken for hypertension !out"],
      drugs: ["Applied topically for hair loss, taken orally for hypertension !out"],
      src: "FA"
    }
  ],

  /* ───────────────────────── PHARMACOLOGY: LISTS ───────────────────────── */
  lists: [
    { id: "teratodrugs", also:["micro","neuro","psych"], title: "Teratogenic drugs", items: [
        "ACE inhibitors (and ARBs — B&B) — fetal renal failure, oligohydramnios, hypocalvaria",
        "Alkylating agents — multiple anomalies (ear/facial abnormalities, absent digits)",
        "Aminoglycosides — ototoxicity",
        "Antiepileptics ({{valproate|valproate}}, {{carbamazepine|carbamazepine}}, {{phenytoin|phenytoin}}, {{barbiturates|phenobarbital}}) — neural tube defects, cardiac defects, cleft palate, skeletal anomalies; phenytoin → fetal hydantoin syndrome (B&B); give high-dose folate",
        "Diethylstilbestrol (DES) — vaginal clear cell adenocarcinoma, Müllerian anomalies",
        "Fluoroquinolones — cartilage damage",
        "Folate antagonists (trimethoprim, methotrexate) — neural tube defects",
        "Isotretinoin (and excess vitamin A — B&B) — craniofacial, CNS, cardiac, thymic defects; contraception mandatory",
        "{{lithium|Lithium}} — Ebstein anomaly",
        "Methimazole — aplasia cutis congenita (B&B: use PTU in the 1st trimester)",
        "Sulfonamides — kernicterus (B&B)",
        "Tetracyclines — discolored teeth, inhibited bone growth",
        "Thalidomide — limb defects (phocomelia)",
        "Warfarin — stippled epiphyses, nasal and limb hypoplasia, optic atrophy, cerebral hemorrhage → use heparin (doesn't cross the placenta)"],
      tip: "“Isoteratinoin,” “teethracyclines,” “thalimbdomide”; aminoglycosides: “A mean guy hit the baby in the ear” (FA)",
      note: "Weeks 0–2: all-or-none. Weeks 2–8 (organogenesis): structural defects — the most sensitive period. After week 8: growth and function are affected (FA · B&B).",
      src: "FA · B&B" },
    { id: "teratoother", title: "Other teratogens — substances & maternal conditions", items: [
        "Alcohol — fetal alcohol syndrome (smooth philtrum, thin vermilion border, small palpebral fissures, microcephaly, heart defects)",
        "Cocaine — vasoconstriction → preterm birth, low birth weight, growth restriction; placental abruption (B&B)",
        "Tobacco — preterm birth, low birth weight, growth restriction, SIDS, ADHD (nicotine vasoconstriction; CO → ↓ O₂ delivery)",
        "Iodine lack or excess — congenital hypothyroidism",
        "Maternal diabetes — caudal regression, heart defects (TGA, VSD), neural tube defects, macrosomia, neonatal hypoglycemia, polycythemia, RDS",
        "Maternal PKU — growth restriction, microcephaly, intellectual disability, heart defects",
        "Methylmercury — neurotoxicity (shark, swordfish, king mackerel, tilefish)",
        "X-rays — microcephaly, intellectual disability (lead shielding)"],
      src: "FA · B&B" },
    { id: "abxpreg", title: "Antimicrobials to avoid in pregnancy", also: ["micro"], items: [
        "Sulfonamides — kernicterus",
        "Aminoglycosides — ototoxicity",
        "Fluoroquinolones — cartilage damage",
        "Clarithromycin — embryotoxic",
        "Tetracyclines — discolored teeth, inhibited bone growth",
        "Ribavirin — teratogenic",
        "Griseofulvin — teratogenic",
        "Chloramphenicol — gray baby syndrome"],
      tip: "**SAFe Children Take Really Good Care** (FA)", src: "FA" },
    { id: "thrombotic", title: "Thrombotic complications", also: ["heme"], items: ["Combined oral contraceptives", "Hormone replacement therapy", "SERMs (tamoxifen, raloxifene) — especially with smoking", "Epoetin alfa", "Testosterone supplements"],
      note: "OCPs, HRT and SERMs: estrogen-mediated (estrogen ↑ clotting factors — B&B). Epoetin alfa and testosterone: ↑ blood viscosity and platelet accumulation.", src: "FA · B&B" },
    { id: "hotflash", title: "Hot flashes", items: ["SERMs — tamoxifen, clomiphene, raloxifene", "Degarelix", "Danazol — low-estrogen effect (B&B)", "Continuous GnRH agonists — low estrogen, a menopause-like state (B&B)"],
      note: "Hot flashes are also the most common symptom of menopause itself — HRT treats them.", src: "FA · B&B" },
    { id: "osteodrugs", title: "Drugs that cause osteoporosis", also:["msk","gi","neuro"], items: ["Glucocorticoids", "Depot medroxyprogesterone acetate", "GnRH agonists", "Aromatase inhibitors", "Anticonvulsants", "Heparin", "PPIs"],
      note: "Bone protectors on the reproductive side: raloxifene (agonist at bone) and estrogen HRT (B&B).", src: "FA · B&B" },
    { id: "priapismdrugs", title: "Ischemic priapism — causes", also: ["psych"], items: ["PDE-5 inhibitors (sildenafil)", "{{trazodone|Trazodone}}; also other antidepressants ({{ssri|SSRIs}}) and antipsychotics (B&B)", "{{alpha1block|α1-blockers}} — doxazosin, terazosin, prazosin, {{tamsulosin|tamsulosin}} (B&B)", "Sickle cell disease (not a drug)"],
      note: "Treat immediately: corporal aspiration, intracavernosal {{pressors|phenylephrine}}, surgical decompression.", src: "FA · B&B" }
  ],

  /* ───────────────────────── PHARMACOLOGY: COMPARE TABLES & DIAGRAMS ───────────────────────── */
  compares: [
    {
      id: "htnpregdg", tx: true, g: "preg", also: ["cardio"], alsoG: {cardio: "htn"}, type: "bars", title: "Hypertensive disorders of pregnancy", cap: "Treatment by severity (FA · B&B)",
      cols: [["Gestational HTN", "BP > 140/90 after 20 weeks"], ["Preeclampsia", "+ proteinuria or end-organ damage"], ["Eclampsia", "+ seizures"]],
      bars: [
        [1, "Antihypertensives — nifedipine, methyldopa, labetalol, hydralazine"],
        [2, "IV magnesium sulfate — prevents seizures (and treats them in eclampsia)"],
        [1, "Delivery: at 37–39 weeks → the definitive cure → immediate"]
      ],
      aside: ["HELLP", "Immediate delivery — can occur without hypertension or proteinuria"],
      note: "Preeclampsia prophylaxis: aspirin (FA). Avoid ACE inhibitors, ARBs and aliskiren throughout pregnancy.",
      src: "FA · B&B · Pathoma"
    },
    {
      id: "endosteps", tx: true, g: "gyn", type: "stairs", title: "Endometriosis: treatment ladder (B&B)", cap: "Treatment ladder (B&B)",
      steps: ["OCPs / progestins — 1st line (suppress the ovaries)", "Continuous GnRH agonist (leuprolide); danazol rarely", "Surgical removal — definitive"],
      base: [1, "Throughout", "NSAIDs for pain and inflammation"],
      src: "B&B"
    },
    {
      id: "serms", title: "SERMs at a glance",
      cols: ["", "Acts as", "Main use", "Endometrial cancer", "Other adverse effects"],
      rows: [
        ["{{clomiphene|Clomiphene}}", "Hypothalamus: antagonist → ↑ LH/FSH", "Ovulation induction (PCOS)", "—", "Hot flashes, ovarian enlargement, multiple pregnancies, visual disturbances"],
        ["{{tamoxifen|Tamoxifen}}", "Breast: antagonist · uterus, bone: partial agonist", "ER/PR⊕ breast cancer", "**↑ Risk**", "Hot flashes, VTE (especially with smoking)"],
        ["{{raloxifene|Raloxifene}}", "Breast, uterus: antagonist · bone: agonist", "Osteoporosis", "No ↑ risk (“relax”)", "Hot flashes, VTE (especially with smoking)"]
      ],
      src: "FA"
    },
    {
      id: "gnrhcmp", title: "GnRH agonists vs antagonist",
      cols: ["", "Effect on LH/FSH", "Flare?", "Used for", "Adverse effects"],
      rows: [
        ["{{gnrh|Leuprolide}}, pulsatile", "↑ — acts like GnRH", "—", "Infertility (LH surge)", "—"],
        ["{{gnrh|Leuprolide}}, continuous", "Brief ↑, then ↓ (receptor downregulation)", "**Yes** — tumor flare", "Prostate cancer, fibroids, endometriosis, central precocious puberty", "Hypogonadism, ↓ libido, ED, nausea, vomiting"],
        ["{{degarelix|Degarelix}}", "↓ at once (receptor antagonist)", "**No**", "Prostate cancer", "Hot flashes, liver toxicity"]
      ],
      tip: "**P**ulsatile for **p**regnancy, **c**ontinuous for **c**ancer (FA)",
      src: "FA · B&B"
    },
    {
      id: "contracmp", title: "Contraception methods",
      cols: ["", "How it works", "Notes"],
      rows: [
        ["Combined hormonal (pill, patch, ring)", "↓ GnRH → ↓ LH/FSH → no LH surge → no ovulation; progestin thickens mucus, thins endometrium", "Breakthrough bleeding, mild HTN, VTE; avoid in smokers > 35 and with prior DVT/PE (B&B)"],
        ["Progestin only (mini pill, depot, implant)", "Thick cervical mucus, thin endometrium; suppresses ovulation (B&B)", "Irregular bleeding; take the pill at the same time daily (B&B); depot every 3 months, ↓ bone density"],
        ["Progestin IUD", "Same as progestins", "↑ Abnormal uterine bleeding; not with an active STI"],
        ["Copper IUD (hormone free)", "Local inflammation toxic to sperm and ova", "↑ Abnormal uterine bleeding; not with an active STI"],
        ["Emergency", "{{antiprogestins|Ulipristal}} — progesterone receptor antagonist", "—"],
        ["Surgical (vasectomy, tubal ligation)", "No sperm in the ejaculate / sperm can't reach the ova", "Irreversible"]
      ],
      src: "FA · B&B"
    },
    {
      id: "antiandro", title: "Antiandrogens (FA table)",
      cols: ["", "Mechanism", "Clinical use", "Adverse effects"],
      rows: [
        ["{{abiraterone|Abiraterone}}", "17α-hydroxylase/17,20-lyase inhibitor (↓ steroid synthesis)", "Prostate cancer", "Hypertension, hypokalemia (↑ mineralocorticoids)"],
        ["{{finasteride|Finasteride}}", "5α-reductase inhibitor (↓ testosterone → DHT)", "BPH, male-pattern baldness", "Gynecomastia, sexual dysfunction"],
        ["{{flutamide|Flutamide, bicalutamide}}", "Competitive androgen receptor blockers", "Prostate cancer", "Gynecomastia, sexual dysfunction"],
        ["Ketoconazole", "17α-hydroxylase/17,20-lyase inhibitor", "Prostate cancer", "Gynecomastia"],
        ["{{ksparing|Spironolactone}}", "Androgen receptor blocker + 17α-hydroxylase/17,20-lyase inhibitor", "PCOS (hirsutism)", "Amenorrhea"]
      ],
      note: "Continuous GnRH agonists and degarelix lower androgens further upstream by suppressing LH.",
      src: "FA"
    },
    {
      id: "bphdrugs", title: "BPH drugs",
      cols: ["", "How it helps", "Watch for"],
      rows: [
        ["{{alpha1block|α1-blockers}} — {{tamsulosin|tamsulosin}}, terazosin", "Relax prostate smooth muscle → ↑ urine flow", "Orthostatic hypotension, dizziness (least with tamsulosin); priapism"],
        ["{{finasteride|Finasteride}}", "↓ DHT → shrinks the prostate — slow onset (months)", "Gynecomastia, sexual dysfunction"],
        ["{{pde5|Tadalafil}}", "Smooth muscle relaxation (↑ cGMP)", "Headache, flushing; never with nitrates"]
      ],
      note: "Surgery (TURP, ablation) when drugs fail. Testosterone therapy worsens BPH (B&B).",
      src: "FA · B&B · Pathoma"
    },
    {
      id: "hormonecancer", title: "Hormonal drugs for breast & prostate cancer", also: ["heme"],
      cols: ["Cancer", "Drug", "How it works"],
      rows: [
        ["Breast — ER/PR⊕", "{{tamoxifen|Tamoxifen}}", "Estrogen receptor antagonist at the breast"],
        ["Breast — ER⊕, postmenopausal", "{{aromatase|Anastrozole, letrozole, exemestane}}", "Block aromatase → ↓ peripheral estrogen"],
        ["Breast — HER2⊕", "{{trastuzumab|Trastuzumab}}", "Antibody against the HER2 receptor (B&B · Pathoma)"],
        ["Prostate", "{{gnrh|Leuprolide, goserelin}} (continuous)", "Flare, then ↓ LH/FSH → ↓ testosterone"],
        ["Prostate", "{{degarelix|Degarelix}}", "GnRH antagonist — no flare"],
        ["Prostate", "{{flutamide|Flutamide, bicalutamide}}", "Androgen receptor blockers"],
        ["Prostate", "{{abiraterone|Abiraterone}}, ketoconazole", "Block 17α-hydroxylase/17,20-lyase → ↓ androgen synthesis"]
      ],
      src: "FA · B&B · Pathoma"
    },
    {
      id: "uterusdrugs", title: "Drugs that act on the pregnant uterus",
      cols: ["", "Drug", "How", "Used for"],
      rows: [
        ["Contract", "{{oxytocin|Oxytocin}}", "Oxytocin receptors (↑ near term)", "Induction of labor; postpartum hemorrhage"],
        ["Contract", "{{misoprostol|Misoprostol}}", "PGE1 analog — contractions, cervical ripening", "Termination (with mifepristone); labor induction"],
        ["Block progesterone", "{{antiprogestins|Mifepristone}}", "Progesterone receptor antagonist", "Termination (with misoprostol)"],
        ["Relax (tocolytics)", "{{tocolytics|Terbutaline}}", "β2-agonist → ↑ cAMP", "Preterm labor"],
        ["Relax (tocolytics)", "{{tocolytics|Nifedipine}}", "Ca²⁺ channel blocker", "Preterm labor"],
        ["Relax (tocolytics)", "{{tocolytics|Indomethacin}}", "NSAID", "Preterm labor"],
        ["Seizures", "{{magnesium|Magnesium sulfate}}", "IV anticonvulsant of choice (B&B)", "Prevents seizures in preeclampsia; treats eclampsia"]
      ],
      src: "FA · B&B"
    },
    {
      id: "pregsub", tx: true, g: "preg", dx: ["htnpreg", "gdm"], title: "Pregnancy: drugs to avoid and what to use",
      cols: ["Problem", "Avoid", "Use instead"],
      rows: [
        ["Hypertension", "{{acei|ACEi}}, {{arb|ARBs}}, {{aliskiren|aliskiren}} — fetal renal failure, oligohydramnios", "Nifedipine, methyldopa, labetalol, hydralazine"],
        ["Anticoagulation", "Warfarin — bone/cartilage deformities, optic atrophy, cerebral hemorrhage", "**Heparin** — doesn't cross the placenta"],
        ["Hyperthyroidism", "Methimazole in the 1st trimester — aplasia cutis", "**{{thionamides|PTU}}** in the 1st trimester; methimazole in the 2nd and 3rd"],
        ["Gestational diabetes", "—", "Nutrition and exercise → **{{insulin|insulin}}**"],
        ["Epilepsy", "{{valproate|Valproate}} — the highest neural tube defect risk (B&B); all antiepileptics carry some", "Keep needed therapy + **high-dose folate**"],
        ["Infections", "Sulfonamides, aminoglycosides, fluoroquinolones, clarithromycin, tetracyclines, ribavirin, griseofulvin, chloramphenicol", "Penicillins and cephalosporins are generally safe !out"]
      ],
      src: "FA · B&B"
    }
  ],

  /* ───────────────────────── TREATMENT REFERENCE ───────────────────────── */
  txGroups: [
    { id: "preg", name: "Pregnancy, delivery & newborn", order: ["htnpreg", "preeclampsia", "eclampsia", "hellp", "gdm", "pretermlabor", "nrds", "hdn", "pph", "accreta", "previa", "ectopic", "abortion", "termination", "mole", "chorio", "endometritis", "nas"] },
    { id: "gyn", name: "Uterus, ovaries & menstruation", order:["endometriosis","adenomyosis","fibroids","endomca","hyperplasia","polyps","pcos","anovinfert","dysmenorrhea","menopause","adnexaltorsion","septate"] },
    { id: "sti", name: "STIs & genital infections", order: ["gonorrhea", "chlamydia", "syphilis", "chancroid", "hsv", "trich", "bv", "pid"] },
    { id: "breast", name: "Breast", order:["mastitis","periductal","breastca","lcis","brca","gynecomastia"] },
    { id: "male", name: "Prostate, penis & testes", order:["bph","prostateca","ed","peyronie","priapism","torsion","varicocele","testtumor","cryptorchidism"] },
    { id: "dsd", name: "Puberty, sex development & hypogonadism", order: ["precocious", "turner", "cais", "swyer", "cah", "malehypogonad"] }
  ],

  dx: [
    /* Pregnancy, delivery & newborn */
    { id: "preeclampsia", parent:"htnpreg", rel:"type", g: "preg", name: "Preeclampsia", diagram: "htnpregdg",
      note: "New hypertension after 20 weeks with proteinuria or end-organ dysfunction (abnormal placental spiral arteries → endothelial dysfunction). Onset before 20 weeks suggests a molar pregnancy.",
      lines: [
        ["first", "Blood pressure", "Antihypertensives — nifedipine, methyldopa, labetalol, hydralazine ([[htnpreg|safe in pregnancy]])"],
        ["first", "Seizure prevention", "**IV {{magnesium|magnesium sulfate}}**"],
        ["definitive", "Definitive", "**Delivery** — the disease resolves once the placenta is out (B&B · Pathoma)"],
        ["chronic", "Prevention", "**Aspirin** prophylaxis"],
        ["avoid", "Avoid", "{{acei|ACEi}}, {{arb|ARBs}} — teratogenic"]
      ], src: "FA · B&B · Pathoma" },
    { id: "eclampsia", parent:"preeclampsia", rel:"comp", also:["neuro"], alsoG:{neuro:"seiz"}, g: "preg", name: "Eclampsia", note: "Preeclampsia + seizures. Death from stroke, intracranial hemorrhage, ARDS.",
      lines: [
        ["acute", "Seizures", "**IV {{magnesium|magnesium sulfate}}** — the anticonvulsant of choice (B&B)"],
        ["acute", "Blood pressure", "Antihypertensives"],
        ["definitive", "Definitive", "**Immediate delivery**"]
      ], src: "FA · B&B · Pathoma" },
    { id: "hellp", parent:"preeclampsia", rel:"comp", g: "preg", name: "HELLP syndrome", note: "Hemolysis (schistocytes), Elevated Liver enzymes, Low Platelets — preeclampsia with thrombotic microangiopathy of the liver; can occur without hypertension or proteinuria. Risks: hepatic subcapsular hematoma (rupture), DIC.",
      lines: [["definitive", "Treat", "**Immediate delivery**"]],
      src: "FA · B&B · Pathoma" },
    { id: "pretermlabor", g: "preg", name: "Preterm labor", note: "Labor before 37 weeks (B&B).",
      lines: [
        ["first", "Slow contractions", "{{tocolytics|Tocolytics}} — terbutaline, nifedipine, indomethacin"],
        ["first", "Why", "Buys time for **maternal {{ics|glucocorticoids}}** (fetal lung maturity → prevents [[nrds|NRDS]]) or transfer to a center with obstetric care"],
        ["chronic", "High-risk pregnancy", "Prenatal **{{magnesium|magnesium sulfate}}** ↓ the incidence and severity of cerebral palsy (FA neuro)"]
      ], src: "FA · B&B" },
    { id: "pph", g: "preg", name: "Postpartum hemorrhage", note: "Leading cause of maternal mortality worldwide. Uterine atony (soft, boggy uterus) is the most common cause.",
      lines: [
        ["acute", "First", "**Uterine massage** + **{{oxytocin}}**"],
        ["definitive", "Refractory", "Surgical ligation of the **uterine or internal iliac arteries** — fertility is preserved (ovarian arteries provide collaterals)"],
        ["note", "Placenta won't separate", "Think [[accreta|placenta accreta]] → hysterectomy"]
      ], tip: "**4 T's**: Tone (atony), Trauma, Tissue (retained products), Thrombin (coagulopathy) (FA)", src: "FA · B&B" },
    { id: "accreta", parent:"pph", rel:"cause", g: "preg", name: "Placenta accreta spectrum", note: "Placenta attaches too deeply (defective decidua — biggest risk factor: prior C-section, especially with previa) → won't separate after delivery → severe hemorrhage.",
      lines: [
        ["definitive", "Treat", "**Hysterectomy**"],
        ["note", "Delivery", "Usually by C-section (B&B)"]
      ], src: "FA · B&B" },
    { id: "previa", g: "preg", name: "Placenta previa / vasa previa", note: "Previa: placenta over the internal os → painless 3rd-trimester bleeding. Vasa previa: fetal vessels in the membranes near the os → bleeding when the membranes rupture.",
      lines: [["definitive", "Delivery", "**C-section**"]],
      src: "B&B · Pathoma · FA" },
    { id: "ectopic", g: "preg", name: "Ectopic pregnancy", note: "Most often the ampulla of the fallopian tube: 1st-trimester bleeding, lower abdominal pain, lower-than-expected rise in hCG; confirm with ultrasound.",
      lines: [
        ["first", "Medical", "**{{methotrexate}}**"],
        ["definitive", "Surgical", "Surgery"],
        ["note", "Methotrexate", "B&B: used for ectopic pregnancy only — elective termination uses [[termination|mifepristone + misoprostol]] (FA also lists methotrexate + misoprostol)"]
      ], src: "FA · B&B" },
    { id: "abortion", g: "preg", name: "Spontaneous abortion (miscarriage)", note: "Pregnancy loss before 20 weeks; about 50% from fetal chromosomal abnormalities.",
      lines: [
        ["first", "Treat", "Often **D&C** to remove all tissue (B&B)"],
        ["note", "Retained tissue", "A nidus for infection → [[endometritis]]"]
      ], src: "B&B" },
    { id: "termination", g: "preg", name: "Medical termination of pregnancy",
      lines: [
        ["first", "Regimen", "**{{antiprogestins|Mifepristone}} + {{misoprostol}}** — effective in > 90% (B&B)"],
        ["note", "How", "Mifepristone blocks progesterone's support of the uterus; misoprostol (PGE1 analog) triggers contractions (B&B)"]
      ], src: "FA · B&B" },
    { id: "mole", g: "preg", name: "Hydatidiform mole", note: "Uterus larger than dates, vaginal bleeding, very high hCG (hyperthyroidism, theca lutein cysts, hyperemesis, early preeclampsia); 'snowstorm' on ultrasound.",
      lines: [
        ["first", "Evacuate", "**Suction curettage** (D&C)"],
        ["chronic", "Follow-up", "**Monitor β-hCG** — it should fall; a plateau means persistent disease or [[chorio|choriocarcinoma]] (B&B · Pathoma)"],
        ["next", "High risk", "Chemotherapy — **{{methotrexate}}** (B&B: or {{dactinomycin|actinomycin D}})"],
        ["definitive", "Rarely", "Hysterectomy (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "chorio", parent:"mole", rel:"comp", g: "preg", name: "Gestational choriocarcinoma", note: "Malignant trophoblast after a mole, abortion or normal pregnancy: bleeding, very high hCG, hematogenous 'cannonball' lung metastases.",
      lines: [
        ["first", "Treat", "**{{methotrexate}}** (B&B: or {{dactinomycin|actinomycin D}}) — most patients are cured"],
        ["note", "Gestational vs gonadal", "Gestational choriocarcinoma responds well to chemotherapy; the germ cell (gonadal) type does not (Pathoma)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "endometritis", also:["micro"], alsoG:{micro:"syn"}, g: "preg", name: "Postpartum endometritis", note: "After delivery or miscarriage — C-section is the key risk factor; polymicrobial (staph, strep, E coli, Bacteroides): fever, uterine tenderness, purulent lochia.",
      lines: [
        ["first", "Classic regimen", "**{{clindamycin|Clindamycin}} + {{aminoglycosides|gentamicin}}** — cure > 90% (B&B)"],
        ["next", "Alternative", "{{bli|Ampicillin-sulbactam}} (B&B)"],
        ["chronic", "Prevention", "**Prophylactic antibiotics** before C-section (B&B)"],
        ["note", "Retained products", "Antibiotics ± surgical removal (B&B)"]
      ], src: "B&B · FA · Pathoma" },
    { id: "nas", g: "preg", name: "Neonatal abstinence syndrome", note: "Newborn withdrawal after in-utero exposure (most often opioids): uncoordinated sucking, irritability, high-pitched cry, tremors, tachypnea, sneezing, diarrhea, seizures.",
      lines: [
        ["first", "Opioid withdrawal", "**{{opioids|Methadone}}**, **{{opioids|morphine}}** or **{{mixedopioids|buprenorphine}}**"],
        ["chronic", "Prevention", "Universal substance-use screening in pregnancy"]
      ], src: "FA" },

    /* Uterus, ovaries & menstruation */
    { id: "endometriosis", g: "gyn", name: "Endometriosis", diagram: "endosteps", note: "Endometrial glands and stroma outside the uterus ('chocolate cysts,' 'powder burns'): dysmenorrhea, dyspareunia, infertility; normal-sized uterus.",
      lines: [
        ["first", "Pain", "NSAIDs"],
        ["first", "1st-line hormonal", "**{{contraception|OCPs}}** — the progestin suppresses the ovaries (anovulation) and limits endometrial growth (B&B)"],
        ["next", "Next", "**Continuous {{gnrh|GnRH agonist}}** (leuprolide) → ↓ LH/FSH → ↓ estrogen"],
        ["next", "Rarely", "{{danazol}} — limited by androgenic side effects (B&B)"],
        ["definitive", "Definitive", "**Surgical removal** of the lesions (B&B)"]
      ], src: "B&B · FA" },
    { id: "adenomyosis", g: "gyn", name: "Adenomyosis", note: "Endometrial tissue within the myometrium: heavy bleeding, dysmenorrhea; enlarged, 'boggy,' globular uterus.",
      lines: [["definitive", "Definitive", "**Hysterectomy** — responds poorly to medical therapy (B&B)"]],
      src: "B&B · FA" },
    { id: "fibroids", g: "gyn", name: "Leiomyoma (fibroids)", note: "Benign, estrogen-sensitive smooth muscle tumors — grow in pregnancy, shrink after menopause; often asymptomatic, or bleeding, pelvic pressure, infertility.",
      lines: [
        ["first", "Drug", "**Continuous {{gnrh|GnRH agonist}}** (leuprolide) → ↓ estrogen → fibroids shrink"],
        ["definitive", "Surgery", "Myomectomy or hysterectomy for symptomatic fibroids !out"]
      ], src: "FA · B&B" },
    { id: "hyperplasia", parent:"endomca", rel:"risk", g: "gyn", name: "Endometrial hyperplasia", note: "Unopposed estrogen: obesity (aromatase in fat), PCOS/anovulation, estrogen-only HRT, tamoxifen, granulosa cell tumor. Atypia → ↑ endometrial carcinoma risk.",
      lines: [
        ["first", "Low risk (no atypia)", "**{{progestins|Progestins}}** — oppose estrogen, reverse the hyperplasia, control bleeding (B&B)"],
        ["definitive", "High risk (atypia)", "**Hysterectomy** (B&B)"],
        ["chronic", "Prevention", "Add a {{progestins|progestin}} to estrogen HRT when the uterus is intact"]
      ], src: "B&B · FA" },
    { id: "endomca", g: "gyn", name: "Endometrial carcinoma", note: "Most common gynecologic cancer in resource-rich countries; postmenopausal bleeding; the endometrioid type is driven by unopposed estrogen.",
      lines: [
        ["definitive", "Treat", "**Total abdominal hysterectomy** (B&B)"],
        ["next", "Hormonal", "{{progestins|Progestins}} — FA lists endometrial cancer as a use"]
      ], src: "B&B · FA" },
    { id: "polyps", g: "gyn", name: "Endometrial polyps", note: "Benign growths of glands and stroma: painless bleeding; linked to unopposed estrogen and tamoxifen.",
      lines: [["definitive", "Treat", "**Surgical removal** — stops the bleeding, prevents infection, small malignancy risk (B&B)"]],
      src: "B&B" },
    { id: "pcos", g: "gyn", name: "Polycystic ovary syndrome (PCOS)", note: "↑ LH:FSH → theca cell androgens; anovulation → unopposed estrogen (↑ endometrial cancer); insulin resistance, obesity, acanthosis nigricans.",
      lines: [
        ["first", "Everyone", "**Weight loss** — ↓ peripheral estrone formation → regulates cycles"],
        ["first", "Cycle control", "**{{contraception|OCPs}}** — prevent endometrial hyperplasia; suppress LH and ↑ SHBG → ↓ free androgens (B&B)"],
        ["next", "Hirsutism, acne", "{{ksparing|Spironolactone}}, {{finasteride}}, {{flutamide|flutamide}}"],
        ["next", "Infertility", "Ovulation induction — **{{aromatase|letrozole}}** first line; {{clomiphene}} is the alternative !out"],
        ["next", "If diabetic", "{{metformin|Metformin}} or {{tzd|TZDs}} — improve insulin resistance; not routine without diabetes (B&B)"]
      ], src: "FA · B&B" },
    { id: "anovinfert", parent:"pcos", rel:"comp", g: "gyn", name: "Anovulatory infertility",
      lines: [
        ["first", "Anovulation (eg, PCOS)", "**{{aromatase|Letrozole}}** — ↓ estrogen → less negative feedback → ↑ FSH → ovulation; now preferred in PCOS !out"], ["next", "Alternative", "**{{clomiphene}}** → blocks hypothalamic estrogen feedback → ↑ LH/FSH → ovulation (FA)"],
        ["next", "Pulsatile GnRH", "{{gnrh|GnRH analog}} by infusion pump (dose about every 90 min) → LH surge — rarely done (B&B)"],
        ["avoid", "Clomiphene risks", "Multiple pregnancies, ovarian enlargement"]
      ], src: "FA · B&B" },
    { id: "dysmenorrhea", g: "gyn", name: "Primary dysmenorrhea", note: "Painful menses from prostaglandin-driven uterine contractions → ischemic pain.",
      lines: [["first", "Treat", "**NSAIDs**, acetaminophen, hormonal contraceptives ({{contraception|OCPs}})"]],
      src: "FA" },
    { id: "menopause", g: "gyn", name: "Menopause symptoms", note: "Amenorrhea for 12 months (average age 51): ↓ estrogen, ↑↑ FSH (most specific), ↑ LH, ↑ GnRH.",
      lines: [
        ["first", "Hot flashes, vaginal atrophy", "**Hormone replacement therapy** — oral or transdermal {{estrogens|estradiol}} (B&B)"],
        ["first", "Uterus intact", "**Add a {{progestins|progestin}}** — estrogen alone → endometrial hyperplasia and cancer"],
        ["avoid", "Risks", "↑ DVT, stroke, MI; ↑ breast cancer (B&B)"],
        ["note", "Bone", "HRT improves bone density (B&B); {{raloxifene}} is used mainly for osteoporosis"]
      ], tip: "**HAVOCS**: Hot flashes, Atrophy of the Vagina, Osteoporosis, Coronary artery disease, Sleep disturbances (FA)", src: "FA · B&B" },
    { id: "adnexaltorsion", g: "gyn", name: "Adnexal (ovarian) torsion", note: "Ovary and tube twist on their ligaments, usually around a mass or cyst: acute pelvic pain, adnexal mass, nausea/vomiting.",
      lines: [["definitive", "Treat", "**Surgical emergency**"]],
      src: "FA" },
    { id: "septate", g: "gyn", name: "Septate uterus", note: "Incomplete resorption of the septum — a common uterine anomaly.",
      lines: [["definitive", "Treat", "**Septoplasty**"]],
      src: "FA" },

    /* Breast */
    { id: "mastitis", also:["micro"], alsoG:{micro:"syn"}, g: "breast", name: "Lactational mastitis", note: "Breastfeeding → nipple fissures → infection, usually S aureus: red, tender breast, fever.",
      lines: [
        ["first", "Antibiotics", "**{{antistaph|Dicloxacillin}}** or **{{ceph1|cephalexin}}** (B&B · Pathoma)"],
        ["first", "Keep going", "**Continue breastfeeding** — keeps the breast draining"],
        ["next", "Abscess", "**Drainage** (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "periductal", g: "breast", name: "Periductal mastitis", note: "Smokers (> 90% — B&B): squamous metaplasia of the lactiferous ducts → tender periareolar mass.",
      lines: [["first", "Treat", "Antibiotics for the frequent 2° infection; often **incision and drainage** (B&B)"]],
      src: "B&B · Pathoma" },
    { id: "lcis", parent:"breastca", rel:"risk", g: "breast", name: "Lobular carcinoma in situ (LCIS)", note: "Found incidentally, often bilateral; a risk marker for invasive carcinoma in either breast.",
      lines: [
        ["chronic", "Manage", "**Surveillance** (close follow-up)"],
        ["chronic", "Chemoprevention", "**{{tamoxifen}}** — blocks estrogen at the breast"]
      ], src: "B&B · Pathoma" },
    { id: "breastca", g: "breast", name: "Breast cancer — receptor-guided drugs", note: "Receptor status predicts the response; triple-negative tumors (ER⊖, PR⊖, HER2⊖) are the most aggressive.",
      lines: [
        ["first", "ER/PR⊕", "**{{tamoxifen}}** — treatment and prevention of recurrence"],
        ["first", "ER⊕, postmenopausal", "**{{aromatase|Aromatase inhibitors}}** — anastrozole, letrozole, exemestane"],
        ["first", "HER2⊕", "**{{trastuzumab}}** — monoclonal antibody against HER2 (B&B · Pathoma)"],
        ["note", "Triple negative", "None of these targets; aggressive; more common in Black women and women under 40 (B&B · Pathoma)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "brca", parent:"breastca", rel:"risk", g: "breast", name: "BRCA1/BRCA2 carriers", note: "BRCA1: breast and ovarian/tubal serous cancer. BRCA2: breast cancer, including in males.",
      lines: [
        ["chronic", "Risk reduction", "Bilateral **prophylactic mastectomy** — a small risk remains (breast tissue in the axilla or chest wall)"],
        ["chronic", "BRCA1", "Prophylactic **salpingo-oophorectomy**"]
      ], src: "Pathoma · FA" },
    { id: "gynecomastia", g: "breast", name: "Gynecomastia", note: "Physiologic in newborns, puberty and older men; also cirrhosis, Klinefelter syndrome, hypogonadism, anabolic steroids (B&B).",
      lines: [
        ["first", "Physiologic", "Newborn and pubertal gynecomastia resolve with time (B&B)"],
        ["first", "Drug-induced", "Switch {{ksparing|spironolactone}} → **eplerenone**, which doesn't cause it (B&B)"],
        ["chronic", "Prostate cancer therapy", "**{{tamoxifen}}** prevents it"],
        ["note", "Drug causes", "{{ksparing|Spironolactone}}, ketoconazole, {{h2b|cimetidine}}, GnRH analogs/antagonists, androgen receptor blockers, 5α-reductase inhibitors (FA)"]
      ], src: "B&B · FA" },

    /* Prostate, penis & testes */
    { id: "bph", g: "male", name: "Benign prostatic hyperplasia (BPH)", note: "DHT-driven growth of the transition (periurethral) zone: frequency, nocturia, weak stream; PSA may be mildly ↑.",
      lines: [
        ["first", "Symptoms", "**{{alpha1block|α1-blockers}}** — {{tamsulosin}} (uroselective, for normotensive patients) or terazosin (also lowers BP)"],
        ["first", "Shrink the gland", "**{{finasteride|5α-reductase inhibitor}}** (finasteride) — takes months"],
        ["next", "Also", "{{pde5|PDE-5 inhibitor}} — tadalafil"],
        ["definitive", "Surgery", "**TURP** or ablation"],
        ["avoid", "Worsens BPH", "{{testosterone|Testosterone}} therapy (B&B)"]
      ], src: "FA · B&B · Pathoma" },
    { id: "prostateca", g: "male", name: "Prostate adenocarcinoma", note: "Peripheral (posterior) zone; ↑ PSA and PAP; osteoblastic bone metastases.",
      lines: [
        ["definitive", "Localized", "**Prostatectomy** (Pathoma · B&B)"],
        ["first", "Advanced: ↓ androgens", "**Continuous {{gnrh|GnRH agonist}}** (leuprolide) — flare first, then ↓ LH/FSH; or {{degarelix}} — no flare"],
        ["first", "Advanced: block the receptor", "{{flutamide|Flutamide, bicalutamide}}"],
        ["next", "Block androgen synthesis", "{{abiraterone}}; ketoconazole"],
        ["note", "Gynecomastia", "{{tamoxifen}} can prevent the gynecomastia this therapy causes"]
      ], src: "FA · B&B · Pathoma" },
    { id: "ed", g: "male", name: "Erectile dysfunction", note: "Differential — PENIS: Psychological (nighttime erections still occur), Endocrine (diabetes, low testosterone), Neurogenic, Insufficient blood flow, Substances (antihypertensives, antidepressants, ethanol).",
      lines: [
        ["first", "Drug", "**{{pde5|PDE-5 inhibitors}}** — sildenafil, vardenafil, tadalafil"],
        ["avoid", "Never with", "**Nitrates** → life-threatening hypotension"]
      ], src: "FA · B&B" },
    { id: "peyronie", g: "male", name: "Peyronie disease", note: "Fibrous plaque in the tunica albuginea → curved penis; pain, erectile dysfunction.",
      lines: [
        ["definitive", "Once curvature stabilizes", "Surgical repair or **collagenase injections**"]
      ], src: "FA · B&B" },
    { id: "priapism", g: "male", name: "Ischemic priapism", note: "Painful erection > 4 h — a urologic emergency (permanent ED, necrosis). Causes: sickle cell disease; {{trazodone|trazodone}}, PDE-5 inhibitors, α1-blockers, antipsychotics.",
      lines: [
        ["acute", "Immediately", "**Corporal aspiration**"],
        ["acute", "Drug", "**Intracavernosal {{pressors|phenylephrine}}** — α1-agonist contracts the smooth muscle"],
        ["definitive", "Refractory", "Surgical decompression"]
      ], src: "FA · B&B" },
    { id: "torsion", g: "male", name: "Testicular torsion", note: "Adolescents; 'bell clapper' deformity: sudden severe pain, high-riding testis, absent cremasteric reflex.",
      lines: [
        ["acute", "Within 6 hours", "**Surgical detorsion + orchiopexy**"],
        ["acute", "No surgeon in time", "Manual detorsion"],
        ["definitive", "Nonviable testis", "Orchiectomy"],
        ["chronic", "Other side", "**Bilateral orchiopexy** — the contralateral testis is at risk too"]
      ], src: "FA · B&B" },
    { id: "varicocele", g: "male", name: "Varicocele", note: "Dilated pampiniform plexus, usually on the left; a cause of infertility.",
      lines: [["definitive", "If pain or infertility", "**Surgical ligation** (varicocelectomy) or **embolization**"]],
      src: "FA · B&B" },
    { id: "cryptorchidism", parent:"testtumor", rel:"risk", g: "male", name: "Cryptorchidism", note: "Undescended testis → ↓ spermatogenesis, ↑ germ cell tumor risk.",
      lines: [
        ["note", "First", "Most descend on their own, usually by 6 months (B&B)"],
        ["definitive", "Otherwise", "**Orchiopexy** before age 2"]
      ], src: "FA · B&B" },
    { id: "testtumor", g: "male", name: "Testicular germ cell tumors", note: "Painless mass that doesn't transilluminate; risk ↑ with cryptorchidism and Klinefelter syndrome.",
      lines: [
        ["definitive", "Treat", "**Radical orchiectomy** — not biopsied (risk of seeding)"],
        ["next", "Seminoma", "Highly **radiosensitive** — surgery ± chemotherapy or radiation; good prognosis"],
        ["note", "Nonseminomas", "Variable response to treatment (Pathoma)"]
      ], src: "FA · B&B · Pathoma" },

    /* Puberty, sex development & hypogonadism */
    { id: "precocious", g: "dsd", name: "Central precocious puberty", note: "2° sex characteristics before age 8 (females) or 9 (males) from early GnRH secretion — idiopathic or CNS tumors; early epiphyseal closure → short stature.",
      lines: [["first", "Treat", "**Continuous {{gnrh|GnRH agonist}}** — suppresses LH/FSH"]],
      src: "FA · B&B" },
    { id: "turner", g: "dsd", name: "Turner syndrome (45,XO)", note: "Streak ovaries → ↓ estrogen, ↑ LH/FSH; the most common cause of 1° amenorrhea.",
      lines: [
        ["first", "Short stature", "**Growth hormone** — prevents it"],
        ["next", "Puberty", "Estrogen replacement !out"],
        ["note", "Fertility", "Pregnancy is possible with IVF plus exogenous estradiol-17β and progesterone"]
      ], src: "FA" },
    { id: "cais", g: "dsd", name: "Androgen insensitivity syndrome (46,XY)", note: "Defective androgen receptor: female external genitalia, breasts, scant body hair, no uterus; testes in the abdomen or labia majora.",
      lines: [["definitive", "Gonads", "**Remove the testes** — malignancy risk"]],
      src: "FA · B&B" },
    { id: "swyer", g: "dsd", name: "Swyer syndrome (XY gonadal dysgenesis)", note: "Female with XY chromosomes, streak gonads and Müllerian structures; no puberty.",
      lines: [
        ["definitive", "Streak gonads", "**Surgical removal** — malignancy risk"],
        ["first", "Hormones", "**{{estrogens|Estrogen}}** supplementation"]
      ], src: "B&B" },
    { id: "malehypogonad", g: "dsd", name: "Male hypogonadism", note: "1°: low testosterone, ↑ LH/FSH (eg, Klinefelter, testicular injury). 2°: low testosterone, low or normal LH/FSH (eg, Kallmann, pituitary tumors).",
      lines: [
        ["first", "Treat", "**{{testosterone|Testosterone}}** replacement"],
        ["avoid", "Fertility", "Exogenous testosterone suppresses LH → ↓ spermatogenesis (B&B)"],
        ["note", "Aging", "Limited data on replacement for age-related decline (B&B)"]
      ], src: "FA · B&B" }
  ],

  /* ───────────────────────── FLASHCARDS ───────────────────────── */
  flash: [
    ["rp1", "c", "p", "Continuous leuprolide — what happens to LH/FSH?", "Brief **flare**, then GnRH receptor **downregulation** → ↓ LH/FSH → ↓ estrogen/testosterone", "d-gnrh"],
    ["rp2", "f", "p", "Uses of continuous GnRH agonists?", "**Prostate cancer**, uterine **fibroids**, **endometriosis**, central **precocious puberty**", "d-gnrh"],
    ["rp3", "f", "p", "Pulsatile GnRH analog is used for?", "**Infertility** — triggers an LH surge (pulsatile for pregnancy, continuous for cancer)", "d-gnrh"],
    ["rp4", "f", "p", "GnRH agonist adverse effects?", "**Hypogonadism** (↓ libido, ED), nausea, vomiting; osteoporosis, gynecomastia", "d-gnrh"],
    ["rp5", "c", "p", "Degarelix vs leuprolide?", "Degarelix is a GnRH **antagonist** → **no flare**; prostate cancer; hot flashes, liver toxicity", "d-degarelix"],
    ["rp6", "f", "p", "Ethinyl estradiol — uses?", "Hypogonadism/ovarian failure, **contraception** (with a progestin), postmenopausal **HRT**", "d-estrogens"],
    ["rp7", "f", "p", "Estrogen adverse effects?", "↑ **Endometrial cancer** (without progestin), postmenopausal bleeding, **hepatic adenoma**, breast tenderness, ↑ **thrombi**", "d-estrogens"],
    ["rp8", "f", "p", "Estrogen contraindications?", "**> 35 and smoking**, VTE/CAD/stroke history, **migraine with aura**, breast cancer, liver disease", "d-estrogens"],
    ["rp9", "c", "p", "Why add a progestin to estrogen HRT?", "Uterus intact → unopposed estrogen causes **endometrial hyperplasia and cancer**", "d-estrogens"],
    ["rp10", "f", "p", "Risks of menopausal HRT (B&B)?", "↑ **DVT, stroke, MI**; ↑ **breast cancer**", "d-estrogens"],
    ["rp11", "c", "p", "Clomiphene mechanism?", "Estrogen receptor **antagonist at the hypothalamus** → no negative feedback → ↑ LH/FSH → **ovulation**", "d-clomiphene"],
    ["rp12", "f", "p", "Clomiphene adverse effects?", "Hot flashes, **ovarian enlargement**, **multiple pregnancies**, **visual disturbances**", "d-clomiphene"],
    ["rp13", "f", "p", "Tamoxifen — action by tissue?", "**Antagonist** at breast; **partial agonist** at uterus and bone", "d-tamoxifen"],
    ["rp14", "f", "p", "Tamoxifen uses?", "**ER/PR⊕ breast cancer** (treat, prevent recurrence); LCIS chemoprevention; prevents gynecomastia in prostate cancer therapy", "d-tamoxifen"],
    ["rp15", "f", "p", "Tamoxifen adverse effects?", "Hot flashes, **VTE** (worse with smoking), **endometrial cancer**, hyperplasia, polyps", "d-tamoxifen"],
    ["rp16", "c", "p", "Raloxifene vs tamoxifen at the uterus?", "Raloxifene is an **antagonist** at the uterus → **no ↑ endometrial cancer** (you can “relax”)", "d-raloxifene"],
    ["rp17", "f", "p", "Main use of raloxifene?", "**Osteoporosis** — agonist at bone", "d-raloxifene"],
    ["rp18", "f", "p", "Aromatase inhibitors — names and use?", "**Anastrozole, letrozole, exemestane** — ER⊕ breast cancer in **postmenopausal** females", "d-aromatase"],
    ["rp19", "c", "p", "Why are aromatase inhibitors used after menopause?", "Postmenopausal estrogen comes from **peripheral aromatization** of androgens (fat)", "d-aromatase"],
    ["rp20", "f", "p", "Progestin mechanism?", "Progesterone receptors → **↓ endometrial growth**, **thicker cervical mucus**", "d-progestins"],
    ["rp21", "f", "p", "Progestin uses?", "Contraception, **endometrial cancer**, abnormal uterine bleeding, low-risk endometrial hyperplasia, endometriosis", "d-progestins"],
    ["rp22", "c", "p", "Bleeding after a progestin challenge means?", "Estrogen present, outflow open → **anovulation** (eg, PCOS); rules out Asherman", "d-progestins"],
    ["rp23", "f", "p", "Depot medroxyprogesterone — key adverse effect?", "**Osteoporosis** (↓ bone density)", "d-progestins"],
    ["rp24", "f", "p", "Mifepristone + misoprostol?", "**Medical termination of pregnancy** (> 90% effective)", "d-antiprogestins"],
    ["rp25", "f", "p", "Ulipristal use?", "**Emergency contraception** (progesterone receptor antagonist)", "d-antiprogestins"],
    ["rp26", "c", "p", "How do combined OCPs prevent pregnancy?", "↓ GnRH → ↓ LH/FSH → **no LH surge** → no ovulation; progestin thickens mucus, thins the endometrium", "d-contraception"],
    ["rp27", "f", "p", "Most common side effect of combined OCPs (B&B)?", "**Breakthrough bleeding**", "d-contraception"],
    ["rp28", "f", "p", "Combined OCP contraindications (B&B)?", "**Smokers > 35**, history of **DVT/PE**", "d-contraception"],
    ["rp29", "f", "p", "Copper IUD — mechanism and contraindication?", "Local inflammation **toxic to sperm and ova**; ↑ abnormal bleeding; not with an **active STI**", "d-contraception"],
    ["rp30", "f", "p", "OCPs and cancer risk (B&B)?", "May ↓ **endometrial and ovarian**; may ↑ breast, cervical, liver", "d-contraception"],
    ["rp31", "f", "p", "Testosterone therapy adverse effects?", "Virilization (females), **testicular atrophy**, premature epiphyseal closure, ↑ LDL/↓ HDL, ↑ hematocrit, acne, worse BPH", "d-testosterone"],
    ["rp32", "c", "p", "Why does exogenous testosterone cause infertility?", "Suppresses **LH** → ↓ intratesticular testosterone → ↓ **spermatogenesis**", "d-testosterone"],
    ["rp33", "c", "p", "Anabolic steroid user with gynecomastia — why?", "Excess androgen is **aromatized to estradiol**", "d-testosterone"],
    ["rp34", "f", "p", "Danazol uses?", "**Endometriosis**, **hereditary angioedema**", "d-danazol"],
    ["rp35", "f", "p", "Danazol adverse effects?", "Weight gain, edema, acne, hirsutism, masculinization, ↓ HDL, hepatotoxicity, **idiopathic intracranial hypertension**", "d-danazol"],
    ["rp36", "f", "p", "Finasteride — mechanism and uses?", "**5α-reductase** inhibitor → ↓ DHT; **BPH**, male-pattern baldness", "d-finasteride"],
    ["rp37", "f", "p", "Finasteride adverse effects?", "**Gynecomastia**, sexual dysfunction", "d-finasteride"],
    ["rp38", "f", "p", "Flutamide, bicalutamide — mechanism and use?", "Competitive **androgen receptor** blockers; **prostate cancer**", "d-flutamide"],
    ["rp39", "f", "p", "Abiraterone mechanism?", "Inhibits **17α-hydroxylase/17,20-lyase** → ↓ androgen synthesis", "d-abiraterone"],
    ["rp40", "c", "p", "Abiraterone causes which electrolyte/BP problems, and why?", "**Hypertension, hypokalemia** — ↑ mineralocorticoids", "d-abiraterone"],
    ["rp41", "f", "p", "Spironolactone's antiandrogen use and adverse effects?", "**PCOS** hirsutism; blocks androgen receptor + 17α-hydroxylase/17,20-lyase; **gynecomastia**, **amenorrhea**", "d-ksparing"],
    ["rp42", "f", "p", "Aldosterone antagonist that doesn't cause gynecomastia?", "**Eplerenone**", "d-ksparing"],
    ["rp43", "c", "p", "Why is tamsulosin preferred in normotensive BPH?", "**α1A/D-selective** (prostate) vs α1B (vessels) → little BP drop", "d-tamsulosin"],
    ["rp44", "f", "p", "The one α1-blocker not used for hypertension?", "**Tamsulosin**", "d-tamsulosin"],
    ["rp45", "f", "p", "PDE-5 inhibitor uses?", "**Erectile dysfunction**, pulmonary hypertension, BPH (tadalafil)", "d-pde5"],
    ["rp46", "f", "p", "PDE-5 inhibitors — absolute contraindication?", "**Nitrates** → life-threatening hypotension", "d-pde5"],
    ["rp47", "c", "p", "Why does sildenafil cause blue-tinted vision?", "Cross-inhibits **PDE-6** in the retina (cyanopia)", "d-pde5"],
    ["rp48", "f", "p", "Minoxidil — mechanism and uses?", "**Direct arteriolar vasodilator**; androgenetic alopecia, severe refractory hypertension", "d-minoxidil"],
    ["rp49", "f", "p", "Oxytocin uses?", "**Induction of labor**; **postpartum hemorrhage**", "d-oxytocin"],
    ["rp50", "f", "p", "Misoprostol — class and obstetric uses?", "**PGE1 analog**; termination (with mifepristone), labor induction (cervical ripening)", "d-misoprostol"],
    ["rp51", "f", "p", "Why is misoprostol contraindicated in patients of childbearing potential?", "**Abortifacient**", "d-misoprostol"],
    ["rp52", "f", "p", "Three tocolytics?", "**Terbutaline** (β2-agonist), **nifedipine** (CCB), **indomethacin** (NSAID)", "d-tocolytics"],
    ["rp53", "c", "p", "What do tocolytics buy time for?", "**Maternal glucocorticoids** (fetal lung maturity) or transfer to an obstetric center", "d-tocolytics"],
    ["rp54", "f", "p", "Magnesium sulfate — pregnancy uses?", "Prevent seizures in **preeclampsia**, treat **eclampsia**; prenatal neuroprotection (↓ cerebral palsy)", "d-magnesium"],
    ["rp55", "f", "p", "Signs of magnesium toxicity?", "**↓ DTRs**, lethargy, bradycardia, hypotension, cardiac arrest", "d-magnesium"],
    ["rp56", "f", "p", "Teratogen: Ebstein anomaly?", "**Lithium**", "l-teratodrugs"],
    ["rp57", "f", "p", "Teratogen: aplasia cutis congenita?", "**Methimazole** (use PTU in the 1st trimester)", "l-teratodrugs"],
    ["rp58", "f", "p", "Teratogen: fetal renal failure, oligohydramnios, hypocalvaria?", "**ACE inhibitors**", "l-teratodrugs"],
    ["rp59", "f", "p", "Teratogen: vaginal clear cell adenocarcinoma?", "**Diethylstilbestrol (DES)**", "l-teratodrugs"],
    ["rp60", "f", "p", "Teratogen: phocomelia?", "**Thalidomide**", "l-teratodrugs"],
    ["rp61", "f", "p", "Teratogen: stippled epiphyses, nasal hypoplasia — and the substitute?", "**Warfarin** → use **heparin**", "l-teratodrugs"],
    ["rp62", "f", "p", "Antiepileptic with the highest neural tube defect risk?", "**Valproate** — give high-dose folate", "l-teratodrugs"],
    ["rp63", "f", "p", "Folate antagonists that cause neural tube defects?", "**Trimethoprim**, **methotrexate**", "l-teratodrugs"],
    ["rp64", "c", "p", "When is the fetus most sensitive to teratogens?", "**Organogenesis** (weeks 2–8); first 2 weeks all-or-none; after week 8 growth/function", "l-teratodrugs"],
    ["rp65", "f", "p", "Antimicrobials to avoid in pregnancy?", "**SAFe Children Take Really Good Care**: sulfonamides, aminoglycosides, fluoroquinolones, clarithromycin, tetracyclines, ribavirin, griseofulvin, chloramphenicol", "l-abxpreg"],
    ["rp66", "f", "p", "Drugs that cause thrombotic complications?", "**Combined OCPs**, **HRT**, **SERMs**, epoetin alfa, testosterone", "l-thrombotic"],
    ["rp67", "f", "p", "Drugs that cause gynecomastia?", "Spironolactone, ketoconazole, cimetidine, GnRH analogs/antagonists, androgen receptor blockers, 5α-reductase inhibitors", "l-gyneco"],
    ["rp68", "f", "p", "Reproductive drugs that cause osteoporosis?", "**Depot medroxyprogesterone**, **GnRH agonists**, **aromatase inhibitors**", "l-osteodrugs"],
    ["rp69", "f", "p", "Anticoagulant of choice in pregnancy?", "**Heparin** — doesn't cross the placenta", "c-pregsub"],
    ["rp70", "f", "p", "Hyperthyroidism in pregnancy — drug by trimester?", "**PTU** in the 1st trimester; **methimazole** in the 2nd and 3rd", "c-pregsub"],
    ["rp71", "f", "t", "Preeclampsia treatment?", "Antihypertensives + **IV magnesium sulfate**; **delivery** is definitive; **aspirin** prophylaxis", "x-preeclampsia"],
    ["rp72", "f", "t", "Eclampsia — first drug?", "**IV magnesium sulfate** (plus antihypertensives, immediate delivery)", "x-eclampsia"],
    ["rp73", "f", "t", "HELLP syndrome treatment?", "**Immediate delivery**", "x-hellp"],
    ["rp74", "f", "t", "Gestational hypertension — drugs and delivery timing?", "Nifedipine, methyldopa, labetalol, hydralazine; deliver at **37–39 weeks**", "x-htnpreg"],
    ["rp75", "f", "t", "Postpartum hemorrhage from atony — first steps?", "**Uterine massage + oxytocin**; refractory → ligate uterine/internal iliac arteries", "x-pph"],
    ["rp76", "c", "t", "Why does internal iliac ligation preserve fertility?", "**Ovarian arteries** provide collateral flow", "x-pph"],
    ["rp77", "f", "t", "Placenta accreta treatment?", "**Hysterectomy**", "x-accreta"],
    ["rp78", "f", "t", "Ectopic pregnancy treatment?", "**Methotrexate** or surgery", "x-ectopic"],
    ["rp79", "f", "t", "Hydatidiform mole treatment?", "**Suction curettage** ± methotrexate; follow **β-hCG**", "x-mole"],
    ["rp80", "f", "t", "Choriocarcinoma treatment?", "**Methotrexate** (or actinomycin D) — usually curable", "x-chorio"],
    ["rp81", "f", "t", "Postpartum endometritis regimen (B&B)?", "**Clindamycin + gentamicin** (alternative: ampicillin-sulbactam)", "x-endometritis"],
    ["rp82", "f", "t", "Neonatal abstinence syndrome (opioids) — treatment?", "**Methadone**, **morphine** or **buprenorphine**", "x-nas"],
    ["rp83", "f", "t", "Endometriosis — treatment ladder?", "NSAIDs + **OCPs/progestins** (1st line) → **leuprolide** (danazol rarely) → **surgery** (definitive)", "x-endometriosis"],
    ["rp84", "f", "t", "Adenomyosis — definitive treatment?", "**Hysterectomy**", "x-adenomyosis"],
    ["rp85", "f", "t", "Endometrial hyperplasia without vs with atypia?", "**Progestins** vs **hysterectomy**", "x-hyperplasia"],
    ["rp86", "f", "t", "PCOS — treatment by goal?", "Weight loss; **OCPs** for cycles; **spironolactone**/finasteride/flutamide for hirsutism; **letrozole** (or clomiphene) for infertility", "x-pcos"],
    ["rp87", "c", "t", "How do OCPs reduce androgen effects in PCOS?", "Suppress **LH** (↓ theca androgens) and ↑ **SHBG** (↓ free androgens)", "x-pcos"],
    ["rp88", "f", "t", "Primary dysmenorrhea treatment?", "**NSAIDs**, acetaminophen, hormonal contraceptives", "x-dysmenorrhea"],
    ["rp89", "f", "t", "Menopausal hot flashes — treatment and the key caveat?", "**HRT** (estradiol); add a **progestin** if the uterus is intact", "x-menopause"],
    ["rp90", "f", "t", "Lactational mastitis treatment?", "**Dicloxacillin** or cephalexin; **keep breastfeeding**; drain an abscess", "x-mastitis"],
    ["rp91", "f", "t", "LCIS management?", "**Surveillance** ± **tamoxifen**", "x-lcis"],
    ["rp92", "f", "t", "HER2⊕ breast cancer drug?", "**Trastuzumab**", "x-breastca"],
    ["rp93", "f", "t", "BPH drug options?", "**α1-blockers** (tamsulosin, terazosin), **finasteride** (months), **tadalafil**; TURP", "x-bph"],
    ["rp94", "f", "t", "Advanced prostate cancer drugs?", "Continuous **leuprolide** or **degarelix**; **flutamide**/bicalutamide; **abiraterone**", "x-prostateca"],
    ["rp95", "f", "t", "Ischemic priapism treatment?", "**Corporal aspiration**, **intracavernosal phenylephrine**, surgical decompression", "x-priapism"],
    ["rp96", "f", "t", "Testicular torsion management?", "Detorsion + **orchiopexy within 6 h** (bilateral); orchiectomy if nonviable", "x-torsion"],
    ["rp97", "f", "t", "Cryptorchidism — when to operate?", "**Orchiopexy before age 2** (most descend by 6 months)", "x-cryptorchidism"],
    ["rp98", "c", "t", "Testicular mass — why no biopsy?", "Risk of **seeding** → radical orchiectomy instead", "x-testtumor"],
    ["rp99", "f", "t", "Seminoma — key treatment feature?", "Highly **radiosensitive**", "x-testtumor"],
    ["rp100", "f", "t", "Central precocious puberty treatment?", "**Continuous GnRH agonist**", "x-precocious"],
    ["rp101", "f", "t", "Turner syndrome — short stature treatment?", "**Growth hormone**", "x-turner"],
    ["rp102", "f", "t", "Androgen insensitivity — what about the testes?", "**Remove them** (malignancy risk)", "x-cais"],
    ["rp103", "f", "t", "Peyronie disease treatment?", "Surgery or **collagenase** injections once curvature stabilizes", "x-peyronie"],
    ["rp104", "f", "t", "Varicocele — when and how to treat?", "Pain or infertility → **surgical ligation** or **embolization**", "x-varicocele"],
    ["rp105", "f", "t", "Erectile dysfunction — drug and its contraindication?", "**PDE-5 inhibitors**; never with **nitrates**", "x-ed"]
  ]
};
