# GPU Render Plan

## Purpose

Define the render and export plan for the Vital Work Hero cinematic production system.

This document covers production order, preview strategy, final export and web optimization.

No frontend implementation starts in this phase.

## Render Order

1. Brand reference preparation
2. Static key visual generation
3. Low-resolution motion test
4. Overlay readability test
5. Short preview render
6. Loop test
7. Final high-quality render
8. Web compression exports
9. Poster image export
10. Mobile fallback review

## Low Resolution Test Strategy

Purpose:

- validate composition before spending render time
- check worker realism
- check brand tone
- check diagonal motion
- check text-safe areas

Recommended test settings:

- low resolution preview
- short duration
- no final upscale
- no heavy denoise
- fast iteration

Review criteria:

- does it clearly feel like recruitment?
- does it feel premium and Swiss?
- are workers realistic?
- is the visual too futuristic?
- is there enough dark space for text?
- does the red accent feel like Vital Work, not neon?

## Preview Render Strategy

Create preview renders before final export.

Preview outputs:

- 3 to 5 second motion preview
- desktop crop preview
- mobile crop preview
- poster frame preview

Overlay test:

- place headline over preview
- place both CTA buttons
- place trust row
- test white text readability
- check red CTA visibility

Do not approve final render if the overlay requires excessive darkening to work.

## Final Export Strategy

Final master:

- high-quality source video
- short loop
- no audio
- stable color
- clean motion
- no visible AI artifacts

Recommended duration:

- 4 to 8 seconds for background loop
- separate intro identity moment can be handled independently if needed

Final web assets:

- `hero-vitalwork-bg.webm`
- `hero-vitalwork-bg.mp4`
- `hero-vitalwork-poster.jpg`
- `hero-vitalwork-poster-mobile.jpg`

## WebM Optimization Notes

WebM is preferred for modern browser delivery.

Optimization goals:

- small file size
- fast start
- clean dark gradients
- acceptable motion quality
- no audio track
- no unnecessary resolution

Practical notes:

- avoid excessive grain because it increases file size
- avoid busy motion behind text
- keep loop short
- compress after confirming overlay readability
- test on mobile bandwidth assumptions

## Fallback MP4 Logic

MP4 is the compatibility fallback.

Use MP4 when:

- browser does not support WebM
- platform compatibility requires it
- stakeholder review needs easy playback

MP4 rules:

- no audio
- compressed for web
- same visual crop as WebM
- same loop duration
- not treated as a second creative version

## Poster Image Logic

Poster image is mandatory.

Use cases:

- first paint before video starts
- mobile fallback
- reduced-motion mode
- slow connection
- SEO and performance-friendly preview

Poster requirements:

- strong Vital Work mood
- recruitment identity clear
- dark text-safe zone
- no awkward mid-motion frame
- no AI artifacts in faces or hands

## Final Approval Checklist

Approve only if:

- Hero clearly communicates personnel and recruitment
- visual feels premium, Swiss and trustworthy
- motion is slow, confident and elegant
- no cyberpunk or AI-startup aesthetic
- headline remains readable
- CTAs remain dominant
- mobile fallback works
- one optimized background video is enough
- file sizes are suitable for a fast website
