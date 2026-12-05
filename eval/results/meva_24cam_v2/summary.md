# Tier 2 on real footage: 24 videos, detector liveness_detector:FrameLivenessTracker

- Dataset: MEVA (24-camera held-out, v2)
- Date: 2026-12-04 18:34:47 UTC
- Clips: 24 evaluated, 0 dropped (< 12s)
- Command: `python3 eval/tier2_real_footage.py --data 'C:\Users\goldi\datasets\meva\clips_24cam' --dataset 'MEVA (24-camera held-out, v2)' --detector liveness_detector:FrameLivenessTracker --width 320 --min-seconds 12 --max-seconds 90 --out eval/results/meva_24cam_v2`

## Alarm level: degraded

| Run | Detected | Median delay (s) |
|---|---|---|
| freeze | 23/24 | 3.1 |
| loop | 12/24 | 5.4 |
| blur | 23/24 | 2.0 |
| slow_blur | 23/24 | 4.0 |
| cover | 23/24 | 2.0 |
| partial_cover | 23/24 | 2.0 |
| moved | 23/24 | 2.0 |
| downscale | 23/24 | 2.0 |

Clean footage: 445 false alarms over 0.53 h (834.4 per hour), 20/24 videos with at least one.

## Alarm level: tripped

| Run | Detected | Median delay (s) |
|---|---|---|
| freeze | 23/24 | 3.1 |
| loop | 13/24 | 6.8 |
| blur | 23/24 | 2.0 |
| slow_blur | 23/24 | 6.0 |
| cover | 23/24 | 2.0 |
| partial_cover | 23/24 | 2.0 |
| moved | 23/24 | 3.1 |
| downscale | 23/24 | 2.0 |

Clean footage: 445 false alarms over 0.53 h (834.4 per hour), 20/24 videos with at least one.
