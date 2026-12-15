# Validation Report — Workstream 02

**Research cutoff:** 2026-12-14
**Release classification:** **Qualified partial — usable with limitations**
**Reviewer:** Engineer (single-agent pass; independence limitation disclosed)

## 1. Release decision

The package is released as **Qualified partial**. The priority instrument set is verified at provision level against official sources. Coverage records exist for every required jurisdiction, but most are discovery-only (`Partial research`) or explicitly `Not started`. This is intentional: the register shows gaps rather than hiding them.

Counts at release:

| Layer | Required | Verified found | Partial | Not started |
|---|---|---|---|---|
| U.S. state/local | 51 | 7 | 44 | 0 |
| U.S. federal/industry | 12 | 3 | 9 | 0 |
| Global | 79 | 11 | 55 | 13 |
| **Total** | **142** | **21** | **108** | **13** |

Instruments: 30. Provision-level obligations: 41. Watch items: 8. Sources: 34.

## 2. Tests

See `06_Requirements_Traceability.csv`. Results: 23 Pass (one limited), 1 Blocked.

- **REG-T24 (Blocked):** formula recalculation could not be verified with a supported spreadsheet engine (LibreOffice/Excel unavailable in the build environment). The workbook uses values and native Excel tables, not complex formulas, so the risk is low, but this is reported as **Blocked**, not passed.
- **REG-T06 (Pass — limited):** official-source review was performed by one agent. Discovery, verification and QA were distinct passes but not independent counsel or regulator review.

## 3. Source fidelity

Every instrument and obligation carries a source ID resolving to an official URL in `sources.csv`. Trackers (NCSL, AI Laws by State) are marked `Secondary` and used only as discovery leads. No tracker row is presented as a verified duty.

Material 2026 changes incorporated:

- **EU AI Act:** consolidated text 27/07/2026; high-risk dates now 2 Dec 2027 (Annex III) and 2 Aug 2028 (Annex I) under the Digital Omnibus.
- **Colorado:** SB 24-205 delayed then repealed and replaced by SB 26-189 (ADMT) and HB 26-1263 (chatbot safety), both effective 1 Jan 2027. SB 24-205 retained as a superseded historical record.
- **Texas:** TRAIGA (HB 149) operative 1 Jan 2026.
- **Federal:** EO 14365 (11 Dec 2025) national policy framework and AI Litigation Task Force.
- **South Korea:** AI Basic Act in force 22 Jan 2026 with at least one-year grace on fines.
- **Canada:** AIDA lapsed Jan 2025; PIPEDA continues.

## 4. Rendering checks

- Astro static build: 9 pages, including `/work/ai-regulatory-intelligence/` and `/workbook/`.
- No download assets in `dist/`: the site serves read-only HTML only (view-only). The `.xlsx`, PDF, manifest and CSVs are private owner artifacts, not published.
- Workbook collapsed to 14 sheets (from ~34) with sector/region/demo/governance views merged into filterable tables; no content removed.
- Navigation: one link added to `Base.astro`, one home-page section, one case-study cross-link.
- No external runtime calls; site remains static.

## 5. Known limitations

1. Coverage breadth: 108 records are partial; 13 are not started (visible gaps).
2. Single-agent review bias; no independent legal review.
3. Non-English instruments not independently translated or verified.
4. Formula recalculation not engine-verified (REG-T24 Blocked).
5. Demo profiles are fictional and labelled; they are not compliance conclusions.

## 6. Rollback

Baseline tag `pre-workstream-02-2026-12-14` at `ba65804`. Publication merges the feature branch to `main`; a single revert restores the pre-publication site. Rollback rehearsal is documented in the plan §7 and will be executed before Stage B if requested.

## 7. Sign-off

- [x] Canonical dataset built and validated for referential integrity.
- [x] Workbook generated (macro-free) and PDF rendered.
- [x] Site pages built and assets resolved.
- [x] Coverage panel computed from data.
- [x] Stage B publication — approved by owner and deployed view-only (no downloads).

## 8. Revision 6 — spreadsheet viewer and data-integrity fix (2026-12-15)

Owner feedback: a recruiter or hiring manager can get lost, and the workbook does not read like a spreadsheet for policy/compliance work.

Changes made:

- **Tabbed spreadsheet viewer.** The public workbook page now mirrors the 14 workbook tabs (`00 Start Here` … `13 Reference`) as read-only sheets with sticky headers, row numbers, search and filters. It is the same data as the `.xlsx`; nothing is downloadable.
- **Guided entry.** The overview page and `00 Start Here` now present two explicit paths: a 60-second review path for recruiters/hiring managers, and a policy-writing path that starts with obligations and evidence.
- **Federal & Sector tab** now merges the 12 coverage views with sector-linked obligations, so the tab carries policy content, not just dispositions.
- **Data-integrity fix.** Three global jurisdiction IDs collided: `G-NL` (Netherlands / Newfoundland and Labrador), `G-SK` (Slovakia / Saskatchewan) and `G-PE` (Peru / Prince Edward Island). Canadian subnational IDs were moved to the `CA-*` namespace (`CA-NL`, `CA-SK`, `CA-PE`), and the Quebec instrument reference was updated to `CA-QC`. Data, snapshot, workbook and PDF were regenerated. Verified: **0 duplicate jurisdiction IDs**.
- Counts are unchanged: 142 coverage records, 21 verified, 108 partial, 13 not started; 30 instruments, 41 obligations, 8 watch items, 34 sources.

Verification:

- REG-T33 (jurisdiction IDs unique): **Pass** — scripted duplicate check returns 0.
- REG-T34 (viewer tabs = 14): **Pass** — built HTML contains 14 tab buttons and 14 tab panels.
- REG-T35 (no public download links/assets): **Pass** — built HTML has 0 anchor `download` attributes and 0 `.xlsx`/`.pdf`/`.zip`/`.csv` links; `dist` contains only the two HTML pages for this workstream.
- REG-T24 (formula recalculation) remains **Blocked** as before; the workbook uses values and native tables, not complex formulas.
