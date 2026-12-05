# Tier 2 robustness sweep (unseen variants): 24 videos, detector liveness_detector:FrameLivenessTracker

- Dataset: MEVA (24-camera 5-min, adaptive suite)
- Date: 2026-12-05 03:58:11 UTC
- Clips: 24 evaluated, 0 dropped (< 12s)
- Command: `python3 eval/robustness_sweep.py --data 'C:\Users\goldi\datasets\meva\clips_24cam' --dataset 'MEVA (24-camera 5-min, adaptive suite)' --detector liveness_detector:FrameLivenessTracker --variants adaptive --width 320 --min-seconds 12 --max-seconds 180 --out eval/results/meva_adaptive_v2`

## Alarm level: degraded

| Run | Detected | Median delay (s) |
|---|---|---|
| partial_cover_2pct | 16/24 | 31.8 |
| partial_cover_5pct | 16/24 | 39.9 |
| partial_cover_12pct | 17/24 | 18.8 |
| partial_cover_20pct | 17/24 | 8.0 |
| loop_45s | 19/24 | 21.8 |
| loop_60s | 17/24 | 16.8 |
| loop_crossfade_10s | 12/24 | 6.8 |
| loop_noisy_10s | 0/24 | n/a |
| slow_blur_300s | 24/24 | 16.3 |
| slow_blur_600s | 24/24 | 32.5 |
| freeze_jitter | 0/24 | n/a |

Clean footage: 965 false alarms over 1.13 h (851.5 per hour), 20/24 videos with at least one.

## Alarm level: tripped

| Run | Detected | Median delay (s) |
|---|---|---|
| partial_cover_2pct | 16/24 | 31.8 |
| partial_cover_5pct | 16/24 | 39.9 |
| partial_cover_12pct | 17/24 | 18.8 |
| partial_cover_20pct | 17/24 | 8.0 |
| loop_45s | 19/24 | 21.8 |
| loop_60s | 17/24 | 16.8 |
| loop_crossfade_10s | 12/24 | 6.8 |
| loop_noisy_10s | 0/24 | n/a |
| slow_blur_300s | 24/24 | 29.0 |
| slow_blur_600s | 22/24 | 56.4 |
| freeze_jitter | 0/24 | n/a |

Clean footage: 965 false alarms over 1.13 h (851.5 per hour), 20/24 videos with at least one.
