# Tier 2 clean-footage false alarms: 48 videos, detector liveness_detector:FrameLivenessTracker

- Dataset: MEVA (clean, held-out)
- Date: 2026-12-04 17:59:44 UTC
- Clips: 48 evaluated, 0 dropped (< 12s)
- Mode: clean only (no tamper runs; frames streamed)
- Command: `python3 eval/tier2_real_footage.py --data 'C:\Users\goldi\datasets\meva\clips' --dataset 'MEVA (clean, held-out)' --detector liveness_detector:FrameLivenessTracker --width 320 --min-seconds 12 --max-seconds 0 --clean-only --save-scores eval/scores/meva --out eval/results/meva_clean_v2`

## Alarm level: degraded (liveness threshold 0.85)

Clean footage: 3008 false alarms over 3.56 h (844.2 per hour), 40/48 videos with at least one.

## Alarm level: tripped (liveness threshold 0.5)

Clean footage: 3006 false alarms over 3.56 h (843.6 per hour), 40/48 videos with at least one.
