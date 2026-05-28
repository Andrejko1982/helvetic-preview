# Motion Render Pipeline V1

## Purpose

Define the first preview-only motion pipeline for the Vital Work Hero system.

Current phase:

Low-resolution motion validation only.

## Source

Locked still:

`../refined/refined-hero-02-industrial-corporate-lead-1920x1080.png`

## Low-Resolution Preview Strategy

Preview output:

- low-resolution
- short duration
- no audio
- no transitions
- no final upscale

Recommended preview size:

`960x540`

Recommended duration:

`3s → 5s`

Goal:

- validate movement feeling
- protect readability
- test loop potential
- avoid wasting render time

## 3–5 Second Loop Strategy

First previews should use:

- ultra slow push
- subtle diagonal drift
- stable ambient hold

Loop strategy:

- keep movement small enough that loop reset is not disruptive
- avoid object-specific animation
- avoid face movement
- avoid changing lighting direction

## Frame Interpolation Rules

Allowed:

- stable frame cadence
- gentle camera transforms
- basic compression-safe interpolation

Forbidden:

- AI interpolation that distorts faces
- body morphing
- tool warping
- document/text distortion
- aggressive smoothing artifacts

## Motion Consistency Checks

Check each preview for:

- stable headline zone
- stable CTA zone
- no red accent movement behind buttons
- no visible crop problem
- no sudden brightness shift
- no unnatural subject movement

## Preview Export Logic

Preview files:

- `motion-preview-01-diagonal-push.mp4`
- `motion-preview-02-subtle-parallax.mp4`
- `motion-preview-03-ambient-hold.mp4`

Properties:

- no audio
- low resolution
- preview quality only
- not final deliverables

## Future Upscale Preparation

Do not upscale this batch.

Before future upscale:

- select one motion direction
- create a higher-quality source motion pass
- generate WebM and MP4 variants
- create mobile poster fallback
- test overlay text on real layout
