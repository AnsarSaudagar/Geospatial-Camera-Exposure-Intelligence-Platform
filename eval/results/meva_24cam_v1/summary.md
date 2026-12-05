# Tier 2 on real footage: 24 videos, detector liveness_detector_v1:FrameLivenessTracker

- Dataset: MEVA (24-camera held-out, v1 baseline)
- Date: 2026-12-04 18:48:24 UTC
- Clips: 24 evaluated, 0 dropped (< 12s)
- Command: `python3 eval/tier2_real_footage.py --data 'C:\Users\goldi\datasets\meva\clips_24cam' --dataset 'MEVA (24-camera held-out, v1 baseline)' --detector liveness_detector_v1:FrameLivenessTracker --width 320 --min-seconds 12 --max-seconds 90 --out eval/results/meva_24cam_v1`

## Alarm level: degraded

| Run | Detected | Median delay (s) |
|---|---|---|
| freeze | 21/24 | 2.8 |
| loop | 14/24 | 17.0 |
| blur | 18/24 | 1.0 |
| slow_blur | 18/24 | 8.8 |
| cover | 11/24 | 0.0 |
| partial_cover | 20/24 | 8.2 |
| moved | 17/24 | 2.8 |
| downscale | 18/24 | 1.0 |

Clean footage: 144 false alarms over 0.53 h (270.0 per hour), 24/24 videos with at least one.

## Alarm level: tripped

| Run | Detected | Median delay (s) |
|---|---|---|
| freeze | 21/24 | 2.8 |
| loop | 14/24 | 17.0 |
| blur | 18/24 | 1.0 |
| slow_blur | 14/24 | 20.1 |
| cover | 8/24 | 0.0 |
| partial_cover | 20/24 | 8.2 |
| moved | 15/24 | 18.8 |
| downscale | 16/24 | 0.8 |

Clean footage: 144 false alarms over 0.53 h (270.0 per hour), 24/24 videos with at least one.
