# TODO and open decisions

Tick items with the date; add new ones at the bottom of their section. Mirror important changes in `LOG.md`.

## Decisions waiting for the user
- [ ] Q1 direction: which upgrades from `Q1.md` s3 to commit to (recommended package: U1 + U2 + U3 + U4).
- [ ] Target journal after the upgrade (TIFS vs TDSC vs Computers & Security vs IoT-J), see `Q1.md` s6.
- [ ] Whether to buy/borrow a few IP cameras for a controlled field testbed (U3b) and an account for Censys research access.
- [ ] Tier 2 mismatch weight 0.5: keep, or soften to 0.4 (tapers to medium instead of low)?

## Paper hygiene (small, do soon)
- [x] 2026-10-10 all figure PDFs final (fig 09 recompiled)
- [x] 2026-12-04 Added missing prior art (`ENF` Sensors 2019, `SurFi` WiSec 2019, `PRNU` Expert Syst. Appl. 2026, `US 8,806,632`, `MATE` ACM CCS 2025, `UHCTD` AVSS 2019, `arXiv:2505.03832`) to Related Work & narrowed novelty claim (`C13`) in `paper/main.tex` (`tab:related`).
- [x] 2026-12-04 Verified all `15` `VERIFY`-marked entries in `paper/references.bib` against primary bibliographic records (fixed mismatched authors/titles/DOIs/pages; `report/san.bib` remains separate for Review 2).
- [ ] Fill in authors/affiliations in `main.tex`.
- [ ] Compile all 10 figures and `main.tex` in Overleaf; fix layout issues; tell the agent about compile errors.
- [x] 2026-11-27 Re-run full pytest suite: `backend/tests/` (`373 passed, 1 skipped`) and `video_pipeline/tests/` (`52 passed` after `conftest.py` path fix); single-source test totals (`439 pytest` / `81 Vitest across 11 suites` / `265 golden vectors`) synced in `frontend/src/lib/content/facts.manual.ts`.
      2026-11-28: frontend totals are now `76` Vitest tests across `10` suites after duplicate test files were removed (see LOG).
- [~] **2026-12-05** Slow/non-frontend verifications: Kali Test D on Avenue (`adaptive_sweep_v2`), Windows full pytest (`439 passed, 1 skipped`), and held-out **MEVA** runs (`48` clips / `24` unique cameras: Test B `meva_clean_v2`, Test E `eval/calibration/meva`, Test A `meva_24cam_{v1,v2}`, Test D 180 s `meva_adaptive_v2`) are DONE (`v2` kept frozen at `023c5c4`). Pending: future `v3` static-CCTV freeze calibration (`mad < 0.25` -> `843.6/h` FAs on MEVA), report PDF/Overleaf recompile, UI/UX redesign + `npm run build` / E2E / `docker compose up`, and physical LAN hardware testbed.
- [x] 2026-11-28 `main.tex` speed sentence and conclusion now quote the real-frame `v2` benchmark (242.7 FPS at 320 px, 59.9 FPS at 640 px) instead of the synthetic 281.9/606.8 FPS figures.
- [x] 2026-11-28 WA F1 printed as 0.753 in `main.tex` Table (tab:main), `CLAIMS.md` C2 and the spec; the stored value is 0.75248, so it is now 0.752 everywhere.
- [ ] Rebuild the report PDF and the Overleaf zip: `report/*.tex` changed on 2026-11-28 (frontend test counts) and no LaTeX install was available.

## Technical debt found in audit
- [x] 2026-11-27 Tier 2 freeze rule missed loops of real footage (C14): fixed with un-smoothed `INTER_NEAREST` ring-buffer + prefix-sum motion check, anchored blur baselines, $8{\times}8$ `partial_cover`, edge/layout `moved`, and static freeze guard (`v2` frozen at `023c5c4`).
- [ ] Tier 1 benchmark has 13 distinct cases (C8): replace with real or properly randomised cases.
- [ ] Evaluation corpus labels are partly tautological: replace with externally grounded labels (see `DATASETS.md`).
- [x] 2026-11-28 `eval/eval_report.md` now opens with a "Superseded" banner pointing to `paper/results.md` and `eval/results/`.
      `RESEARCH_NOVELTY.md`, `PAPER_DRAFT.md` and `PROJECT_SUMMARY_AND_FUTURE_SCOPE.md` are not in this repository, so nothing to mark.
- [ ] Figures 8-10 numbers are typed by hand; generate them from `results.json` if the figures change often (real-footage SVG/PDF figures in `docs/figures/` are generated directly from `eval/results/` via `eval/make_figures.py`).

## Q1 work (see Q1.md)
- [x] **2026-12-05** U1 Test E conformal calibration run on `48` clean MEVA clips (`eval/scores/meva` -> `eval/calibration/meva/`, `105` calib / `73` test `60 s` windows): exposed domain-shift collapse (`calibrated <= -0.0000`, `75.34%` test windows alarmed at `0.50`/`0.85`). Needs future `v3` noise-floor-aware freeze gate before non-trivial conformal threshold selection on compressed CCTV.
- [x] **2026-12-05** U2/U4 Test D adaptive suite executed on Avenue (`eval/results/adaptive_sweep_v2/`) and long `180 s` 5-min MEVA streams (`eval/results/meva_adaptive_v2/`, `n=24`): proved `slow_blur_300s` (`24/24`) & `slow_blur_600s` (`22/24`, `4/4` on 0-FA cams), confirmed `0/24` on `loop_noisy_10s` / `freeze_jitter`, and isolated `0-FA` (`0/4`) vs `noisy-FA` (`~alarm(clean)` phase-shift) effects on `partial_cover_{2..20}pct` & `loop_{45,60}s`.
- [~] U3 Real data: (a) longitudinal Censys (single-day `104,218`-host aggregate saved), (b) MEVA `48`-clip / `24`-camera multi-site evaluation DONE; controlled physical camera testbed (`testbed/`) pending hardware
- [x] **2026-12-05** U4 Adaptive-adversary analysis: Test D executed on Avenue + 180 s MEVA and written up in `paper/main.tex` (`tab:adaptive`, `tab:meva`, Discussion)
- [ ] U5 Decision-theoretic dispatch evaluation (optional)
- [ ] Future `v3` freeze calibration: adapt `_FREEZE_PIXEL_MAD_MAX` / GOP-keyframe hysteresis & sustain window for static compressed CCTV (`mad 0.015–0.141 < 0.25`, `0` duplicate frames caused `843.6/h` MEVA tripped FAs) without breaking frozen `v2` reproducibility

## Run next (updated 2026-12-05; see `testing_rp.md`)
- [x] **2026-12-05** Test A + Test B on held-out multi-camera **MEVA** (`48` clips / `24` cameras, `3.56 h` clean -> `eval/results/meva_clean_v2/`, `meva_24cam_{v1,v2}/`, `docs/comparisons/meva_24cam/`)
- [x] **2026-12-05** Test D: `eval/robustness_sweep.py --variants adaptive --max-seconds 180` run on Avenue (`adaptive_sweep_v2/`) AND `24` 5-min MEVA clips (`meva_adaptive_v2/`)
- [x] **2026-12-05** Test E: `eval/calibrate_thresholds.py` run on `48` MEVA clean scores -> `eval/calibration/meva/`
- [ ] Additional optional public datasets from `testing_rp.md` (UCF-Crime normal / ShanghaiTech / CDnet-PTZ / VIFFD if accessible) + Tests F/G physical owned-camera testbed (`testbed/README.md`)
- [x] **2026-12-04** Re-run full pytest suite (`439 passed, 1 skipped`); deferred `npm run build` / `e2e` / `docker compose up` until frontend UI/UX redesign
- [ ] Add permanent tests for `/api/scenarios`, the configurable `CENSYS_DIR`/`RESULTS_JSON_PATH`, and the new `/api/eval/live` fields

## Ethics guard (found 2026-10-10)
- [x] 2026-11-26 Permanently removed `backend/services/heartbeat_service.py`, `/api/heartbeat/*`, and `test_heartbeat_service.py` (strictly zero outbound packets to third-party cameras).
- [ ] Send the Censys application answers (`CENSYS_APPLICATION.md`) after filling the mentor details.

## Frontend follow-ups (2026-10-12)
- [ ] Decide what to do with the dev DB ledger (`audit_ledger` has 32 chain starts; verify says tamper at entry 1): clear the table, or make tests use a temp DB.
      2026-11-28: the demo no longer needs the dev DB; `scripts/build_demo_fixture.py` builds `data/public.db` with a valid, empty chain.
- [x] **2026-11-27** Try `docker compose build` on Kali: all 3 services (`video-pipeline`, `backend`, `frontend`) built cleanly (`Built 3/3`) after replacing `libgl1-mesa-glx` with `libgl1` in `video_pipeline/Dockerfile`.
- [ ] Confirm the footer credit ("Built by Gokul Annamalai and team") and add the repo URL via `NEXT_PUBLIC_REPO_URL`.
- [ ] `/research` page: add the before/after trust-score table from `paper/results.md` (numbers not in the spec).
- [x] 2026-11-28 Satellites layer toggle: no longer in the frontend (nothing to do).

## Frontend follow-ups (2026-10-16)
- [ ] FULL AUDIT of frontend + backend edits: run backend tests (against a DB copy), `npm run lint/test/e2e`, check the Alerts timeline and demo labels after a reload
      2026-11-28: `tsc`, `eslint` and Vitest (`76/76`) pass on Windows; full pytest, `next build` and e2e not run.
- [ ] Tune basemap tones (land vs water contrast), Alerts chart axes and tooltips, remaining visual polish
- [~] Ledger tab shows "Chain broken at entry 1" on the dev DB: the public fixture has a valid chain (2026-11-28); the dev DB itself is unchanged
- [~] Dataset provenance is shown in the inspector, device page and simulated banner; `/api/eval/live` now returns `positive_class` and `convention_note` (2026-11-28), but the console's live-eval tab text has not been reworded yet
- [x] 2026-11-28 `frontend/AGENTS.md` and `frontend/qa` are not in this repository (nothing to decide)


## Frontend rebuild (FRONTEND_SPEC.md section 22)
- [x] 2026-10-14 Phase 1: scaffold, API contracts, facts sync, basemap config (basemap file NOT built)
- [x] 2026-10-14 Phase 2: tokens, primitives, HoodGauge, TierTag, SourceNote, contrast table re-verified
- [x] 2026-11-28 Built `public/tiles/india.pmtiles` (263,175,029 bytes, maxzoom 11, git-ignored); `basemap.json` says available; see `frontend/BASEMAP.md`
- [x] Phase 3 onward (nav/footer, landing sections, 3D hood, gate explorer, console): implemented (confirmed in the 2026-11-28 audit); on 2026-11-28 the WebGL hood (`HeroStage`) and the feed field (`FeedLayer`) were wired back into the landing page and unused section components were removed. Browser render not checked.
- [~] Backend touchpoints: B1 server-side IP masking (`mask_ip_for_public`, and `raw_data` sanitised in `build_public_db.py` 2026-11-28), B3 operation ids = function names + 12 tags (2026-11-28), B4 WS/SSE docs in `docs/API_STREAMS.md` (2026-11-28; response models still not added), B5 `GET /api/scenarios` (2026-11-28), B6 public demo fixture (2026-11-28; tests still share code paths with the dev DB), B7 `geo_precision` (in `routes/devices.py`), B8 `/api/results` (exists), B9 `LICENSE` MIT (2026-11-28). B2 heartbeat permanently removed 2026-11-26.
- [ ] Decide: keep the dev-only `/design-system` route (not in spec section 4)? It is still at `src/app/(site)/design-system`.
- [x] 2026-11-28 Spec 3.2 / 7.6: WA F1 changed from 0.753 to 0.752
