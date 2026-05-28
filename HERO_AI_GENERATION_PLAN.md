# Hero AI Generation Plan

## Purpose

Prepare the AI production workflow for the Vital Work Hero cinematic system.

Current focus:

- visual production planning
- AI prompt preparation
- render workflow
- web export strategy

No frontend coding, package installation or full website build happens in this phase.

## Recommended AI Generation Stack

Recommended stack:

- Image generation: premium still frame concept using the Vital Work logo as brand reference
- Image-to-video: preferred for controlled cinematic movement
- Video enhancement: upscale, temporal stabilization and subtle grain cleanup if needed
- Compression: WebM and MP4 web exports
- Manual review: readability and brand-fit checks before website integration

Possible tools:

- AI image model for key visual frames
- image-to-video model for smooth movement
- video optimizer for WebM / MP4
- design review using static poster frames

The stack should prioritize realism, control and performance over experimental visual effects.

## Workflow Order

1. Prepare logo and brand reference.
2. Generate static keyframes for the Hero atmosphere.
3. Review stills for recruitment clarity and Swiss premium tone.
4. Select one master composition.
5. Generate short image-to-video motion from the selected master frame.
6. Test loop behavior.
7. Export low-resolution previews.
8. Validate overlay readability with headline and CTAs.
9. Produce final WebM and MP4 assets.
10. Create static poster fallback for mobile and reduced-motion states.

## Image-to-Video vs Text-to-Video Decision

Preferred approach:

`image-to-video`

Reason:

- better brand control
- stable composition for overlay text
- lower risk of fake AI artifacts
- easier to keep the recruitment identity clear
- more reliable worker realism
- better mobile poster fallback

Text-to-video can be used only for exploration, not as the primary final approach.

## Generation Strategy: Construction Worker

Visual intent:

- skilled trades and construction reliability
- professional protective clothing
- clean site environment
- human competence

Rules:

- realistic worker proportions
- correct helmet and safety gear
- no heroic action pose
- no dramatic sparks
- no unsafe work scenes
- no fake futuristic tools

Use as part of the background workforce ecosystem, not as the only hero subject.

## Generation Strategy: Electrician

Visual intent:

- technical skill
- precision
- trust
- hands-on expertise

Rules:

- realistic electrical environment
- safe posture
- proper tools
- no visible dangerous wiring
- no glowing sci-fi circuits
- no holographic interface

The electrician can provide technical credibility without making the website feel like a technology startup.

## Generation Strategy: Logistics Worker

Visual intent:

- movement
- reliability
- operational speed
- industrial workforce demand

Rules:

- clean warehouse or loading environment
- realistic high-vis clothing
- controlled motion
- no chaotic warehouse scene
- no overexposed lights
- no aggressive camera movement

Logistics can support diagonal movement through pallets, aisles and workplace flow.

## Generation Strategy: Recruiter Office Scene

Visual intent:

- personal consultation
- professional HR support
- trust and communication

Rules:

- modern Swiss office
- natural conversation
- realistic business clothing
- subtle laptop or documents
- no startup office cliches
- no glass-wall tech-company aesthetic

This scene anchors the Hero in personnel services, not only industrial labor.

## Looping Strategy

Target loop:

- 4 to 8 seconds
- slow motion
- seamless or soft-looped
- no visible hard restart
- no narrative dependency

Loop concept:

- intro logo moment remains separate from the loop
- Hero background settles into calm diagonal movement
- final frame should visually match or softly blend into the opening loop frame

Avoid:

- abrupt cuts
- people entering and disappearing unnaturally
- rapid camera movement
- visible AI morphing

## Video Optimization Strategy

Priorities:

- fast mobile load
- stable first paint
- readable overlay
- small file size
- graceful fallback

Optimization notes:

- create one master video asset
- export compressed WebM for modern browsers
- export MP4 fallback
- generate static poster image
- avoid audio
- keep duration short
- reduce excessive detail behind text
- test at mobile and desktop crops

## Export Logic for Web

Recommended outputs:

- `hero-vitalwork-bg.webm`
- `hero-vitalwork-bg.mp4`
- `hero-vitalwork-poster.jpg`
- `hero-vitalwork-poster-mobile.jpg`

Suggested variants:

- desktop video
- mobile poster
- optional mobile compressed video only if performance remains strong

Do not create many heavy video variants unless there is a measurable performance need.
