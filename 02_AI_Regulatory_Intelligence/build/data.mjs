// Canonical dataset for Workstream 02 — AI Regulatory Intelligence & Compliance Roadmap.
// All legal claims are paraphrases linked to official sources. Research cutoff: AS_OF.
// This is a research accelerator and illustrative portfolio artifact, not legal advice.

export const AS_OF = '2026-12-14';
export const RELEASE_CLASS = 'Qualified partial — usable with limitations';
export const RELEASE_NOTE =
  'Priority instrument set is verified at provision level. Coverage records exist for every required jurisdiction, but many carry a discovery-only or not-started disposition and are shown as such. No jurisdiction is implied clear because nothing was found.';

export const US_STATES = [
  ['AL','Alabama'],['AK','Alaska'],['AZ','Arizona'],['AR','Arkansas'],['CA','California'],
  ['CO','Colorado'],['CT','Connecticut'],['DE','Delaware'],['DC','District of Columbia'],['FL','Florida'],
  ['GA','Georgia'],['HI','Hawaii'],['ID','Idaho'],['IL','Illinois'],['IN','Indiana'],
  ['IA','Iowa'],['KS','Kansas'],['KY','Kentucky'],['LA','Louisiana'],['ME','Maine'],
  ['MD','Maryland'],['MA','Massachusetts'],['MI','Michigan'],['MN','Minnesota'],['MS','Mississippi'],
  ['MO','Missouri'],['MT','Montana'],['NE','Nebraska'],['NV','Nevada'],['NH','New Hampshire'],
  ['NJ','New Jersey'],['NM','New Mexico'],['NY','New York'],['NC','North Carolina'],['ND','North Dakota'],
  ['OH','Ohio'],['OK','Oklahoma'],['OR','Oregon'],['PA','Pennsylvania'],['RI','Rhode Island'],
  ['SC','South Carolina'],['SD','South Dakota'],['TN','Tennessee'],['TX','Texas'],['UT','Utah'],
  ['VT','Vermont'],['VA','Virginia'],['WA','Washington'],['WV','West Virginia'],['WI','Wisconsin'],['WY','Wyoming'],
];

export const FEDERAL_VIEWS = [
  ['US-FED-GEN','Federal general (FTC / cross-cutting)'],
  ['US-FED-BANK','Banking'],
  ['US-FED-INS','Insurance'],
  ['US-FED-HLT','Healthcare'],
  ['US-FED-PAY','Payments / FinTech'],
  ['US-FED-SEC','Securities'],
  ['US-FED-TEL','Telecom'],
  ['US-FED-CI','Critical infrastructure'],
  ['US-FED-RET','Retail'],
  ['US-FED-TECH','Technology / SaaS'],
  ['US-FED-EMP','Employment / HR'],
  ['US-FED-GOV','Federal government & contracting'],
];

export const EU_MEMBERS = [
  ['AT','Austria'],['BE','Belgium'],['BG','Bulgaria'],['HR','Croatia'],['CY','Cyprus'],['CZ','Czechia'],
  ['DK','Denmark'],['EE','Estonia'],['FI','Finland'],['FR','France'],['DE','Germany'],['GR','Greece'],
  ['HU','Hungary'],['IE','Ireland'],['IT','Italy'],['LV','Latvia'],['LT','Lithuania'],['LU','Luxembourg'],
  ['MT','Malta'],['NL','Netherlands'],['PL','Poland'],['PT','Portugal'],['RO','Romania'],['SK','Slovakia'],
  ['SI','Slovenia'],['ES','Spain'],['SE','Sweden'],
];

export const APAC = [
  ['AU','Australia'],['CN','China'],['IN','India'],['ID','Indonesia'],['JP','Japan'],['MY','Malaysia'],
  ['NZ','New Zealand'],['PH','Philippines'],['SG','Singapore'],['KR','South Korea'],['TW','Taiwan'],
  ['TH','Thailand'],['VN','Vietnam'],['HK','Hong Kong'],
];

export const LATAM = [
  ['AR','Argentina'],['BR','Brazil'],['CL','Chile'],['CO','Colombia'],['CR','Costa Rica'],
  ['MX','Mexico'],['PA','Panama'],['PE','Peru'],['UY','Uruguay'],
];

export const MEA = [
  ['IL','Israel'],['SA','Saudi Arabia'],['AE','United Arab Emirates'],['QA','Qatar'],
  ['ZA','South Africa'],['NG','Nigeria'],['KE','Kenya'],['EG','Egypt'],
];

export const CANADA_PROVINCES = [
  ['AB','Alberta'],['BC','British Columbia'],['MB','Manitoba'],['NB','New Brunswick'],
  ['NL','Newfoundland and Labrador'],['NS','Nova Scotia'],['NT','Northwest Territories'],['NU','Nunavut'],
  ['ON','Ontario'],['PE','Prince Edward Island'],['QC','Quebec'],['SK','Saskatchewan'],['YT','Yukon'],
];

// ---- Sources -------------------------------------------------------------
export const SOURCES = [
  ['SRC-0001','Regulation (EU) 2024/1689 (Artificial Intelligence Act) — consolidated text','EUR-Lex','https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng','Official','2026-12-14','Consolidated version 27/07/2026 reflects Digital Omnibus amendments.'],
  ['SRC-0002','Article 113: Entry into force and application','European Commission AI Act Service Desk','https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113','Official','2026-12-14','Phased application dates after Digital Omnibus on AI.'],
  ['SRC-0003','SB 26-189 Automated Decision-Making Technology','Colorado General Assembly','https://leg.colorado.gov/bills/sb26-189','Official','2026-12-14','Repealed and replaced SB 24-205; effective 1 Jan 2027.'],
  ['SRC-0004','SB 24-205 Consumer Protections for Artificial Intelligence','Colorado General Assembly','https://leg.colorado.gov/bills/sb24-205','Official','2026-12-14','Original 2024 Act; delayed by SB 25B-004, later replaced by SB 26-189.'],
  ['SRC-0005','SB 25B-004 Increase Transparency for Algorithmic Systems','Colorado General Assembly','https://leg.colorado.gov/bills/sb25b-004','Official','2026-12-14','Delayed SB 24-205 effective date to 30 June 2026.'],
  ['SRC-0006','HB 149 Texas Responsible Artificial Intelligence Governance Act (enrolled)','Texas Legislature','https://capitol.texas.gov/tlodocs/89R/billtext/html/HB00149F.HTM','Official','2026-12-14','Effective 1 Jan 2026; codified Bus. & Com. Code ch. 551–552.'],
  ['SRC-0007','Texas Business & Commerce Code Chapter 552','Texas Constitution and Statutes','https://statutes.capitol.texas.gov/GetStatute.aspx?Code=BC&Value=552','Official','2026-12-14','Operative TRAIGA provisions.'],
  ['SRC-0008','SB 53 Transparency in Frontier Artificial Intelligence Act','California Legislature','https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB53','Official','2026-12-14','Bus. & Prof. Code §22757.10 et seq.; approved 29 Sep 2025.'],
  ['SRC-0009','AB 2013 Generative AI training data transparency','California Legislature','https://www.leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?article=&chapter=&division=3.&lawCode=CIV&part=4.&title=15.2.','Official','2026-12-14','Civ. Code §3110–3111; effective 1 Jan 2025.'],
  ['SRC-0010','SB 942 California AI Transparency Act','California Legislature','https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?article=&chapter=25.&division=8.&lawCode=BPC&part=&title=','Official','2026-12-14','Bus. & Prof. Code §22757 et seq.; effective 1 Jan 2025, as amended.'],
  ['SRC-0011','HB 3773 amendment to the Illinois Human Rights Act (P.A. 103-0804)','Illinois General Assembly / LegiScan','https://legiscan.com/IL/text/HB3773/id/3002985','Official','2026-12-14','AI employment discrimination and notice; effective 1 Jan 2026.'],
  ['SRC-0012','Local Law 144 of 2021 — Automated Employment Decision Tools','NYC Department of Consumer and Worker Protection','https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page','Official','2026-12-14','Bias audit and notice duties; enforcement from 5 Jul 2023.'],
  ['SRC-0013','SB 149 Utah Artificial Intelligence Policy Act','Utah Legislature','https://le.utah.gov/~2024/bills/static/SB0149.html','Official','2026-12-14','Effective 1 May 2024; disclosure in regulated occupations.'],
  ['SRC-0014','Executive Order 14365 Ensuring a National Policy Framework for AI','The White House','https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/','Official','2026-12-14','11 Dec 2025; establishes AI Litigation Task Force and state-law evaluation.'],
  ['SRC-0015','FTC Act Section 5 — AI enforcement and policy statements','Federal Trade Commission','https://www.ftc.gov/','Official','2026-12-14','Deception-focused enforcement; proposed policy statement 1 Jul 2026.'],
  ['SRC-0016','Title VII, ADA and ADEA — AI in employment','U.S. Equal Employment Opportunity Commission','https://www.eeoc.gov/','Official','2026-12-14','Statutes remain in force; prior AI guidance withdrawn Jan 2025.'],
  ['SRC-0017','HIPAA and AI use of protected health information','U.S. Department of Health and Human Services (OCR)','https://www.hhs.gov/hipaa/','Official','2026-12-14','HIPAA Privacy/Security Rules apply to AI processing PHI.'],
  ['SRC-0018','AI-enabled medical devices — SaMD and PCCP guidance','U.S. Food and Drug Administration','https://www.fda.gov/medical-devices/software-medical-device-samd','Official','2026-12-14','Device software functions regulated as medical devices.'],
  ['SRC-0019','UK AI regulation — pro-innovation framework and sector regulators','GOV.UK','https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach','Official','2026-12-14','No single UK AI Act in force; sector regulators apply existing law.'],
  ['SRC-0020','Interim Measures for the Management of Generative AI Services','Cyberspace Administration of China','https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm','Official','2026-12-14','Effective 15 Aug 2023; AIGC labelling from 1 Sep 2025.'],
  ['SRC-0021','Framework Act on the Development of AI and Establishment of a Trustworthy Foundation (AI Basic Act)','Ministry of Science and ICT, Republic of Korea','https://www.msit.go.kr/eng/bbs/view.do?bbsSeqNo=42&mId=4&nttSeqNo=1214&sCode=eng','Official','2026-12-14','Law No. 20676; in force 22 Jan 2026 with at least one-year grace on fines.'],
  ['SRC-0022','Act on Promotion of Research and Development and Utilization of AI-related Technology','Government of Japan','https://www.cas.go.jp/jp/seisaku/ai_hourei/index.html','Official','2026-12-14','AI Promotion Act; fully in force 1 Sep 2025; no penalties.'],
  ['SRC-0023','LGPD (Lei 13.709/2018) and AI Bill PL 2338/2023 status','Brazil','https://www.gov.br/anpd/','Official','2026-12-14','LGPD in force; AI bill approved by Senate, pending in Chamber of Deputies.'],
  ['SRC-0024','AIDA status and PIPEDA','Government of Canada / Office of the Privacy Commissioner','https://www.priv.gc.ca/','Official','2026-12-14','AIDA lapsed Jan 2025; PIPEDA applies; AI for All strategy June 2026.'],
  ['SRC-0025','Quebec Law 25 (privacy modernisation)','Quebec','https://www.quebec.ca/','Official','2026-12-14','Privacy duties relevant to AI processing; phased since 2022.'],
  ['SRC-0026','PDPA and AI governance guidance','Personal Data Protection Commission Singapore','https://www.pdpc.gov.sg/','Official','2026-12-14','No comprehensive AI Act; PDPA plus voluntary AI Verify.'],
  ['SRC-0027','Privacy Act and AI safety guidance','Office of the Australian Information Commissioner / DISR','https://www.oaic.gov.au/','Official','2026-12-14','No comprehensive AI Act; Privacy Act and voluntary guardrails.'],
  ['SRC-0028','Digital Personal Data Protection Act 2023 and AI advisories','Government of India / MeitY','https://www.meity.gov.in/','Official','2026-12-14','DPDP Act 2023; no AI-specific statute.'],
  ['SRC-0029','State AI legislation tracking (discovery lead)','NCSL Artificial Intelligence Legislation Database','https://www.ncsl.org/financial-services/artificial-intelligence-legislation-database','Secondary','2026-12-14','Discovery only; not proof of any duty.'],
  ['SRC-0030','2026 state AI law review (discovery lead)','AI Laws by State','https://www.ailawsbystate.com/year-in-review/2026','Secondary','2026-12-14','Reports 36 states / 148 AI laws enacted in 2026; discovery only.'],
  ['SRC-0031','SB 315 Illinois Artificial Intelligence Safety Measures Act','Illinois General Assembly','https://www.ilga.gov/','Official','2026-12-14','Frontier AI safety duties; signed 6 Jul 2026, effective 1 Jan 2027.'],
  ['SRC-0032','HB 26-1263 Conversational AI Service Operator Requirements','Colorado General Assembly','https://leg.colorado.gov/bills/hb26-1263','Official','2026-12-14','Chatbot safety duties; effective 1 Jan 2027.'],
  ['SRC-0033','Executive Order 14434 (Super Intelligence terminology)','The White House','https://www.whitehouse.gov/presidential-actions/','Official','2026-12-14','Signed 29 Sep 2026; directs federal definition work; no new compliance duty.'],
  ['SRC-0034','Regulation (EU) 2016/679 (GDPR)','EUR-Lex','https://eur-lex.europa.eu/eli/reg/2016/679/oj','Official','2026-12-14','Art. 22 automated decision-making and related duties.'],
];

// ---- Instruments ---------------------------------------------------------
// [id, jurisdiction, title, short, type, citation, url, status, legalForce, operative, effective, datePrecision, sectors, roles, sourceIds, summary]
export const INSTRUMENTS = [
  ['REG-EU-LAW-0001','EU','Regulation (EU) 2024/1689 (Artificial Intelligence Act)','EU AI Act','Regulation','OJ L 2024/1689','https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng','In force — phased application','Binding','Partly operative','2024-08-01','day',['cross-sector'],['provider','deployer','importer','distributor'],['SRC-0001','SRC-0002'],'Risk-based horizontal regulation of AI; prohibitions, transparency, high-risk requirements and GPAI duties apply on staggered dates.'],
  ['REG-EU-LAW-0002','EU','Regulation (EU) 2016/679 (GDPR), Article 22','GDPR Art. 22','Regulation','OJ L 119/1','https://eur-lex.europa.eu/eli/reg/2016/679/oj','In force','Binding','Operative','2018-05-25','day',['cross-sector'],['controller','processor'],['SRC-0034'],'Automated individual decision-making, including profiling, with legal or similarly significant effects.'],
  ['REG-US-CO-LAW-0001','CO','SB 26-189 Automated Decision-Making Technology Act','Colorado ADMT Act','Statute','Colo. Sess. Laws 2026 (SB 26-189)','https://leg.colorado.gov/bills/sb26-189','Enacted — not yet operative','Binding','Future','2027-01-01','day',['cross-sector'],['developer','deployer'],['SRC-0003'],'Replaces SB 24-205 with ADMT developer/deployer duties, pre-use and adverse-outcome notices, and recordkeeping.'],
  ['REG-US-CO-LAW-0002','CO','HB 26-1263 Conversational AI Service Operator Requirements','Colorado Chatbot Safety Act','Statute','Colo. Sess. Laws 2026 (HB 26-1263)','https://leg.colorado.gov/bills/hb26-1263','Enacted — not yet operative','Binding','Future','2027-01-01','day',['cross-sector'],['operator'],['SRC-0032'],'Chatbot-specific duties including age estimation, AI disclosure and minor-safety protections.'],
  ['REG-US-CO-LAW-0003','CO','SB 24-205 Consumer Protections for Artificial Intelligence (repealed/replaced)','Colorado AI Act (historical)','Statute','Colo. Sess. Laws 2024 (SB 24-205)','https://leg.colorado.gov/bills/sb24-205','Repealed and replaced','Binding','Superseded','2026-06-30','day',['cross-sector'],['developer','deployer'],['SRC-0004','SRC-0005'],'Original comprehensive state AI law; delayed then replaced by SB 26-189. Retained for change history.'],
  ['REG-US-TX-LAW-0001','TX','HB 149 Texas Responsible Artificial Intelligence Governance Act (TRAIGA)','Texas TRAIGA','Statute','Tex. Bus. & Com. Code ch. 551–552','https://statutes.capitol.texas.gov/GetStatute.aspx?Code=BC&Value=552','In force','Binding','Operative','2026-01-01','day',['cross-sector'],['developer','deployer','governmental entity'],['SRC-0006','SRC-0007'],'Prohibits intentionally harmful AI uses; government disclosure duties; AG enforcement with cure period and civil penalties; preempts local AI ordinances.'],
  ['REG-US-CA-LAW-0001','CA','SB 53 Transparency in Frontier Artificial Intelligence Act','California SB 53','Statute','Cal. Bus. & Prof. Code §22757.10 et seq.','https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB53','In force','Binding','Operative','2026-01-01','day',['technology'],['frontier developer','large frontier developer'],['SRC-0008'],'Frontier developers publish a frontier AI framework and transparency reports; large frontier developers report catastrophic-risk assessments.'],
  ['REG-US-CA-LAW-0002','CA','AB 2013 Generative AI training data transparency','California AB 2013','Statute','Cal. Civ. Code §3110–3111','https://www.leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?article=&chapter=&division=3.&lawCode=CIV&part=4.&title=15.2.','In force','Binding','Operative','2025-01-01','day',['technology'],['developer'],['SRC-0009'],'Developers post documentation about datasets used to train generative AI made available to Californians.'],
  ['REG-US-CA-LAW-0003','CA','SB 942 California AI Transparency Act (as amended)','California AI Transparency Act','Statute','Cal. Bus. & Prof. Code §22757 et seq.','https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?article=&chapter=25.&division=8.&lawCode=BPC&part=&title=','In force — phased','Binding','Operative','2025-01-01','day',['technology'],['covered provider'],['SRC-0010'],'AI detection tool and latent content provenance disclosures, phased through 2026–2028.'],
  ['REG-US-CA-LAW-0004','CA','CCPA/CPRA automated decisionmaking technology regulations','California ADMT regulations','Regulation','Cal. Code Regs. tit. 11 (CCPA)','https://cppa.ca.gov/regulations/','In force — phased','Binding','Operative','2026-01-01','day',['cross-sector'],['business','service provider'],['SRC-0009'],'Risk assessments, consumer rights and access duties for automated decisionmaking technology.'],
  ['REG-US-IL-LAW-0001','IL','HB 3773 amendment to the Illinois Human Rights Act','Illinois HB 3773','Statute','P.A. 103-0804; 775 ILCS 5','https://legiscan.com/IL/text/HB3773/id/3002985','In force','Binding','Operative','2026-01-01','day',['cross-sector','employment'],['employer','employment agency'],['SRC-0011'],'AI employment discrimination prohibition and employee notice duty; implementing notice rules pending.'],
  ['REG-US-IL-LAW-0002','IL','SB 315 Artificial Intelligence Safety Measures Act','Illinois SB 315','Statute','Illinois P.A. (2026)','https://www.ilga.gov/','Enacted — not yet operative','Binding','Future','2027-01-01','day',['technology'],['frontier developer','large frontier developer'],['SRC-0031'],'Frontier AI framework, catastrophic-risk assessment, transparency reports and incident reporting.'],
  ['REG-US-NY-LAW-0001','NY','NYC Local Law 144 of 2021 — Automated Employment Decision Tools','NYC LL 144','Local ordinance','NYC Admin. Code §20-870 et seq.','https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page','In force','Binding','Operative','2023-07-05','day',['employment'],['employer','employment agency'],['SRC-0012'],'Bias audit within one year, published summary of results and candidate/employee notice before AEDT use.'],
  ['REG-US-UT-LAW-0001','UT','SB 149 Utah Artificial Intelligence Policy Act','Utah AI Policy Act','Statute','Utah Code §13-72 et seq.','https://le.utah.gov/~2024/bills/static/SB0149.html','In force','Binding','Operative','2024-05-01','day',['cross-sector'],['regulated occupation','business'],['SRC-0013'],'Disclosure when generative AI is used in regulated-occupation interactions; safe harbor for compliant disclosure.'],
  ['REG-US-VA-LAW-0001','VA','2026 Virginia AI enactments (framework and education measures)','Virginia 2026 AI laws','Statute','Va. Code (2026 enactments)','https://lis.virginia.gov/','In force — phased','Binding','Partly operative','2026-07-01','day',['cross-sector','education'],['state agency','school board'],['SRC-0030'],'Ten AI laws enacted in 2026 including independent-verification framework and education/student-instruction duties.'],
  ['REG-US-FED-LAW-0001','US-FED-GEN','Federal Trade Commission Act §5','FTC Act §5','Statute','15 U.S.C. §45','https://www.ftc.gov/','In force','Binding','Operative','1914-09-26','day',['cross-sector'],['business'],['SRC-0015'],'Unfair or deceptive acts or practices, applied to AI capability claims and design-driven deception.'],
  ['REG-US-FED-LAW-0002','US-FED-EMP','Title VII, ADA and ADEA — AI in employment','Federal EEO statutes','Statute','42 U.S.C. §2000e et seq.; 42 U.S.C. §12101 et seq.; 29 U.S.C. §621 et seq.','https://www.eeoc.gov/','In force','Binding','Operative','1964-07-02','day',['employment'],['employer','employment agency','labor organization'],['SRC-0016'],'Discrimination prohibitions apply to AI-assisted employment decisions; prior AI guidance withdrawn but statutes intact.'],
  ['REG-US-FED-LAW-0003','US-FED-HLT','HIPAA Privacy and Security Rules','HIPAA','Regulation','45 C.F.R. Parts 160 and 164','https://www.hhs.gov/hipaa/','In force','Binding','Operative','1996-08-21','day',['healthcare'],['covered entity','business associate'],['SRC-0017'],'Protections for PHI apply when AI processes health information.'],
  ['REG-US-FED-LAW-0004','US-FED-HLT','FDA regulation of AI-enabled medical devices','FDA device software','Regulation','21 C.F.R.; FD&C Act','https://www.fda.gov/medical-devices/software-medical-device-samd','In force','Binding','Operative','1976-05-28','day',['healthcare'],['device manufacturer'],['SRC-0018'],'AI-enabled device software functions require marketing authorization and lifecycle controls.'],
  ['REG-US-FED-LAW-0005','US-FED-GEN','Executive Order 14365 — national AI policy framework','EO 14365','Executive order','E.O. 14365 (11 Dec 2025)','https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/','In force','Binding (federal agencies)','Operative','2025-12-11','day',['cross-sector'],['federal agency'],['SRC-0014'],'Directs an AI Litigation Task Force and evaluation of state AI laws; signals federal preemption posture.'],
  ['REG-UK-LAW-0001','UK','UK AI regulation — pro-innovation framework','UK AI framework','Policy framework','GOV.UK policy paper','https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach','In force (policy)','Non-binding (sector law applies)','Operative','2023-03-29','day',['cross-sector'],['provider','deployer'],['SRC-0019'],'No single UK AI Act; sector regulators apply existing law supported by a non-binding framework.'],
  ['REG-CN-LAW-0001','G-CN','Interim Measures for Generative AI Services + AIGC labelling','China GenAI measures','Regulation','CAC interim measures (2023); labelling measures (2025)','https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm','In force','Binding','Operative','2023-08-15','day',['cross-sector'],['service provider'],['SRC-0020'],'Generative AI service duties and mandatory AI-generated content labelling from 1 Sep 2025.'],
  ['REG-KR-LAW-0001','G-KR','AI Basic Act (Framework Act on AI)','Korea AI Basic Act','Statute','Law No. 20676','https://www.msit.go.kr/eng/bbs/view.do?bbsSeqNo=42&mId=4&nttSeqNo=1214&sCode=eng','In force','Binding','Operative','2026-01-22','day',['cross-sector'],['AI business operator'],['SRC-0021'],'National AI governance plus transparency, safety and high-impact AI duties; at least one-year grace on fines.'],
  ['REG-JP-LAW-0001','G-JP','Act on Promotion of R&D and Utilization of AI-related Technology','Japan AI Promotion Act','Statute','Act No. 34 of 2025','https://www.cas.go.jp/jp/seisaku/ai_hourei/index.html','In force','Binding (promotional)','Operative','2025-09-01','day',['cross-sector'],['business operator'],['SRC-0022'],'Promotion-oriented framework law; responsibilities without penalties.'],
  ['REG-BR-LAW-0001','G-BR','LGPD and AI Bill PL 2338/2023 (pending)','Brazil LGPD + AI bill','Statute + bill','Lei 13.709/2018; PL 2338/2023','https://www.gov.br/anpd/','LGPD in force; AI bill pending','Binding (LGPD)','Operative (LGPD)','2020-09-18','day',['cross-sector'],['controller','operator'],['SRC-0023'],'LGPD automated-decision rights apply; comprehensive AI bill approved by Senate and pending in the Chamber.'],
  ['REG-CA-FED-LAW-0001','CA-FED','PIPEDA and AIDA status','Canada PIPEDA / AIDA','Statute','S.C. 2000, c. 5','https://www.priv.gc.ca/','PIPEDA in force; AIDA lapsed','Binding (PIPEDA)','Operative (PIPEDA)','2001-04-01','day',['cross-sector'],['organization'],['SRC-0024'],'AIDA lapsed Jan 2025; PIPEDA privacy duties continue; AI for All strategy June 2026 is non-binding.'],
  ['REG-CA-QC-LAW-0001','CA-QC','Quebec Law 25 privacy modernisation','Quebec Law 25','Statute','L.Q. 2021, c. 25','https://www.quebec.ca/','In force','Binding','Operative','2022-09-22','day',['cross-sector'],['enterprise'],['SRC-0025'],'Privacy and automated-decision transparency duties relevant to AI processing.'],
  ['REG-SG-LAW-0001','G-SG','PDPA and AI governance guidance','Singapore PDPA','Statute + guidance','PDPA 2012; AI Verify','https://www.pdpc.gov.sg/','In force','Binding (PDPA)','Operative','2013-01-02','day',['cross-sector'],['organization'],['SRC-0026'],'No comprehensive AI Act; PDPA duties plus voluntary AI Verify framework.'],
  ['REG-AU-LAW-0001','G-AU','Privacy Act and AI safety guidance','Australia privacy + AI guidance','Statute + guidance','Privacy Act 1988','https://www.oaic.gov.au/','In force','Binding (Privacy Act)','Operative','1988-12-01','day',['cross-sector'],['entity'],['SRC-0027'],'No comprehensive AI Act; Privacy Act plus voluntary AI guardrails.'],
  ['REG-IN-LAW-0001','G-IN','Digital Personal Data Protection Act 2023 and AI advisories','India DPDP Act','Statute','DPDP Act 2023','https://www.meity.gov.in/','Enacted — rules pending','Binding','Future (rules pending)','2023-08-11','day',['cross-sector'],['data fiduciary'],['SRC-0028'],'Consent-based data protection; AI-specific rules still emerging via advisories.'],
];

// ---- Obligations ---------------------------------------------------------
// [id, instrument, provision, summary, type, role, trigger, dataTypes, useCases, status, legalForce, effective, precision, penalty, evidence, source]
export const OBLIGATIONS = [
  ['REG-EU-OBL-0001','REG-EU-LAW-0001','Art. 5','Do not place on the market or use AI practices deemed prohibited (e.g. manipulative techniques, social scoring, certain biometric categorisation).','Prohibition','provider; deployer','Any in-scope AI practice','any','all','Operative','Binding','2025-02-02','day','Up to EUR 35m or 7% global turnover','Prohibited-practice register; use-case screening','SRC-0001'],
  ['REG-EU-OBL-0002','REG-EU-LAW-0001','Art. 4','Ensure a sufficient level of AI literacy among staff and persons dealing with AI on the organisation\u2019s behalf.','Organisational','provider; deployer','Staff using or overseeing AI','any','all','Operative','Binding','2025-02-02','day','Supervisory/enforcement','AI literacy training records','SRC-0002'],
  ['REG-EU-OBL-0003','REG-EU-LAW-0001','Art. 50','Disclose that a person is interacting with an AI system and mark AI-generated synthetic content, subject to exceptions.','Transparency','provider; deployer','Chatbots, synthetic media, emotion recognition','any','chatbot; synthetic media','Operative','Binding','2026-08-02','day','Up to EUR 15m or 3%','Disclosure UX; content provenance','SRC-0001'],
  ['REG-EU-OBL-0004','REG-EU-LAW-0001','Art. 53','General-purpose AI model providers maintain technical documentation, provide information to downstream providers and publish a training-content summary.','Documentation','provider (GPAI)','Placing a GPAI model on the EU market','any','foundation models','Operative','Binding','2025-08-02','day','Up to EUR 15m or 3%','Model documentation; training-data summary','SRC-0001'],
  ['REG-EU-OBL-0005','REG-EU-LAW-0001','Art. 6 + Ch. III','Meet high-risk AI requirements (risk management, data governance, logging, human oversight, accuracy, robustness, cybersecurity).','Risk management','provider','Annex III high-risk use','any','high-risk','Future','Binding','2027-12-02','day','Up to EUR 35m or 7%','Conformity assessment; technical file','SRC-0002'],
  ['REG-EU-OBL-0006','REG-EU-LAW-0001','Art. 26','Deployers of high-risk AI use the system per instructions, assign human oversight and keep logs.','Operational','deployer','Deploying high-risk AI','any','high-risk','Future','Binding','2027-12-02','day','Up to EUR 15m or 3%','Deployment records; oversight logs','SRC-0001'],
  ['REG-EU-OBL-0007','REG-EU-LAW-0002','Art. 22','Give individuals the right not to be subject to solely automated decisions with legal or similarly significant effects, with safeguards.','Individual right','controller','Solely automated significant decision','personal data','profiling; automated decisions','Operative','Binding','2018-05-25','day','Up to EUR 20m or 4%','Decision inventory; human-review path','SRC-0034'],
  ['REG-US-CO-OBL-0001','REG-US-CO-LAW-0001','Developer duties','Developers of ADMT provide deployers technical documentation and material-change notices, and use reasonable care to avoid algorithmic discrimination.','Due care','developer','Developing a covered ADMT','any','ADMT','Future','Binding','2027-01-01','day','AG enforcement; DTPA remedies','Developer documentation; change notices','SRC-0003'],
  ['REG-US-CO-OBL-0002','REG-US-CO-LAW-0001','Deployer duties','Deployers provide pre-use notice, adverse-outcome notice with a human-review path, and retain records for three years.','Transparency','deployer','Deploying a covered ADMT','personal data','ADMT','Future','Binding','2027-01-01','day','AG enforcement','Consumer notices; 3-year records','SRC-0003'],
  ['REG-US-CO-OBL-0003','REG-US-CO-LAW-0002','Chatbot duties','Operators of conversational AI estimate age, disclose AI interaction and apply minor-safety protections.','Safety','operator','Consumer-facing chatbot','any','chatbot','Future','Binding','2027-01-01','day','AG enforcement','Age-estimation and safety controls','SRC-0032'],
  ['REG-US-TX-OBL-0001','REG-US-TX-LAW-0001','§552.052','Do not develop or deploy AI with intent to incite self-harm, crime or other prohibited conduct.','Prohibition','developer; deployer','Any in-scope AI','any','all','Operative','Binding','2026-01-01','day','$10k–$200k per violation; daily penalties','Intent and design review','SRC-0007'],
  ['REG-US-TX-OBL-0002','REG-US-TX-LAW-0001','§552.051','Governmental entities disclose to consumers that they are interacting with an AI system, clearly and conspicuously.','Transparency','governmental entity','Government AI interacting with consumers','any','chatbot; government services','Operative','Binding','2026-01-01','day','AG enforcement','Disclosure notice','SRC-0007'],
  ['REG-US-TX-OBL-0003','REG-US-TX-LAW-0001','§552.105','Maintain reasonable-care evidence; substantial compliance with a recognised AI risk framework supports an affirmative defence.','Evidence','developer; deployer','Enforcement defence','any','all','Operative','Binding','2026-01-01','day','Civil penalty exposure','Risk-framework conformity records','SRC-0007'],
  ['REG-US-CA-OBL-0001','REG-US-CA-LAW-0001','§22757.12','Large frontier developers publish a frontier AI framework and transparency reports before deploying covered models.','Transparency','large frontier developer','Deploying a frontier model','any','frontier models','Operative','Binding','2026-01-01','day','AG enforcement; civil penalties','Published framework; transparency report','SRC-0008'],
  ['REG-US-CA-OBL-0002','REG-US-CA-LAW-0002','§3111','Post training-data documentation for generative AI made available to Californians.','Transparency','developer','Public generative AI release','any','generative AI','Operative','Binding','2025-01-01','day','AG enforcement','Dataset documentation page','SRC-0009'],
  ['REG-US-CA-OBL-0003','REG-US-CA-LAW-0003','§22757.3','Include latent provenance disclosures in AI-generated image, video or audio content where technically feasible.','Provenance','covered provider','Generative media output','any','synthetic media','Operative','Binding','2025-01-01','day','AG enforcement','Provenance metadata; detection tool','SRC-0010'],
  ['REG-US-CA-OBL-0004','REG-US-CA-LAW-0004','ADMT rules','Conduct risk assessments and honour access/opt-out rights for automated decisionmaking technology.','Risk assessment','business','ADMT processing personal data','personal data','ADMT','Operative','Binding','2026-01-01','day','CCPA administrative penalties','Risk assessment; consumer request logs','SRC-0009'],
  ['REG-US-IL-OBL-0001','REG-US-IL-LAW-0001','775 ILCS 5 (AI)','Do not use AI that has the effect of unlawful employment discrimination, including zip-code proxies.','Prohibition','employer','Employment decisions','any','hiring; promotion','Operative','Binding','2026-01-01','day','IHRA remedies','Adverse-impact testing; decision records','SRC-0011'],
  ['REG-US-IL-OBL-0002','REG-US-IL-LAW-0001','775 ILCS 5 (notice)','Notify employees when AI is used for specified employment purposes.','Transparency','employer','AI used in employment decisions','any','employment','Operative','Binding','2026-01-01','day','IHRA remedies','Employee notice records','SRC-0011'],
  ['REG-US-IL-OBL-0003','REG-US-IL-LAW-0002','SB 315','Frontier developers publish a safety framework, assess catastrophic risk, report incidents within 72 hours (24 if imminent).','Safety','frontier developer','Frontier model development','any','frontier models','Future','Binding','2027-01-01','day','AG enforcement','Framework; incident log','SRC-0031'],
  ['REG-US-NY-OBL-0001','REG-US-NY-LAW-0001','§5-301','Do not use an AEDT unless a bias audit was conducted within the past year.','Bias audit','employer; employment agency','AEDT used for employment decisions','any','hiring; promotion','Operative','Binding','2023-07-05','day','$500–$1,500 per violation','Bias audit report','SRC-0012'],
  ['REG-US-NY-OBL-0002','REG-US-NY-LAW-0001','§5-303','Publish a summary of bias-audit results and the AEDT distribution date.','Transparency','employer; employment agency','Using an AEDT','any','employment','Operative','Binding','2023-07-05','day','Civil penalties','Published summary; website link','SRC-0012'],
  ['REG-US-NY-OBL-0003','REG-US-NY-LAW-0001','§5-304','Give candidates and employees notice at least 10 business days before AEDT use.','Notice','employer; employment agency','Using an AEDT','any','employment','Operative','Binding','2023-07-05','day','Civil penalties','Notice records','SRC-0012'],
  ['REG-US-UT-OBL-0001','REG-US-UT-LAW-0001','Utah Code §13-72','Disclose generative AI use in regulated-occupation interactions and avoid deceptive conduct.','Transparency','regulated occupation','Consumer interaction in a regulated occupation','any','chatbot; professional services','Operative','Binding','2024-05-01','day','DCP enforcement','Disclosure UX; safe-harbor records','SRC-0013'],
  ['REG-US-VA-OBL-0001','REG-US-VA-LAW-0001','2026 enactments','State agencies and school boards follow new AI transparency, verification and student-instruction duties.','Transparency','state agency; school board','Government or education AI use','any','government; education','Operative','Binding','2026-07-01','day','State enforcement','Policy; disclosure records','SRC-0030'],
  ['REG-US-FED-OBL-0001','REG-US-FED-LAW-0001','15 U.S.C. §45','Do not make deceptive or unfair claims about AI capabilities, or design outputs to deceive consumers.','Prohibition','business','Marketing or operating AI','any','all','Operative','Binding','1914-09-26','day','FTC civil penalties/consent orders','Substantiation file; disclosure review','SRC-0015'],
  ['REG-US-FED-OBL-0002','REG-US-FED-LAW-0002','Title VII; ADA; ADEA','Do not discriminate in employment because of AI-assisted selection or assessment.','Prohibition','employer','Employment decisions','any','hiring; promotion','Operative','Binding','1964-07-02','day','Back pay; damages; injunctive relief','Validation studies; adverse-impact analysis','SRC-0016'],
  ['REG-US-FED-OBL-0003','REG-US-FED-LAW-0003','HIPAA Rules','Protect PHI processed or generated by AI systems, including vendor safeguards.','Security','covered entity; business associate','AI processing PHI','PHI','healthcare','Operative','Binding','1996-08-21','day','OCR civil penalties','BAA; risk analysis; access controls','SRC-0017'],
  ['REG-US-FED-OBL-0004','REG-US-FED-LAW-0004','21 C.F.R.','Obtain marketing authorization and maintain lifecycle controls for AI-enabled medical devices.','Authorization','device manufacturer','AI device software','health data','medical devices','Operative','Binding','1976-05-28','day','FDA enforcement','510(k)/PMA; PCCP','SRC-0018'],
  ['REG-UK-OBL-0001','REG-UK-LAW-0001','Sector law','Comply with existing sector regulators\u2019 rules when deploying AI; the framework itself is non-binding.','Sector compliance','provider; deployer','Deploying AI in a regulated sector','any','all','Operative','Non-binding (framework)','2023-03-29','day','Sector regulator powers','Sector compliance evidence','SRC-0019'],
  ['REG-CN-OBL-0001','REG-CN-LAW-0001','GenAI measures','Ensure training data lawfulness, content moderation and user protection for public generative AI services.','Operational','service provider','Providing GenAI to the public in China','any','generative AI','Operative','Binding','2023-08-15','day','CAC enforcement','Content moderation; security assessment','SRC-0020'],
  ['REG-CN-OBL-0002','REG-CN-LAW-0001','AIGC labelling','Add explicit and implicit labels to AI-generated content.','Provenance','service provider','Publishing AI-generated content','any','synthetic media','Operative','Binding','2025-09-01','day','CAC enforcement','Labelling implementation','SRC-0020'],
  ['REG-KR-OBL-0001','REG-KR-LAW-0001','AI Basic Act','Notify users in advance when providing generative AI products or services.','Transparency','AI business operator','Generative AI service','any','generative AI','Operative','Binding','2026-01-22','day','Fines (grace period)','User notice records','SRC-0021'],
  ['REG-KR-OBL-0002','REG-KR-LAW-0001','AI Basic Act','Apply safety and high-impact AI duties, including risk management and human oversight.','Safety','AI business operator','High-impact AI','any','high-impact','Operative','Binding','2026-01-22','day','Fines (grace period)','Risk management records','SRC-0021'],
  ['REG-JP-OBL-0001','REG-JP-LAW-0001','AI Promotion Act','Make efforts to improve business efficiency and cooperate with government AI measures; no penalties.','Promotional','business operator','Using AI-related technology','any','all','Operative','Binding (promotional)','2025-09-01','day','None','Voluntary compliance records','SRC-0022'],
  ['REG-BR-OBL-0001','REG-BR-LAW-0001','LGPD Art. 20','Offer review of solely automated decisions affecting the data subject\u2019s interests.','Individual right','controller','Automated decisions with personal data','personal data','automated decisions','Operative','Binding','2020-09-18','day','ANPD sanctions','Review process; decision logs','SRC-0023'],
  ['REG-CA-FED-OBL-0001','REG-CA-FED-LAW-0001','PIPEDA','Obtain meaningful consent and provide access for personal data used in AI, with reasonable safeguards.','Privacy','organization','Commercial AI processing personal data','personal data','all','Operative','Binding','2001-04-01','day','OPC findings; court remedies','Consent records; safeguards','SRC-0024'],
  ['REG-CA-QC-OBL-0001','REG-CA-QC-LAW-0001','Law 25','Provide transparency and human-review options for automated decisions using personal information.','Transparency','enterprise','Automated decision with personal information','personal data','automated decisions','Operative','Binding','2022-09-22','day','CAI enforcement','Decision inventory; review path','SRC-0025'],
  ['REG-SG-OBL-0001','REG-SG-LAW-0001','PDPA','Obtain consent and apply reasonable security for personal data used in AI; AI Verify is voluntary.','Privacy','organization','AI processing personal data','personal data','all','Operative','Binding (PDPA)','2013-01-02','day','PDPC penalties','Consent and security records','SRC-0026'],
  ['REG-AU-OBL-0001','REG-AU-LAW-0001','Privacy Act','Handle personal information used in AI consistently with the Australian Privacy Principles.','Privacy','entity','AI processing personal information','personal data','all','Operative','Binding (Privacy Act)','1988-12-01','day','OAIC enforcement','APP compliance evidence','SRC-0027'],
  ['REG-IN-OBL-0001','REG-IN-LAW-0001','DPDP Act','Process digital personal data on a lawful basis with notice and security safeguards; rules pending.','Privacy','data fiduciary','Processing digital personal data','personal data','all','Future','Binding','2023-08-11','day','DPDP penalties','Consent and notice records','SRC-0028'],
];

// ---- Sector links --------------------------------------------------------
export const OBLIGATION_SECTOR_LINKS = [
  ['REG-EU-OBL-0005','banking'],['REG-EU-OBL-0005','insurance'],['REG-EU-OBL-0005','healthcare'],
  ['REG-EU-OBL-0005','technology'],['REG-EU-OBL-0006','banking'],['REG-EU-OBL-0006','healthcare'],
  ['REG-US-FED-OBL-0003','healthcare'],['REG-US-FED-OBL-0004','healthcare'],
  ['REG-US-FED-OBL-0002','employment'],['REG-US-IL-OBL-0001','employment'],
  ['REG-US-NY-OBL-0001','employment'],['REG-US-TX-OBL-0002','government'],
  ['REG-US-CA-OBL-0001','technology'],['REG-US-CA-OBL-0002','technology'],
  ['REG-US-CA-OBL-0003','technology'],['REG-CN-OBL-0002','technology'],
  ['REG-KR-OBL-0002','healthcare'],['REG-KR-OBL-0002','finance'],
];

// ---- Watchlist -----------------------------------------------------------
export const WATCHLIST = [
  ['WATCH-0001','US-FED-GEN','Federal preemption litigation over state AI laws','Litigation / policy','AI Litigation Task Force challenges; Commerce state-law evaluation','2027-03-11','https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/','SRC-0014'],
  ['WATCH-0002','EU','Digital Omnibus on AI — implementing acts and guidance','Implementation','Commission guidelines and standards for high-risk and GPAI','2027-08-02','https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113','SRC-0002'],
  ['WATCH-0003','CO','Colorado ADMT and chatbot rules','Rulemaking','AG rules 4 CCR 904-6 comment period and hearing','2026-10-26','https://leg.colorado.gov/bills/sb26-189','SRC-0003'],
  ['WATCH-0004','BR','Brazil AI Bill PL 2338/2023','Legislation','Chamber of Deputies special committee vote','2027-06-30','https://www.gov.br/anpd/','SRC-0023'],
  ['WATCH-0005','CA-FED','Canada federal AI legislation','Legislation','Possible targeted AI/privacy bills following AI for All','2027-06-30','https://www.priv.gc.ca/','SRC-0024'],
  ['WATCH-0006','US-FED-GEN','FTC AI policy statement on accuracy suppression','Policy','Final policy statement following July 2026 proposal','2027-01-15','https://www.ftc.gov/','SRC-0015'],
  ['WATCH-0007','US-FED-GEN','Federal "Super Intelligence" definition','Policy','Proposed legislative language and statutory review','2027-01-28','https://www.whitehouse.gov/presidential-actions/','SRC-0033'],
  ['WATCH-0008','IL','Illinois AI notice rules','Rulemaking','Illinois Department of Human Rights notice rules','2027-01-01','https://www.ilga.gov/','SRC-0011'],
];

// ---- Change log ----------------------------------------------------------
export const CHANGE_LOG = [
  ['CHG-0001','REG-US-CO-LAW-0001','2026-05-14','Instrument added','SB 26-189 signed; replaces SB 24-205 effective 1 Jan 2027.','SRC-0003'],
  ['CHG-0002','REG-US-CO-LAW-0003','2026-05-14','Status changed','SB 24-205 recorded as repealed and replaced; retained for history.','SRC-0003'],
  ['CHG-0003','REG-EU-LAW-0001','2026-07-27','Dates amended','Consolidated text reflects Digital Omnibus; high-risk dates moved to 2 Dec 2027 / 2 Aug 2028.','SRC-0002'],
  ['CHG-0004','REG-US-TX-LAW-0001','2026-01-01','Status changed','TRAIGA became operative.','SRC-0007'],
  ['CHG-0005','REG-US-CA-LAW-0001','2026-01-01','Status changed','SB 53 operative.','SRC-0008'],
];

// ---- Demo profiles -------------------------------------------------------
export const DEMO_PROFILES = [
  ['DEMO-P1','Northwind Health Assistant (DEMO)','Fictional U.S. digital-health company deploying a patient-facing GenAI triage assistant','healthcare','US; EU (Ireland)','covered entity; deployer; provider','chatbot; PHI processing; high-risk (EU)'],
  ['DEMO-P2','Meridian Talent Screener (DEMO)','Fictional staffing platform using an automated employment decision tool','employment','US (NYC, IL, CO)','employer; employment agency','AEDT; hiring'],
  ['DEMO-P3','Aurora Frontier Labs (DEMO)','Fictional frontier model developer above the 10^26 FLOPs threshold','technology','US (CA); EU','large frontier developer; GPAI provider','foundation models; synthetic media'],
];

export const DEMO_APPLICABILITY = [
  ['DEMO-APP-0001','DEMO-P1','REG-US-FED-LAW-0003','Applies','Processes PHI in a patient-facing assistant','high'],
  ['DEMO-APP-0002','DEMO-P1','REG-US-FED-LAW-0004','Potentially applies','Triage output may meet device software criteria','medium'],
  ['DEMO-APP-0003','DEMO-P1','REG-EU-LAW-0001','Potentially applies','EU deployment; high-risk classification to confirm','high'],
  ['DEMO-APP-0004','DEMO-P1','REG-US-CO-LAW-0001','Unknown','Colorado consumer footprint not established','medium'],
  ['DEMO-APP-0005','DEMO-P2','REG-US-NY-LAW-0001','Applies','AEDT used for NYC candidates','high'],
  ['DEMO-APP-0006','DEMO-P2','REG-US-IL-LAW-0001','Applies','Illinois employees; AI in hiring','high'],
  ['DEMO-APP-0007','DEMO-P2','REG-US-CO-LAW-0001','Potentially applies','Colorado deployer duties from 2027','medium'],
  ['DEMO-APP-0008','DEMO-P3','REG-US-CA-LAW-0001','Applies','Large frontier developer in California','high'],
  ['DEMO-APP-0009','DEMO-P3','REG-US-IL-LAW-0002','Potentially applies','Illinois frontier duties from 2027','medium'],
  ['DEMO-APP-0010','DEMO-P3','REG-EU-LAW-0001','Applies','GPAI provider placing models on EU market','high'],
];

export const DEMO_ACTIONS = [
  ['DEMO-ACT-0001','DEMO-P1','Complete HIPAA risk analysis for the assistant','Security','Privacy Officer','2027-01-31','Open','Risk analysis; BAA review'],
  ['DEMO-ACT-0002','DEMO-P1','Confirm EU high-risk classification and Art. 50 disclosures','Classification','AI Governance Lead','2027-03-31','Open','Classification memo; disclosure UX'],
  ['DEMO-ACT-0003','DEMO-P2','Refresh NYC bias audit and publish summary','Bias audit','People Analytics','2027-01-15','Open','Bias audit report'],
  ['DEMO-ACT-0004','DEMO-P2','Issue Illinois AI employee notice','Notice','HR Operations','2026-12-31','In progress','Notice records'],
  ['DEMO-ACT-0005','DEMO-P3','Publish frontier AI framework and transparency report','Transparency','Safety Lead','2027-01-01','Open','Published framework'],
  ['DEMO-ACT-0006','DEMO-P3','Map GPAI documentation to EU Art. 53','Documentation','Model Governance','2027-02-28','Open','Model documentation'],
];
