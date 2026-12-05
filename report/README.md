# COBRA-WATCH Major Project Report (`RAITreport` LaTeX Template)

Drafted strictly in the official **Ramrao Adik Institute of Technology (D. Y. Patil Deemed to be University)** CE BE Major Project LaTeX template (`RAITreport.cls`). All numbers come directly from verified repository outputs (`data/censys/2026-11-26/snapshot.json`, `eval/results/`, `docs/SPEED_BENCHMARK.md`, `paper/results.md`, and verified test suites).

## How to Compile in Overleaf
1. Zip the entire `report/` folder (containing `report.tex`, `prelude.tex`, `chap1.tex`..`chap5.tex`, `san.bib`, `RAITreport.cls`, `rait-dypu-logo.png`, and `figures/*.pdf`) or upload all files preserving `figures/`.
2. Set **Compiler** to **pdfLaTeX** and **Main document** to `report.tex`.
3. Click **Recompile** (`pdflatex -> bibtex -> pdflatex -> pdflatex`).

## Remaining `[TODO]` Items Before Review 2 Freeze
- [ ] **Front matter (`report/prelude.tex` & `report/report.tex`):** Names and roll numbers of all 4 members (`Aditya Ghadi 23CE1216`, `Aditya More 23CE1125`, `Akhade Kavtik 23CE1226`, `Ankita Devi 23CE1157`), registered title (`Geospatial Camera Exposure Intelligence Platform (COBRA-WATCH)`), and guide (`Miss Vishakha Gaikwad`) are filled in; still confirm **`Supervisor` vs `Project Mentor` label**, fill the literal **`[TODO: Name of Division Co-ordinator]`** placeholder (`prelude.tex:21` & `report.tex:85`), and add separate PRNs/USNs only if RAIT requires them alongside roll numbers.
- [ ] **UI Screenshots (`report/chap4.tex` + `report/figures/`):** Capture screenshots of the frozen `/`, `/research`, `/lab`, `/console`, and `/ethics` UI and embed them in Chapter 4.
- [ ] **Manual Testing Matrix (`report/chap4.tex`):** Add More's manual two-laptop test checklist on the frozen UI build.
- [ ] **Appendices A/B & Overleaf Recompile (`report/report.tex`):** Attach signed Weekly Progress Report pages and approved Plagiarism Report PDF (Appendix C repo URL fixed), then recompile `report/report.tex` in Overleaf so `report/draft_report.pdf` includes the synced Review 2 + MEVA sections.
- [x] **References & MEVA Evaluation (`report/san.bib`, `chap4.tex`, `chap5.tex`):** All `14` `VERIFY` bibliography entries verified on 2026-12-04, and MEVA `48`-clip / `24`-camera (`Tests A/B/D/E`) + Avenue `Test D` adaptive results/limitations synced cleanly while keeping `v2` frozen (`023c5c4`).
