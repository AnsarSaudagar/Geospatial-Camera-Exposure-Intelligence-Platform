# Tier 2 threshold calibration (split conformal) on clean footage: MEVA (clean, held-out)

- Date: 2026-12-04 18:00:10 UTC
- Command: `python3 eval/calibrate_thresholds.py --scores eval/scores/meva --alpha 0.01 --window-seconds 60 --dataset MEVA (clean, held-out) --out eval/calibration/meva`
- Window: 60 s, alarm needs 1 s sustained, target alpha = 0.01 per window
- Calibration: 28 clips, 105 windows (1.75 h); test: 20 clips, 73 windows (1.217 h)

- **Calibrated threshold:** alarm when liveness <= -0.0000 (k = 1 of 105).
- **Guarantee (exchangeable clean windows):** P(false alarm in a window) <= 0.0094, i.e. at most 0.566 alarmed windows per hour on average.

| Threshold | Liveness value | Test windows with an alarm |
|---|---|---|
| calibrated | -0.0000 | 0.0000 |
| theta_low (tripped) | 0.50 | 0.7534 |
| theta_high (degraded) | 0.85 | 0.7534 |

Detection at the calibrated threshold is not measured here: re-run eval/tier2_real_footage.py with `--extra-level calibrated=<threshold>` on held-out tampered footage.
