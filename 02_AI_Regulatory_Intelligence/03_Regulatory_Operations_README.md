# Regulatory Operations README — Workstream 02

**Product:** AI Regulatory Intelligence & Compliance Roadmap
**Research cutoff:** 2026-12-14
**Release classification:** Qualified partial — usable with limitations
**Owner:** Engineer (IMA-18)

## 1. What this package is

An editable AI regulatory register plus an executive roadmap. It answers, at provision level: what AI law requires, where, for whom, for which uses, from what date, and what evidence demonstrates compliance.

It is a **research accelerator and illustrative portfolio artifact** — not legal advice, not a certification claim, and not an employer compliance assessment. Demo profiles are fictional.

## 2. Files

| File | Purpose |
|---|---|
| `01_AI_Regulatory_Intelligence_Register.xlsx` | Flagship workbook (14 sheets; macro-free .xlsx) |
| `02_Executive_Regulatory_Roadmap.pdf` | 5–8 page hiring-manager briefing |
| `03_Regulatory_Operations_README.md` | This document |
| `04_Data_Dictionary.csv` | Field definitions and enums |
| `05_Milestone_Handoff.csv` | Phase/milestone status and handoff |
| `06_Requirements_Traceability.csv` | Tests mapped to requirements |
| `07_Validation_Report.md` | QA results, limitations, release decision |
| `08_Release_Manifest.csv` | File sizes and SHA-256 hashes |
| `data/` | Canonical CSVs (source of truth) |
| `qa_evidence/` | Test results and rendering checks |
| `build/` | Reproducible Node build scripts + pinned deps |

## 3. Data model

One authoritative dataset feeds every view. IDs are stable and non-recycled:

- `REG-<JUR>-LAW-nnnn` — instruments
- `REG-<JUR>-OBL-nnnn` — obligations (provision level)
- `REG-COV-nnnn` — coverage records
- `SRC-nnnn`, `WATCH-nnnn`, `CHG-nnnn`, `DEMO-*`

Status, legal force, and operative status are **separate fields**. Temporal status never implies employer applicability. Dates are ISO 8601 with a `datePrecision` field.

## 4. Coverage and completeness

Every required jurisdiction has a coverage record with an explicit disposition:

- `Verified in-scope instruments found`
- `Partial research`
- `Screened — none found within stated scope`
- `Blocked — source inaccessible`
- `Not started`

This release: 142 required records (51 state+DC, 12 federal/sector, 79 global); 21 verified, 108 partial, 13 not started. A jurisdiction is never implied “clear” because nothing was found. The site’s completeness panel is computed from this data at build time.

## 5. Refresh procedure

1. Edit the canonical CSVs in `data/` (or `build/data.mjs` for structured edits).
2. From `build/`: `npm ci && node build.mjs`.
3. The script regenerates the workbook, PDF, manifest and site snapshot. It does not publish any downloads; the public site is view-only.
4. From the repo root: `npm run build` and verify the new routes in `dist/`.
5. Record every material legal change in `change_log.csv` with a stable ID.

## 6. Toolchain (pinned)

- Node 24.22.0, npm 11.19.1
- `exceljs` 4.4.0 (workbook)
- `pdfkit` 0.15.0 (executive PDF)
- Python 3.13 `zipfile` (data bundle)

No macros, no external data calls, no internet-dependent formulas. The published site is static.

## 7. Limitations

- Priority instrument set is verified at provision level; most coverage records are discovery-only.
- Single-agent review: discovery, verification and QA were distinct passes but not independent counsel.
- Translations and non-English instruments were not independently verified.
- Colorado SB 24-205 is retained as a superseded historical record; SB 26-189 is the operative replacement.

## 8. Rollback

Baseline tag: `pre-workstream-02-2026-12-14` at `ba65804`. Publication is a merge to `main`; one `git revert` of the publication commit restores the pre-publication site in ~5–10 minutes. See the plan §7 for the full table.

## 9. Revision 6 — viewer and data fix (2026-12-15)

- The public workbook is now a **tabbed, spreadsheet-style viewer** that mirrors the 14 `.xlsx` tabs, with search and filters. It remains view-only; the `.xlsx`, PDF and CSVs are private owner artifacts.
- Canadian subnational jurisdiction IDs moved to the `CA-*` namespace to remove three collisions with country codes (`CA-NL`, `CA-SK`, `CA-PE`; Quebec is `CA-QC`). The canonical data, snapshot, workbook and PDF were regenerated.
- The `03 Federal & Sector` view merges coverage views with sector-linked obligations, so it carries policy content as well as dispositions.
- Verification: 0 duplicate jurisdiction IDs; 14 viewer tabs; 0 public download links or downloadable assets.
