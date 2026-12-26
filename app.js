/* =========================================================
   MOSTAFA SAAD — DUAL-TRACK PORTFOLIO CONFIG
   ========================================================= */
const PROFILE_CONFIG = {
  name: 'Mostafa Saad',
  email: 'mostafasaad0091@gmail.com',
  phone: '+20 101 009 8727',
  phoneRaw: '+201010098727',
  whatsapp: 'https://wa.me/201010098727',
  linkedin: 'https://www.linkedin.com/in/mostafa-saad-171086191/',
  github: 'https://github.com/mostafasaad91',
  substack: 'https://mostafasaad.substack.com/',
  x: 'https://x.com/TacTical_41',
  liveBaseUrl: 'https://mostafasaad91.github.io/',
  powerBiUrl:
    'https://app.powerbi.com/view?r=eyJrIjoiODk5NTM5YjQtMTk4Ny00NGU2LWFiMzUtYTg1N2YwZDUyYWU4IiwidCI6ImI3YTMxZDI1LWYyMzMtNGM4ZC05ODM0LTdiMjVlZDVlMWU4YSIsImMiOjh9',
};

/* =========================================================
   BILINGUAL TRANSLATIONS (EN / AR)
   ========================================================= */
const TRANSLATIONS = {
  en: {
    nav_data_track: 'Data & BI Track',
    nav_foot_track: 'Football Lab',
    nav_insights: 'Insights',
    nav_exp: 'Experience',
    nav_contact: 'Contact',
    nav_cta: 'Hire / Collaborate',
    hero_badge: 'AL JIZAH, EGYPT · OPEN TO REMOTE & ON-SITE',
    hero_title_1: 'Turning Business & Football Data into',
    hero_title_2: 'Actionable Intelligence',
    cv_data_short: '⬇ Data CV (PDF)',
    cv_foot_short: '⬇ Football CV (PDF)',
    cv_data_btn: '⬇ Data Analyst CV (PDF)',
    cv_foot_btn: '⬇ Football Analyst CV (PDF)',
    pbi_gallery_hint: 'ALL 6 DASHBOARD PAGES (CLICK ANY PAGE TO ZOOM):',
    posters_eyebrow: '// VISUAL OUTPUT · 4:5 AMOLED POSTER SUITE',
    posters_title: 'Automated AMOLED Match Posters Gallery',
    posters_desc:
      'Click any 4:5 poster board to inspect full resolution — showcasing the AMOLED visual language of my Football-Match-Analysis toolkit.',
    pos_1: 'Shot Map & xG Race',
    pos_2: 'Passing Sonar & Field Tilt',
    pos_3: 'PPDA & Possession Funnel',
    pos_4: 'Player Role Percentiles',
    ins_eyebrow: '// ANALYTICAL WRITING & BREAKDOWNS',
    ins_title: 'Data & Tactical Insights',
    ins_desc:
      'Concise methodology notes and evidence-led write-ups connecting SQL/ML rigor with executive and coaching clarity.',
    art_1_t: 'Where Does $110M Leak? Point-in-Time Margins & 90x Basket Lift',
    art_1_d:
      'Why using current standard cost distorts historical profit margins, and how writing Python K-Means RFM clusters directly back into SQL Server creates one source of truth for Power BI.',
    art_2_t: 'Beyond Shot Counts: Reading Control via xG, xT/100, PPDA & Field Tilt',
    art_2_d:
      'How combining territorial dominance (Field Tilt), pressing aggression (PPDA), and Expected Threat per 100 touches separates sustainable match control from noisy scorelines.',
    art_3_t: 'Bulletproof Coding Systems: Auditing Multi-Source Archival Datasets',
    art_3_d:
      'Practical lessons from 7+ research & heritage datasets: designing base-ID keys, catching silent duplicate/typo traps, and turning messy spreadsheets into reliable SQL models.',
    read_article: 'Read Breakdown →',
    bento_yrs: 'Years',
    bento_exp_desc: 'Leading 7+ archival, BI & analytics datasets, supervising data teams, and teaching advanced Excel workshops.',
    bento_t1: 'Business BI & ML',
    bento_t2: 'Football Performance Lab',
    rfm_eyebrow: '// INTERACTIVE BUSINESS ML PLAYGROUND',
    rfm_title: 'Live K-Means RFM Customer Segmentation Simulator',
    rfm_desc:
      'Inspired by my AdventureWorks 2022 Python → SQL pipeline: adjust Recency, Frequency & Monetary spend to watch K-Means (k=4) classify the customer on a live scatter plot with business actions and SQL write-back.',
    rfm_plot_hdr: 'LIVE K-MEANS CLUSTER MAP (k=4)',
    rfm_presets: 'PROFILES:',
    rfm_seg_lbl: 'PREDICTED K-MEANS SEGMENT',
    rfm_r_lbl: 'Recency (Days Since Last Order)',
    rfm_f_lbl: 'Frequency (Total Orders)',
    rfm_m_lbl: 'Monetary (Lifetime Spend USD)',
    rfm_action_lbl: 'RECOMMENDED BUSINESS ACTION',
    split_eyebrow: '// DUAL-RENDERER SHOWCASE · #000000 ⇄ #F5F5F5',
    split_title: 'AMOLED vs. Print Light (Ink & Petrol) Split Comparison',
    split_desc:
      'Drag the center handle left or right to inspect how my Football-Match-Analysis engine renders the exact same match board for AMOLED screens and paper print with automatic kit-color contrast lifting.',
    split_card_t: 'Built Once, Published Twice',
    split_card_d:
      'Every match run exports a dark AMOLED #000000 edition for X / mobile feeds and an Ink & Petrol #F5F5F5 edition for print briefings — dynamically lifting dark kit hues on black and darkening light kits on paper.',
    intent_lbl: 'WHAT BRINGS YOU HERE? (AUTO-TAILORS MESSAGE & LINKS)',
    int_1: '💼 Hiring: Data / BI',
    int_2: '⚽ Club / Scouting',
    int_3: '📊 Freelance / Audit',
    int_4: '🎓 Excel / BI Workshop',
    nav_stack: 'Skills',
    nav_services: 'Services',
    stack_eyebrow: '// VERIFIED TOOLKIT · CLICK ANY SKILL FOR PROOF',
    stack_title: 'Interactive Tech Stack & Project Proof Matrix',
    stack_desc:
      'Click any tool below to inspect exactly where and how it was deployed across production datasets, GitHub repos, and match reports.',
    mg_sql: '01 · SQL & DATABASES',
    mg_bi: '02 · BI & REPORTING',
    mg_py: '03 · PYTHON & MACHINE LEARNING',
    mg_foot: '04 · FOOTBALL & TACTICAL ANALYTICS',
    srv_eyebrow: '// FREELANCE, CONSULTING & TRAINING',
    srv_title: 'Services & Workshops',
    srv_desc:
      'Available for project-based engagements, club consulting, and hands-on corporate or 1-on-1 analytics workshops.',
    srv_1_t: 'Power BI Dashboards, SQL & Data Auditing',
    srv_1_d:
      'End-to-end transformation of messy spreadsheets or OLTP databases into clean star-schema models, automated Power Query pipelines, DAX KPIs, and interactive executive dashboards.',
    srv_1_b1: 'Multi-sheet ID reconciliation & anomaly QA',
    srv_1_b2: 'Interactive Power BI / Tableau reporting',
    srv_1_b3: 'Customer segmentation (RFM / K-Means) & cohorts',
    srv_2_t: 'Match, Opposition & Player Scouting Reports',
    srv_2_d:
      'Evidence-led tactical packs for clubs, agencies, and sports media: custom xG/xT event analysis, PPDA pressing maps, player role percentiles, and AMOLED visual boards.',
    srv_2_b1: 'Pre-match opposition & post-match PDF reports',
    srv_2_b2: 'Recruitment shortlists & same-role peer profiles',
    srv_2_b3: 'Bilingual delivery (Arabic & English) + 4:5 posters',
    srv_3_t: 'Advanced Excel, Power Query & BI Workshops',
    srv_3_d:
      'Practical workshops for research teams, NGOs, and analysts — built from 6+ years of supervising data teams and teaching dataset design & Excel automation.',
    srv_3_b1: 'Power Query ETL, Power Pivot & DAX foundations',
    srv_3_b2: 'Dataset coding systems & data cleaning workflows',
    srv_3_b3: 'Tailored corporate or 1-on-1 live sessions',
    srv_cta: 'Request This Service →',
    srv_cta_ws: 'Book a Workshop →',
    hero_subtitle:
      'Data Analyst with 6+ years of experience operating across two specialized tracks: Enterprise BI, SQL & Machine Learning systems, and independent Football Data & Performance Analytics.',
    track_switch_lbl: 'CHOOSE PORTFOLIO VIEW:',
    track_all: 'All Tracks',
    track_data: '📊 Business Data & BI',
    track_foot: '⚽ Football Analytics',
    hero_btn_data: 'Explore Data & BI',
    hero_btn_foot: 'Enter Football Lab ⚽',
    float_impact: 'Business BI & Football Analytics',
    stat_years: 'Data Analytics & Team Leadership',
    stat_repos: 'Real-Data Flagship GitHub Projects',
    stat_apps: 'Live Power BI & Web ML Dashboards',
    stat_aw: 'AdventureWorks E2E Analysis',
    stat_stars: 'GitHub Project Stars',
    stat_certs: 'FA · PFSA · FP Academy',
    show_more_biz: 'View All 7 Business Projects (+3) ↓',
    show_less_biz: 'Show Featured Top 4 ↑',
    show_more_foot: 'View All 9 Football Projects (+5) ↓',
    show_less_foot: 'Show Featured Top 4 ↑',
    biz_theater_eyebrow: '// INTERACTIVE WORKSPACE · SWITCH LIVE DASHBOARDS & ML TOOLS',
    biz_theater_title: 'Live Business BI Dashboards & Segmentation Playground',
    foot_theater_eyebrow: '// INTERACTIVE FOOTBALL LAB · SCOUTING, SIMULATORS & LIVE APPS',
    foot_theater_title: 'Live Scouting Engine, Pitch Simulators & Tactical Apps',
    data_zone_title: 'Business Intelligence, SQL & Machine Learning',
    data_zone_desc:
      'Production data warehousing, live Power BI & Excel simulators, and leak-free machine learning built on real corporate datasets.',
    copy_data_url: '🔗 Copy Track Link',
    dp_1: 'T-SQL window functions, CTEs, Star Schema views, and point-in-time profitability auditing.',
    dp_2: 'K-Means RFM clustering, cohort retention heatmaps, market basket lift, and automated QA scripts.',
    dp_3: 'PBIP source-controlled dashboards, DAX time intelligence, Power Query ETL, and Excel workshops.',
    aw_title: 'AdventureWorks — Enterprise SQL, RFM & Power BI Analytics',
    fpa_title: 'Corporate FP&A — Executive P&L, Cash Flow & Margin Suite',
    fpa_desc:
      '6-page CFO Power BI suite (34 DAX, What-If margin simulator) backed by a SQL Server Star Schema over 10 years of audited SEC filings ($3.01T revenue).',
    retail_title: 'UK Retail — CLV Prediction, Survival & Market Basket Engine',
    retail_desc:
      'Multi-sheet Excel (1.067M rows) to SQLite Star Schema (£17.07M GMV), Stacking CLV, Kaplan-Meier survival, SVD bundles, and an 8-sheet live Excel workbook.',
    olist_title: 'Olist Supply Chain — SLA Risk, GMV Forecasting & BI',
    olist_desc:
      'End-to-end analytics across 99,441 Brazilian orders: zero-fan-out SQL Star Schema, LightGBM SLA risk (+45.4% ROI), 3.50% MAPE forecast, and 6-sheet Excel simulator.',
    aw_desc:
      'SQL Server ($110M, 72 tables) connected via pyodbc for K-Means RFM DB write-back, point-in-time margins, >90x basket lift, and a 6-page Power BI report.',
    telco_title: 'Telco Churn — Predictive Modeling & Retention ROI',
    telco_desc:
      'Zero-leakage churn pipeline on 7,043 subscribers: 5-model benchmark (XGBoost 0.848 AUC), profit-curve threshold optimization (+27.2% ROI), and SHAP action lists.',
    credit_title: 'FinTech Credit Risk — Basel III Scorecard & Expected Loss',
    credit_desc:
      'Credit scoring across 30,000 bank clients: SQL QA cleaning, WoE/IV audit, LightGBM 300–850 scorecard (KS 0.429), and NT$29.6M Basel Expected Loss.',
    arch_title: 'Archival & Cultural Heritage Database Systems',
    arch_desc:
      'Led 7+ institutional research datasets, designing coding taxonomies, automated Python/Power Query ID reconciliation, and executive BI reporting.',
    pbi_title: '6-Page Executive Power BI Dashboard (Live)',
    pbi_load_btn: '▶ Load Interactive Dashboard',
    pbi_launch: '▶ Launch Live 6-Page Power BI Report',
    fpa_live_title: '6-Page Corporate FP&A P&L, Cash Flow & What-If Power BI Suite (Live)',
    fpa_load_btn: '▶ Load FP&A Power BI',
    fpa_launch: '▶ Launch Live 6-Page Corporate FP&A Power BI Suite',
    retail_live_title: '4-Page UK Retail 1M+ CLV, Survival, Anomalies & SVD Basket App (Live)',
    retail_load_btn: '▶ Load 1M+ CLV Dashboard',
    retail_launch: '▶ Launch Live 4-Page 1.067M Retail Data Science App',
    olist_live_title: '4-Page Olist Executive BI, Forecast & LightGBM Queue (Live)',
    olist_load_btn: '▶ Load Olist Dashboard',
    olist_launch: '▶ Launch Live 4-Page Olist BI & ML Dashboard',
    sbxg_live_title: '3-Page StatsBomb xG Calibration & 3,685-Shot Pitch Explorer (Live)',
    sbxg_load_btn: '▶ Load xG Explorer',
    sbxg_launch: '▶ Launch Live 3,685-Shot StatsBomb xG Dashboard',
    vaep_live_title: 'Interactive 12×8 Markov xT Pitch Simulator & 361-Player VAEP App (Live)',
    vaep_load_btn: '▶ Load xT & VAEP App',
    vaep_launch: '▶ Launch Live Markov xT Pitch Simulator & VAEP Explorer',
    press_live_title: 'Counter-Pressing Survival, PPDA & Tactical Style Intelligence App (Live)',
    press_load_btn: '▶ Load Tactical Lab',
    press_launch: '▶ Launch Live Pressing & Counter-Pressing Survival Lab',
    foot_zone_title: 'Football Analytics, xG/xT/VAEP & Scouting',
    foot_zone_desc:
      'Club-grade event valuation, survival pressing analytics, and recruitment similarity engines on official Opta & StatsBomb data.',
    copy_foot_url: '🔗 Copy Track Link',
    fma_title: 'Football Match Analysis — Automated Tactical Pipeline',
    fma_desc:
      'Python toolkit turning 1 WhoScored/Opta URL into xG/xT/xGChain models, passing sonars, 8 AMOLED & Light posters, PDF report, and SQLite archive.',
    pc360_title: '360 Spatial Pitch Control, Voronoi & Passing Networks',
    pc360_desc:
      'Continuous Pitch Control, clipped Voronoi area, line-breaking packing & Fiedler λ₂ passing networks across 487K StatsBomb 360 frames (0.921 AUC, +0.026).',
    sp360_title: 'Set-Piece & Corner Kick 360 Spatial Intelligence',
    sp360_desc:
      'Analyzes 3,911 dead balls & 1,425 corners (833 360 box frames): Central 6-Yd (3.99 xG/100), Zonal vs Man-Tight classifier, xCorner ML & specialists.',
    milp_title: 'Causal Substitutions, Fatigue Decay & MILP Squad Optimizer',
    milp_desc:
      'Natural spline fatigue (-22.8% press), +63.1% fresh-sub surge, PSM-DiD causal early-sub lift (+6.88% tilt), and exact HiGHS 0-1 MILP XI optimizer.',
    vaep_title: 'Football Action Valuation — Markov xT, VAEP & xPass Engine',
    vaep_desc:
      'Values all 543,651 StatsBomb events across 149 matches via 12×8 Bellman xT, zero-leakage LightGBM VAEP + TreeSHAP, and xPass risk-reward modeling.',
    press_title: 'Football Tactical Intelligence — Pressing, Survival & Build-Up',
    press_desc:
      'Tests the 5-Second Rule via Kaplan-Meier survival (19.4K losses), proves Field Tilt→xG (ρ=0.618), maps Zone 14 traps (49.7% shot), and clusters champions.',
    sbxg_title: 'StatsBomb 360 — Freeze-Frame xG Calibration Model',
    sbxg_desc:
      'Match-grouped xG benchmark across 3,685 shots proving 360 defender/GK coordinates cut Log-Loss by -0.0236 (0.816 AUC vs official 0.827).',
    scsim_title: 'Football Scouting — Tactical Role & Similarity Engine',
    scsim_desc:
      'Unsupervised recruitment engine over 1,305 StatsBomb players (361 eligible) surfacing same-role twins: Wirtz → Yamal (96%) & Xhaka → Vitinha (92%).',
    scout_title: 'Match, Opposition & Player Recruitment Scouting',
    scout_desc:
      'Actionable pre-match opposition briefs and player role dossiers translating PPDA, Field Tilt, and xT/100 touches for coaching staff.',
    sim_eyebrow: '// INTERACTIVE FOOTBALL ML PLAYGROUND',
    sim_title: 'Live Expected Goals (xG) Model Simulator',
    sim_desc:
      'Click anywhere on the pitch, adjust shot context, or press Auto-Demo to inspect live xG probability and SHAP-style feature impacts.',
    sim_click_hint: 'CLICK ON PITCH TO PLACE SHOT',
    sim_presets: 'PRESETS:',
    sim_prob_label: 'PREDICTED GOAL PROBABILITY',
    sim_body: 'Body Part',
    sim_assist: 'Situation / Assist',
    sim_pressure: 'Defensive Pressure (Defenders in Cone)',
    sim_shap: 'MODEL FEATURE IMPACT (LOG-ODDS CONTRIBUTION)',
    twin_eyebrow: '// LIVE STATSBOMB RECRUITMENT ENGINE · 361 REAL PLAYERS',
    twin_title: 'Live StatsBomb Player Twin Finder (Cosine Similarity)',
    twin_desc:
      'Powered directly by my 361-player StatsBomb Open Data scouting database (WC 2022, Euro 2024 & Invincible Leverkusen 23/24): search any outfield player to compute real-time 13D standardized Cosine Similarity twins, same-role percentiles, and 2D PCA tactical proximity.',
    twin_same_role: 'Same Role Only',
    twin_stars: 'STARS:',
    twin_top5_lbl: 'TOP-5 STATISTICAL TWINS (CLICK TO COMPARE)',
    twin_h2h_lbl: 'HEAD-TO-HEAD SAME-ROLE PERCENTILES (0–100)',
    twin_pca_lbl: 'LIVE 2D PCA TACTICAL SPACE (56.3% VAR · k=4)',
    proj_details: 'Case Study & Code →',
    career_eyebrow: '// TRACK RECORD',
    career_title: 'Experience & Education',
    role_1_t: 'Digital Archivist & Cultural Data Analyst · Metadata Archivist',
    role_1_d:
      'Managing cultural heritage datasets, metadata standardization, cross-database ID reconciliation, and analytical reporting.',
    role_2_t: 'Freelance Data Analyst & Football Performance Analyst',
    role_2_d:
      'End-to-end client BI & data cleaning pipelines (Excel Power Query, Power BI, DAX, SQL, Python) alongside independent football xG/xT modeling, automated match reports, and scouting analytics.',
    role_3_t: 'Senior Data Analyst & Archive Officer (prev. Junior Analyst)',
    role_3_d:
      'Led 7+ archival & social-research dataset projects, designed data coding systems & forecasting indicators in Excel & Power BI, supervised data teams, and taught advanced Excel workshops.',
    role_4_t: 'Content Writer',
    role_4_d:
      'Authored analytical & literary reviews, sharpening clear, structured written communication across Arabic and English audiences.',
    edu_tag: 'EDUCATION',
    edu_deg: "Bachelor's Degree, Business Administration & Management",
    share_tag: 'SMART ROLE-SPECIFIC LINKS',
    share_desc: 'Applying for a specific role? Share a focused link directly to either track:',
    langs_tag: 'BILINGUAL DELIVERY',
    langs_desc:
      'Executive BI dashboards, tactical match reports, and technical documentation delivered fluently in English & Arabic.',
    contact_eyebrow: "// LET'S COLLABORATE",
    contact_title: 'Looking for a Data, BI/ML or Football Analyst?',
    contact_desc:
      'Open to Data Analyst, BI/ML, and Football Data / Performance Analyst roles — remote or on-site, plus freelance consulting & Excel/BI workshops.',
    form_name: 'Your Name',
    form_email: 'Email Address',
    form_msg: 'Role or Project Details',
    form_send: 'Open Email Draft / Send',
    footer_built: 'Turning business and football data into decisions.',
    modal_approach: 'Technical Architecture & Impact',
  },
  ar: {
    nav_data_track: 'مسار البيانات و BI',
    nav_foot_track: 'معمل كرة القدم',
    nav_insights: 'مقالات وتحليلات',
    nav_exp: 'الخبرات',
    nav_contact: 'تواصل معي',
    nav_cta: 'تواصل للعمل',
    hero_badge: 'الجيزة، مصر · متاح عن بُعد أو حضوري',
    hero_title_1: 'أحوّل بيانات الأعمال وكرة القدم إلى',
    hero_title_2: 'ذكاء تحليلي وقرارات دقيقة',
    cv_data_short: '⬇ CV محلل بيانات (PDF)',
    cv_foot_short: '⬇ CV محلل كرة قدم (PDF)',
    cv_data_btn: '⬇ تحميل CV محلل البيانات (PDF)',
    cv_foot_btn: '⬇ تحميل CV محلل كرة القدم (PDF)',
    pbi_gallery_hint: 'جميع صفحات لوحة Power BI الست (اضغط على أي صفحة للتكبير):',
    posters_eyebrow: '// مخرجات بصرية · بوسترات 4:5 AMOLED',
    posters_title: 'معرض بوسترات تحليل المباريات (AMOLED)',
    posters_desc:
      'اضغط على أي بوستر لعرضه بالحجم الكامل — يعكس الهوية البصرية لبرنامج Football-Match-Analysis.',
    pos_1: 'خريطة التسديدات وسباق xG',
    pos_2: 'سونار التمريرات و Field Tilt',
    pos_3: 'شدة الضغط PPDA وقمع الاستحواذ',
    pos_4: 'ملف ومئويات دور اللاعب',
    ins_eyebrow: '// مقالات وتحليلات مختصرة',
    ins_title: 'مقالات وتحليلات في البيانات وكرة القدم',
    ins_desc:
      'خلاصات منهجية وتحليلات مبنية على الأدلة تربط دقة SQL وتعلم الآلة بوضوح القرار التنفيذي والتكتيكي.',
    art_1_t: 'أين تتسرب أرباح $110M؟ الهوامش التاريخية وحزم البيع المتقاطع 90x',
    art_1_d:
      'لماذا يشوّه استخدام التكلفة الحالية حساب الأرباح التاريخية، وكيف يؤدي حفظ نتائج K-Means RFM من Python مباشرة في SQL Server لبناء مصدر بيانات واحد لـ Power BI.',
    art_2_t: 'ما وراء عدد التسديدات: قراءة السيطرة عبر xG و xT و PPDA و Field Tilt',
    art_2_d:
      'كيف يكشف الدمج بين السيطرة الميدانية وشراسة الضغط والتهديد المتوقع لكل 100 لمسة حقيقة الأداء بعيداً عن ضجيج النتيجة النهائية.',
    art_3_t: 'تصميم أنظمة تكويد محصّنة: دروس من تدقيق +7 قواعد بيانات أرشيفية',
    art_3_d:
      'خبرة عملية من قواعد بيانات التراث والأبحاث: بناء المفاتيح الأساسية، اكتشاف التكرارات والأخطاء الصامتة، وتحويل الجداول المتفرقة لنماذج SQL موثوقة.',
    read_article: 'اقرأ التحليل ←',
    bento_yrs: 'سنوات',
    bento_exp_desc: 'قيادة +7 قواعد بيانات أرشيفية وتحليلية، الإشراف على فرق البيانات، وتقديم ورش Excel متقدمة.',
    bento_t1: 'ذكاء الأعمال وتعلم الآلة',
    bento_t2: 'معمل تحليل كرة القدم',
    rfm_eyebrow: '// تجربة تعلم آلي تفاعلية للأعمال',
    rfm_title: 'محاكي تقسيم العملاء بـ K-Means RFM المباشر',
    rfm_desc:
      'مستوحى من مشروع AdventureWorks 2022: حرّك مؤشرات الحداثة والتكرار والإنفاق لتشاهد نموذج K-Means (k=4) يصنّف العميل لحظياً على خريطة العناقيد مع التوصية التجارية وكود SQL.',
    rfm_plot_hdr: 'خريطة عناقيد K-Means المباشرة (k=4)',
    rfm_presets: 'أمثلة عملاء:',
    rfm_seg_lbl: 'الشريحة المتوقعة (K-Means Segment)',
    rfm_r_lbl: 'الحداثة (أيام منذ آخر طلب)',
    rfm_f_lbl: 'التكرار (عدد الطلبات)',
    rfm_m_lbl: 'القيمة (إجمالي الإنفاق بالدولار)',
    rfm_action_lbl: 'التوصية التجارية المقترحة',
    split_eyebrow: '// مقارنة بصرية · AMOLED #000000 ⇄ طباعة #F5F5F5',
    split_title: 'مقارنة تفاعلية: نسخة AMOLED مقابل نسخة الطباعة الفاتحة',
    split_desc:
      'اسحب الخط الفاصل يميناً ويساراً لترى كيف يصدّر محرك Football-Match-Analysis نفس اللوحة التكتيكية بنسختين مع ضبط تلقائي لتباين ألوان القمصان.',
    split_card_t: 'تُبنى مرة واحدة وتُنشر بنسختين',
    split_card_d:
      'كل تشغيل ينتج نسخة AMOLED سوداء للسوشيال والموبايل ونسخة Ink & Petrol فاتحة للتقارير المطبوعة مع رفع ذكي لتباين الألوان الداكنة والفاتحة.',
    intent_lbl: 'ما هدف تواصلك؟ (يخصّص الروابط والرسالة تلقائياً)',
    int_1: '💼 توظيف: Data / BI',
    int_2: '⚽ نادي / سكاوتنج',
    int_3: '📊 مشروع Freelance',
    int_4: '🎓 ورشة Excel / Power BI',
    nav_stack: 'المهارات',
    nav_services: 'الخدمات',
    stack_eyebrow: '// أدوات مثبتة بالمشاريع · اضغط أي مهارة للتفاصيل',
    stack_title: 'مصفوفة المهارات التفاعلية وإثبات التطبيق',
    stack_desc:
      'اضغط على أي أداة بالأسفل لترى فوراً أين وكيف تم تطبيقها فعلياً في قواعد البيانات ومشاريع GitHub وتقارير المباريات.',
    mg_sql: '01 · قواعد البيانات و SQL',
    mg_bi: '02 · ذكاء الأعمال والتقارير (BI)',
    mg_py: '03 · PYTHON وتعلم الآلة',
    mg_foot: '04 · تحليل كرة القدم التكتيكي',
    srv_eyebrow: '// العمل الحر والاستشارات والتدريب',
    srv_title: 'الخدمات وورش العمل',
    srv_desc:
      'متاح للمشاريع الاستشارية، تقارير الأندية والوكالات، وتقديم ورش عمل عملية للشركات والأفراد.',
    srv_1_t: 'لوحات Power BI وهندسة SQL وتدقيق البيانات',
    srv_1_d:
      'تحويل الجداول المتفرقة وقواعد البيانات إلى نماذج Star Schema نظيفة، خطوط Power Query مؤتمتة، مقاييس DAX، ولوحات تنفيذية تفاعلية.',
    srv_1_b1: 'مطابقة الأكواد بين الجداول واكتشاف الأخطاء آلياً',
    srv_1_b2: 'لوحات Power BI و Tableau تفاعلية لصناع القرار',
    srv_1_b3: 'تقسيم العملاء (RFM / K-Means) وتحليل الأفواج',
    srv_2_t: 'تقارير تحليل المباريات والخصوم والسكاوتنج',
    srv_2_d:
      'حزم تحليل تكتيكي مبنية على الأدلة للأندية والوكالات والإعلام الرياضي: نماذج xG/xT، خرائط PPDA، مئويات اللاعبين، وبوسترات AMOLED.',
    srv_2_b1: 'تقارير ما قبل المباراة (الخصم) وما بعدها بصيغة PDF',
    srv_2_b2: 'قوائم ترشيح لاعبين وملفات أدوار مقارنة بنظراء المركز',
    srv_2_b3: 'تسليم بالعربية والإنجليزية + بوسترات 4:5 جاهزة للنشر',
    srv_3_t: 'ورش عمل Excel المتقدم و Power Query و Power BI',
    srv_3_d:
      'تدريب عملي لفرق البحث والمؤسسات والمحللين — مبني على خبرة +6 سنوات في الإشراف على فرق البيانات وتصميم قواعد البيانات.',
    srv_3_b1: 'أساسيات واحتراف Power Query و Power Pivot و DAX',
    srv_3_b2: 'تصميم أنظمة التكويد ومنهجيات تنظيف البيانات',
    srv_3_b3: 'جلسات مخصصة للشركات أو تدريب فردي 1-on-1',
    srv_cta: 'اطلب هذه الخدمة ←',
    srv_cta_ws: 'احجز ورشة عمل ←',
    hero_subtitle:
      'محلل بيانات بخبرة +6 سنوات أعمل عبر مسارين متخصصين منفصلين: أنظمة ذكاء الأعمال وقواعد البيانات وتعلم الآلة (SQL / Python / Power BI)، ومعمل تحليل بيانات وأداء كرة القدم.',
    track_switch_lbl: 'اختر مجال العرض:',
    track_all: 'المسارين معاً',
    track_data: '📊 تحليل البيانات و BI',
    track_foot: '⚽ تحليل كرة القدم',
    hero_btn_data: 'استعرض مسار البيانات و BI',
    hero_btn_foot: 'ادخل معمل كرة القدم ⚽',
    float_impact: 'مساران: BI الأعمال + كرة القدم',
    stat_years: 'خبرة في تحليل البيانات وقيادة الفرق',
    stat_repos: 'مشروع مفتوح المصدر ببيانات حقيقية',
    stat_apps: 'لوحات Power BI وتطبيقات ML تفاعلية لايف',
    stat_aw: 'تحليل مبيعات AdventureWorks',
    stat_stars: 'نجمة على مشاريع GitHub',
    stat_certs: 'شهادات FA و PFSA و FP Academy',
    show_more_biz: 'عرض كل مشاريع البيزنس والـ BI (+3) ↓',
    show_less_biz: 'عرض أهم 4 مشاريع فقط ↑',
    show_more_foot: 'عرض كل مشاريع الكورة الـ 9 (+5) ↓',
    show_less_foot: 'عرض أهم 4 مشاريع فقط ↑',
    biz_theater_eyebrow: '// مساحة تفاعلية · بدّل بين الداشبوردات الحية والمحاكيات',
    biz_theater_title: 'لوحات ذكاء الأعمال الحية ومحاكي تقسيم العملاء',
    foot_theater_eyebrow: '// معمل الكرة التفاعلي · سكاوتنج وملاعب وتطبيقات لايف',
    foot_theater_title: 'محرك السكاوتنج، محاكيات الملعب والتطبيقات التكتيكية',
    data_zone_title: 'ذكاء الأعمال و SQL وتعلم الآلة',
    data_zone_desc:
      'مستودعات بيانات SQL، لوحات Power BI و Excel تفاعلية حية، ونماذج تعلم آلي بدون تسرب مبنية على بيانات شركات حقيقية.',
    copy_data_url: '🔗 نسخ رابط المسار',
    dp_1: 'استعلامات T-SQL المتقدمة (Window Functions & CTEs)، نماذج Star Schema، وتدقيق الربحية الزمنية.',
    dp_2: 'تقسيم العملاء بـ K-Means RFM، خرائط الاحتفاظ بالأفواج (Cohorts)، تحليل سلة المشتريات، وفحص الجودة بـ Python.',
    dp_3: 'لوحات Power BI (PBIP)، مقاييس DAX للذكاء الزمني، أتمتة Power Query، وورش عمل Excel متقدمة.',
    aw_title: 'AdventureWorks — تحليل مبيعات SQL و RFM و Power BI',
    fpa_title: 'منظومة FP&A التنفيذية وتحليل القوائم المالية (Power BI)',
    fpa_desc:
      'منصة Power BI للـ CFO من 6 صفحات (34 مقياس DAX ومحاكي What-If) متصلة بـ SQL Server لبيانات SEC الرسمية لـ 12 شركة ($3.01 تريليون إيرادات).',
    retail_title: 'منظومة علم البيانات وتوقع CLV والبقاء (1.067 مليون صف)',
    retail_desc:
      'شيتان إكسيل (1.067M معاملة) إلى SQLite Star Schema (£17.07M مبيعات)، نموذج Stacking CLV، تحليل البقاء، وملف Excel من 8 شيتات بمعادلات حية.',
    olist_title: 'Olist Supply Chain — مخاطر الشحن وتوقع المبيعات و BI',
    olist_desc:
      'تحليل متكامل لـ 99,441 طلب برازيلي: SQL Star Schema، نموذج LightGBM لمخاطر التأخير (+45.4% عائد)، توقع 3.50% MAPE، ومحاكي Excel من 6 شيتات.',
    aw_desc:
      'ربط SQL Server ($110M عبر 72 جدولاً) بـ Python لحفظ عناقيد K-Means RFM في قاعدة البيانات، هوامش تاريخية، ولوحة Power BI من 6 صفحات.',
    telco_title: 'توقع تسرب العملاء (Churn) وتعظيم عائد الاحتفاظ',
    telco_desc:
      'نموذج تعلم آلة على 7,043 مشترك: مقارنة 5 نماذج (XGBoost بدقة 0.848 AUC)، تحسين عتبة الربح (+27.2% عائد صافي)، وتفسيرات SHAP.',
    credit_title: 'بطاقة المخاطر الائتمانية وخسائر بازل المتوقعة (Basel III)',
    credit_desc:
      'تقييم ائتماني لـ 30,000 عميل بنكي: تنظيف SQL، تحليل WoE/IV، بطاقة LightGBM 300–850 (KS 0.429)، وحساب خسائر بازل المتوقعة.',
    arch_title: 'أنظمة قواعد بيانات التراث والأرشيف البحثي',
    arch_desc:
      'قيادة +7 قواعد بيانات بحثية ومؤسسية، تصميم أنظمة التكويد، مطابقة الأكواد آلياً بـ Python و Power Query، وإشراف الفرق.',
    pbi_title: 'لوحة Power BI التنفيذية التفاعلية (6 صفحات لايف)',
    pbi_load_btn: '▶ تشغيل اللوحة التفاعلية',
    pbi_launch: '▶ افتح تقرير Power BI التفاعلي (6 صفحات)',
    fpa_live_title: 'لوحة Power BI التنفيذية للـ FP&A والقوائم المالية (6 صفحات لايف · $3.01T)',
    fpa_load_btn: '▶ تشغيل لوحة FP&A',
    fpa_launch: '▶ افتح لوحة Corporate FP&A التفاعلية (6 صفحات Power BI)',
    retail_live_title: 'لوحة علم البيانات التفاعلية لـ 1.067 مليون صف (CLV والبقاء والشذوذ وسلة المشتريات لايف)',
    retail_load_btn: '▶ تشغيل لوحة 1M+ CLV',
    retail_launch: '▶ افتح تطبيق علم البيانات التفاعلي (1,067,371 صف حقيقي)',
    olist_live_title: 'لوحة Olist التنفيذية التفاعلية (4 صفحات: GMV و SLA و LightGBM لايف)',
    olist_load_btn: '▶ تشغيل لوحة Olist',
    olist_launch: '▶ افتح لوحة Olist التفاعلية (99,441 طلب حقيقي)',
    sbxg_live_title: 'لوحة StatsBomb xG التفاعلية ومستكشف 3,685 تسديدة (3 صفحات لايف)',
    sbxg_load_btn: '▶ تشغيل مستكشف xG',
    sbxg_launch: '▶ افتح مستكشف 3,685 تسديدة حقيقية (StatsBomb 360)',
    vaep_live_title: 'محاكي التهديد المتوقع Markov xT وداشبورد VAEP لـ 361 لاعب (لايف)',
    vaep_load_btn: '▶ تشغيل محاكي xT و VAEP',
    vaep_launch: '▶ افتح محاكي ملعب Markov xT التفاعلي وترتيب VAEP',
    press_live_title: 'منصة الذكاء التكتيكي ومنحنيات البقاء للضغط العكسي 5 ثوانٍ (لايف)',
    press_load_btn: '▶ تشغيل معمل الضغط',
    press_launch: '▶ افتح تطبيق الضغط العكسي Kaplan-Meier وأنماط اللعب',
    foot_zone_title: 'تحليل كرة القدم، نماذج xG/xT/VAEP والسكاوتنج',
    foot_zone_desc:
      'تقييم كل لمسة بالملعب، تحليل البقاء للضغط العكسي، ومحركات اكتشاف البدائل على بيانات Opta و StatsBomb الرسمية.',
    copy_foot_url: '🔗 نسخ رابط المسار',
    fma_title: 'Football Match Analysis — منصة تحليل المباريات المؤتمتة',
    fma_desc:
      'محرك Python يحوّل رابط WhoScored/Opta واحد إلى نماذج xG/xT/PPDA و8 بوسترات AMOLED و Light وتقرير PDF وأرشيف SQLite.',
    pc360_title: 'السيطرة المكانية 360 (Pitch Control و Voronoi) وشبكات التمرير',
    pc360_desc:
      'خرائط Pitch Control و Voronoi وكسر الخطوط وشبكات التمرير (Fiedler λ₂) على 487 ألف لقطة 360 (دقة 0.921 AUC بزيادة +0.026).',
    sp360_title: 'ذكاء الكرات الثابتة والركنيات ببيانات 360 (Set-Piece Lab)',
    sp360_desc:
      'تحليل 3,911 كرة ثابتة و1,425 ركنية (833 لقطة 360): منطقة الـ 6 ياردات (3.99 xG/100)، تصنيف Zonal مقابل Man-Tight، ونموذج xCorner.',
    milp_title: 'الاستدلال السببي للتبديلات والإجهاد ومحرك MILP للتشكيل الأمثل',
    milp_desc:
      'منحنيات الإجهاد (-22.8% ضغط)، قفزة البدلاء (+63.1% ضغط)، الأثر السببي للتبديل المبكر (+6.88% سيطرة)، واختيار التشكيل الأمثل بـ HiGHS MILP.',
    vaep_title: 'تقييم كل لمسة — محرك Markov xT و VAEP و xPass',
    vaep_desc:
      'تقييم 543,651 حدث رسمي عبر 149 مباراة بمصفوفة Markov xT (12×8) ونموذج LightGBM VAEP + TreeSHAP ومخاطرة التمرير xPass.',
    press_title: 'الذكاء التكتيكي — الضغط، بقاء الـ 5 ثوانٍ وبناء اللعب',
    press_desc:
      'اختبار قاعدة الـ 5 ثوانٍ بـ Kaplan-Meier (19.4 ألف فقدان)، إثبات Field Tilt→xG (ρ=0.618)، وفخاخ Zone 14 (49.7% تسديد).',
    sbxg_title: 'معمل معايرة الأهداف المتوقعة (xG) و Freeze-Frame',
    sbxg_desc:
      'معايرة xG على 3,685 تسديدة حقيقية تثبت أن إحداثيات المدافعين والحارس تخفض Log-Loss بـ -0.0236 (0.816 AUC مقابل 0.827).',
    scsim_title: 'محرك السكاوتنج واكتشاف البدائل (Cosine Similarity)',
    scsim_desc:
      'نظام توظيف على 1,305 لاعب StatsBomb يرشّح أقرب البدائل داخل نفس المركز: لامين يامال (96% لفيرتز) وفيتينيا (92% لتشاكا).',
    scout_title: 'تقارير تحليل الخصوم واستكشاف اللاعبين',
    scout_desc:
      'ملفات تكتيكية مختصرة قبل وبعد المباريات تحوّل مؤشرات PPDA و Field Tilt و xT/100 لمسة لقرارات فنية للمدربين.',
    sim_eyebrow: '// تجربة تعلم آلي تفاعلية لكرة القدم',
    sim_title: 'محاكي نموذج الأهداف المتوقعة (xG) المباشر',
    sim_desc:
      'اضغط في أي مكان داخل الملعب أو عدّل ظروف التسديدة أو اضغط التشغيل التلقائي لمتابعة احتمالية الهدف وتأثير كل متغير لحظياً.',
    sim_click_hint: 'اضغط على الملعب لتحديد مكان التسديدة',
    sim_presets: 'أمثلة سريعة:',
    sim_prob_label: 'احتمالية تسجيل الهدف المتوقعة (xG)',
    sim_body: 'جزء الجسم',
    sim_assist: 'نوع التمريرة / الموقف',
    sim_pressure: 'الضغط الدفاعي (المدافعون أمام التسديدة)',
    sim_shap: 'تأثير كل متغير على توقع النموذج (Feature Impact)',
    twin_eyebrow: '// محرك السكاوتنج التفاعلي · 361 لاعب حقيقي من STATSBOMB',
    twin_title: 'مكتشف توأم اللاعبين المباشر (StatsBomb Cosine Similarity)',
    twin_desc:
      'يعمل مباشرة على قاعدة بيانات السكاوتنج الحقيقية لـ 361 لاعب من StatsBomb (مونديال 2022، يورو 2024، وليفركوزن 23/24): ابحث عن أي لاعب لحساب أقرب 5 بدائل تكتيكية لحظياً بتشابه جيب التمام ومقارنة المئويات وخريطة PCA.',
    twin_same_role: 'نفس المركز فقط',
    twin_stars: 'نجوم:',
    twin_top5_lbl: 'أقرب 5 بدائل تكتيكية (اضغط للمقارنة)',
    twin_h2h_lbl: 'مقارنة المئويات داخل نفس المركز (0–100)',
    twin_pca_lbl: 'خريطة الأدوار التكتيكية PCA 2D (تباين 56.3% · k=4)',
    proj_details: 'تفاصيل المشروع والكود ←',
    career_eyebrow: '// المسيرة المهنية',
    career_title: 'الخبرات العملية والتعليم',
    role_1_t: 'محلل بيانات ثقافية وأخصائي أرشفة وميتاداتا',
    role_1_d:
      'إدارة قواعد بيانات التراث الثقافي، توحيد البيانات الوصفية، مطابقة الأكواد بين قواعد البيانات، وإعداد التقارير التحليلية.',
    role_2_t: 'محلل بيانات مستقل ومحلل أداء وبيانات كرة قدم',
    role_2_d:
      'تنفيذ مشاريع Power BI و SQL و Python للعملاء، بجانب تطوير نماذج xG/xT وتقارير المباريات المؤتمتة والسكاوتنج.',
    role_3_t: 'محلل بيانات أول ومسؤول أرشيف (وسابقاً محلل بيانات وباحث)',
    role_3_d:
      'قيادة أكثر من 7 مشاريع لقواعد البيانات البحثية والأرشيفية، تصميم أنظمة التكويد والمؤشرات التنبؤية بـ Excel و Power BI، الإشراف على الفريق، وتقديم ورش عمل متقدمة.',
    role_4_t: 'كاتب محتوى ومراجع تحليلي',
    role_4_d:
      'كتابة مقالات ومراجعات نقدية وتحليلية ساهمت في صقل مهارة السرد التحليلي الواضح بالعربية والإنجليزية.',
    edu_tag: 'التعليم',
    edu_deg: 'بكالوريوس إدارة الأعمال (عام)',
    share_tag: 'روابط ذكية مخصصة حسب الوظيفة',
    share_desc: 'بتقدم على وظيفة معينة؟ ابعت رابط مباشر يفتح المجال المناسب فقط:',
    langs_tag: 'تقارير ثنائية اللغة',
    langs_desc:
      'تقديم لوحات ذكاء الأعمال، التقارير التكتيكية، والوثائق التحليلية بطلاقة باللغتين العربية والإنجليزية.',
    contact_eyebrow: '// لنعمل معاً',
    contact_title: 'تبحث عن محلل بيانات أو BI أو محلل أداء كروي؟',
    contact_desc:
      'متاح لفرص Data Analyst و BI/ML و Football Data / Performance Analyst (عن بُعد أو حضوري)، بالإضافة إلى الاستشارات وورش Excel/BI.',
    form_name: 'الاسم',
    form_email: 'البريد الإلكتروني',
    form_msg: 'تفاصيل الفرصة أو المشروع',
    form_send: 'إرسال عبر البريد الإلكتروني',
    footer_built: 'أحوّل بيانات الأعمال وكرة القدم إلى قرارات.',
    modal_approach: 'البنية التقنية والأثر',
  },
};

/* =========================================================
   REAL GITHUB & ENTERPRISE CASE STUDIES
   ========================================================= */
const CASE_STUDIES = [
  {
    cat: { en: 'GITHUB REPO · SQL → PYTHON ML → POWER BI', ar: 'مشروع GitHub · SQL + Python + Power BI' },
    title: {
      en: 'AdventureWorks — Enterprise SQL, RFM & Power BI Analytics ($110M)',
      ar: 'AdventureWorks 2022 — تحليل مبيعات متكامل ($110M)',
    },
    summary: {
      en: 'Single-source-of-truth investigation across a 72-table OLTP SQL Server database (121K sales lines) answering 17 concrete business questions on revenue drivers, margin leaks, customer churn, and cross-sell growth.',
      ar: 'دراسة تحليلية متكاملة على قاعدة بيانات SQL Server من 72 جدولاً (121 ألف صف مبيعات) للإجابة على 17 سؤال عمل حول الإيرادات وتسرب الهوامش وسلوك العملاء.',
    },
    metrics: ['$110M Revenue · 72 Tables', 'K-Means RFM (k=4) Write-Back', 'Basket Lift > 90x · 6-Page Live BI'],
    bullets: {
      en: [
        'T-SQL: Built Sales.vw_LineProfit using point-in-time ProductCostHistory, LAG(12) YoY growth, NTILE(10) Pareto deciles, and a 6-view pbi star schema.',
        'Python (pyodbc + scikit-learn): Log-transformed RFM + K-Means (k=4 elbow method: VIP / At Risk / Hibernating / New-Promising) written straight back into dbo.CustomerSegments.',
        'Cohort & Market Basket: Confirmed ~345-day median repurchase window and uncovered drivetrain bundles with >90x lift.',
        'Power BI (PBIP): 6 interactive pages, 17 DAX measures (SAMEPERIODLASTYEAR, TOTALYTD, dynamic titles) with live public embed.',
      ],
      ar: [
        'T-SQL: بناء عرض Sales.vw_LineProfit بالتكلفة التاريخية وقت البيع، وحساب النمو السنوي بـ LAG(12) وتحليل باريتو بـ NTILE(10) ونموذج Star Schema.',
        'Python (pyodbc + scikit-learn): تقسيم RFM بـ K-Means (k=4) وكتابة النتائج مباشرة داخل جدول dbo.CustomerSegments في SQL Server.',
        'تحليل الأفواج وسلة المشتريات: إثبات دورة إعادة الشراء (~345 يوماً) واكتشاف حزم بيع متقاطع بمعامل رفع > 90 ضعفاً.',
        'Power BI (PBIP): لوحة تفاعلية من 6 صفحات و 17 مقياس DAX منشورة لايف.',
      ],
    },
    tags: ['SQL Server', 'T-SQL', 'Python', 'K-Means', 'RFM', 'Power BI (PBIP)', 'DAX'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/adventure-works-sales-analytics', cls: 'repo-link' },
      { label: 'Live 6-Page Power BI ↗', url: PROFILE_CONFIG.powerBiUrl, cls: 'repo-link live-bi' },
    ],
  },
  {
    cat: { en: 'ENTERPRISE & ARCHIVAL DATA SYSTEMS', ar: 'أنظمة قواعد البيانات والأرشيف' },
    title: {
      en: 'Archival & Cultural Heritage Database Systems',
      ar: 'أنظمة قواعد بيانات التراث والأرشيف البحثي',
    },
    summary: {
      en: 'Led dataset design, metadata coding taxonomies, cross-database QA validation, team supervision, and advanced Excel workshops across 7+ archival and social-research projects at NADIM Foundation and Daftar Ahwal.',
      ar: 'قيادة تصميم قواعد البيانات وأنظمة التكويد وتدقيق الميتاداتا والإشراف على فرق العمل وتقديم ورش Excel متقدمة عبر أكثر من 7 مشاريع أرشيفية وبحثية في مؤسسة نديم ودفتر أحوال.',
    },
    metrics: ['7+ Research Datasets', 'Automated Python/Excel QA', 'Team Lead & Workshops'],
    bullets: {
      en: [
        'Architected unified ID coding schemes and cross-sheet validation scripts detecting duplicates, typos, and key mismatches.',
        'Built Power Query ETL & Power BI reporting indicators supporting project coordinators and institutional leadership.',
        'Supervised data teams throughout project lifecycles and taught advanced Excel dataset workshops.',
      ],
      ar: [
        'تصميم أنظمة تكويد موحدة وأدوات تحقق لاكتشاف التكرارات وأخطاء الربط بين الجداول.',
        'بناء خطوط Power Query ولوحات Power BI لتوليد مؤشرات وتوقعات دقيقة للإدارة.',
        'الإشراف الفني والإداري على فرق البيانات وتقديم ورش تدريبية متقدمة في Excel.',
      ],
    },
    tags: ['Metadata Archiving', 'Data QA', 'SQL', 'Python', 'Power Query', 'Power BI'],
    links: [],
  },
  {
    cat: { en: 'GITHUB FLAGSHIP (★ 7) · PYTHON + OPTA EVENT DATA', ar: 'مشروع GitHub الرئيسي (★ 7) · تحليل كرة القدم' },
    title: {
      en: 'Football Match Analysis — Automated Tactical Pipeline',
      ar: 'Football Match Analysis — منصة تحليل المباريات المؤتمتة',
    },
    summary: {
      en: 'One WhoScored/Opta URL in → a complete evidence-led post-match package out: xG/xT models, player profiles, 8 AMOLED & Light 4:5 posters, a dynamic PDF report, publishable .docx article, and SQLite match archive.',
      ar: 'رابط مباراة WhoScored/Opta واحد يُنتج حزمة تحليل كاملة: نماذج xG/xT، ملفات اللاعبين، 8 بوسترات AMOLED و Light، تقرير PDF، مقال .docx، وأرشيف SQLite.',
    },
    metrics: ['★ 7 GitHub Stars', '8 AMOLED + Light Posters', 'xG · xT · xGChain · SQLite'],
    bullets: {
      en: [
        'Automated event pipeline computing xG, xT per 100 touches, xGChain, xGBuildup, progressive-pass share, passing sonar, and touch-density heatmaps.',
        'Dual-theme renderer generating AMOLED pure black (#000000) and Light Ink & Petrol (#F5F5F5) editions with adaptive kit-color contrast lifting.',
        'Built-in season fixture CLI across Premier League, La Liga & Serie A plus package_manifest.json provenance tracking and SQLite history replay.',
      ],
      ar: [
        'محرك مؤتمت يحسب xG و xT لكل 100 لمسة و xGChain و xGBuildup ونسبة التمريرات التقدمية وخرائط كثافة اللمس.',
        'نظام تصدير مزدوج الثيم (AMOLED أسود #000000 وثيم فاتح #F5F5F5) مع ضبط تلقائي لتباين ألوان القمصان.',
        'أداة CLI لجداول الدوري الإنجليزي والإسباني والإيطالي مع توثيق package_manifest.json وأرشيف SQLite.',
      ],
    },
    tags: ['Python', 'Opta / WhoScored', 'xG / xT', 'AMOLED Viz', 'Automated PDF', 'SQLite'],
    links: [
      { label: 'GitHub Repository (★ 7) ↗', url: 'https://github.com/mostafasaad91/Football-Match-Analysis', cls: 'repo-link emerald-link' },
    ],
  },
  {
    cat: { en: 'PERFORMANCE & SCOUTING INTELLIGENCE', ar: 'تحليل الأداء واستكشاف اللاعبين' },
    title: {
      en: 'Match, Opposition & Player Recruitment Scouting',
      ar: 'تقارير تحليل المباريات والخصوم واستكشاف اللاعبين',
    },
    summary: {
      en: 'Translating advanced match metrics—Field Tilt, PPDA pressing intensity, nested possession funnels, loss consequences, and player role percentiles—into clear English & Arabic briefs for coaches and scouts.',
      ar: 'تحويل مؤشرات المباريات المتقدمة مثل Field Tilt و PPDA وتحليل فقدان الكرة ومئويات أدوار اللاعبين إلى تقارير عملية بالعربية والإنجليزية للمدربين والكشافين.',
    },
    metrics: ['PPDA & Field Tilt', 'Role Percentiles', 'FA · PFSA · FP Academy'],
    bullets: {
      en: [
        'Evaluates team territorial control, pressing traps, box-entry routes, and score-state performance shifts.',
        'Builds role-specific player profiles requiring statistically valid peer cohorts (min 8 same-role players for percentile ranks).',
        'Combines formal scouting & coaching training (PFSA, The FA, FP Academy, England Football) with quantitative modeling.',
      ],
      ar: [
        'تقييم السيطرة الميدانية ومصائد الضغط ومسارات دخول منطقة الجزاء وتأثير حالة النتيجة.',
        'بناء ملفات أدوار للاعبين وفق معايير إحصائية دقيقة لمقارنة كل لاعب بنظرائه في نفس المركز.',
        'دمج التأهيل التدريبي والاستكشافي المعتمد (PFSA / The FA / FP Academy) مع النمذجة الكمية.',
      ],
    },
    tags: ['PPDA', 'Field Tilt', 'Scouting', 'Opposition Analysis', 'Bilingual Reports'],
    links: [
      { label: 'Football Toolkit Repo ↗', url: 'https://github.com/mostafasaad91/Football-Match-Analysis', cls: 'repo-link emerald-link' },
    ],
  },
  {
    cat: { en: 'GITHUB REPO · BUSINESS ML · SQLITE + XGBOOST + SHAP', ar: 'مشروع GitHub · تعلم الآلة للأعمال · XGBoost + SHAP' },
    title: {
      en: 'Telco Churn Explainable ML & Retention ROI Optimization',
      ar: 'توقع تسرب العملاء وتحسين العائد المالي للاحتفاظ (SHAP + ROI)',
    },
    summary: {
      en: 'Production-style retention pipeline over 7,043 real IBM Telco subscribers proving why optimizing decision thresholds for net profit outperforms default 0.50 cutoffs by +27.2% ($40,492 vs $31,835 on held-out test).',
      ar: 'نظام متكامل للتنبؤ بتسرب العملاء على 7,043 مشترك حقيقي يثبت بالأرقام أن اختيار عتبة القرار بناءً على صافي الربح يرفع العائد بنسبة +27.2% مقارنة بالعتبة التقليدية 0.50.',
    },
    metrics: ['0.8478 Test ROC-AUC', '+27.2% Net Retention Profit', '0.1347 Brier · Full SHAP'],
    bullets: {
      en: [
        'SQLite Mart QA: Preserved all 11 tenure=0 customers with blank TotalCharges via SQL imputation + explicit missing indicator (0 rows silently dropped).',
        'Zero-Leakage 60/20/20 Benchmark: Benchmarked 5 models with 5-fold CV & bootstrap 95% CIs; XGBoost won validation & achieved 0.8478 Test AUC [0.8256, 0.8688] and 0.1347 Brier.',
        'Profit-Curve Optimization: Selected 0.37 decision threshold strictly on validation, lifting held-out 12-month net retention profit from $31,835 to $40,492 (+27.2%).',
        'Explainability & QA: SHAP identified contract length, tenure, Fiber Optic & lack of OnlineSecurity as primary drivers; verified by automated pytest-style pipeline tests.',
      ],
      ar: [
        'تنظيف SQLite: معالجة 11 عميلاً جديداً (tenure=0) بقيم TotalCharges فارغة داخل SQL مع مؤشر صريح دون حذف أي عميل.',
        'مقارنة 5 نماذج بدون تسرب بيانات: فاز XGBoost بـ 0.8478 Test ROC-AUC و Brier 0.1347 مع فترات ثقة 95%.',
        'تحسين عتبة العائد المالي: اختيار عتبة 0.37 على مجموعة التحقق رفع صافي الربح على الاختبار من $31,835 إلى $40,492 (+27.2%).',
        'تفسير SHAP واختبارات مؤتمتة: تحديد العقود الشهرية والألياف الضوئية وغياب الحماية كأكبر أسباب التسرب.',
      ],
    },
    tags: ['SQLite', 'XGBoost', 'LightGBM', 'SHAP', 'Calibration', 'ROI Curve', 'Automated Tests'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/telco-churn-retention-roi', cls: 'repo-link' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/telco-churn-retention-roi/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
  {
    cat: { en: 'GITHUB REPO · FINTECH CREDIT RISK · BASEL III EL', ar: 'مشروع GitHub · مخاطر الائتمان و FinTech' },
    title: {
      en: 'FinTech Credit Risk — Basel III Scorecard & Expected Loss Engine',
      ar: 'بطاقة تقييم المخاطر الائتمانية وحساب خسائر بازل المتوقعة',
    },
    summary: {
      en: 'Banking-grade default risk scorecard over 30,000 real Taiwanese bank clients combining WoE/IV auditing, LightGBM vs Logistic/XGBoost benchmarking, 300–850 score scaling, and Basel Expected Loss quantification.',
      ar: 'نظام تقييم مخاطر ائتمانية على 30,000 عميل بنكي حقيقي يجمع بين تحليل IV/WoE، ومقارنة LightGBM و XGBoost و Logistic، وبناء سكور 300–850، وحساب خسائر بازل المتوقعة.',
    },
    metrics: ['KS 0.4293 · Gini 0.5637', 'NT$29.62M Held-Out Basel EL', 'Top 2 Deciles = 50.9% Defaults'],
    bullets: {
      en: [
        'SQL Data QA: Normalized 345 undocumented EDUCATION codes & 54 MARRIAGE codes in SQLite and explicitly flagged 2,115 over-limit accounts (BILL_AMT1 > LIMIT_BAL).',
        'Train-Only WoE/IV Audit: Confirmed 6-month delinquency count (IV 0.888) and recent payment delay PAY_0 (IV 0.823) as dominant credit risk predictors.',
        'Pre-Registered Model Selection: LightGBM won validation (0.7885 AUC), reaching Test AUC 0.7818, KS 0.4293, Gini 0.5637, and well-calibrated Brier 0.1344.',
        'Basel EL & Fairness Audit: Mapped PDs to 300–850 scores (High Risk <540 holds 56% of NT$29.62M EL) and verified stable AUC (0.771–0.788) across all 4 age bands.',
      ],
      ar: [
        'تدقيق SQL: تصحيح 345 كود تعليم و 54 كود زواج غير موثقين، وتحديد 2,115 عميلاً تجاوزوا الحد الائتماني.',
        'تحليل WoE/IV بدون تسرب: إثبات أن عدد أشهر التأخير (IV 0.888) وآخر حالة سداد PAY_0 (IV 0.823) هما الأقوى تنبؤياً.',
        'اختيار منهجي للنموذج: حقق LightGBM مؤشر KS 0.4293 و Gini 0.5637 ومعايرة Brier 0.1344.',
        'خسائر بازل وفحص العدالة: 56% من الخسائر المتوقعة (NT$29.62M) تتركز في شريحة الخطر المرتفع (<540) مع ثبات الأداء عبر كل الفئات العمرية.',
      ],
    },
    tags: ['Credit Risk', 'WoE / IV', 'LightGBM', 'KS & Gini', 'Basel III EL', 'SHAP', 'SQLite'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/fintech-credit-risk-scorecard', cls: 'repo-link' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/fintech-credit-risk-scorecard/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
  {
    cat: { en: 'GITHUB REPO · STATSBOMB OPEN DATA · 360 FREEZE-FRAME', ar: 'مشروع GitHub · StatsBomb xG و Freeze-Frame' },
    title: {
      en: 'StatsBomb Expected Goals (xG) Calibration & Freeze-Frame Lab',
      ar: 'معمل معايرة الأهداف المتوقعة (xG) وبيانات Freeze-Frame',
    },
    summary: {
      en: 'Match-grouped xG calibration lab built on 3,685 real StatsBomb shots (149 matches: WC 2022, Euro 2024 & Invincible Bayer Leverkusen) quantifying the exact predictive value of defender & goalkeeper Freeze-Frame coordinates.',
      ar: 'معمل معايرة xG على 3,685 تسديدة حقيقية من 149 مباراة رسمية في StatsBomb يثبت بالأرقام القيمة المضافة لإحداثيات المدافعين وحارس المرمى مقارنة بموديل StatsBomb الرسمي.',
    },
    metrics: ['0.2531 Test Log-Loss (vs 0.2422 SB)', 'Freeze-Frame Gain: +0.062 AUC', '70.9 xG vs 73 Actual Goals'],
    bullets: {
      en: [
        'Strict Match-Grouped Splits: 89 Train / 30 Val / 30 Test matches (43 penalties excluded in SQL) eliminating intra-match data leakage.',
        'Freeze-Frame Ablation: Adding defenders in shooting cone, blockers within 2.5yd & GK positioning cut Test Log-Loss from 0.2767 to 0.2531 and boosted AUC from 0.7540 to 0.8163.',
        'Real-World ML Insight: Regularized Logistic Regression on engineered spatial physics beat LightGBM (0.2599) & XGBoost (0.2588) on small-sample shots (~2,183 train).',
        'Finisher Leaderboard: Highlighted Leverkusen over-performers (Grimaldo +4.29, Wirtz +3.86) and tournament under-performers (Lukaku -3.31, Ronaldo -3.28).',
      ],
      ar: [
        'تقسيم على مستوى المباريات: 89 تدريب / 30 تحقق / 30 اختبار مع استبعاد 43 ركلة جزاء في SQL لمنع أي تسرب.',
        'تجربة عزل Freeze-Frame: إضافة مواقع المدافعين والحارس خفضت Log-Loss من 0.2767 إلى 0.2531 ورفعت AUC إلى 0.8163.',
        'ملاحظة علمية مهمة: تفوق Logistic Regression المنظّم مع هندسة الميزات الفيزيائية على XGBoost و LightGBM في العينات المتوسطة.',
        'قائمة الهدافين: رصد تفوق جريمالدو (+4.29) وفيرتز (+3.86) مقابل تراجع لوكاكو (-3.31) ورونالدو (-3.28).',
      ],
    },
    tags: ['StatsBomb Open Data', 'Freeze-Frame', 'Expected Goals (xG)', 'Calibration', 'SHAP', 'SQLite'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/statsbomb-360-xg-calibration', cls: 'repo-link emerald-link' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/statsbomb-360-xg-calibration/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
  {
    cat: { en: 'GITHUB REPO · FOOTBALL RECRUITMENT & SCOUTING ML', ar: 'مشروع GitHub · سكاوتنج واكتشاف البدائل التكتيكية' },
    title: {
      en: 'Football Scouting — Tactical Role & Player Similarity Engine',
      ar: 'محرك السكاوتنج واكتشاف البدائل التكتيكية للاعبين',
    },
    summary: {
      en: 'Unsupervised club recruitment engine over 1,305 real StatsBomb players combining SQLite per-90 engineering, Silhouette-optimized K-Means archetypes, 2D PCA role mapping, and role-gated Cosine Similarity replacement shortlists.',
      ar: 'محرك سكاوتنج واكتشاف بدائل للأندية على 1,305 لاعب حقيقي من StatsBomb يجمع بين SQLite لكل 90 دقيقة و K-Means Silhouette و PCA وتشابه جيب التمام داخل نفس المركز.',
    },
    metrics: ['361 Eligible Players (270+ min)', 'Optimal k=4 · PCA 56.3% Var', 'Wirtz → Yamal 96% · Xhaka → Vitinha 92%'],
    bullets: {
      en: [
        'SQLite Reliability Gate: Excluded 81 goalkeepers and 863 low-minute cameos (<270 mins) so per-90 stats never explode from 15-minute sub appearances.',
        'Data-Driven Role Discovery: Programmatically selected optimal k=4 archetypes via Silhouette Score (0.1961) across 13 standardized per-90 attacking, progression & pressing KPIs.',
        'Role-Gated Cosine Similarity: Surfaced Lamine Yamal (96.0%), Nico Williams (95.0%) & Amine Adli (94.3%) for Florian Wirtz, and Vitinha (92.2%) & Modrić (86.7%) for Granit Xhaka.',
        'Same-Role Percentile Cards: Generated head-to-head 0–100 percentile scouting cards plus JSON API-ready shortlists verified by automated tests.',
      ],
      ar: [
        'فلترة الموثوقية في SQL: استبعاد 81 حارس مرمى و 863 لاعباً أقل من 270 دقيقة لمنع تشوه أرقام كل 90 دقيقة.',
        'اكتشاف الأدوار بدون تحيز: اختيار k=4 تلقائياً عبر Silhouette Score (0.1961) على 13 مؤشر أداء تكتيكي.',
        'تشابه جيب التمام داخل نفس المركز: رشّح لامين يامال (96.0%) ونيكو ويليامز (95.0%) لفيرتز، وفيتينيا (92.2%) ومودريتش (86.7%) لتشاكا.',
        'بطاقات مقارنة مئوية: توليد بطاقات مقارنة 0–100 داخل المركز مع مخرجات JSON جاهزة للربط.',
      ],
    },
    tags: ['StatsBomb Open Data', 'K-Means Silhouette', 'PCA', 'Cosine Similarity', 'Scouting', 'SQLite'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/football-scouting-similarity-engine', cls: 'repo-link emerald-link' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/football-scouting-similarity-engine/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
  {
    cat: { en: 'FULL-STACK FLAGSHIP · SQL + EXCEL + PYTHON + DATA SCIENCE', ar: 'المشروع الجامع · SQL + Excel + Python + Data Science' },
    title: {
      en: 'Olist Supply Chain — SLA Risk, GMV Forecasting & BI Platform',
      ar: 'Olist E-Commerce — مشروع متكامل في SQL و Excel و Python وعلم البيانات',
    },
    summary: {
      en: 'End-to-end 4-pillar business analytics & data science masterpiece over 99,441 real Brazilian e-commerce orders (8 official relational tables, R$15.29M GMV) linking SQLite Star Schema, statistical causality, LightGBM + SHAP, time-series forecasting, and a 6-sheet formula-driven Executive Excel Workbook.',
      ar: 'مشروع جامع على 99,441 طلب حقيقي (8 جداول مترابطة بإيرادات R$15.29M) يربط SQL Star Schema والتحليل الإحصائي وتعلم الآلة وتوقع السلاسل الزمنية بملف Excel تنفيذي من 6 شيتات بمعادلات حية و What-If Simulator.',
    },
    metrics: ['99,441 Orders · 8 SQL Tables', 'LightGBM +45.4% CS ROI · 3.50% MAPE', '6-Sheet Live Formula Excel Workbook'],
    bullets: {
      en: [
        'SQL Star Schema: Pre-aggregated items, payments & multi-review orders at order_id grain (99,441 delivered orders, zero fan-out) + SQL Window Functions for MoM growth, category Pareto (top 10 = 62.4%), seller Pareto & true repeat rate (2.98% via customer_unique_id).',
        'Python Statistical Testing: Proved late deliveries suffer 53.99% bad reviews vs 9.19% on-time (5.88x Relative Risk, Chi-Square = 12,696.5, p < 1e-300) and mapped Rio de Janeiro (13.3% late) as the primary bottleneck.',
        'Data Science (2 Out-of-Time Models): LightGBM won Val PR-AUC (0.397 -> 0.309 Test PR-AUC, 0.0777 Brier) lifting CS recovery net profit by +45.4% (R$18,270 vs R$12,567); Ridge Damped-Trend + Seasonality cut GMV backtest MAPE from 7.87% to 3.50% (beating Naive 3.86%).',
        'Executive Excel Workbook (.xlsx): 6 tabs with 50+ live formulas (SUM, SUMPRODUCT, IFERROR, IF), conditional formatting, 2 embedded Excel charts, interactive What-If SLA Simulator, and Top-100 High-Risk CS Queue.',
      ],
      ar: [
        'SQL Star Schema: تجميع مسبق للجداول لمنع التكرار (99,441 طلب مكتمل بدون Fan-out) ودوال Window Functions لتحليل باريتو واكتشاف معدل تكرار الشراء الحقيقي (2.98%).',
        'تحليل إحصائي بـ Python: إثبات أن تأخر الشحن يرفع التقييم السيئ من 9.19% إلى 53.99% (5.88 ضعف الخطر) وتحديد ريو دي جانيرو كأكبر عنق زجاجة لوجستي.',
        'علم البيانات (موديلين بـ Out-of-Time): فاز LightGBM على PR-AUC ورفع صافي عائد خدمة العملاء +45.4%، وتفوق Ridge Damped-Trend بدقة 3.50% MAPE على الـ Naive Baseline.',
        'ملف Excel تنفيذي (.xlsx): 6 شيتات بأكثر من 50 معادلة حية ورسوم بيانية مدمجة ومحاكي What-If SLA Simulator وقائمة أول 100 طلب عالي الخطورة.',
      ],
    },
    tags: ['SQL Star Schema', 'Excel Dashboard', 'What-If Simulator', 'Python Stats', 'LightGBM', 'SHAP', 'Time Series'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/olist-supply-chain-sla-forecasting', cls: 'repo-link' },
      { label: '⬇ Download Excel Workbook (.xlsx)', url: 'https://github.com/mostafasaad91/olist-supply-chain-sla-forecasting/raw/main/outputs/Olist_Executive_Analytics_Workbook.xlsx', cls: 'repo-link live-bi' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/olist-supply-chain-sla-forecasting/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
  {
    cat: { en: 'DATA SCIENCE FLAGSHIP · MULTI-SHEET EXCEL + SQL + 5 ML MODELS', ar: 'مشروع علم البيانات الرائد · Excel متعدد الشيتات + SQL + 5 نماذج ML' },
    title: {
      en: 'UK Retail — CLV Prediction, Survival & Market Basket Engine',
      ar: 'منظومة علم البيانات وتوقع CLV على 1.067 مليون صف حقيقي (UK Retail)',
    },
    summary: {
      en: 'End-to-end production Data Science system ingesting 1,067,371 real transactions across 2 native Excel sheets (UCI Online Retail II) into a zero-fan-out SQLite Star Schema (£17.07M GMV), powering 5 leak-free ML engines, 8 AMOLED figures, an 8-sheet live-formula Excel workbook, and a live 4-page web dashboard.',
      ar: 'منظومة علم بيانات متكاملة تبدأ من ملف إكسيل حقيقي من شيتين (1,067,371 صفاً) مروراً بمستودع SQLite Star Schema بدون تكرار (£17.07M مبيعات) و5 نماذج تعلم آلة وإحصاء متقدم و8 رسوم AMOLED وملف إكسيل من 8 شيتات بأكثر من 100 معادلة حية وداشبورد ويب تفاعلي.',
    },
    metrics: ['1,067,371 Rows · £17.07M GMV', 'Stacking 0.7979 AUC · Top 20% = 73.22% CLV', '8-Sheet Excel (100+ Formulas) · 31.63x Lift'],
    bullets: {
      en: [
        'Multi-Sheet Excel -> SQLite Star Schema: Reconciled 2 native Excel tabs (525,461 + 541,910 rows) across 9 SQL views into 776,575 clean lines & 36,594 zero-fan-out invoices (5,852 customers, 4,619 SKUs, 41 countries) while preserving 19,494 canceled rows (£719.7K) as behavioral ML features.',
        'Strict Out-of-Time Two-Stage CLV + TreeSHAP: Stacking Ensemble achieved 0.7979 Test ROC-AUC (95% CI [0.785, 0.810], Brier 0.1904); XGBoost Regressor cut MAE from £596.88 to £394.21 (Spearman ρ 0.549) with Top 20% predicted VIPs capturing 73.22% of actual 90d revenue; honest ROI audit proved CLV-gating cuts blanket campaign loss by 68.0%.',
        'Survival, Anomaly & Basket Intelligence: Kaplan-Meier M12 survival separated Loyal 5+ (89.41%) vs One-Time (25.22%); Isolation Forest Top 2% (118 accounts) captured 67.26% of all canceled value (£484K+); 20D TruncatedSVD + lift mined 1,798 bundles up to 31.63x lift; LightGBM Weekly Forecast hit 13.78% MAPE vs 20.86% Naive.',
        'Boardroom Deliverables: 8 publication-grade True AMOLED visuals, 8-sheet openpyxl live-formula Executive Excel Workbook (with interactive What-If CLV Simulator), automated pytest CI, and Live 4-Page Web Dashboard.',
      ],
      ar: [
        'Excel متعدد الشيتات → SQLite Star Schema: دمج وتدقيق شيتين إكسيل (1,067,371 صفاً) عبر 9 عروض SQL إلى 776,575 سطر مبيعات و36,594 فاتورة بدون تكرار مع حفظ 19,494 صف إلغاء (£719.7K) كمؤشرات سلوكية للتعلم الآلي.',
        'نموذج CLV ثنائي المرحلة بدون تسرب زمني: حقق Stacking Ensemble دقة 0.7979 Test AUC، وحقق أعلى 20% عملاء VIP نسبة 73.22% من إيرادات الـ 90 يوماً الفعلية، مع إثبات مالي يقلّص خسارة الحملات العشوائية 68.0%.',
        'البقاء والشذوذ وسلة المشتريات: تحليل Kaplan-Meier (بقاء 89.41% للأوفياء مقابل 25.22% للطلب الواحد)، Isolation Forest (118 حساباً تمثّل 67.26% من الإلغاءات)، 20D TruncatedSVD (1,798 حزمة برفع حتى 31.63x)، وتوقع LightGBM بدقة 13.78% MAPE.',
        'مخرجات تنفيذية: 8 رسوم AMOLED احترافية، ملف Excel من 8 شيتات بأكثر من 100 معادلة حية ومحاكي What-If، اختبارات pytest تلقائية، وداشبورد ويب لايف من 4 صفحات.',
      ],
    },
    tags: ['Multi-Sheet Excel', 'SQLite Star Schema', 'Stacking Ensemble', 'XGBoost CLV', 'TreeSHAP', 'Kaplan-Meier', 'Isolation Forest', 'TruncatedSVD'],
    links: [
      { label: '▶ Live 4-Page Dashboard ↗', url: 'https://mostafasaad91.github.io/uk-retail-clv-survival-engine/', cls: 'repo-link live-bi' },
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/uk-retail-clv-survival-engine', cls: 'repo-link' },
      { label: '⬇ 8-Sheet Excel (.xlsx)', url: 'https://github.com/mostafasaad91/uk-retail-clv-survival-engine/raw/main/outputs/Retail_1M_DataScience_Executive_Workbook.xlsx', cls: 'repo-link' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/uk-retail-clv-survival-engine/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
  {
    cat: { en: 'POWER BI PBIP + SQL SERVER · CORPORATE FP&A', ar: 'Power BI PBIP + SQL Server · التحليل المالي FP&A' },
    title: {
      en: 'Corporate FP&A — Executive P&L, Cash Flow & Margin Intelligence (Power BI)',
      ar: 'منظومة FP&A التنفيذية وتحليل القوائم المالية (Power BI + SQL Server)',
    },
    summary: {
      en: 'Boardroom 6-page Power BI Project (PBIP + TMDL, 54 visuals, 34 DAX measures, What-If Margin Simulator & AMOLED theme) connected to a SQL Server Star Schema built on 10 years of official audited SEC EDGAR XBRL filings across 12 global giants ($3.01T FY2024 revenue).',
      ar: 'منصة Power BI تنفيذية من 6 صفحات (54 فيجوال و34 مقياس DAX ومحاكي What-If) متصلة بمستودع SQL Server Star Schema مبني على 10 سنوات من الإفصاحات المالية الرسمية المدققة (SEC EDGAR XBRL) لـ 12 شركة عالمية كبرى ($3.01 تريليون إيرادات FY2024).',
    },
    metrics: ['$3.01T Audited Rev · 12 SEC Giants', '6-Page Power BI PBIP · 34 DAX · What-If', '$432.9B FCF · +55% AI CapEx ($217.3B)'],
    bullets: {
      en: [
        'Official SEC EDGAR XBRL Accounting ETL: Parsed 21,451 audited 10-K/10-Q observations (FY2015–FY2024), deduplicated restatements by latest filing date, and enforced penny-exact GAAP identities (GP = Rev - COGS, Assets = Liabilities + Equity, FCF = OCF - CapEx, 6-step Net Income Waterfall Bridge) verified by pytest.',
        'SQL Server Star Schema (CorporateFPnA, pbi schema): Deployed 7 tables (DimCompany, daily DimDate, sorted DimAccount P&L hierarchy, FactFinancials, FactPnLStatement, FactVarianceBridge, FactDuPontAnalysis) + 2 T-SQL window-function views.',
        'Source-Controlled 6-Page Power BI (PBIP + TMDL): Executive Overview, Dynamic P&L Statement (Actual vs Plan), Margins & R&D, Cash Flow & AI CapEx, DuPont ROE Decomposition, and Interactive What-If Margin Expansion Simulator (-500 to +1000 bps).',
        'Audited CFO Insights: NVIDIA scaled 26.0x in 10 years ($130.5B rev, 62.4% EBIT margin) vs Intel (-22.0% margin, -$15.7B FCF); Hyperscaler AI CapEx surged +55.0% YoY to $217.3B.',
      ],
      ar: [
        'تدقيق بيانات SEC EDGAR XBRL الرسمية: تحليل 21,451 قيداً مدققاً (FY2015–FY2024)، وإزالة تكرار التعديلات المحاسبية، وضبط المعادلات المحاسبية وجسر صافي الربح بدقة كاملة ومختبرة بـ pytest.',
        'مستودع SQL Server Star Schema: بناء قاعدة بيانات CorporateFPnA بـ 7 جداول وعرضين T-SQL تحت سكيما pbi تشمل جدول تاريخ مستمر وتسلسل هرمي لقائمة الدخل.',
        'مشروع Power BI من 6 صفحات (PBIP + TMDL): نظرة CFO، قائمة دخل ديناميكية (فعلي مقابل مخطط)، الهوامش و R&D، التدفقات النقدية و AI CapEx، تحليل DuPont ROE، ومحاكي What-If لتمدد الهامش.',
        'اكتشافات مالية حقيقية: تضاعف إيرادات NVIDIA 26 مرة ($130.5B بهامش 62.4%) مقابل انكماش Intel (-22.0%)، وقفزة AI CapEx بنسبة +55.0% إلى $217.3B.',
      ],
    },
    tags: ['Power BI (PBIP)', 'TMDL & 34 DAX', 'SQL Server', 'SEC EDGAR XBRL', 'P&L Matrix', 'DuPont ROE', 'What-If Simulator'],
    links: [
      { label: '▶ Live 6-Page Power BI ↗', url: 'https://app.powerbi.com/view?r=eyJrIjoiMjFjMTllYzQtZDcyYi00MGJlLTlmZGYtMTg4NmY5YzdlNDBjIiwidCI6ImI3YTMxZDI1LWYyMzMtNGM4ZC05ODM0LTdiMjVlZDVlMWU4YSIsImMiOjh9', cls: 'repo-link live-bi' },
      { label: 'GitHub & Power BI PBIP ↗', url: 'https://github.com/mostafasaad91/corporate-fpa-financial-intelligence', cls: 'repo-link' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/corporate-fpa-financial-intelligence/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
  {
    cat: { en: 'FOOTBALL ML · MARKOV xT · VAEP · xPass', ar: 'تعلم آلة كرة القدم · Markov xT و VAEP و xPass' },
    title: {
      en: 'Football Action Valuation — Markov xT, VAEP & Pass Risk-Reward Engine',
      ar: 'تقييم كل لمسة في كرة القدم — محرك Markov xT و VAEP و xPass',
    },
    summary: {
      en: 'Club-grade football action valuation engine across 543,651 real StatsBomb Open Data events (149 matches: WC 2022, Euro 2024 & Invincible Bayer Leverkusen 23/24) uniting exact 12×8 Bellman Markov xT, match-grouped zero-leakage LightGBM VAEP + TreeSHAP, xPass completion modeling, 10 AMOLED visuals, and a Live Interactive xT Pitch Simulator.',
      ar: 'محرك تقييم شامل لكل لمسة داخل الملعب على 543,651 حدثاً رسمياً من StatsBomb (149 مباراة: مونديال 2022، يورو 2024 وليفركوزن اللاهزيمة) يجمع مصفوفة Markov xT (12×8) ونموذج LightGBM VAEP بدون تسرب وTreeSHAP ونموذج xPass و10 رسوم AMOLED ومحاكي ملعب تفاعلي لايف.',
    },
    metrics: ['543,651 Events · 149 Matches', '0.9308 xPass AUC · 0.7839 VAEP AUC', '#1 Messi 1.054 VAEP/90 · 10 AMOLED Visuals'],
    bullets: {
      en: [
        'Exact 12×8 Markov Chain Expected Threat (xT): Solved Bellman Value Iteration from scratch across 291,907 passes & carries (30 iterations: 0.0034 → 0.1840 peak zone xT), decomposing Pass xT/90 vs Carry xT/90 (Raphinha 0.603, Lamine Yamal 0.549 with 0.300 carry xT, Toni Kroos 0.510).',
        'Zero-Leakage Match-Grouped VAEP (Decroos et al., KDD 2019): Strict GroupShuffleSplit(match_id) across 337,949 on-ball actions with dead-ball/post-goal baseline state resets (LightGBM P(Score) Test AUC 0.7839, Brier 0.00916 + TreeSHAP).',
        'Authentic World-Class Leaderboards: #1 Outfield Player Lionel Messi (1.054 VAEP/90, 0.389 xT/90), Bruno Fernandes (0.701), Salem Al Dawsari (0.692), Kylian Mbappé (0.618); #1 Team Invincible Bayer Leverkusen (3.025 VAEP/match across 34 matches).',
        'Expected Pass Completion (xPass) & 10-Visual AMOLED Suite: Modeled 161,617 passes at 0.9308 Test AUC (Brier 0.0720) to separate safe recyclers from high-difficulty creators (PCOE/100 vs xT/100), backed by 10 AMOLED figures, pytest verification & Live Web App.',
      ],
      ar: [
        'مصفوفة Markov xT (12×8): حل معادلة بيلمان التكرارية من الصفر على 291,907 تمريرة وانطلاقة (30 دورة من 0.0034 إلى 0.1840) مع فصل تهديد التمرير عن الجري بالكرة (رافينيا 0.603، لامين يامال 0.549 منها 0.300 انطلاقات، وتوني كروس 0.510).',
        'نموذج VAEP بدون تسرب بيانات: تقسيم صارم حسب رقم المباراة على 337,949 لمسة مع إعادة تصفير الحالة بعد الأهداف وركلات البداية (دقة 0.7839 Test AUC وتفسير TreeSHAP).',
        'ترتيب عالمي واقعي: تصدر ليونيل ميسي (1.054 VAEP/90)، وبرونو فيرنانديز (0.701)، وسالم الدوسري (0.692)، وكيليان مبابي (0.618)، وتصدر باير ليفركوزن الفرق (3.025 VAEP/مباراة).',
        'نموذج xPass و10 رسوم AMOLED: نمذجة 161,617 تمريرة بدقة 0.9308 Test AUC لقياس المخاطرة والعائد مع 10 رسوم AMOLED واختبارات pytest وتطبيق ويب لايف.',
      ],
    },
    tags: ['Markov Chain xT', 'VAEP (KDD 2019)', 'LightGBM + TreeSHAP', 'xPass Risk-Reward', 'StatsBomb Open Data', '10 AMOLED Visuals'],
    links: [
      { label: '▶ Live xT Pitch Simulator ↗', url: 'https://mostafasaad91.github.io/football-vaep-xt-action-valuation/', cls: 'repo-link live-bi' },
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/football-vaep-xt-action-valuation', cls: 'repo-link emerald-link' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/football-vaep-xt-action-valuation/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
  {
    cat: { en: 'TACTICAL INTELLIGENCE · PRESSING & SURVIVAL ANALYSIS', ar: 'الذكاء التكتيكي · الضغط وتحليل البقاء' },
    title: {
      en: 'Football Tactical Intelligence — Pressing, Counter-Press Survival & Build-Up Engine',
      ar: 'الذكاء التكتيكي لكرة القدم — الضغط، بقاء الضغط العكسي وبناء اللعب',
    },
    summary: {
      en: 'Formal statistical investigation of pressing intensity (PPDA), Field Tilt, the 5-Second Counter-Pressing Rule (Kaplan-Meier survival across 19,445 opponent-half losses), high-turnover traps, game-state shifts, and unsupervised tactical archetypes across 149 official StatsBomb matches — with 10 AMOLED visuals & a Live Tactical Intelligence Web App.',
      ar: 'دراسة إحصائية وتكتيكية شاملة لشدة الضغط (PPDA) والسيطرة الميدانية (Field Tilt) واختبار قاعدة الـ 5 ثوانٍ بتحليل البقاء Kaplan-Meier عبر 19,445 فقداناً للكرة وفخاخ الضغط وأنماط اللعب على 149 مباراة رسمية من StatsBomb مع 10 رسوم AMOLED وتطبيق ويب تفاعلي لايف.',
    },
    metrics: ['Field Tilt → xG ρ=0.618 (p=7.8e-33)', 'KM 5s Rule: 34.6% vs 30.4% · Zone 14 49.7%', '81.5% 2D PCA · 10 AMOLED Visuals'],
    bullets: {
      en: [
        'Non-Parametric Tactical Proofs (298 Team-Matches): Field Tilt % correlates with match xG Diff at Spearman ρ=+0.6184 (p=7.84e-33); Top-33% High-Press teams average +0.604 xG Diff/match vs -0.536 for Low-Block sides (+1.14 swing, Mann-Whitney U p=1.01e-8).',
        'Kaplan-Meier Survival on the 5-Second Rule: Across 19,445 open-play losses in the opponent half, High-Press teams regain possession within 5s on 34.56% of losses (52.37% by 10s) vs 30.44% (45.18% by 10s) for Low-Block teams — led by Argentina (39.4%), England (37.4%) & Leverkusen (36.2%).',
        'High-Turnover Pressing Traps (3,229 Recoveries ≤40m): Central Zone 14 / Box recoveries generate a shot within 10s on 49.7% of occasions (6.4% goals) — over 3× deadlier than Left Wing (15.3%) or Right Wing (16.5%) traps.',
        'Unsupervised Tactical Archetypes & 10-Visual Suite: k=4 K-Means (81.5% 2D PCA variance) automatically grouped Invincible Leverkusen, Euro 2024 Spain & WC 2022 Argentina in Dominant High-Press Control (+1.26 xG Diff/M vs Low-Block Direct), plus game-state & 90-min fatigue audits.',
      ],
      ar: [
        'براهين إحصائية (298 أداء فريق): ارتباط Field Tilt بفارق xG (ρ=+0.6184) وتفوق فرق الضغط العالي بـ +1.14 xG/مباراة (+0.604 مقابل -0.536، p=1.01e-8).',
        'تحليل البقاء Kaplan-Meier لقاعدة الـ 5 ثوانٍ: عبر 19,445 فقداناً للكرة، تستعيد فرق الضغط العالي الكرة خلال 5 ثوانٍ بنسبة 34.56% (52.37% خلال 10 ثوانٍ) بقيادة الأرجنتين (39.4%) وليفركوزن (36.2%).',
        'فخاخ الضغط العالي (3,229 افتكاكاً): افتكاك الكرة في عمق Zone 14 ينتهي بتسديدة بنسبة 49.7% وهدف 6.4% (أخطر 3 أضعاف من الأطراف).',
        'تصنيف الأبطال و10 رسوم AMOLED: نموذج K-Means (تباين 81.5% PCA) جمع ليفركوزن وإسبانيا والأرجنتين في عنقود السيطرة والضغط العالي (+1.26 xG ضد الدفاع المتأخر) مع تحليل تغيّر التكتيك حسب النتيجة والإجهاد البدني.',
      ],
    },
    tags: ['Kaplan-Meier Survival', 'PPDA & Field Tilt', 'High-Turnover Traps', 'K-Means + PCA (81.5%)', 'Game-State & Fatigue', '10 AMOLED Visuals'],
    links: [
      { label: '▶ Live Tactical Lab App ↗', url: 'https://mostafasaad91.github.io/football-pressing-tactical-intelligence/', cls: 'repo-link live-bi' },
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/football-pressing-tactical-intelligence', cls: 'repo-link emerald-link' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/football-pressing-tactical-intelligence/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
  {
    cat: { en: 'STATSBOMB 360 · SPATIAL PHYSICS & GRAPH THEORY', ar: 'StatsBomb 360 · فيزياء المساحات ونظرية الشبكات' },
    title: {
      en: '360 Spatial Pitch Control, Voronoi Space Ownership & Passing Networks',
      ar: 'السيطرة المكانية 360 (Pitch Control و Voronoi) وشبكات التمرير',
    },
    summary: {
      en: 'Spatial physics and graph-theory engine across 487,019 official StatsBomb 360 freeze-frames (115,682 open-play passes, 33,099 line-breaking passes, 298 team-match networks) proving 360 geometry lifts unseen-match pass completion AUC from 0.8945 to 0.9207 (+0.0262).',
      ar: 'منصة فيزياء المساحات ونظرية الشبكات على 487,019 لقطة StatsBomb 360 حقيقية (115,682 تمريرة و298 شبكة تمرير) تثبت أن الهندسة المكانية 360 ترفع دقة توقع التمريرات من 0.8945 إلى 0.9207 (+0.0262).',
    },
    metrics: ['487,019 360 Frames · 115.7K Passes', '0.9207 AUC (+0.0262) · -0.0399 LL', '#1 Kroos 130.3 Pack/90 · Fiedler λ₂'],
    bullets: {
      en: [
        'Zero-Leakage 360 Spatial Ablation (40,681 forward passes): Adding Pitch Control, passing lane clearance & defender proximity lifted unseen-match Test ROC-AUC from 0.8945 to 0.9207 (+0.0262) and cut Log-Loss by -0.0399 (6 of Top-9 TreeSHAP features are 360 spatial geometry).',
        'Packing Risk-Reward Physics: Bypassing 5+ defenders raises 10s shot yield 7.4× (14.06% vs 1.90% for 0 bypassed), topped by Toni Kroos (130.3/90), Pedri (104.3) & Granit Xhaka (90.4).',
        'Graph Theory Network Resilience (NetworkX): Normalized Laplacian Fiedler λ₂ & Star-Removal Stress Tests prove Germany (λ₂=0.702, -3.2% drop) & Bayer Leverkusen (λ₂=0.699, -4.6% drop, 1,034 m² F3 control) lead structural resilience.',
        'Live Interactive Web App: Real-time 360 Pitch Control heatmap with adjustable σ spatial radius, interactive Passing Networks & 10 AMOLED visuals.',
      ],
      ar: [
        'إثبات قوة بيانات 360 بدون تسرب: إضافة Pitch Control وعرض ممر التمرير رفعت Test AUC من 0.8945 إلى 0.9207 (+0.0262) وخفضت Log-Loss بـ -0.0399.',
        'فيزياء كسر الخطوط (Packing): تجاوز 5+ مدافعين يضاعف فرص التسديد 7.4 مرة (14.06% مقابل 1.90%) بتصدر توني كروس (130.3/90) وبيدري (104.3) وتشاكا (90.4).',
        'صمود شبكات التمرير (Fiedler λ₂): اختبار إزالة النجم الأول يثبت تماسك ألمانيا (-3.2%) وليفركوزن (-4.6%، λ₂=0.699).',
        'تطبيق ويب تفاعلي لايف لاستعراض لقطات 360 وشبكات التمرير و10 رسوم AMOLED.',
      ],
    },
    tags: ['StatsBomb 360', 'Pitch Control', 'Voronoi', 'NetworkX Fiedler λ₂', 'LightGBM + SHAP', '10 AMOLED Visuals'],
    links: [
      { label: '▶ Live 360 Pitch Control App ↗', url: 'https://mostafasaad91.github.io/football-pitch-control-360-spatial-intelligence/', cls: 'repo-link live-bi' },
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/football-pitch-control-360-spatial-intelligence', cls: 'repo-link emerald-link' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/football-pitch-control-360-spatial-intelligence/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
  {
    cat: { en: 'STATSBOMB 360 · DEAD-BALL & CORNER LAB', ar: 'StatsBomb 360 · معمل الكرات الثابتة والركنيات' },
    title: {
      en: 'Set-Piece & Corner Kick 360 Spatial Intelligence Engine',
      ar: 'ذكاء الكرات الثابتة والركنيات ببيانات 360 (Set-Piece Lab)',
    },
    summary: {
      en: 'Club set-piece intelligence platform over 3,911 real attacking dead balls & 1,425 corners (833 full 360 box freeze-frames) covering canonical delivery routines, 360 Zonal vs Man-Marking vulnerability, xCorner ML, and transition counter-attack risk.',
      ar: 'منصة متخصصة لتحليل 3,911 كرة ثابتة هجومية و1,425 ركنية (منها 833 بلقطات 360 داخل الصندوق) تشمل روتينات التنفيذ ودفاع المنطقة مقابل رجل لرجل ونموذج xCorner وأفضل المنفذين.',
    },
    metrics: ['1,425 Corners · 3,911 Set Pieces', 'Central 6-Yd: 3.99 xG/100 (3.72% G)', 'Zonal 3.55 vs Man-Tight 2.59 xG/100'],
    bullets: {
      en: [
        'Canonical Routine Yield: Mirroring left/right corners into Near-Post vs Far-Post frame proves Central 6-Yard deliveries (3.99 xG/100, 3.72% goals) are 2.5× deadlier than Near-Post Flicks (1.60 xG/100).',
        '360 Defensive Marking Classifier (n=829): Zonal Shield setups conceded 33.8% shots & 3.55 xG/100 (3.21% goals) vs 26.8% shots (1.22% goals) for Hybrid Marking and 28.8% (2.59 xG/100) for Man-Tight.',
        'Delivery Spin & Specialists: In-Swingers convert 3.21% goals while Out-Swingers lead shot creation (37.6%); top specialists Sabitzer (6.98 xG/100), Arda Güler (5.47, 2G) & Eriksen (4.09 over 46 corners).',
        'Zero-Leakage xCorner ML + Transition Risk Audit: Match-grouped LightGBM + TreeSHAP plus opponent counter-shot risk & rest-defense staffing analysis.',
      ],
      ar: [
        'أخطر منطقة تنفيذ: قلب منطقة الـ 6 ياردات يحقق 3.99 xG/100 ركنية (3.72% أهداف) — أخطر 2.5 ضعف من القائم القريب (1.60).',
        'تصنيف الدفاع بـ 360: استقبل الدفاع المنطقي Zonal Shield نسبة 33.8% تسديدات (3.55 xG/100) مقابل 26.8% و1.22% أهداف للدفاع الهجين.',
        'فيزياء اللف وأفضل المنفذين: الكرات الملتفة للداخل تسجل 3.21% والملفتة للخارج تصنع 37.6% تسديدات، بتصدر سابيتزر (6.98) وأردا جولر (5.47) وإريكسن (4.09).',
        'نموذج xCorner وتقييم مخاطر المرتدات و10 رسوم AMOLED وتطبيق ويب لايف.',
      ],
    },
    tags: ['StatsBomb 360', 'Corner Routines', 'Zonal vs Man 360', 'xCorner LightGBM', 'SHAP', '10 AMOLED Visuals'],
    links: [
      { label: '▶ Live 360 Corner Lab ↗', url: 'https://mostafasaad91.github.io/football-set-piece-360-corner-intelligence/', cls: 'repo-link live-bi' },
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/football-set-piece-360-corner-intelligence', cls: 'repo-link emerald-link' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/football-set-piece-360-corner-intelligence/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
  {
    cat: { en: 'CAUSAL INFERENCE · SPORTS SCIENCE · MILP OPTIMIZATION', ar: 'الاستدلال السببي · علوم الرياضة · البرمجة الخطية MILP' },
    title: {
      en: 'Causal Tactical Substitutions, Fatigue Decay & MILP Squad Optimizer',
      ar: 'الاستدلال السببي للتبديلات والإجهاد ومحرك MILP للتشكيل الأمثل',
    },
    summary: {
      en: 'Unites natural cubic spline fatigue modeling (-22.8% pressing), fresh-sub surge analysis (+63.1% pressing, p=2.3e-39), Propensity Score Matching + DiD causal substitution inference (+6.88% Field Tilt), and exact SciPy HiGHS 0-1 MILP Starting XI optimization across 358 real players.',
      ar: 'يجمع بين نمذجة الإجهاد بـ Natural Cubic Splines (-22.8% ضغط)، وقفزة البدلاء (+63.1% ضغط)، والاستدلال السببي PSM-DiD للتبديلات المبكرة (+6.88% سيطرة)، وتحسين التشكيل الأمثل بالبرمجة الخطية HiGHS MILP لـ 358 لاعباً.',
    },
    metrics: ['1,312 Subs · +63.1% Fresh Press', 'PSM-DiD +6.88% Tilt (p=0.002)', 'HiGHS 0-1 MILP · 18-Pt Pareto'],
    bullets: {
      en: [
        'Minute-by-Minute Fatigue & Fresh-Legs Proof: Match pressing drops -22.75% from 0–15\' to 75–90\' while fresh subs (first 15m) generate +63.1% more pressures/30m (p=2.26e-39) and +56.9% more xG/30m than fatigued starters in the same 60\'–90\' window.',
        'Causal Inference (PSM-DiD + Doubly-Robust IPW): Matching 231 early-sub team-matches (46\'–68\') on pre-55\' covariates isolates +5.20 pressures/30m (p<0.001), +25.76 final-third actions/30m, and +6.88% Field Tilt (p=0.002).',
        'Exact 0-1 MILP Squad Optimizer (SciPy HiGHS): Optimizes 10-man outfield XIs across 4-3-3 (5.61 VAEP), 3-4-2-1 (5.45) & 4-2-3-1 (5.86) under max 2/team, ≥78% pass acc & ≥420 avg min constraints + 18-point Attack-vs-Defense Pareto Frontier.',
        'Live Interactive Web App: Switch MILP formations on a live tactical pitch, inspect causal ATT tables, search 168 Super-Subs & explore all 10 AMOLED visuals.',
      ],
      ar: [
        'إثبات الإجهاد وقفزة البدلاء: يهبط الضغط -22.75% بنهاية المباراة بينما يرفع البدلاء الجدد الضغط +63.1% (p=2.26e-39) والـ xG بنسبة +56.9%.',
        'الاستدلال السببي PSM-DiD و IPW: مطابقة 231 حالة فريق تثبت أن التبديل المبكر يرفع الضغط +5.20/30د والسيطرة +6.88% (p=0.002).',
        'البرمجة الخطية الصحيحة HiGHS 0-1 MILP: بناء التشكيل الأمثل لـ 4-3-3 و 3-4-2-1 و 4-2-3-1 مع قيود صارمة ومنحنى باريتو من 18 نقطة.',
        'تطبيق ويب تفاعلي لاستعراض تشكيلات MILP وقائمة السوبر-ساب و10 رسوم AMOLED.',
      ],
    },
    tags: ['Causal PSM-DiD', 'IPW Bootstrap', 'Cubic Splines', 'SciPy HiGHS MILP', 'Pareto Frontier', '10 AMOLED Visuals'],
    links: [
      { label: '▶ Live MILP & Causal App ↗', url: 'https://mostafasaad91.github.io/football-causal-fatigue-squad-optimizer/', cls: 'repo-link live-bi' },
      { label: 'GitHub Repository ↗', url: 'https://github.com/mostafasaad91/football-causal-fatigue-squad-optimizer', cls: 'repo-link emerald-link' },
      { label: 'Project Story (EN/AR) ↗', url: 'https://github.com/mostafasaad91/football-causal-fatigue-squad-optimizer/blob/main/docs/PROJECT_STORY.md', cls: 'repo-link' },
    ],
  },
];

/* =========================================================
   HERO INTERACTIVE TELEMETRY MODES (BI/ML + xG + TACTICAL)
   ========================================================= */
const TELEMETRY_MODES = {
  bi: {
    tag: 'REPO: ADVENTUREWORKS · $110M OLTP',
    title: 'SQL Server → Python K-Means → Power BI',
    kpis: [
      { label: 'REVENUE', val: '$110M', delta: '72 TABLES', color: 'cyan' },
      { label: 'RFM K-MEANS', val: 'k = 4', delta: 'LIFT > 90x', color: 'violet' },
      { label: 'POWER BI', val: '6 Pages', delta: '17 DAX', color: 'emerald' },
    ],
    cmd: 'SELECT segment, COUNT(*) FROM dbo.CustomerSegments GROUP BY 1;',
    type: 'bars',
    values: [58, 72, 66, 84, 91, 79, 96, 89, 98],
    labels: ['VIP', 'Core', 'New', 'Risk', 'Q1', 'Q2', 'Q3', 'Q4', 'LTV'],
  },
  xg: {
    tag: 'REPO: FOOTBALL-MATCH-ANALYSIS (★ 7)',
    title: 'Opta Event Data → xG / xT Shot Map',
    kpis: [
      { label: 'TOTAL xG', val: '2.46', delta: '11 SHOTS', color: 'emerald' },
      { label: 'OUTPUTS', val: '8 Posters', delta: 'AMOLED/LIGHT', color: 'cyan' },
      { label: 'PPDA', val: '7.8', delta: 'HIGH PRESS', color: 'violet' },
    ],
    cmd: 'python football_match_analysis.py  # 1 WhoScored URL -> PDF + 8 Posters',
    type: 'pitch',
    shots: [
      { x: 220, y: 44, xg: 0.62, goal: true, lbl: 'GOAL · 0.62 xG · 6.8m Tap-In' },
      { x: 196, y: 74, xg: 0.34, goal: true, lbl: 'GOAL · 0.34 xG · 11.2m Cutback' },
      { x: 254, y: 66, xg: 0.28, goal: false, lbl: 'SAVED · 0.28 xG · 10.6m Right Foot' },
      { x: 220, y: 88, xg: 0.24, goal: false, lbl: 'SAVED · 0.24 xG · 13.1m Through Ball' },
      { x: 162, y: 84, xg: 0.16, goal: false, lbl: 'BLOCKED · 0.16 xG · 14.5m Header' },
      { x: 274, y: 98, xg: 0.14, goal: false, lbl: 'SAVED · 0.14 xG · 16.0m Angle Shot' },
      { x: 215, y: 122, xg: 0.11, goal: true, lbl: 'GOAL · 0.11 xG · 18.4m Edge of Box' },
      { x: 148, y: 112, xg: 0.08, goal: false, lbl: 'OFF TARGET · 0.08 xG · 19.2m' },
      { x: 292, y: 128, xg: 0.07, goal: false, lbl: 'BLOCKED · 0.07 xG · 20.8m' },
      { x: 238, y: 146, xg: 0.05, goal: false, lbl: 'SAVED · 0.05 xG · 22.5m Long Shot' },
      { x: 185, y: 156, xg: 0.04, goal: false, lbl: 'OFF TARGET · 0.04 xG · 24.1m' },
    ],
  },
  tactical: {
    tag: 'REPORT: MATCH & OPPOSITION KPIs',
    title: 'Field Tilt, Pressing (PPDA) & xT Threat',
    kpis: [
      { label: 'FIELD TILT', val: '64.2%', delta: '+11.4% AVG', color: 'cyan' },
      { label: 'xT / 100', val: '1.84', delta: '92nd PCTL', color: 'violet' },
      { label: 'xG DIFF', val: '+1.68', delta: 'DOMINANT', color: 'emerald' },
    ],
    cmd: 'python -m football_analysis.pipeline.fixtures arsenal --last --url',
    type: 'tacticalBars',
    items: [
      { name: 'Field Tilt', val: 64, opp: 36, unit: '%' },
      { name: 'Possession', val: 60, opp: 40, unit: '%' },
      { name: 'Box Entries', val: 78, opp: 32, unit: '' },
      { name: 'Pressing (Inv PPDA)', val: 82, opp: 45, unit: '' },
      { name: 'xT Progression', val: 76, opp: 39, unit: '' },
    ],
  },
};

function renderHeroChart(modeKey) {
  const cfg = TELEMETRY_MODES[modeKey];
  const svg = document.getElementById('heroChart');
  const tooltip = document.getElementById('chartTooltip');

  document.getElementById('vizTag').textContent = cfg.tag;
  document.getElementById('vizTitle').textContent = cfg.title;
  document.getElementById('terminalCmd').textContent = cfg.cmd;

  cfg.kpis.forEach((k, idx) => {
    const i = idx + 1;
    document.getElementById(`kpiLabel${i}`).textContent = k.label;
    const valEl = document.getElementById(`kpiVal${i}`);
    valEl.textContent = k.val;
    valEl.className = `kpi-val ${k.color}`;
    document.getElementById(`kpiDelta${i}`).textContent = k.delta;
  });

  if (cfg.type === 'pitch') {
    const pitchMarkup = `
      <rect x="24" y="14" width="392" height="190" rx="8" fill="rgba(16,185,129,0.08)" stroke="rgba(255,255,255,0.24)" stroke-width="1.4"/>
      <rect x="184" y="6" width="72" height="8" rx="1.5" fill="rgba(16,185,129,0.22)" stroke="#10B981" stroke-width="1.5"/>
      <rect x="108" y="14" width="224" height="96" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.2"/>
      <rect x="164" y="14" width="112" height="36" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.2"/>
      <circle cx="220" cy="76" r="2.2" fill="rgba(255,255,255,0.5)"/>
      <path d="M178 110 A 48 48 0 0 0 262 110" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.2"/>
      <line class="shot-ray" x1="196" y1="74" x2="216" y2="12" stroke="rgba(16,185,129,0.6)" stroke-width="1.5" stroke-dasharray="5 5"/>
      <line class="shot-ray" x1="215" y1="122" x2="226" y2="12" stroke="rgba(0,229,255,0.45)" stroke-width="1.3" stroke-dasharray="5 5"/>
      <text x="34" y="194" fill="#10B981" font-size="9.5" font-family="JetBrains Mono">● Goal</text>
      <text x="90" y="194" fill="#00E5FF" font-size="9.5" font-family="JetBrains Mono">○ Saved / Blocked (size = xG)</text>
    `;
    const shotsMarkup = cfg.shots
      .map((s, idx) => {
        const r = 4.5 + s.xg * 15;
        const delay = (idx * 0.055).toFixed(2);
        if (s.goal) {
          return `
            <circle class="goal-ripple" cx="${s.x}" cy="${s.y}" r="${r + 2}" fill="none" stroke="#10B981" stroke-width="1.6" style="animation-delay:${(idx * 0.4).toFixed(1)}s"/>
            <circle class="chart-pt shot-pop" cx="${s.x}" cy="${s.y}" r="${r}" fill="#10B981" stroke="#ffffff" stroke-width="1.6" style="animation-delay:${delay}s" data-tip="${s.lbl}"/>
          `;
        }
        return `<circle class="chart-pt shot-pop" cx="${s.x}" cy="${s.y}" r="${r}" fill="rgba(0,229,255,0.32)" stroke="#00E5FF" stroke-width="1.5" style="animation-delay:${delay}s" data-tip="${s.lbl}"/>`;
      })
      .join('');
    svg.innerHTML = pitchMarkup + shotsMarkup;
  } else if (cfg.type === 'tacticalBars') {
    const startY = 26;
    const rowH = 34;
    svg.innerHTML =
      cfg.items
        .map((item, i) => {
          const y = startY + i * rowH;
          const barMax = 210;
          const w1 = (item.val / 100) * barMax;
          const w2 = (item.opp / 100) * barMax;
          const delay = (i * 0.09).toFixed(2);
          return `
            <text x="14" y="${y + 8}" fill="#9ca3af" font-size="10.5" font-family="JetBrains Mono">${item.name}</text>
            <rect x="155" y="${y - 4}" width="${barMax}" height="10" rx="5" fill="rgba(255,255,255,0.08)"/>
            <rect class="chart-pt bar-grow-x" x="155" y="${y - 4}" width="${w1}" height="10" rx="5" fill="url(#tacGrad)" style="animation-delay:${delay}s" data-tip="${item.name}: Team ${item.val}${item.unit} vs Opp ${item.opp}${item.unit}"/>
            <rect class="bar-grow-x" x="155" y="${y + 9}" width="${w2}" height="5" rx="2.5" fill="rgba(167,139,250,0.55)" style="animation-delay:${(i * 0.09 + 0.1).toFixed(2)}s"/>
            <text x="378" y="${y + 6}" fill="#10B981" font-size="10.5" font-family="JetBrains Mono">${item.val}${item.unit}</text>
          `;
        })
        .join('') +
      `<defs><linearGradient id="tacGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#00E5FF"/><stop offset="100%" stop-color="#10B981"/></linearGradient></defs>`;
  } else {
    const W = 440, H = 215, padL = 32, padR = 16, padT = 18, padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const count = cfg.values.length;
    const gap = 10;
    const barW = (plotW - gap * (count - 1)) / count;
    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const y = padT + (plotH / 4) * i;
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 4"/>`;
    }
    svg.innerHTML =
      grid +
      `<defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#00E5FF"/><stop offset="100%" stop-color="#7C3AED"/></linearGradient></defs>` +
      cfg.values
        .map((v, i) => {
          const h = (v / 100) * plotH;
          const x = padL + i * (barW + gap);
          const y = padT + plotH - h;
          const delay = (i * 0.06).toFixed(2);
          return `
            <rect class="chart-pt bar-grow" x="${x}" y="${y}" width="${barW}" height="${h}" rx="5" fill="url(#barGrad)" opacity="0.92" style="animation-delay:${delay}s"
              data-tip="${cfg.labels[i]} · Index ${v}% · AdventureWorks SQL + Python + BI"/>
            <text x="${x + barW / 2}" y="${H - 8}" text-anchor="middle" fill="#6b7280" font-size="9.5" font-family="JetBrains Mono">${cfg.labels[i]}</text>
          `;
        })
        .join('');
  }

  svg.querySelectorAll('.chart-pt').forEach((el) => {
    el.style.cursor = 'pointer';
    el.addEventListener('mouseenter', () => {
      tooltip.textContent = el.dataset.tip;
      tooltip.classList.add('show');
    });
    el.addEventListener('mouseleave', () => tooltip.classList.remove('show'));
  });
}

/* =========================================================
   LIVE INTERACTIVE xG (EXPECTED GOALS) ML SIMULATOR
   ========================================================= */
const simState = { sx: 210, sy: 92 };

function computeXG() {
  const goalX = 210;
  const goalY = 16;
  const pxPerMeter = 6.9;

  const dxM = (simState.sx - goalX) / pxPerMeter;
  const dyM = Math.max(0.8, (simState.sy - goalY) / pxPerMeter);
  const distM = Math.hypot(dxM, dyM);

  const a1 = Math.atan2(dyM, dxM + 3.66);
  const a2 = Math.atan2(dyM, dxM - 3.66);
  const angleRad = Math.abs(a1 - a2);
  const angleDeg = (angleRad * 180) / Math.PI;

  const body = document.getElementById('simBody').value;
  const assist = document.getElementById('simAssist').value;
  const pressure = Number(document.getElementById('simPressure').value);

  const intercept = -0.35;
  const distTerm = -0.145 * (distM - 11.0);
  const angleTerm = 1.65 * (angleRad - 0.52);
  const bodyMap = { foot: 0.15, weak: -0.28, header: -0.68 };
  const assistMap = { through: 0.36, open: 0.0, cross: -0.32, counter: 0.52 };
  const bodyTerm = bodyMap[body] || 0;
  const assistTerm = assistMap[assist] || 0;
  const pressTerm = -0.34 * (pressure - 1);

  const logit = intercept + distTerm + angleTerm + bodyTerm + assistTerm + pressTerm;
  const clamped = Math.min(0.96, Math.max(0.01, 1 / (1 + Math.exp(-logit))));

  document.getElementById('shotDot').setAttribute('cx', simState.sx);
  document.getElementById('shotDot').setAttribute('cy', simState.sy);
  document.getElementById('shotHalo').setAttribute('cx', simState.sx);
  document.getElementById('shotHalo').setAttribute('cy', simState.sy);
  const sonar = document.getElementById('shotSonar');
  if (sonar) {
    sonar.setAttribute('cx', simState.sx);
    sonar.setAttribute('cy', simState.sy);
  }
  const ray = document.getElementById('shotRay');
  if (ray) {
    ray.setAttribute('x1', simState.sx);
    ray.setAttribute('y1', simState.sy);
    ray.setAttribute('x2', goalX);
    ray.setAttribute('y2', goalY);
  }
  document.getElementById('shotCone').setAttribute('points', `${simState.sx},${simState.sy} 174,16 246,16`);

  document.getElementById('shotCoords').textContent = `${distM.toFixed(1)}m · ${angleDeg.toFixed(1)}°`;
  document.getElementById('xgBig').innerHTML = `${clamped.toFixed(2)} <span class="xg-pct">(${(clamped * 100).toFixed(1)}%)</span>`;

  const pText =
    currentLang === 'ar'
      ? pressure === 0
        ? 'بدون ضغط (مفتوح)'
        : `${pressure} مدافع`
      : pressure === 0
        ? 'Open (0 Defenders)'
        : `${pressure} Defender${pressure > 1 ? 's' : ''}`;
  document.getElementById('pressureVal').textContent = pText;

  const qEl = document.getElementById('xgQuality');
  if (clamped >= 0.35) {
    qEl.textContent = currentLang === 'ar' ? 'فرصة محققة' : 'BIG CHANCE';
    qEl.style.color = 'var(--emerald)';
    qEl.style.borderColor = 'rgba(16,185,129,0.4)';
    qEl.style.background = 'rgba(16,185,129,0.14)';
  } else if (clamped >= 0.14) {
    qEl.textContent = currentLang === 'ar' ? 'فرصة جيدة' : 'GOOD CHANCE';
    qEl.style.color = 'var(--cyan)';
    qEl.style.borderColor = 'rgba(0,229,255,0.4)';
    qEl.style.background = 'rgba(0,229,255,0.14)';
  } else {
    qEl.textContent = currentLang === 'ar' ? 'تسديدة صعبة' : 'LOW PROBABILITY';
    qEl.style.color = 'var(--amber)';
    qEl.style.borderColor = 'rgba(245,158,11,0.4)';
    qEl.style.background = 'rgba(245,158,11,0.14)';
  }

  const factors = [
    { name: currentLang === 'ar' ? 'المسافة' : 'Shot Distance', val: distTerm },
    { name: currentLang === 'ar' ? 'زاوية المرمى' : 'Goal Angle', val: angleTerm },
    { name: currentLang === 'ar' ? 'الضغط الدفاعي' : 'Def. Pressure', val: pressTerm },
    { name: currentLang === 'ar' ? 'نوع التمريرة' : 'Assist Context', val: assistTerm },
    { name: currentLang === 'ar' ? 'جزء الجسم' : 'Body Part', val: bodyTerm },
  ];

  const maxAbs = 2.0;
  document.getElementById('shapBars').innerHTML = factors
    .map((f) => {
      const pct = Math.min(100, Math.max(4, (Math.abs(f.val) / maxAbs) * 100));
      const sign = f.val >= 0 ? '+' : '';
      const cls = f.val >= 0 ? 'pos' : 'neg';
      const txtColor = f.val >= 0 ? 'var(--emerald)' : 'var(--amber)';
      return `
        <div class="shap-row">
          <span class="muted">${f.name}</span>
          <div class="shap-track"><div class="shap-fill ${cls}" style="width:${pct.toFixed(0)}%"></div></div>
          <span class="mono" style="color:${txtColor};text-align:end">${sign}${f.val.toFixed(2)}</span>
        </div>
      `;
    })
    .join('');
}

function initXGSimulator() {
  const pitch = document.getElementById('simPitch');
  if (!pitch) return;

  let autoTimer = null;
  let animFrame = null;

  function stopAutoDemo() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
    const autoBtn = document.getElementById('simAutoBtn');
    if (autoBtn) {
      autoBtn.classList.remove('running');
      autoBtn.textContent = currentLang === 'ar' ? '▶ تشغيل تلقائي' : '▶ Auto-Demo';
    }
  }

  function glideToShot(targetX, targetY, body, assist, pressure) {
    if (animFrame) cancelAnimationFrame(animFrame);
    const startX = simState.sx;
    const startY = simState.sy;
    const startT = performance.now();
    const duration = 520;

    document.getElementById('simBody').value = body;
    document.getElementById('simAssist').value = assist;
    document.getElementById('simPressure').value = pressure;

    function step(now) {
      const p = Math.min(1, (now - startT) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      simState.sx = startX + (targetX - startX) * ease;
      simState.sy = startY + (targetY - startY) * ease;
      computeXG();
      if (p < 1) animFrame = requestAnimationFrame(step);
    }
    animFrame = requestAnimationFrame(step);
  }

  function placeFromPointer(e) {
    stopAutoDemo();
    const rect = pitch.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 420;
    const y = ((e.clientY - rect.top) / rect.height) * 290;
    simState.sx = Math.min(402, Math.max(18, x));
    simState.sy = Math.min(272, Math.max(22, y));
    computeXG();
  }

  let dragging = false;
  pitch.addEventListener('pointerdown', (e) => {
    dragging = true;
    placeFromPointer(e);
  });
  window.addEventListener('pointermove', (e) => {
    if (dragging) placeFromPointer(e);
  });
  window.addEventListener('pointerup', () => (dragging = false));

  ['simBody', 'simAssist', 'simPressure'].forEach((id) => {
    document.getElementById(id).addEventListener('input', () => {
      stopAutoDemo();
      computeXG();
    });
  });

  const presets = {
    tapin: { sx: 210, sy: 44, body: 'foot', assist: 'through', pressure: 0 },
    penalty: { sx: 210, sy: 92, body: 'foot', assist: 'open', pressure: 0 },
    edge: { sx: 210, sy: 144, body: 'foot', assist: 'open', pressure: 2 },
    tight: { sx: 112, sy: 62, body: 'weak', assist: 'cross', pressure: 2 },
  };

  document.querySelectorAll('.preset-btn[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopAutoDemo();
      const p = presets[btn.dataset.preset];
      if (!p) return;
      glideToShot(p.sx, p.sy, p.body, p.assist, p.pressure);
    });
  });

  const autoSeq = [
    { sx: 210, sy: 46, body: 'foot', assist: 'through', pressure: 0 },
    { sx: 278, sy: 88, body: 'foot', assist: 'counter', pressure: 1 },
    { sx: 196, sy: 146, body: 'foot', assist: 'open', pressure: 2 },
    { sx: 132, sy: 66, body: 'header', assist: 'cross', pressure: 2 },
    { sx: 216, sy: 92, body: 'foot', assist: 'through', pressure: 1 },
    { sx: 306, sy: 132, body: 'weak', assist: 'open', pressure: 3 },
  ];
  let seqIdx = 0;

  const autoBtn = document.getElementById('simAutoBtn');
  if (autoBtn) {
    autoBtn.addEventListener('click', () => {
      if (autoTimer) {
        stopAutoDemo();
        return;
      }
      autoBtn.classList.add('running');
      autoBtn.textContent = currentLang === 'ar' ? '⏸ إيقاف' : '⏸ Pause';
      const runNext = () => {
        const s = autoSeq[seqIdx % autoSeq.length];
        seqIdx++;
        glideToShot(s.sx, s.sy, s.body, s.assist, s.pressure);
      };
      runNext();
      autoTimer = setInterval(runNext, 1800);
    });
  }

  computeXG();
}

/* =========================================================
   NEURAL NETWORK CANVAS WITH TRAVELING DATA PULSES
   ========================================================= */
function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height, dpr;
  const mouse = { x: -999, y: -999 };
  const NODE_COUNT = 22;
  const MAX_DIST = 140;
  const nodes = [];
  const pulses = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    nodes.length = 0;
    pulses.length = 0;
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 1.1,
        kind: i % 2,
      });
    }
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.22;
          ctx.strokeStyle = `rgba(148, 163, 184, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();

          if (pulses.length < 6 && Math.random() < 0.0012) {
            pulses.push({ from: n, to: m, t: 0, speed: 0.01 + Math.random() * 0.01, kind: n.kind });
          }
        }
      }

      ctx.fillStyle = n.kind === 0 ? 'rgba(56, 189, 248, 0.7)' : 'rgba(148, 163, 184, 0.6)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let k = pulses.length - 1; k >= 0; k--) {
      const p = pulses[k];
      p.t += p.speed;
      if (p.t >= 1) {
        pulses.splice(k, 1);
        continue;
      }
      const px = p.from.x + (p.to.x - p.from.x) * p.t;
      const py = p.from.y + (p.to.y - p.from.y) * p.t;
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(px, py, 2.0, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  resize();
  seed();
  frame();
  window.addEventListener('resize', () => {
    resize();
    seed();
  });
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
}

/* =========================================================
   LIVE TYPING ROLE ROTATOR (BILINGUAL)
   ========================================================= */
function initTypingRotator() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const phrases = {
    en: [
      'SQL Server → Python K-Means → Power BI ($110M)',
      'Opta Event Data → xG / xT & 8 AMOLED Match Posters',
      'Cohort Retention, RFM Segmentation & DAX Modeling',
      'Tactical Scouting: PPDA, Field Tilt & Role Profiles',
    ],
    ar: [
      'SQL Server ← Python K-Means ← لوحات Power BI',
      'بيانات Opta ← نماذج xG / xT وبوسترات AMOLED',
      'تحليل الأفواج وتقسيم العملاء RFM ومقاييس DAX',
      'التحليل التكتيكي والسكاوتنج: PPDA و Field Tilt',
    ],
  };

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const list = phrases[currentLang] || phrases.en;
    const word = list[phraseIdx % list.length];
    if (!deleting) {
      charIdx++;
      el.textContent = word.slice(0, charIdx);
      if (charIdx >= word.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 42);
    } else {
      charIdx--;
      el.textContent = word.slice(0, Math.max(0, charIdx));
      if (charIdx <= 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % list.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 22);
    }
  }
  tick();
}

/* =========================================================
   3D TILT + CURSOR SPOTLIGHT
   ========================================================= */
function initTiltCards() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = (y / rect.height - 0.5) * -7;
      const ry = (x / rect.width - 0.5) * 7;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* =========================================================
   DUAL-TRACK MODE + POWER BI EMBED + APP INIT
   ========================================================= */
let currentLang = 'en';
let selectHeroModeGlobal = null;

function syncSmartCvBtn(track) {
  const btn = document.getElementById('smartCvBtn');
  const lbl = document.getElementById('smartCvLabel');
  if (!btn || !lbl) return;
  if (track === 'football') {
    btn.href = 'cv/Mostafa_Saad_Football_Analyst_CV.pdf';
    lbl.textContent = TRANSLATIONS[currentLang].cv_foot_short;
  } else {
    btn.href = 'cv/Mostafa_Saad_Data_Analyst_CV.pdf';
    lbl.textContent = TRANSLATIONS[currentLang].cv_data_short;
  }
}

function applyTrackMode(track, scrollToTrack = false) {
  const valid = ['all', 'data', 'football'].includes(track) ? track : 'all';
  document.documentElement.setAttribute('data-track', valid);

  document.querySelectorAll('.track-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.trackBtn === valid);
  });

  // Ensure reveal zones become visible immediately when switched
  document.querySelectorAll('.track-zone').forEach((z) => z.classList.add('visible'));
  syncSmartCvBtn(valid);

  // Sync hero telemetry preview with selected track
  if (selectHeroModeGlobal) {
    if (valid === 'football') selectHeroModeGlobal('xg');
    else if (valid === 'data') selectHeroModeGlobal('bi');
  }

  // Update URL query cleanly without reloading
  const url = new URL(window.location.href);
  if (valid === 'all') url.searchParams.delete('track');
  else url.searchParams.set('track', valid);
  window.history.replaceState({}, '', url);

  if (scrollToTrack && valid !== 'all') {
    const target = document.getElementById(valid === 'data' ? 'data-track' : 'football-track');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const dict = TRANSLATIONS[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  const pill = document.querySelector('.lang-pill');
  if (pill) pill.textContent = lang === 'en' ? 'عربي' : 'EN';
  syncSmartCvBtn(document.documentElement.getAttribute('data-track') || 'all');
  computeXG();
  if (typeof updateRFMGlobal === 'function') updateRFMGlobal();
  if (typeof renderIntentGlobal === 'function') renderIntentGlobal();
  if (typeof renderSkillProofGlobal === 'function') renderSkillProofGlobal();
  if (typeof renderScoutingGlobal === 'function') renderScoutingGlobal();
}

function initCountersAndReveal() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const start = performance.now();
        function tick(now) {
          const p = Math.min((now - start) / 1000, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll('.counter').forEach((c) => counterObserver.observe(c));
}

function openCaseModal(idx) {
  const item = CASE_STUDIES[idx];
  if (!item) return;
  const modal = document.getElementById('projectModal');
  document.getElementById('mCat').textContent = item.cat[currentLang];
  document.getElementById('mTitle').textContent = item.title[currentLang];
  document.getElementById('mSummary').textContent = item.summary[currentLang];
  document.getElementById('mMetrics').innerHTML = item.metrics.map((m) => `<span>${m}</span>`).join('');
  document.getElementById('mBullets').innerHTML = item.bullets[currentLang].map((b) => `<li>${b}</li>`).join('');
  document.getElementById('mTags').innerHTML = item.tags.map((t) => `<span class="tech-chip">${t}</span>`).join('');
  document.getElementById('mLinks').innerHTML = (item.links || [])
    .map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="${l.cls} mono">${l.label}</a>`)
    .join('');

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeCaseModal() {
  const modal = document.getElementById('projectModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

const ARTICLES = [
  {
    tag: { en: 'DATA & BI BREAKDOWN · ADVENTUREWORKS', ar: 'تحليل بيانات و BI · AdventureWorks' },
    title: {
      en: 'Where Does $110M Leak? Point-in-Time Margins, K-Means RFM & 90x Basket Lift',
      ar: 'أين تتسرب أرباح $110M؟ الهوامش التاريخية وتقسيم K-Means وحزم 90x',
    },
    body: {
      en: `
        <p>When analyzing a multi-year sales database like AdventureWorks 2022 ($110M across 72 OLTP tables), the most dangerous mistake is joining sales lines to <strong>current</strong> product standard cost. Doing so retroactively rewrites historical profit margins.</p>
        <div class="article-callout"><strong>Key Architecture Principle:</strong> Build a reusable SQL view (<code>Sales.vw_LineProfit</code>) joining each order date to <code>ProductCostHistory</code> at the exact time of sale — then feed SQL, Python, and Power BI from one single source of truth.</div>
        <h4>1. Closing the Loop Between SQL &amp; Python ML</h4>
        <p>Instead of exporting CSVs and letting notebooks drift out of sync, Python reads directly via <code>pyodbc</code>, log-transforms heavily right-skewed Frequency/Monetary distributions, runs K-Means clustering (k=4 chosen via elbow method), and writes business-labeled segments (VIP, At Risk, Hibernating, New-Promising) straight back into <code>dbo.CustomerSegments</code>.</p>
        <h4>2. Actionable Growth Findings</h4>
        <p>Cohort retention heatmaps independently confirmed a ~345-day median repurchase window found in T-SQL, while Market Basket Affinity exposed drivetrain component bundles with <strong>lift &gt; 90x</strong> — immediate, zero-guesswork cross-sell packages surfaced inside the 6-page live Power BI dashboard.</p>
      `,
      ar: `
        <p>عند تحليل قاعدة بيانات مبيعات تمتد لعدة سنوات مثل AdventureWorks 2022 (بإيرادات $110M عبر 72 جدولاً)، أخطر خطأ تحليلي هو ربط الفواتير القديمة بالتكلفة القياسية <strong>الحالية</strong> للمنتج — لأن ذلك يشوّه هوامش الربح التاريخية بالكامل.</p>
        <div class="article-callout"><strong>المبدأ الهندسي الأساسي:</strong> بناء View موحّد في SQL (<code>Sales.vw_LineProfit</code>) يربط تاريخ كل فاتورة بالتكلفة التاريخية وقت البيع من جدول <code>ProductCostHistory</code>، لتغذية SQL و Python و Power BI من مصدر حقيقة واحد.</div>
        <h4>1. إغلاق الحلقة بين SQL وتعلم الآلة في Python</h4>
        <p>بدلاً من تصدير ملفات CSV منفصلة، يتصل Python مباشرة بـ SQL Server عبر <code>pyodbc</code>، يعالج التواء التوزيع بالتحويل اللوغاريتمي، يطبّق خوارزمية K-Means (k=4)، ثم يعيد كتابة شرائح العملاء (VIP / معرض للمغادرة / خامل / واعد) داخل جدول <code>dbo.CustomerSegments</code>.</p>
        <h4>2. نتائج عملية للنمو</h4>
        <p>أثبتت خرائط الاحتفاظ بالأفواج (Cohorts) دورة إعادة شراء متوسطها ~345 يوماً، بينما كشف تحليل سلة المشتريات حزم مكونات دراجات بمعامل رفع يتجاوز <strong>90 ضعفاً (Lift &gt; 90x)</strong>، معروضة جميعها في لوحة Power BI التفاعلية من 6 صفحات.</p>
      `,
    },
  },
  {
    tag: { en: 'FOOTBALL ANALYTICS · TACTICAL METHODOLOGY', ar: 'معمل كرة القدم · المنهجية التكتيكية' },
    title: {
      en: 'Beyond Shot Counts: Reading Match Control via xG, xT/100, PPDA & Field Tilt',
      ar: 'ما وراء عدد التسديدات: قراءة السيطرة عبر xG و xT و PPDA و Field Tilt',
    },
    body: {
      en: `
        <p>Raw shot totals and headline possession percentages routinely mislead post-match reviews. A team can hold 62% possession in sterile zones while conceding high-value transitions, or register 16 low-angle shots worth less than 0.80 combined xG.</p>
        <div class="article-callout"><strong>Four-Lens Match Control Framework:</strong> Combine <em>Field Tilt</em> (final-third pass share), <em>PPDA</em> (pressing intensity), <em>xT per 100 touches</em> (ball progression threat), and <em>calibrated xG</em> (finishing chance quality).</div>
        <h4>Why Provenance &amp; Role Context Matter</h4>
        <p>In my open-source <code>Football-Match-Analysis</code> toolkit, player percentile dots are strictly gated on having at least 8 eligible same-role peers—preventing noisy comparisons between a deep-lying #6 and a touchline winger. Every automated run also writes a <code>package_manifest.json</code> recording metric versions and model limitations.</p>
        <h4>Dual-Theme Communication for Coaches &amp; Social Media</h4>
        <p>Analysis only creates value when coaches and fans can read it instantly: that's why the pipeline exports both an <strong>AMOLED #000000</strong> edition and a print-ready light copy with adaptive kit-color contrast lifting so team identities never vanish against the canvas.</p>
      `,
      ar: `
        <p>الأرقام التقليدية مثل إجمالي التسديدات أو نسبة الاستحواذ العامة غالباً ما تكون مضللة؛ فقد يمتلك فريق 62% استحواذاً سلبياً بينما يتلقى تحولات خطيرة، أو يسدد 16 كرة من زوايا صعبة بقيمة إجمالية أقل من 0.80 xG.</p>
        <div class="article-callout"><strong>إطار قراءة السيطرة من 4 عدسات:</strong> الدمج بين <em>Field Tilt</em> (حصة التمريرات في الثلث الأخير)، و <em>PPDA</em> (شراسة الضغط)، و <em>xT لكل 100 لمسة</em> (التهديد التقدمي)، و <em>xG المعايَر</em> (جودة الفرص).</div>
        <h4>لماذا يهم سياق الدور والشفافية الإحصائية؟</h4>
        <p>في أداة <code>Football-Match-Analysis</code> مفتوحة المصدر، لا تُعرض مئويات اللاعب إلا عند توفر 8 لاعبين على الأقل في نفس الدور التكتيكي لتجنب المقارنات المضللة، كما يُسجَّل كل تشغيل في ملف <code>package_manifest.json</code> لتوثيق إصدار المقاييس وحدود النموذج.</p>
        <h4>تصميم مزدوج لخدمة المدربين والنشر السريع</h4>
        <p>التحليل لا يصنع فرقاً إلا إذا كان واضحاً فور صافرة النهاية؛ لذلك يصدّر النظام نسخة <strong>AMOLED سوداء (#000000)</strong> ونسخة فاتحة للطباعة مع ضبط ذكي لتباين ألوان قمصان الفرق تلقائياً.</p>
      `,
    },
  },
  {
    tag: { en: 'DATA QUALITY & GOVERNANCE', ar: 'جودة البيانات وهيكلة الأرشيف' },
    title: {
      en: 'Bulletproof Coding Systems: Auditing Multi-Source Archival Datasets',
      ar: 'تصميم أنظمة تكويد محصّنة: دروس من تدقيق +7 قواعد بيانات أرشيفية',
    },
    body: {
      en: `
        <p>Across 6+ years managing institutional, cultural heritage, and social-research datasets at NADIM Foundation and Daftar Ahwal, I learned that 80% of downstream dashboard errors originate in silent ID inconsistencies—not formula bugs.</p>
        <div class="article-callout"><strong>Audit Rule #1:</strong> Separate your <em>Primary Base Entity ID</em> from secondary attribute suffixes (such as Face A/B or Left/Right components) before reconciling cross-table joins.</div>
        <h4>Catching Silent Data Traps Automatically</h4>
        <p>Manual spreadsheet review misses transposed digits (e.g., Monument 385 vs 358), code drift (<code>MN</code> vs <code>MB</code>), and duplicate keys disguised by trailing whitespace. Automated Python/SQL audit checks catch 100% of schema drift in seconds and generate clean exception Excel logs for domain specialists.</p>
      `,
      ar: `
        <p>خلال أكثر من 6 سنوات في إدارة قواعد بيانات التراث الثقافي والأبحاث الاجتماعية في مؤسسة نديم ومعهد دفتر أحوال، تأكدت أن 80% من أخطاء اللوحات والتقارير سببها تعارضات صامتة في أكواد الربط (IDs) وليس أخطاء في المعادلات.</p>
        <div class="article-callout"><strong>القاعدة الذهبية للتدقيق:</strong> افصل دائماً <em>الرقم الأساسي للكيان (Base ID)</em> عن اللواحق الثانوية (مثل الوجه A/B أو الضلفة يمين/شمال) قبل مطابقة الجداول.</div>
        <h4>اكتشاف الأخطاء الصامتة آلياً</h4>
        <p>المراجعة اليدوية تفوّت الأرقام المقلوبة (مثل 385 بدلاً من 358)، أو اختلاف أكواد التصنيف (<code>MN</code> مقابل <code>MB</code>)، أو التكرارات الخفية. استخدام سكريبتات فحص تلقائي بـ Python و SQL يكشف كل التعارضات في ثوانٍ ويصدر ملف إكسيل واضح للمراجعة الفورية.</p>
      `,
    },
  },
];

function openLightbox(src, caption) {
  const modal = document.getElementById('lightboxModal');
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCap').textContent = caption || '';
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function openArticleModal(idx) {
  const art = ARTICLES[idx];
  if (!art) return;
  const modal = document.getElementById('articleModal');
  document.getElementById('aTag').textContent = art.tag[currentLang];
  document.getElementById('aTitle').textContent = art.title[currentLang];
  document.getElementById('aBody').innerHTML = art.body[currentLang];
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeArticleModal() {
  const modal = document.getElementById('articleModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function mountPowerBI() {
  const stage = document.getElementById('pbiStage');
  if (!stage || stage.querySelector('iframe')) return;
  stage.innerHTML = `<iframe class="pbi-iframe" title="AdventureWorks 2022 Live Power BI Dashboard" src="${PROFILE_CONFIG.powerBiUrl}" frameborder="0" allowFullScreen="true"></iframe>`;
  const btn = document.getElementById('loadPbiBtn');
  if (btn) btn.textContent = currentLang === 'ar' ? '✓ اللوحة قيد التشغيل' : '✓ Dashboard Live';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progressBar.style.width = `${pct}%`;
  });

  // Theme Toggle
  const themeBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  themeBtn.addEventListener('click', () => {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    themeIcon.textContent = next === 'dark' ? '☀' : '☾';
  });

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );

  // Language Switcher
  document.getElementById('langToggle').addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });

  // Hero Telemetry Tabs + Auto-Cycle
  const heroModes = ['bi', 'xg', 'tactical'];
  let heroModeIdx = 0;
  let heroPaused = false;

  function selectHeroMode(mode) {
    heroModeIdx = Math.max(0, heroModes.indexOf(mode));
    document.querySelectorAll('.t-tab').forEach((b) => {
      const active = b.dataset.mode === mode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderHeroChart(mode);
  }
  selectHeroModeGlobal = selectHeroMode;

  selectHeroMode('bi');
  document.querySelectorAll('.t-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      heroPaused = true;
      selectHeroMode(btn.dataset.mode);
    });
  });

  const telemetryCard = document.querySelector('.telemetry-card');
  if (telemetryCard) {
    telemetryCard.addEventListener('mouseenter', () => (heroPaused = true));
    telemetryCard.addEventListener('mouseleave', () => (heroPaused = false));
  }
  setInterval(() => {
    if (heroPaused) return;
    heroModeIdx = (heroModeIdx + 1) % heroModes.length;
    selectHeroMode(heroModes[heroModeIdx]);
  }, 6500);

  // Dual-Track Switcher + URL Param (?track=data or ?track=football)
  document.querySelectorAll('.track-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTrackMode(btn.dataset.trackBtn, false);
    });
  });

  // Navbar Track Links automatically ensure that track is visible
  document.querySelector('.nav-data-link')?.addEventListener('click', () => {
    if (document.documentElement.getAttribute('data-track') === 'football') applyTrackMode('all', false);
  });
  document.querySelector('.nav-foot-link')?.addEventListener('click', () => {
    if (document.documentElement.getAttribute('data-track') === 'data') applyTrackMode('all', false);
  });

  // Copy Track-Specific Shareable Links
  document.querySelectorAll('.copy-track-link').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const track = btn.dataset.copyTrack;
      const shareUrl = `${PROFILE_CONFIG.liveBaseUrl}?track=${track}`;
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(shareUrl);
        btn.textContent = currentLang === 'ar' ? `✓ تم نسخ رابط ${track}` : `✓ Copied ?track=${track}`;
      } catch {
        btn.textContent = shareUrl;
      }
      setTimeout(() => (btn.textContent = orig), 2400);
    });
  });

  // Read initial ?track= from URL
  const initialTrack = new URLSearchParams(window.location.search).get('track');
  if (initialTrack === 'data' || initialTrack === 'football') {
    applyTrackMode(initialTrack, false);
  }

  // Live Power BI Mount Buttons
  document.getElementById('loadPbiBtn')?.addEventListener('click', mountPowerBI);
  document.getElementById('loadPbiOverlayBtn')?.addEventListener('click', mountPowerBI);

  // Modals (Case Study + Lightbox + Article Reader)
  document.querySelectorAll('.open-modal').forEach((btn) => {
    btn.addEventListener('click', () => openCaseModal(Number(btn.dataset.project)));
  });
  document.getElementById('modalClose').addEventListener('click', closeCaseModal);
  document.getElementById('projectModal').addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') closeCaseModal();
  });

  document.querySelectorAll('.lightbox-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(btn.dataset.src, btn.dataset.cap));
  });
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightboxModal') closeLightbox();
  });

  document.querySelectorAll('.open-article').forEach((btn) => {
    btn.addEventListener('click', () => openArticleModal(Number(btn.dataset.article)));
  });
  document.getElementById('articleClose')?.addEventListener('click', closeArticleModal);
  document.getElementById('articleModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'articleModal') closeArticleModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCaseModal();
      closeLightbox();
      closeArticleModal();
    }
  });

  // Copy Email & Copy Phone
  document.getElementById('copyEmailBtn').addEventListener('click', async () => {
    const status = document.getElementById('copyStatus');
    try {
      await navigator.clipboard.writeText(PROFILE_CONFIG.email);
      status.textContent = currentLang === 'ar' ? 'تم النسخ ✓' : 'COPIED ✓';
    } catch {
      status.textContent = PROFILE_CONFIG.email;
    }
    setTimeout(() => (status.textContent = 'COPY'), 2200);
  });

  document.getElementById('copyPhoneBtn')?.addEventListener('click', async () => {
    const status = document.getElementById('copyPhoneStatus');
    try {
      await navigator.clipboard.writeText('01010098727');
      status.textContent = currentLang === 'ar' ? 'تم النسخ ✓' : 'COPIED ✓';
    } catch {
      status.textContent = '01010098727';
    }
    setTimeout(() => (status.textContent = 'COPY'), 2200);
  });

  // Contact Form
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fName').value.trim();
    const email = document.getElementById('fEmail').value.trim();
    const msg = document.getElementById('fMsg').value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    window.location.href = `mailto:${PROFILE_CONFIG.email}?subject=${subject}&body=${body}`;

    const fb = document.getElementById('formFeedback');
    fb.textContent =
      currentLang === 'ar'
        ? '✓ تم تجهيز رسالة البريد الإلكتروني إلى mostafasaad0091@gmail.com'
        : '✓ Email draft opened for mostafasaad0091@gmail.com';
    e.target.reset();
  });

  initXGSimulator();
  initScoutingTwinFinder();
  initLiveWebDashboards();
  initRFMSimulator();
  initSplitCompare();
  initCommandPalette();
  initGitHubLiveSync();
  initSmartIntent();
  initTechStackMatrix();
  initQuickDock();
  initMagneticButtons();
  initNeuralCanvas();
  initTypingRotator();
  initTiltCards();
  initCountersAndReveal();
});

/* =========================================================
   1. LIVE K-MEANS RFM CUSTOMER SEGMENTATION SIMULATOR
   ========================================================= */
let updateRFMGlobal = null;

function initRFMSimulator() {
  const svg = document.getElementById('rfmChart');
  if (!svg) return;

  const CLUSTERS = [
    {
      id: 'VIP',
      en: 'VIP CHAMPION',
      ar: 'عميل VIP متميز',
      color: '#10B981',
      cx: 335,
      cy: 62,
      action: {
        en: 'Prioritize VIP loyalty perks & cross-sell high-lift drivetrain bundles (>90x basket lift).',
        ar: 'تقديم مزايا ولاء حصرية وعروض حزم البيع المتقاطع ذات معامل الرفع المرتفع (>90x).',
      },
    },
    {
      id: 'New-Promising',
      en: 'NEW PROMISING',
      ar: 'عميل جديد واعد',
      color: '#00E5FF',
      cx: 132,
      cy: 78,
      action: {
        en: 'Trigger 60-day onboarding sequence & helmet/bottle checkout add-ons to accelerate 2nd order.',
        ar: 'تفعيل حملة ترحيب ذكية وعروض إكسسوارات مكمّلة لتسريع الطلب الثاني قبل مرور 60 يوماً.',
      },
    },
    {
      id: 'At Risk',
      en: 'AT RISK',
      ar: 'عميل معرّض للمغادرة',
      color: '#F59E0B',
      cx: 315,
      cy: 192,
      action: {
        en: 'High historical spend but approaching the 345-day churn cliff — deploy targeted win-back offer.',
        ar: 'إنفاق تاريخي مرتفع مع اقتراب حاجز الـ 345 يوماً — إطلاق عرض استعادة مخصص فوراً.',
      },
    },
    {
      id: 'Hibernating',
      en: 'HIBERNATING',
      ar: 'عميل خامل',
      color: '#A78BFA',
      cx: 120,
      cy: 202,
      action: {
        en: 'Low margin ROI for heavy discounts — include only in automated seasonal reactivation campaigns.',
        ar: 'تجنب الخصومات المكلفة — الاكتفاء بإدراجه في حملات إعادة التنشيط الموسمية المؤتمتة.',
      },
    },
  ];

  // Deterministic background cluster dots
  const bgPoints = [];
  const seeds = [
    [-22, -14], [18, -18], [-10, 20], [26, 12], [-30, 8], [8, -26], [34, -6], [-16, -24], [14, 24], [-26, 18],
  ];
  CLUSTERS.forEach((c) => {
    seeds.forEach(([dx, dy]) => {
      bgPoints.push({ x: c.cx + dx, y: c.cy + dy, color: c.color });
    });
  });

  function updateRFM() {
    const r = Number(document.getElementById('rfmR').value);
    const f = Number(document.getElementById('rfmF').value);
    const m = Number(document.getElementById('rfmM').value);

    // Map (F, M) -> X axis [48..390], Recency -> Y axis [34..234] (low recency = top = better!)
    const fmNorm = 0.45 * (Math.log1p(f) / Math.log1p(20)) + 0.55 * (Math.log1p(m) / Math.log1p(15000));
    const rNorm = (r - 2) / 363;
    const ux = 48 + fmNorm * 336;
    const uy = 34 + rNorm * 200;

    // Nearest centroid (K-Means k=4)
    let best = CLUSTERS[0];
    let minD = Infinity;
    CLUSTERS.forEach((c) => {
      const d = Math.hypot(ux - c.cx, uy - c.cy);
      if (d < minD) {
        minD = d;
        best = c;
      }
    });

    const score = Math.round(Math.min(99, Math.max(12, fmNorm * 62 + (1 - rNorm) * 38)));

    document.getElementById('rfmCoords').textContent = `R: ${r}d · F: ${f} · $${m.toLocaleString()}`;
    document.getElementById('rfmRVal').textContent = currentLang === 'ar' ? `${r} يوم` : `${r} days`;
    document.getElementById('rfmFVal').textContent = currentLang === 'ar' ? `${f} طلب` : `${f} orders`;
    document.getElementById('rfmMVal').textContent = `$${m.toLocaleString()}`;

    const segEl = document.getElementById('rfmSegTitle');
    segEl.textContent = best[currentLang];
    segEl.style.color = best.color;

    const badge = document.getElementById('rfmScoreBadge');
    badge.textContent = `RFM ${score}/100`;
    badge.style.color = best.color;
    badge.style.borderColor = best.color;

    document.getElementById('rfmActionText').textContent = best.action[currentLang];
    document.getElementById('rfmSqlPreview').textContent =
      `MERGE dbo.CustomerSegments SET Segment='${best.id}', RFM_Score=${score} WHERE Recency=${r} AND Freq=${f};`;

    svg.innerHTML = `
      <rect x="38" y="18" width="366" height="226" rx="8" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)"/>
      <line x1="221" y1="18" x2="221" y2="244" stroke="rgba(255,255,255,0.1)" stroke-dasharray="4 4"/>
      <line x1="38" y1="131" x2="404" y2="131" stroke="rgba(255,255,255,0.1)" stroke-dasharray="4 4"/>
      ${CLUSTERS.map(
        (c) => `
        <circle cx="${c.cx}" cy="${c.cy}" r="50" fill="${c.color}" opacity="${c.id === best.id ? 0.16 : 0.05}"/>
        <text x="${c.cx}" y="${c.cy - 34}" text-anchor="middle" fill="${c.color}" font-size="9.2" font-family="JetBrains Mono" font-weight="700" opacity="${c.id === best.id ? 1 : 0.55}">${c.id.toUpperCase()}</text>
      `
      ).join('')}
      ${bgPoints.map((pt) => `<circle cx="${pt.x}" cy="${pt.y}" r="3.1" fill="${pt.color}" opacity="0.45"/>`).join('')}
      <line class="shot-ray" x1="${ux.toFixed(1)}" y1="${uy.toFixed(1)}" x2="${best.cx}" y2="${best.cy}" stroke="${best.color}" stroke-width="1.6" stroke-dasharray="4 4"/>
      <circle class="shot-sonar" cx="${ux.toFixed(1)}" cy="${uy.toFixed(1)}" r="12" fill="none" stroke="${best.color}" stroke-width="1.8"/>
      <circle cx="${ux.toFixed(1)}" cy="${uy.toFixed(1)}" r="6.8" fill="${best.color}" stroke="#ffffff" stroke-width="2.2"/>
      <text x="221" y="261" text-anchor="middle" fill="#6b7280" font-size="9" font-family="JetBrains Mono">Log(Frequency + Monetary Spend) →</text>
      <text x="14" y="135" text-anchor="middle" fill="#6b7280" font-size="9" font-family="JetBrains Mono" transform="rotate(-90 14 135)">← Recent | Churn Risk →</text>
    `;
  }

  updateRFMGlobal = updateRFM;

  ['rfmR', 'rfmF', 'rfmM'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateRFM);
  });

  const presets = {
    vip: { r: 18, f: 14, m: 11200 },
    promising: { r: 24, f: 2, m: 950 },
    risk: { r: 285, f: 11, m: 8900 },
    hibernating: { r: 330, f: 1, m: 420 },
  };
  document.querySelectorAll('.rfm-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = presets[btn.dataset.rfm];
      if (!p) return;
      document.getElementById('rfmR').value = p.r;
      document.getElementById('rfmF').value = p.f;
      document.getElementById('rfmM').value = p.m;
      updateRFM();
    });
  });

  updateRFM();
}

/* =========================================================
   2. AMOLED vs PRINT LIGHT SPLIT-SCREEN DRAG SLIDER
   ========================================================= */
function initSplitCompare() {
  const stage = document.getElementById('splitStage');
  const overlay = document.getElementById('splitOverlay');
  const handle = document.getElementById('splitHandle');
  if (!stage || !overlay || !handle) return;

  let pct = 50;
  function setSplit(val) {
    pct = Math.min(96, Math.max(4, val));
    overlay.style.clipPath = `inset(0 ${(100 - pct).toFixed(1)}% 0 0)`;
    handle.style.left = `${pct.toFixed(1)}%`;
    handle.setAttribute('aria-valuenow', String(Math.round(pct)));
  }

  let dragging = false;
  function moveFromEvent(e) {
    const rect = stage.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setSplit(x);
  }

  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    stage.setPointerCapture?.(e.pointerId);
    moveFromEvent(e);
  });
  stage.addEventListener('pointermove', (e) => {
    if (dragging) moveFromEvent(e);
  });
  stage.addEventListener('pointerup', () => (dragging = false));

  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') setSplit(pct - 5);
    if (e.key === 'ArrowRight') setSplit(pct + 5);
  });

  document.querySelectorAll('[data-split-pos]').forEach((btn) => {
    btn.addEventListener('click', () => setSplit(Number(btn.dataset.splitPos)));
  });

  setSplit(50);
}

/* =========================================================
   3. COMMAND PALETTE (Ctrl+K / ⌘K)
   ========================================================= */
function initCommandPalette() {
  const modal = document.getElementById('cmdModal');
  const input = document.getElementById('cmdInput');
  const listEl = document.getElementById('cmdList');
  const trigger = document.getElementById('cmdTrigger');
  if (!modal || !input || !listEl) return;

  const commands = [
    { title: 'Switch to Business Data & BI Track', hint: '?track=data', run: () => applyTrackMode('data', true) },
    { title: 'Switch to Football Analytics Lab', hint: '?track=football', run: () => applyTrackMode('football', true) },
    { title: 'Show All Tracks (Full Portfolio)', hint: 'ALL', run: () => applyTrackMode('all', false) },
    { title: 'Download Data Analyst CV (PDF)', hint: 'PDF', run: () => window.open('cv/Mostafa_Saad_Data_Analyst_CV.pdf', '_blank') },
    { title: 'Download Football Analyst CV (PDF)', hint: 'PDF', run: () => window.open('cv/Mostafa_Saad_Football_Analyst_CV.pdf', '_blank') },
    { title: 'Jump to Live K-Means RFM Simulator', hint: 'ML', run: () => { applyTrackMode('all'); document.getElementById('rfm-simulator')?.scrollIntoView({ behavior: 'smooth' }); } },
    { title: 'Jump to Live xG Pitch Simulator', hint: 'xG', run: () => { applyTrackMode('all'); document.getElementById('simulator')?.scrollIntoView({ behavior: 'smooth' }); } },
    { title: 'Jump to Live StatsBomb Player Twin Finder (361 Players)', hint: 'SCOUT', run: () => { applyTrackMode('all'); document.getElementById('scouting-widget')?.scrollIntoView({ behavior: 'smooth' }); } },
    { title: 'Launch Live 6-Page Power BI Report', hint: 'BI', run: () => { applyTrackMode('all'); mountPowerBI(); document.getElementById('pbiStage')?.scrollIntoView({ behavior: 'smooth' }); } },
    { title: 'Launch Live 6-Page Corporate FP&A Power BI Suite ($3.01T)', hint: 'FP&A BI', run: () => { applyTrackMode('all'); document.getElementById('loadFpaPbiBtn')?.click(); document.getElementById('fpaPbiStage')?.scrollIntoView({ behavior: 'smooth' }); } },
    { title: 'Launch Live 4-Page 1.067M Retail CLV & Data Science App', hint: '1M+ DS', run: () => { applyTrackMode('all'); document.getElementById('loadRetailBtn')?.click(); document.getElementById('retailLiveStage')?.scrollIntoView({ behavior: 'smooth' }); } },
    { title: 'Launch Live 4-Page Olist Executive BI & ML Dashboard', hint: 'OLIST', run: () => { applyTrackMode('all'); document.getElementById('loadOlistBtn')?.click(); document.getElementById('olistLiveStage')?.scrollIntoView({ behavior: 'smooth' }); } },
    { title: 'Launch Live 3,685-Shot StatsBomb xG Explorer Dashboard', hint: 'xG LAB', run: () => { applyTrackMode('all'); document.getElementById('loadSbXgBtn')?.click(); document.getElementById('sbXgLiveStage')?.scrollIntoView({ behavior: 'smooth' }); } },
    { title: 'Launch Live Markov xT Pitch Simulator & VAEP Explorer', hint: 'xT / VAEP', run: () => { applyTrackMode('all'); document.getElementById('loadVaepBtn')?.click(); document.getElementById('vaepLiveStage')?.scrollIntoView({ behavior: 'smooth' }); } },
    { title: 'Launch Live Pressing & Counter-Pressing Survival Lab', hint: 'PRESSING', run: () => { applyTrackMode('all'); document.getElementById('loadPressBtn')?.click(); document.getElementById('pressLiveStage')?.scrollIntoView({ behavior: 'smooth' }); } },
    { title: 'Compare AMOLED vs Print Light Slider', hint: 'UI', run: () => { applyTrackMode('all'); document.getElementById('splitStage')?.scrollIntoView({ behavior: 'smooth' }); } },
    { title: 'Toggle Language (Arabic / English)', hint: 'AR/EN', run: () => applyLanguage(currentLang === 'en' ? 'ar' : 'en') },
    { title: 'Toggle Theme (AMOLED Dark / Light)', hint: 'THEME', run: () => document.getElementById('themeToggle')?.click() },
    { title: 'Copy Email (mostafasaad0091@gmail.com)', hint: 'COPY', run: () => document.getElementById('copyEmailBtn')?.click() },
    { title: 'Chat on WhatsApp (+20 101 009 8727)', hint: 'WHATSAPP', run: () => window.open(PROFILE_CONFIG.whatsapp, '_blank') },
    { title: 'Copy Phone Number (01010098727)', hint: 'PHONE', run: () => document.getElementById('copyPhoneBtn')?.click() },
    { title: 'Open GitHub Profile (mostafasaad91)', hint: 'GITHUB', run: () => window.open(PROFILE_CONFIG.github, '_blank') },
    { title: 'Read Articles on Substack', hint: 'SUBSTACK', run: () => window.open(PROFILE_CONFIG.substack, '_blank') },
    { title: 'Open X / Twitter (@TacTical_41)', hint: 'X / TACTICAL', run: () => window.open(PROFILE_CONFIG.x, '_blank') },
  ];

  let filtered = commands;
  let activeIdx = 0;

  function render() {
    const q = input.value.trim().toLowerCase();
    filtered = commands.filter((c) => c.title.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    activeIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));
    listEl.innerHTML = filtered
      .map(
        (c, i) => `
        <li class="cmd-item ${i === activeIdx ? 'selected' : ''}" data-cmd-idx="${i}" role="option">
          <span>${c.title}</span>
          <span class="cmd-hint">${c.hint}</span>
        </li>
      `
      )
      .join('');
    listEl.querySelectorAll('.cmd-item').forEach((li) => {
      li.addEventListener('click', () => runItem(Number(li.dataset.cmdIdx)));
    });
  }

  function openCmd() {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    input.value = '';
    activeIdx = 0;
    render();
    setTimeout(() => input.focus(), 40);
  }

  function closeCmd() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function runItem(idx) {
    const item = filtered[idx];
    closeCmd();
    if (item) item.run();
  }

  trigger?.addEventListener('click', openCmd);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCmd();
  });
  input.addEventListener('input', () => {
    activeIdx = 0;
    render();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIdx = (activeIdx + 1) % Math.max(1, filtered.length);
      render();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIdx = (activeIdx - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length);
      render();
    } else if (e.key === 'Enter' && filtered.length) {
      e.preventDefault();
      runItem(activeIdx);
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('open')) closeCmd();
      else openCmd();
    } else if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeCmd();
    }
  });
}

/* =========================================================
   4. LIVE GITHUB API SYNC (STARS & LAST UPDATED)
   ========================================================= */
async function initGitHubLiveSync() {
  try {
    const res = await fetch('https://api.github.com/users/mostafasaad91/repos?per_page=30');
    if (!res.ok) return;
    const repos = await res.json();
    if (!Array.isArray(repos)) return;

    const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    const liveStarsEl = document.getElementById('ghLiveStars');
    if (liveStarsEl && totalStars > 0) liveStarsEl.textContent = String(totalStars);

    const aw = repos.find((r) => r.name === 'adventure-works-sales-analytics');
    const fma = repos.find((r) => r.name === 'Football-Match-Analysis');

    if (aw) {
      const b = document.getElementById('awStarsBadge');
      if (b) b.textContent = `★ ${aw.stargazers_count} · LIVE BI`;
    }
    if (fma) {
      const b = document.getElementById('fmaStarsBadge');
      if (b) b.textContent = `★ ${fma.stargazers_count} STARS · LIVE`;
    }

    const latest = repos
      .map((r) => new Date(r.pushed_at || r.updated_at))
      .sort((a, b) => b - a)[0];
    const syncEl = document.getElementById('ghLastSync');
    if (syncEl && latest && !Number.isNaN(latest.getTime())) {
      syncEl.textContent = latest.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    }
  } catch {
    // Graceful fallback to static counts if offline or rate-limited
  }
}

/* =========================================================
   5. SMART INTENT SELECTOR (CONTACT FORM)
   ========================================================= */
let renderIntentGlobal = null;

function initSmartIntent() {
  const banner = document.getElementById('intentBanner');
  const msgEl = document.getElementById('fMsg');
  if (!banner || !msgEl) return;

  let activeIntent = 'data_role';
  const INTENTS = {
    data_role: {
      en: {
        text: 'Recommended for BI / Data hiring teams: AdventureWorks $110M + Live Power BI.',
        linkLabel: '⬇ Data Analyst CV (PDF)',
        linkHref: 'cv/Mostafa_Saad_Data_Analyst_CV.pdf',
        placeholder: 'Hi Mostafa, we are hiring for a Data / BI Analyst role and would love to connect...',
      },
      ar: {
        text: 'الأنسب لفرق توظيف البيانات و BI: مشروع AdventureWorks $110M ولوحة Power BI الحية.',
        linkLabel: '⬇ تحميل CV محلل البيانات',
        linkHref: 'cv/Mostafa_Saad_Data_Analyst_CV.pdf',
        placeholder: 'أهلاً مصطفى، نبحث عن محلل بيانات / BI للانضمام لفريقنا...',
      },
    },
    foot_role: {
      en: {
        text: 'Recommended for clubs & agencies: Football-Match-Analysis (★ 7) + FA/PFSA Certs.',
        linkLabel: '⬇ Football Analyst CV (PDF)',
        linkHref: 'cv/Mostafa_Saad_Football_Analyst_CV.pdf',
        placeholder: 'Hi Mostafa, we are looking for a Football Data / Performance Analyst...',
      },
      ar: {
        text: 'الأنسب للأندية والوكالات: محرك تحليل المباريات (★ 7) + شهادات FA و PFSA.',
        linkLabel: '⬇ تحميل CV محلل كرة القدم',
        linkHref: 'cv/Mostafa_Saad_Football_Analyst_CV.pdf',
        placeholder: 'أهلاً مصطفى، نبحث عن محلل بيانات وأداء كرة قدم / سكاوتنج...',
      },
    },
    freelance: {
      en: {
        text: 'Need a Power BI dashboard, SQL cleanup, or database audit? Share your dataset scope below.',
        linkLabel: '↗ View Live Power BI',
        linkHref: PROFILE_CONFIG.powerBiUrl,
        placeholder: 'Hi Mostafa, I need help building a Power BI dashboard / cleaning a dataset...',
      },
      ar: {
        text: 'تحتاج لوحة Power BI أو تنظيف وتدقيق قاعدة بيانات؟ اكتب تفاصيل بياناتك بالأسفل.',
        linkLabel: '↗ معاينة لوحة Power BI',
        linkHref: PROFILE_CONFIG.powerBiUrl,
        placeholder: 'أهلاً مصطفى، لدي مشروع تحليل بيانات / بناء داشبورد Power BI...',
      },
    },
    workshop: {
      en: {
        text: 'Hands-on training in Advanced Excel, Power Query, Power Pivot & Dataset Design.',
        linkLabel: '↗ LinkedIn Profile',
        linkHref: PROFILE_CONFIG.linkedin,
        placeholder: 'Hi Mostafa, we would like to book an Advanced Excel / Power BI workshop for our team...',
      },
      ar: {
        text: 'تدريب عملي متقدم في Excel و Power Query و Power Pivot وبناء قواعد البيانات.',
        linkLabel: '↗ بروفايل LinkedIn',
        linkHref: PROFILE_CONFIG.linkedin,
        placeholder: 'أهلاً مصطفى، نرغب في تنظيم ورشة عمل Excel / Power BI لفريقنا...',
      },
    },
  };

  function renderIntent() {
    const cfg = INTENTS[activeIntent][currentLang];
    const isPdf = cfg.linkHref.endsWith('.pdf');
    banner.innerHTML = `
      <span>${cfg.text}</span>
      <a href="${cfg.linkHref}" ${isPdf ? 'download' : 'target="_blank" rel="noopener"'}>${cfg.linkLabel}</a>
    `;
    msgEl.placeholder = cfg.placeholder;
  }

  renderIntentGlobal = renderIntent;

  document.querySelectorAll('.intent-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.intent-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeIntent = btn.dataset.intent;
      renderIntent();
    });
  });

  renderIntent();
}

/* =========================================================
   6. SUBTLE MAGNETIC HOVER BUTTONS
   ========================================================= */
function initMagneticButtons() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 8;
      el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}


/* =========================================================
   7. INTERACTIVE TECH STACK PROOF MATRIX + SERVICE SHORTCUTS
   ========================================================= */
let renderSkillProofGlobal = null;

function initTechStackMatrix() {
  const card = document.getElementById('skillProofCard');
  if (!card) return;

  const PROOFS = {
    tsql: {
      cat: { en: 'SQL & DATABASES', ar: 'قواعد البيانات و SQL' },
      title: 'SQL Server (T-SQL)',
      desc: {
        en: 'Explored a live 72-table OLTP database ($110M revenue) using CTEs, LAG(12) YoY comparisons, NTILE(10) Pareto deciles, ROW_NUMBER() repurchase gaps, and point-in-time cost views.',
        ar: 'تحليل قاعدة بيانات OLTP من 72 جدولاً ($110M) باستخدام CTEs ودوال LAG(12) و NTILE(10) و ROW_NUMBER() وحساب الهوامش بالتكلفة التاريخية.',
      },
      metrics: ['72 OLTP Tables', 'Sales.vw_LineProfit', '13/17 Qs in Pure SQL'],
      where: { en: 'Deployed in: AdventureWorks — Enterprise SQL, RFM & Power BI', ar: 'مطبّق في: مشروع AdventureWorks 2022' },
      links: [{ label: 'View SQL Scripts ↗', url: 'https://github.com/mostafasaad91/adventure-works-sales-analytics' }],
    },
    star: {
      cat: { en: 'DATA MODELING', ar: 'نمذجة البيانات' },
      title: 'Star Schema & Views',
      desc: {
        en: 'Architected a clean `pbi` schema with 1 FactSales view (121K sales lines) and 5 conformed dimensions (Date, Product, Customer, Territory, SalesPerson) so Power BI never queries raw OLTP tables.',
        ar: 'تصميم Star Schema نظيف يضم جدول حقائق FactSales (121 ألف صف) و 5 أبعاد متوافقة لتغذية Power BI دون المساس بالجداول الخام.',
      },
      metrics: ['1 Fact + 5 Dimensions', '121K Fact Rows', 'Zero Raw-Table Coupling'],
      where: { en: 'Deployed in: AdventureWorks 2022 & Freelance BI', ar: 'مطبّق في: AdventureWorks ومشاريع BI' },
      links: [{ label: 'Live Power BI Model ↗', url: PROFILE_CONFIG.powerBiUrl }],
    },
    sqlite: {
      cat: { en: 'DATA GOVERNANCE & QA', ar: 'حوكمة وتدقيق البيانات' },
      title: 'SQLite & Archival QA',
      desc: {
        en: 'Built SQLite match-history replay databases in Football-Match-Analysis alongside multi-sheet archival ID validation systems catching duplicates, transposed digits, and code drift across 7+ datasets.',
        ar: 'بناء أرشيف SQLite لتاريخ المباريات بجانب أنظمة تدقيق ومطابقة أكواد عبر أكثر من 7 قواعد بيانات أرشيفية وبحثية.',
      },
      metrics: ['7+ Archival Datasets', 'SQLite Replay DB', 'Automated Anomaly QA'],
      where: { en: 'Deployed in: NADIM Foundation · Daftar Ahwal · Football Engine', ar: 'مطبّق في: مؤسسة نديم · دفتر أحوال · محرك الكرة' },
      links: [{ label: 'Football Repo ↗', url: 'https://github.com/mostafasaad91/Football-Match-Analysis' }],
    },
    powerbi: {
      cat: { en: 'BUSINESS INTELLIGENCE', ar: 'ذكاء الأعمال' },
      title: 'Power BI (PBIP) & DAX',
      desc: {
        en: 'Delivered a source-controlled PBIP 6-page executive dashboard powered by 17 DAX measures (SAMEPERIODLASTYEAR, TOTALYTD, running totals, dynamic slicer titles, rule-based conditional formatting).',
        ar: 'بناء لوحة Power BI من 6 صفحات بنظام PBIP و 17 مقياس DAX للذكاء الزمني والعناوين الديناميكية والتنسيق الشرطي للخسائر.',
      },
      metrics: ['6 Interactive Pages', '17 DAX Measures', 'Live Public Embed'],
      where: { en: 'Deployed in: AdventureWorks 2022 & Client BI', ar: 'مطبّق في: AdventureWorks ولوحات العملاء' },
      links: [{ label: 'Open Live Dashboard ↗', url: PROFILE_CONFIG.powerBiUrl }],
    },
    excel: {
      cat: { en: 'BI & AUTOMATION', ar: 'الأتمتة وتحليل الأعمال' },
      title: 'Excel · Power Query · Power Pivot',
      desc: {
        en: '6+ years designing coding systems, automated Power Query ETL pipelines, Power Pivot DAX models, and facilitating hands-on Advanced Excel workshops for institutional teams.',
        ar: 'خبرة +6 سنوات في تصميم أنظمة التكويد وأتمتة Power Query ونماذج Power Pivot وتقديم ورش عمل Excel متقدمة.',
      },
      metrics: ['6+ Years Production Use', 'Team Workshops Taught', 'Power Query ETL'],
      where: { en: 'Deployed in: Daftar Ahwal · NADIM · Freelance Consulting', ar: 'مطبّق في: دفتر أحوال · نديم · الاستشارات' },
      links: [],
    },
    tableau: {
      cat: { en: 'DATA VISUALIZATION', ar: 'التصور البياني' },
      title: 'Tableau & KPI Storytelling',
      desc: {
        en: 'Executive KPI architecture, visual hierarchy design, and decision-oriented storytelling delivered fluently in both English and Arabic for stakeholders.',
        ar: 'تصميم مؤشرات الأداء التنفيذية والسرد البصري للبيانات بلغة واضحة بالعربية والإنجليزية لصناع القرار.',
      },
      metrics: ['KPI Architecture', 'EN & AR Storytelling', 'Executive Ready'],
      where: { en: 'Deployed in: BI Consulting & Research Reporting', ar: 'مطبّق في: استشارات BI والتقارير البحثية' },
      links: [],
    },
    kmeans: {
      cat: { en: 'MACHINE LEARNING', ar: 'تعلم الآلة' },
      title: 'K-Means & RFM Segmentation',
      desc: {
        en: 'Log-transformed heavily right-skewed Frequency/Monetary distributions, validated k=4 via elbow method, ranked centroids into VIP / At Risk / Hibernating / New-Promising, and wrote results back to SQL.',
        ar: 'معالجة التواء التوزيع بالتحويل اللوغاريتمي وتطبيق K-Means (k=4) لتصنيف العملاء وإعادة حفظ الشرائح مباشرة في SQL Server.',
      },
      metrics: ['k=4 Elbow Validated', 'SQL Live Write-Back', 'Interactive Simulator Above'],
      where: { en: 'Deployed in: AdventureWorks 2022 (01_customer_segmentation.ipynb)', ar: 'مطبّق في: مشروع AdventureWorks 2022' },
      links: [{ label: 'Open Notebook Repo ↗', url: 'https://github.com/mostafasaad91/adventure-works-sales-analytics' }],
    },
    python: {
      cat: { en: 'DATA ENGINEERING & ML', ar: 'هندسة البيانات وتعلم الآلة' },
      title: 'Python · Pandas · Scikit-Learn · pyodbc',
      desc: {
        en: 'End-to-end Python workflows: live SQL Server connections via pyodbc, automated Selenium/Opta match pipelines, Matplotlib AMOLED visual engines, and Scikit-Learn modeling.',
        ar: 'بناء خطوط عمل كاملة بـ Python: اتصال مباشر بـ SQL عبر pyodbc، محرك تحليل المباريات المؤتمت، وتوليد الرسوم ونماذج Scikit-Learn.',
      },
      metrics: ['pyodbc Live DB', 'Automated Pipelines', 'Matplotlib + Sklearn'],
      where: { en: 'Deployed in: Both GitHub Flagship Repositories', ar: 'مطبّق في: مشروعي GitHub الرئيسيين' },
      links: [{ label: 'GitHub Profile ↗', url: PROFILE_CONFIG.github }],
    },
    basket: {
      cat: { en: 'GROWTH ANALYTICS', ar: 'تحليلات النمو' },
      title: 'Cohort Retention & Market Basket',
      desc: {
        en: 'Built monthly cohort retention heatmaps confirming a ~345-day repurchase cycle and computed support/confidence/lift across product pairs, uncovering drivetrain bundles with >90x lift.',
        ar: 'بناء خرائط الاحتفاظ بالأفواج (~345 يوماً) وحساب معامل الرفع بين المنتجات لاكتشاف حزم بيع متقاطع برفع يتجاوز 90 ضعفاً.',
      },
      metrics: ['~345d Repurchase Cycle', 'Drivetrain Lift > 90x', 'Checkout Attach Rates'],
      where: { en: 'Deployed in: AdventureWorks 2022 (02_cohorts_market_basket.ipynb)', ar: 'مطبّق في: مشروع AdventureWorks 2022' },
      links: [{ label: 'View Repo ↗', url: 'https://github.com/mostafasaad91/adventure-works-sales-analytics' }],
    },
    xgxt: {
      cat: { en: 'FOOTBALL ML MODELING', ar: 'نمذجة كرة القدم' },
      title: 'xG, xT, xGChain & xGBuildup',
      desc: {
        en: 'Engineered custom Expected Goals (xG) and Expected Threat (xT per 100 touches) models from event coordinates alongside xGChain, xGBuildup, and progressive-pass share.',
        ar: 'بناء نماذج الأهداف المتوقعة (xG) والتهديد المتوقع (xT لكل 100 لمسة) و xGChain و xGBuildup من إحداثيات أحداث المباراة.',
      },
      metrics: ['Custom xG & xT', 'xGChain & xGBuildup', 'Live xG Simulator Above'],
      where: { en: 'Deployed in: Football-Match-Analysis (★ 7)', ar: 'مطبّق في: محرك Football-Match-Analysis (★ 7)' },
      links: [{ label: 'GitHub Repo (★ 7) ↗', url: 'https://github.com/mostafasaad91/Football-Match-Analysis' }],
    },
    opta: {
      cat: { en: 'AUTOMATED SPORTS PIPELINE', ar: 'أتمتة تحليل المباريات' },
      title: 'Opta / WhoScored Engine',
      desc: {
        en: 'One match URL in → full evidence-led PDF report, 8 AMOLED & Light 4:5 posters with adaptive kit-color contrast lift, .docx article, CSV tables, and package_manifest.json provenance.',
        ar: 'رابط مباراة واحد ينتج تقرير PDF، 8 بوسترات AMOLED و Light، مقال .docx، جداول CSV، وملف provenance تلقائياً.',
      },
      metrics: ['1 URL -> Full Package', 'AMOLED + Print Dual Copy', 'EPL · La Liga · Serie A'],
      where: { en: 'Deployed in: Football-Match-Analysis & @TacTical_41', ar: 'مطبّق في: Football-Match-Analysis وحساب @TacTical_41' },
      links: [
        { label: 'GitHub Repo ↗', url: 'https://github.com/mostafasaad91/Football-Match-Analysis' },
        { label: '𝕏 @TacTical_41 ↗', url: PROFILE_CONFIG.x },
      ],
    },
    scouting: {
      cat: { en: 'TACTICAL & RECRUITMENT', ar: 'التحليل التكتيكي والسكاوتنج' },
      title: 'PPDA, Field Tilt & Scouting Profiles',
      desc: {
        en: 'Combines FA, PFSA & FP Academy training with event metrics: PPDA pressing intensity, Field Tilt, passing sonars, nested possession funnels, and same-role player percentiles (n ≥ 8).',
        ar: 'دمج شهادات FA و PFSA و FP Academy مع مؤشرات PPDA و Field Tilt وسونار التمريرات وملفات مئويات اللاعبين.',
      },
      metrics: ['FP Academy · PFSA · FA', 'Role Percentiles (n≥8)', 'Substack Articles'],
      where: { en: 'Published on: Substack & @TacTical_41', ar: 'منشور على: Substack وحساب @TacTical_41' },
      links: [{ label: 'Read on Substack ↗', url: PROFILE_CONFIG.substack }],
    },
  };

  let activeKey = 'tsql';

  function renderProof() {
    const p = PROOFS[activeKey];
    if (!p) return;
    document.getElementById('proofCat').textContent = p.cat[currentLang];
    document.getElementById('proofTitle').textContent = p.title;
    document.getElementById('proofDesc').textContent = p.desc[currentLang];
    document.getElementById('proofMetrics').innerHTML = p.metrics.map((m) => `<span>${m}</span>`).join('');
    document.getElementById('proofWhere').textContent = p.where[currentLang];
    document.getElementById('proofActions').innerHTML = (p.links || [])
      .map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="repo-link mono">${l.label}</a>`)
      .join('');
  }

  renderSkillProofGlobal = renderProof;

  document.querySelectorAll('.skill-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.skill-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeKey = btn.dataset.skill;
      renderProof();
    });
  });

  // Service cards jump straight to Contact + auto-select matching Smart Intent!
  document.querySelectorAll('.srv-cta[data-pick-intent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const intentKey = btn.dataset.pickIntent;
      const pill = document.querySelector(`.intent-pill[data-intent="${intentKey}"]`);
      if (pill) pill.click();
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  renderProof();
}

/* =========================================================
   8. FLOATING QUICK-ACTION DOCK (ON SCROLL)
   ========================================================= */
function initQuickDock() {
  const dock = document.getElementById('quickDock');
  const dockCmd = document.getElementById('dockCmdBtn');
  if (!dock) return;

  window.addEventListener('scroll', () => {
    dock.classList.toggle('show', window.scrollY > 420);
  });

  dockCmd?.addEventListener('click', () => {
    document.getElementById('cmdTrigger')?.click();
  });
}

/* =========================================================
   9. LIVE INTERACTIVE STATSBOMB PLAYER TWIN FINDER (361 REAL PLAYERS)
   ========================================================= */
let renderScoutingGlobal = null;

function initScoutingTwinFinder() {
  const widget = document.getElementById('scouting-widget');
  if (!widget) return;

  const searchInput = document.getElementById('scoutSearch');
  const suggestBox = document.getElementById('scoutSuggest');
  const sameRoleCb = document.getElementById('scoutSameRole');
  const minMinsSel = document.getElementById('scoutMinMins');
  const twinsListEl = document.getElementById('scoutTwinsList');
  const compareBarsEl = document.getElementById('scoutCompareBars');
  const pcaSvg = document.getElementById('scoutPcaSvg');

  const PCTL_LABELS = [
    'npxG / 90',
    'xA / 90',
    'Key Passes',
    'Prog. Passes',
    'Box Entries',
    'Prog. Carries',
    'Dribbles',
    'Pressures',
    'Tkl + Int',
  ];

  const ARCH_COLORS = {
    'Creative Winger / #10': '#10B981',
    'Deep Playmaker / Metronome': '#00E5FF',
    'Penalty-Box Finisher / #9': '#F59E0B',
    'Balanced Wide / Fullback': '#A78BFA',
  };

  let players = [];
  let targetIdx = 0;
  let activeTwinIdx = -1;
  let currentTwins = [];

  function shortName(full) {
    const known = ['Wirtz', 'Yamal', 'Xhaka', 'Vitinha', 'Mbappé', 'Neymar', 'Bellingham', 'Musiala', 'Saka', 'Kane', 'Hakimi', 'Stones', 'Modrić', 'Vinícius', 'Leão', 'Dembélé', 'Olmo', 'Griezmann', 'Rodri'];
    for (const k of known) {
      if (full.toLowerCase().includes(k.toLowerCase())) return k;
    }
    if (full.includes('Vitor Machado')) return 'Vitinha';
    const parts = full.split(' ');
    return parts.length > 2 ? `${parts[0]} ${parts[1]}` : full;
  }

  function cosinePct(zA, zB) {
    let dot = 0;
    for (let i = 0; i < zA.length; i++) dot += zA[i] * zB[i];
    return Math.round(((dot + 1) / 2) * 1000) / 10;
  }

  function findByName(q) {
    const ql = q.trim().toLowerCase();
    if (!ql) return -1;
    let best = -1;
    let bestMins = -1;
    for (let i = 0; i < players.length; i++) {
      if (players[i].n.toLowerCase().includes(ql) && players[i].m > bestMins) {
        best = i;
        bestMins = players[i].m;
      }
    }
    return best;
  }

  function computeTwins() {
    const src = players[targetIdx];
    const sameRole = sameRoleCb.checked;
    const minMins = Number(minMinsSel.value) || 270;
    const scored = [];
    let poolCount = 0;

    for (let i = 0; i < players.length; i++) {
      const p = players[i];
      if (p.m < minMins) continue;
      if (sameRole && p.r !== src.r) continue;
      poolCount++;
      if (i === targetIdx) continue;
      scored.push({ idx: i, sim: cosinePct(src.z, p.z) });
    }
    scored.sort((a, b) => b.sim - a.sim);
    currentTwins = scored.slice(0, 5);
    if (!currentTwins.some((t) => t.idx === activeTwinIdx)) {
      activeTwinIdx = currentTwins.length ? currentTwins[0].idx : -1;
    }

    const poolEl = document.getElementById('scoutPoolCount');
    if (poolEl) {
      poolEl.textContent = currentLang === 'ar' ? `${poolCount} لاعب مؤهل` : `${poolCount} CANDIDATES`;
    }
  }

  function renderPcaMap() {
    if (!pcaSvg || !players.length) return;
    const W = 420;
    const H = 215;
    const padX = 28;
    const padY = 20;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of players) {
      if (p.xy[0] < minX) minX = p.xy[0];
      if (p.xy[0] > maxX) maxX = p.xy[0];
      if (p.xy[1] < minY) minY = p.xy[1];
      if (p.xy[1] > maxY) maxY = p.xy[1];
    }
    const sx = (x) => padX + ((x - minX) / (maxX - minX || 1)) * (W - padX * 2);
    const sy = (y) => H - padY - ((y - minY) / (maxY - minY || 1)) * (H - padY * 2);

    const src = players[targetIdx];
    const tx = sx(src.xy[0]);
    const ty = sy(src.xy[1]);

    const twinSet = new Set(currentTwins.map((t) => t.idx));
    let parts = [];

    // Subtle axes
    const zx = sx(0);
    const zy = sy(0);
    parts.push(`<line x1="${padX}" y1="${zy.toFixed(1)}" x2="${W - padX}" y2="${zy.toFixed(1)}" stroke="rgba(148,163,184,0.16)" stroke-dasharray="3 3" />`);
    parts.push(`<line x1="${zx.toFixed(1)}" y1="${padY}" x2="${zx.toFixed(1)}" y2="${H - padY}" stroke="rgba(148,163,184,0.16)" stroke-dasharray="3 3" />`);

    // Background 361 players
    for (let i = 0; i < players.length; i++) {
      if (i === targetIdx || twinSet.has(i)) continue;
      const p = players[i];
      const col = ARCH_COLORS[p.a] || '#94A3B8';
      parts.push(`<circle cx="${sx(p.xy[0]).toFixed(1)}" cy="${sy(p.xy[1]).toFixed(1)}" r="2.2" fill="${col}" opacity="0.32" />`);
    }

    // Connectors to Top-5 twins
    for (const t of currentTwins) {
      const tp = players[t.idx];
      const px = sx(tp.xy[0]);
      const py = sy(tp.xy[1]);
      const isAct = t.idx === activeTwinIdx;
      parts.push(
        `<line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${isAct ? '#00E5FF' : 'rgba(0,229,255,0.42)'}" stroke-width="${isAct ? 2 : 1.1}" stroke-dasharray="${isAct ? '' : '3 2'}" />`
      );
      parts.push(
        `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${isAct ? 5.6 : 4}" fill="#00E5FF" stroke="#000000" stroke-width="1.4" style="cursor:pointer" data-twin-idx="${t.idx}" />`
      );
      if (isAct) {
        const lx = Math.min(Math.max(px + 8, 36), W - 92);
        const ly = Math.max(py - 8, 16);
        parts.push(`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#00E5FF" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">${shortName(tp.n)} (${t.sim.toFixed(1)}%)</text>`);
      }
    }

    // Target player halo
    parts.push(`<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="10" fill="rgba(16,185,129,0.22)" />`);
    parts.push(`<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="6" fill="#10B981" stroke="#FFFFFF" stroke-width="2" />`);
    const tlx = Math.min(Math.max(tx + 9, 36), W - 82);
    const tly = Math.min(ty + 14, H - 10);
    parts.push(`<text x="${tlx.toFixed(1)}" y="${tly.toFixed(1)}" fill="#FFFFFF" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">${shortName(src.n)}</text>`);

    // Axis micro labels
    parts.push(`<text x="${W - padX}" y="${H - 5}" text-anchor="end" fill="#64748B" font-size="8.2" font-family="JetBrains Mono, monospace">PC1: Attacking Threat →</text>`);
    parts.push(`<text x="${padX}" y="13" fill="#64748B" font-size="8.2" font-family="JetBrains Mono, monospace">↑ PC2: Progression &amp; Circulation</text>`);

    pcaSvg.innerHTML = parts.join('');
    pcaSvg.querySelectorAll('[data-twin-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        activeTwinIdx = Number(el.dataset.twinIdx);
        renderAll();
      });
    });
  }

  function renderAll() {
    if (!players.length) return;
    computeTwins();
    const src = players[targetIdx];

    document.getElementById('scoutTargetRole').textContent = src.r;
    document.getElementById('scoutTargetName').textContent = src.n;
    document.getElementById('scoutTargetMeta').textContent = `${src.t} · ${src.m.toLocaleString()} mins · ${src.c}`;
    document.getElementById('scoutTargetArch').textContent = src.a;
    document.getElementById('scoutTargetKpis').innerHTML = [
      ['npxG/90', src.v[0].toFixed(2)],
      ['xA/90', src.v[1].toFixed(2)],
      ['Prog Pass', src.v[2].toFixed(1)],
      ['Prog Carry', src.v[3].toFixed(1)],
    ]
      .map(([k, v]) => `<div class="scout-mkpi"><span>${k}</span><strong>${v}</strong></div>`)
      .join('');

    // Render Top-5 Twins
    if (!currentTwins.length) {
      twinsListEl.innerHTML = `<div class="muted mono" style="padding:1rem;font-size:0.8rem;">No matching candidates at this minutes threshold — lower Min Minutes or disable Same Role Only.</div>`;
    } else {
      twinsListEl.innerHTML = currentTwins
        .map((t, rank) => {
          const p = players[t.idx];
          const isAct = t.idx === activeTwinIdx;
          return `
            <button class="twin-card ${isAct ? 'active' : ''}" type="button" data-idx="${t.idx}">
              <div class="twin-row-top">
                <div class="twin-name-wrap">
                  <span class="twin-rank">#${rank + 1}</span>
                  <span class="twin-name">${p.n}</span>
                </div>
                <span class="twin-score">${t.sim.toFixed(1)}%</span>
              </div>
              <div class="twin-meta">
                <span>${p.t} · ${p.m.toLocaleString()}' · ${p.r}</span>
                <span>npxG ${p.v[0].toFixed(2)} · xA ${p.v[1].toFixed(2)}</span>
              </div>
              <div class="twin-bar-bg"><div class="twin-bar-fill" style="width:${Math.max(15, t.sim)}%"></div></div>
            </button>`;
        })
        .join('');

      twinsListEl.querySelectorAll('.twin-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTwinIdx = Number(btn.dataset.idx);
          renderAll();
        });
      });
    }

    // Head-to-Head Percentile Bars
    const activeTwinObj = currentTwins.find((t) => t.idx === activeTwinIdx) || currentTwins[0];
    const twin = activeTwinObj ? players[activeTwinObj.idx] : src;
    document.getElementById('scoutLegA').textContent = shortName(src.n);
    document.getElementById('scoutLegB').textContent = shortName(twin.n);
    document.getElementById('scoutSimPill').textContent = activeTwinObj
      ? `${activeTwinObj.sim.toFixed(1)}% COSINE MATCH`
      : '—';

    compareBarsEl.innerHTML = PCTL_LABELS.map((lbl, i) => {
      const pa = src.p[i];
      const pb = twin.p[i];
      return `
        <div class="cmp-row">
          <span class="cmp-lbl">${lbl}</span>
          <div class="cmp-tracks">
            <div class="cmp-track"><div class="cmp-fill-a" style="width:${pa}%"></div></div>
            <div class="cmp-track"><div class="cmp-fill-b" style="width:${pb}%"></div></div>
          </div>
          <span class="cmp-vals"><span class="va">${Math.round(pa)}</span> / <span class="vb">${Math.round(pb)}</span></span>
        </div>`;
    }).join('');

    // Update Star preset active state
    document.querySelectorAll('.scout-preset').forEach((b) => {
      b.classList.toggle('active', src.n.toLowerCase().includes(b.dataset.player.toLowerCase()));
    });

    // Update terminal provenance line
    const fb = document.getElementById('scoutFormulaBar');
    if (fb && activeTwinObj) {
      fb.textContent = `target="${shortName(src.n)}" -> #1="${shortName(twin.n)}" (${activeTwinObj.sim.toFixed(1)}%) · role_gate=${sameRoleCb.checked} · min_mins=${minMinsSel.value}`;
    }

    renderPcaMap();
  }

  renderScoutingGlobal = renderAll;

  // Search autocomplete
  searchInput?.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q || !players.length) {
      suggestBox.classList.remove('open');
      return;
    }
    const matches = players
      .map((p, idx) => ({ p, idx }))
      .filter(({ p }) => p.n.toLowerCase().includes(q) || p.t.toLowerCase().includes(q) || p.r.toLowerCase().includes(q))
      .sort((a, b) => b.p.m - a.p.m)
      .slice(0, 8);

    if (!matches.length) {
      suggestBox.innerHTML = `<div class="scout-sug-item"><span class="muted">No matching players</span></div>`;
    } else {
      suggestBox.innerHTML = matches
        .map(
          ({ p, idx }) => `
          <button class="scout-sug-item" type="button" data-pick="${idx}">
            <span><strong>${p.n}</strong> · <span class="muted">${p.t}</span></span>
            <span class="scout-sug-meta">${p.r} · ${p.m}'</span>
          </button>`
        )
        .join('');
      suggestBox.querySelectorAll('[data-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          targetIdx = Number(btn.dataset.pick);
          activeTwinIdx = -1;
          searchInput.value = players[targetIdx].n;
          suggestBox.classList.remove('open');
          renderAll();
        });
      });
    }
    suggestBox.classList.add('open');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.scout-search-wrap')) suggestBox?.classList.remove('open');
  });

  sameRoleCb?.addEventListener('change', () => {
    activeTwinIdx = -1;
    renderAll();
  });
  minMinsSel?.addEventListener('change', () => {
    activeTwinIdx = -1;
    renderAll();
  });

  document.querySelectorAll('.scout-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = findByName(btn.dataset.player);
      if (idx >= 0) {
        targetIdx = idx;
        activeTwinIdx = -1;
        if (searchInput) searchInput.value = '';
        renderAll();
      }
    });
  });

  // Load real 361-player StatsBomb JSON
  fetch('assets/scouting_players.json')
    .then((r) => r.json())
    .then((data) => {
      players = data;
      const wIdx = findByName('Florian Wirtz');
      targetIdx = wIdx >= 0 ? wIdx : 0;
      renderAll();
    })
    .catch(() => {
      twinsListEl.innerHTML = `<div class="muted mono" style="padding:1rem;font-size:0.8rem;">Open via HTTP/GitHub Pages to load assets/scouting_players.json (361 StatsBomb players).</div>`;
    });
}

/* =========================================================
   10. LIVE WEB DASHBOARD EMBED LAUNCHERS (OLIST + STATSBOMB xG)
   ========================================================= */
function initLiveWebDashboards() {
  const configs = [
    {
      stageId: 'fpaPbiStage',
      btnIds: ['loadFpaPbiBtn', 'loadFpaPbiOverlayBtn'],
      url: 'https://app.powerbi.com/view?r=eyJrIjoiMjFjMTllYzQtZDcyYi00MGJlLTlmZGYtMTg4NmY5YzdlNDBjIiwidCI6ImI3YTMxZDI1LWYyMzMtNGM4ZC05ODM0LTdiMjVlZDVlMWU4YSIsImMiOjh9',
      title: 'Corporate FP&A Live 6-Page Power BI Executive Suite',
    },
    {
      stageId: 'retailLiveStage',
      btnIds: ['loadRetailBtn', 'loadRetailOverlayBtn'],
      url: 'https://mostafasaad91.github.io/uk-retail-clv-survival-engine/?embed=1',
      title: '1.067M-Row UK Retail CLV & Multi-Model Data Science Dashboard',
    },
    {
      stageId: 'olistLiveStage',
      btnIds: ['loadOlistBtn', 'loadOlistOverlayBtn'],
      url: 'https://mostafasaad91.github.io/olist-supply-chain-sla-forecasting/?embed=1',
      title: 'Olist E-Commerce Live Executive BI & ML Dashboard',
    },
    {
      stageId: 'sbXgLiveStage',
      btnIds: ['loadSbXgBtn', 'loadSbXgOverlayBtn'],
      url: 'https://mostafasaad91.github.io/statsbomb-360-xg-calibration/?embed=1',
      title: 'StatsBomb 360 xG Calibration & 3,685-Shot Explorer Dashboard',
    },
    {
      stageId: 'vaepLiveStage',
      btnIds: ['loadVaepBtn', 'loadVaepOverlayBtn'],
      url: 'https://mostafasaad91.github.io/football-vaep-xt-action-valuation/?embed=1',
      title: 'Football Action Valuation — Live Markov xT, VAEP & xPass Explorer',
    },
    {
      stageId: 'pressLiveStage',
      btnIds: ['loadPressBtn', 'loadPressOverlayBtn'],
      url: 'https://mostafasaad91.github.io/football-pressing-tactical-intelligence/?embed=1',
      title: 'Football Tactical Intelligence — Pressing, Survival & Build-Up Lab',
    },
    {
      stageId: 'pc360LiveStage',
      btnIds: ['loadPc360Btn', 'loadPc360OverlayBtn'],
      url: 'https://mostafasaad91.github.io/football-pitch-control-360-spatial-intelligence/',
      title: '360 Spatial Pitch Control, Voronoi & Passing Networks App',
    },
    {
      stageId: 'sp360LiveStage',
      btnIds: ['loadSp360Btn', 'loadSp360OverlayBtn'],
      url: 'https://mostafasaad91.github.io/football-set-piece-360-corner-intelligence/',
      title: 'Set-Piece & Corner Kick 360 Spatial Intelligence Lab',
    },
    {
      stageId: 'milpLiveStage',
      btnIds: ['loadMilpBtn', 'loadMilpOverlayBtn'],
      url: 'https://mostafasaad91.github.io/football-causal-fatigue-squad-optimizer/',
      title: 'Causal Substitutions, Fatigue Decay & MILP Squad Optimizer App',
    },
  ];

  configs.forEach(({ stageId, btnIds, url, title }) => {
    let mounted = false;
    const mount = () => {
      const stage = document.getElementById(stageId);
      if (!stage || mounted) return;
      mounted = true;
      stage.innerHTML = `<iframe title="${title}" src="${url}" loading="lazy" allowfullscreen="true" style="width:100%;height:700px;border:0;border-radius:14px;background:#000;"></iframe>`;
    };
    btnIds.forEach((id) => document.getElementById(id)?.addEventListener('click', mount));
  });
}


/* =========================================================
   11. SHOWCASE THEATER TABS & PROJECT GRID EXPANDERS
   ========================================================= */
function activateTheaterForElement(el) {
  if (!el) return;
  const pane = el.closest('.theater-pane');
  if (!pane) return;
  const theater = pane.closest('.showcase-theater');
  if (!theater) return;
  theater.querySelectorAll('.theater-pane').forEach((p) => p.classList.toggle('active', p === pane));
  theater.querySelectorAll('.th-tab').forEach((t) => t.classList.toggle('active', t.dataset.pane === pane.id));
}

document.addEventListener('DOMContentLoaded', () => {
  // Tabbed Showcase Theaters (Business & Football)
  document.querySelectorAll('.th-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const theater = tab.closest('.showcase-theater');
      const targetId = tab.dataset.pane;
      if (!theater || !targetId) return;
      theater.querySelectorAll('.th-tab').forEach((b) => b.classList.toggle('active', b === tab));
      theater.querySelectorAll('.theater-pane').forEach((p) => p.classList.toggle('active', p.id === targetId));
    });
  });

  // Progressive Disclosure ("View All Projects" Expanders)
  document.querySelectorAll('[data-expand-btn]').forEach((btn) => {
    const group = btn.dataset.expandBtn;
    let expanded = false;
    btn.addEventListener('click', () => {
      expanded = !expanded;
      document.querySelectorAll(`.extra-card[data-extra-group="${group}"]`).forEach((c) => {
        c.classList.toggle('revealed', expanded);
      });
      const span = btn.querySelector('span');
      if (span) {
        const key = expanded ? `show_less_${group}` : `show_more_${group}`;
        span.setAttribute('data-i18n', key);
        span.textContent = TRANSLATIONS[currentLang][key];
      }
    });
  });

  // Auto-open theater tab whenever URL hash or Command Palette scrolls to an element inside a hidden pane
  const origScroll = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (...args) {
    activateTheaterForElement(this);
    return origScroll.apply(this, args);
  };
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) activateTheaterForElement(target);
  }
});
