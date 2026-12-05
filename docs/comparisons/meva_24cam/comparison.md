# Tier 2 Comparison: MEVA 24-cam v1 vs. MEVA 24-cam v2

- Before folder: `eval\results\meva_24cam_v1` (`liveness_detector_v1:FrameLivenessTracker`, 24 videos, 0.533 clean h, 24 evaluated, 0 dropped (< 12s))
- After folder: `eval\results\meva_24cam_v2` (`liveness_detector:FrameLivenessTracker`, 24 videos, 0.533 clean h, 24 evaluated, 0 dropped (< 12s))
- Intervals: 95% Wilson binomial CIs for detection rates; exact 95% Garwood Poisson CIs for false alarms/hour.

| Level | Run | Before (rate, 95% CI) | Before delay (s) | After (rate, 95% CI) | After delay (s) |
|---|---|---|---|---|---|
| degraded | freeze | 21/24 (87.5%) [69.0, 95.7]% | 2.83 | 23/24 (95.8%) [79.8, 99.3]% | 3.13 |
| degraded | loop | 14/24 (58.3%) [38.8, 75.5]% | 16.95 | 12/24 (50.0%) [31.4, 68.6]% | 5.42 |
| degraded | blur | 18/24 (75.0%) [55.1, 88.0]% | 1.02 | 23/24 (95.8%) [79.8, 99.3]% | 2.00 |
| degraded | slow_blur | 18/24 (75.0%) [55.1, 88.0]% | 8.80 | 23/24 (95.8%) [79.8, 99.3]% | 4.00 |
| degraded | cover | 11/24 (45.8%) [27.9, 64.9]% | 0.00 | 23/24 (95.8%) [79.8, 99.3]% | 2.00 |
| degraded | partial_cover | 20/24 (83.3%) [64.1, 93.3]% | 8.23 | 23/24 (95.8%) [79.8, 99.3]% | 2.00 |
| degraded | moved | 17/24 (70.8%) [50.8, 85.1]% | 2.83 | 23/24 (95.8%) [79.8, 99.3]% | 2.00 |
| degraded | downscale | 18/24 (75.0%) [55.1, 88.0]% | 1.02 | 23/24 (95.8%) [79.8, 99.3]% | 2.00 |
| degraded | **clean FA/hour** | 270.0/h [227.7, 317.9] (144 over 0.533h, 24 vids) | n/a | 834.4/h [758.6, 915.6] (445 over 0.533h, 24 vids) | n/a |
| tripped | freeze | 21/24 (87.5%) [69.0, 95.7]% | 2.83 | 23/24 (95.8%) [79.8, 99.3]% | 3.13 |
| tripped | loop | 14/24 (58.3%) [38.8, 75.5]% | 16.95 | 13/24 (54.2%) [35.1, 72.1]% | 6.83 |
| tripped | blur | 18/24 (75.0%) [55.1, 88.0]% | 1.02 | 23/24 (95.8%) [79.8, 99.3]% | 2.00 |
| tripped | slow_blur | 14/24 (58.3%) [38.8, 75.5]% | 20.08 | 23/24 (95.8%) [79.8, 99.3]% | 5.97 |
| tripped | cover | 8/24 (33.3%) [18.0, 53.3]% | 0.00 | 23/24 (95.8%) [79.8, 99.3]% | 2.00 |
| tripped | partial_cover | 20/24 (83.3%) [64.1, 93.3]% | 8.23 | 23/24 (95.8%) [79.8, 99.3]% | 2.00 |
| tripped | moved | 15/24 (62.5%) [42.7, 78.8]% | 18.80 | 23/24 (95.8%) [79.8, 99.3]% | 3.13 |
| tripped | downscale | 16/24 (66.7%) [46.7, 82.0]% | 0.78 | 23/24 (95.8%) [79.8, 99.3]% | 2.00 |
| tripped | **clean FA/hour** | 270.0/h [227.7, 317.9] (144 over 0.533h, 24 vids) | n/a | 834.4/h [758.6, 915.6] (445 over 0.533h, 24 vids) | n/a |
