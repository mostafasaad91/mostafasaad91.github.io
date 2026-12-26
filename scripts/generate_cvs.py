import os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

CV_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'cv')
os.makedirs(CV_DIR, exist_ok=True)

def build_cv(out_path, accent_hex, role_line, portfolio_url, summary, project_block, skills_rows, certs_list, exp_blocks):
    doc = SimpleDocTemplate(
        out_path,
        pagesize=A4,
        leftMargin=16*mm,
        rightMargin=16*mm,
        topMargin=14*mm,
        bottomMargin=14*mm,
        title=f"Mostafa Saad - {role_line}"
    )

    accent = colors.HexColor(accent_hex)
    dark = colors.HexColor('#0F172A')
    muted = colors.HexColor('#475569')
    light_bg = colors.HexColor('#F8FAFC')

    styles = getSampleStyleSheet()
    s_name = ParagraphStyle('Name', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=20, leading=24, textColor=dark)
    s_role = ParagraphStyle('Role', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=10.2, leading=14, textColor=accent, spaceAfter=4)
    s_contact = ParagraphStyle('Contact', parent=styles['Normal'], fontName='Helvetica', fontSize=8.7, leading=12.5, textColor=muted, spaceAfter=8)
    s_sec = ParagraphStyle('Sec', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=10.5, leading=14, textColor=accent, spaceBefore=9, spaceAfter=4)
    s_body = ParagraphStyle('Body', parent=styles['Normal'], fontName='Helvetica', fontSize=9.2, leading=13, textColor=dark, spaceAfter=4)
    s_item_title = ParagraphStyle('ItemT', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=9.6, leading=13, textColor=dark, spaceBefore=4)
    s_item_meta = ParagraphStyle('ItemM', parent=styles['Normal'], fontName='Helvetica-Oblique', fontSize=8.5, leading=11.5, textColor=muted, spaceAfter=2)
    s_bullet = ParagraphStyle('Bullet', parent=styles['Normal'], fontName='Helvetica', fontSize=8.9, leading=12.4, textColor=dark, leftIndent=10, firstLineIndent=-7, spaceAfter=2)

    story = []
    story.append(Paragraph("MOSTAFA SAAD", s_name))
    story.append(Paragraph(role_line, s_role))
    story.append(Paragraph(
        f"Al Jizah / Cairo, Egypt &nbsp;|&nbsp; +20 101 009 8727 (Phone / WhatsApp) &nbsp;|&nbsp; mostafasaad0091@gmail.com<br/>"
        f"linkedin.com/in/mostafa-saad-171086191 &nbsp;|&nbsp; github.com/mostafasaad91 &nbsp;|&nbsp; mostafasaad.substack.com &nbsp;|&nbsp; x.com/TacTical_41<br/>"
        f"Portfolio: {portfolio_url}",
        s_contact
    ))
    story.append(HRFlowable(width="100%", thickness=1.4, color=accent, spaceAfter=6))

    # Summary
    story.append(Paragraph("PROFESSIONAL SUMMARY", s_sec))
    story.append(Paragraph(summary, s_body))

    # Flagship Projects
    story.append(Paragraph("FLAGSHIP PORTFOLIO PROJECTS (GITHUB)", s_sec))
    blocks = project_block if isinstance(project_block, list) else [project_block]
    for pb in blocks:
        story.append(Paragraph(pb['title'], s_item_title))
        story.append(Paragraph(pb['meta'], s_item_meta))
        for b in pb['bullets']:
            story.append(Paragraph(f"• &nbsp;{b}", s_bullet))

    # Core Skills Table
    story.append(Paragraph("CORE TECHNICAL SKILLS", s_sec))
    t_data = [[Paragraph(f"<b>{k}</b>", s_body), Paragraph(v, s_body)] for k, v in skills_rows]
    tbl = Table(t_data, colWidths=[42*mm, 136*mm])
    tbl.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), light_bg),
        ('BOX', (0, 0), (-1, -1), 0.5, colors.HexColor('#CBD5E1')),
        ('INNERGRID', (0, 0), (-1, -1), 0.35, colors.HexColor('#E2E8F0')),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
        ('TOPPADDING', (0, 0), (-1, -1), 3.5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 3.5),
    ]))
    story.append(tbl)

    # Experience
    story.append(Paragraph("PROFESSIONAL EXPERIENCE", s_sec))
    for exp in exp_blocks:
        story.append(Paragraph(exp['title'], s_item_title))
        story.append(Paragraph(exp['meta'], s_item_meta))
        for b in exp['bullets']:
            story.append(Paragraph(f"• &nbsp;{b}", s_bullet))

    # Certifications & Education
    story.append(Paragraph("CERTIFICATIONS & EDUCATION", s_sec))
    for c in certs_list:
        story.append(Paragraph(f"• &nbsp;{c}", s_bullet))
    story.append(Paragraph("• &nbsp;<b>Bachelor's Degree, Business Administration & Management</b> — Sadat University (2010 – 2014)", s_bullet))
    story.append(Paragraph("• &nbsp;<b>Languages:</b> Arabic (Native), English (Professional Analytical & Technical Writing)", s_bullet))

    doc.build(story)
    print("Built:", out_path)

# 1. DATA ANALYST / BI / ML CV
build_cv(
    out_path=os.path.join(CV_DIR, 'Mostafa_Saad_Data_Analyst_CV.pdf'),
    accent_hex='#0284C7',
    role_line='Data Analyst | BI, SQL, Python & Machine Learning | Power BI, DAX & Excel',
    portfolio_url='https://mostafasaad91.github.io/?track=data',
    summary=(
        "Data Analyst & Analytics Engineer with 6+ years of experience turning complex institutional, operational, and "
        "sales datasets into live interactive BI dashboards and zero-leakage ML systems. Proven track record across "
        "SQL Server (T-SQL), SQLite Star Schema, Python (Pandas, Scikit-Learn, LightGBM, XGBoost, SHAP), Power BI "
        "(DAX, PBIP), and Excel (Power Query, Power Pivot, What-If modeling). Experienced in leading 7+ archival and "
        "research database projects, supervising data teams, and facilitating advanced Excel workshops."
    ),
    project_block=[
        {
            'title': 'Corporate FP&A — Executive P&L, Cash Flow & Margin Intelligence (Live 6-Page Power BI + SQL Server)',
            'meta': 'github.com/mostafasaad91/corporate-fpa-financial-intelligence  |  SQL Server Star Schema · Power BI PBIP (34 DAX · What-If) · SEC EDGAR',
            'bullets': [
                'Engineered a SQL Server Star Schema (CorporateFPnA, 7 pbi tables + 2 T-SQL views) on 21,451 official audited SEC EDGAR XBRL facts across 12 global giants (FY2015–FY2024, $3.01T FY24 revenue, pytest 4/4 GAAP tie-out) powering a live 6-page Power BI PBIP/TMDL suite (54 visuals, 34 DAX, P&L Matrix, DuPont ROE, +55% AI CapEx audit & What-If Margin Simulator).'
            ]
        },
        {
            'title': 'UK Retail — CLV Prediction, Survival & Market Basket Engine (Live 4-Page App)',
            'meta': 'Live App: mostafasaad91.github.io/uk-retail-clv-survival-engine  |  Multi-Sheet Excel · SQLite Star Schema · Stacking + SHAP · 8-Sheet Excel',
            'bullets': [
                'Engineered a 1,067,371-row multi-sheet Excel -> zero-fan-out SQLite Star Schema pipeline (£17.07M GMV, 36,594 invoices, 5,852 customers, pytest CI), built a strict out-of-time Two-Stage CLV engine (Stacking Ensemble 0.7979 Test AUC; Top 20% VIPs = 73.22% of 90d revenue; TreeSHAP), Kaplan-Meier survival (89.4% vs 25.2% M12), Isolation Forest anomaly audit (67.3% of canceled value in 2% accounts), 20D TruncatedSVD basket (31.6x lift), LightGBM weekly forecast (13.78% MAPE), and an 8-sheet live-formula Excel workbook.'
            ]
        },
        {
            'title': 'Olist Supply Chain — SLA Risk, GMV Forecasting & Live 4-Page BI Platform (99,441 Orders)',
            'meta': 'Live App: mostafasaad91.github.io/olist-supply-chain-sla-forecasting  |  SQLite Star Schema · 6-Sheet Excel · LightGBM + SHAP · CI',
            'bullets': [
                'Built a zero-fan-out SQLite Star Schema across 8 official tables (R$15.29M GMV, pytest CI), proved 5.88x late-delivery bad-review risk (p<1e-300), trained Out-of-Time LightGBM (+45.4% CS ROI) & Ridge GMV forecast (3.50% MAPE vs 3.86% Naive), and deployed a Live 4-Page Web Dashboard + 6-sheet formula-driven Excel What-If Simulator.'
            ]
        },
        {
            'title': 'AdventureWorks — Enterprise SQL, RFM & Power BI Analytics & Live 6-Page Power BI ($110M OLTP)',
            'meta': 'github.com/mostafasaad91/adventure-works-sales-analytics  |  SQL Server · Python pyodbc K-Means · Live Power BI (17 DAX)',
            'bullets': [
                'Analyzed a 72-table SQL Server 2022 OLTP database (121K sales lines, $110M revenue) via point-in-time cost views, Star Schema, Python pyodbc K-Means RFM write-back (k=4), cohort retention (~345d), market basket (lift > 90x), and live 6-page Power BI (17 DAX measures).'
            ]
        },
        {
            'title': 'Telco Churn Retention ROI & FinTech Credit Risk Scorecard (2 CI-Tested ML Repos)',
            'meta': 'github.com/mostafasaad91/telco-churn-retention-roi  |  github.com/mostafasaad91/fintech-credit-risk-scorecard',
            'bullets': [
                'Telco Churn (7,043 clients): Calibrated XGBoost (0.848 Test AUC, Brier 0.135) + ROI threshold (0.37, +27.2% profit) & SHAP. Credit Risk (30,000 clients): SQL QA (399 codes) + WoE/IV + LightGBM scorecard (KS 0.429, Gini 0.564) + 300–850 scoring & NT$29.6M Basel EL.'
            ]
        }
    ],
    skills_rows=[
        ('BI & Live Apps', 'Power BI (PBIP, DAX, Star Schema), Excel (Power Query, Power Pivot, What-If), Interactive Web BI, Tableau'),
        ('SQL & Databases', 'SQL Server (T-SQL, CTEs, Window Functions, Views), SQLite, Star Schema Modeling & Automated QA Tests'),
        ('Python & ML', 'Python, Pandas, NumPy, Scikit-Learn, LightGBM, XGBoost, SHAP, Calibration, K-Means, Time-Series, pyodbc'),
        ('Data Governance', 'Data Cleaning & Validation, Metadata Standards, Coding Systems, GitHub Actions CI, Team Lead & Workshops'),
    ],
    exp_blocks=[
        {
            'title': 'Digital Archivist & Cultural Data Analyst / Metadata Archivist — NADIM Foundation',
            'meta': 'June 2024 – Present  |  Cairo, Egypt',
            'bullets': [
                'Manage cultural heritage datasets, metadata standardization, cross-sheet ID reconciliation, and automated QA checks across multi-source institutional databases.',
                'Deliver clean, structured reporting tables and analytical summaries supporting conservation and digital encyclopedia teams.'
            ]
        },
        {
            'title': 'Freelance Data Analyst — Independent Consulting',
            'meta': 'October 2022 – Present  |  Remote',
            'bullets': [
                'Deliver end-to-end client analytics from raw operational data to interactive Power BI dashboards, DAX models, Power Query ETL pipelines, and recurring KPI reports.',
                'Use SQL and Python for automated data extraction, validation, segmentation, and statistical analysis.'
            ]
        },
        {
            'title': 'Senior Data Analyst & Archive Officer (prev. Junior Analyst) — Daftar Ahwal Data Research Institute',
            'meta': 'September 2017 – September 2022 (5 yrs 1 mo)  |  Cairo, Egypt',
            'bullets': [
                'Led and managed 7+ archival and social-research dataset projects covering collection, cleaning, statistical analysis, graphing, and reporting in Excel and Power BI.',
                'Designed dataset methodologies and data coding systems to generate accurate indicators and forecasts, while supervising data teams and teaching advanced Excel workshops.'
            ]
        },
        {
            'title': 'Content Writer — AlManassa',
            'meta': 'October 2017 – October 2018  |  Cairo, Egypt',
            'bullets': [
                'Authored analytical articles and critical reviews, building concise executive storytelling skills in Arabic and English.'
            ]
        }
    ],
    certs_list=[
        '<b>Football Analysis & Data Analytics Training:</b> FP Academy · PFSA Scouting · The FA · England Football (EE Playmaker)'
    ]
)

# 2. FOOTBALL DATA & PERFORMANCE ANALYST CV
build_cv(
    out_path=os.path.join(CV_DIR, 'Mostafa_Saad_Football_Analyst_CV.pdf'),
    accent_hex='#059669',
    role_line='Football Data & Performance Analyst | Python, Opta Event Data, xG/xT Models & Tactical Scouting',
    portfolio_url='https://mostafasaad91.github.io/?track=football',
    summary=(
        "Football Data & Performance Analyst backed by 6+ years of professional data analytics, SQL, Python, "
        "and Power BI experience. Creator of an open-source automated match analysis engine (GitHub ★ 7) turning "
        "WhoScored/Opta event data into xG/xT models, tactical visualizations, player role profiles, and executive "
        "match reports. Formally trained in football analysis, scouting, and coaching (FP Academy, PFSA, The FA, "
        "England Football). Fluent analytical reporting in English and Arabic — open to remote or on-site club/agency roles."
    ),
    project_block=[
        {
            'title': 'StatsBomb 360 Spatial Pitch Control, Voronoi & Passing Networks (487K 360 Frames · 10 Visuals)',
            'meta': 'Live App: mostafasaad91.github.io/football-pitch-control-360-spatial-intelligence  |  Pitch Control · Voronoi · NetworkX · SHAP',
            'bullets': [
                'Processed 487,019 official 360 freeze-frames (115,682 open-play passes, 298 passing networks); proved 360 spatial geometry lifts unseen-match forward pass AUC from 0.8945→0.9207 (+0.0262, -0.0399 LL), ranked packing leaders (#1 Toni Kroos 130.3/90, Pedri 104.3, Xhaka 90.4), and quantified network resilience via Laplacian Fiedler λ2.'
            ]
        },
        {
            'title': 'Causal Tactical Substitutions, Fatigue Decay & HiGHS MILP Squad Optimizer (149 Matches · 10 Visuals)',
            'meta': 'Live App: mostafasaad91.github.io/football-causal-fatigue-squad-optimizer  |  PSM-DiD · IPW · Splines · SciPy HiGHS MILP',
            'bullets': [
                'Quantified -22.8% late-match pressing decay & +63.1% fresh-sub pressing surge (p=2.3e-39), isolated +6.88% Field Tilt causal ATT (p=0.002) for early tactical subs via PSM-DiD (231 matched pairs), and solved exact 0-1 MILP optimal XIs (4-3-3, 3-4-2-1, 4-2-3-1) + 18-point Pareto Frontier across 358 players.'
            ]
        },
        {
            'title': 'Set-Piece & Corner Kick 360 Spatial Intelligence Engine (1,425 Corners · 3,911 Set Pieces · 10 Visuals)',
            'meta': 'Live App: mostafasaad91.github.io/football-set-piece-360-corner-intelligence  |  360 Marking Classifier · xCorner LightGBM · SHAP',
            'bullets': [
                'Built canonical Near/Far-Post routine analytics (Central 6-Yd 3.99 xG/100 & 3.72% goals, 2.5× Near-Post), 360 Zonal vs Man-Tight marking vulnerability (Zonal 3.55 vs Man-Tight 2.59 xG/100), match-grouped xCorner ML, and transition counter-attack rest-defense risk.'
            ]
        },
        {
            'title': 'Football Action Valuation (Markov xT, VAEP & xPass) & Pressing Tactical Lab (543K Events · 20 Visuals)',
            'meta': 'Live Apps: mostafasaad91.github.io/football-vaep-xt-action-valuation  |  football-pressing-tactical-intelligence',
            'bullets': [
                'Solved 12×8 Bellman xT, zero-leakage VAEP (#1 Messi 1.054 VAEP/90, #1 Leverkusen 3.025/M) & xPass (0.931 AUC), plus Kaplan-Meier 5-Second Counter-Pressing survival (19,445 losses, Field Tilt→xG ρ=0.618, Zone 14 49.7% shot, 81.5% PCA).'
            ]
        },
        {
            'title': 'StatsBomb 360 xG Calibration & Live 361-Player Scouting Similarity Engine (★ 7 Opta Pipeline)',
            'meta': 'github.com/mostafasaad91/Football-Match-Analysis  |  statsbomb-360-xg-calibration  |  football-scouting-similarity-engine',
            'bullets': [
                'Automated Opta/WhoScored URL→8 AMOLED posters & PDF engine (★ 7), 360 Freeze-Frame xG benchmark (-0.0236 LL over 3,685 shots), and live 361-player Cosine Similarity Twin Finder (Wirtz→Yamal 96.0%, Xhaka→Vitinha 92.2%).'
            ]
        }
    ],
    skills_rows=[
        ('Football Metrics', 'Custom xG & Freeze-Frame Models, xT, xGChain, xGBuildup, PPDA, Pressing Traps, Field Tilt, Zone 14'),
        ('Tactical & Scouting', 'Match & Opposition Analysis, Cosine Similarity Recruitment, K-Means Role Archetypes, Same-Role Percentiles'),
        ('Data & Automation', 'Python (Pandas, Scikit-Learn, XGBoost, LightGBM, SHAP, Matplotlib), SQL / SQLite, Power BI, Excel, Tableau'),
        ('Communication', 'Clear bilingual tactical briefs, coach-ready AMOLED visual boards, and written match articles (EN & AR)'),
    ],
    exp_blocks=[
        {
            'title': 'Independent Football Data & Performance Analyst — Tactical Analytics',
            'meta': 'October 2022 – Present  |  Remote / Independent',
            'bullets': [
                'Build custom xG/xT models from event data and produce automated team, match, and opposition reports translating possession, field tilt, PPDA, and chance quality into actionable coaching insights.',
                'Design interactive Power BI & Python scouting dashboards and deliver freelance business data consulting.'
            ]
        },
        {
            'title': 'Digital Archivist & Cultural Data Analyst — NADIM Foundation',
            'meta': 'June 2024 – Present  |  Cairo, Egypt',
            'bullets': [
                'Lead database structuring, metadata validation, and cross-table ID QA workflows across large multi-source datasets.'
            ]
        },
        {
            'title': 'Senior Data Analyst & Archive Officer — Daftar Ahwal Data Research Institute',
            'meta': 'September 2017 – September 2022 (5 yrs 1 mo)  |  Cairo, Egypt',
            'bullets': [
                'Managed 7+ structured dataset projects, designed coding taxonomies and forecasting indicators in Excel & Power BI, supervised analysts, and taught advanced Excel workshops.'
            ]
        }
    ],
    certs_list=[
        '<b>Football Analysis Course</b> — FP Academy',
        '<b>Introduction to Football Scouting</b> — PFSA (Professional Football Scouts Association)',
        '<b>Introduction to Coaching Football</b> — The FA',
        '<b>EE Playmaker</b> — England Football'
    ]
)
