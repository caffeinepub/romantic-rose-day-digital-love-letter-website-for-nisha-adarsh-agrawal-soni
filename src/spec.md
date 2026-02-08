# Specification

## Summary
**Goal:** Add a new, single-page Promise Day romantic experience (dedicated to NISHA ADARSH AGRAWAL SONI) inside the existing React app while keeping the current Rose Day experience accessible and visually unchanged.

**Planned changes:**
- Add a separate Promise Day experience with its own navigation/route/entry that does not break existing Rose Day anchor navigation.
- Implement a Promise Day design system (soft ivory, blush pink, pastel red, gold) with minimal elegant styling, gentle floating lights, subtle heart glow, calm animations, responsive layout, and reduced-motion support.
- Build Promise Day sections: Hero (exact title/subtitle) with slow-glowing heart or infinity visual, “From My Heart” message, “Promise Cards” with hover/tap reveal, “My Heart’s Promises” interactive quiz with the specified choices and exact completion line + gentle celebration, “Trust & Forever” with lock & key/joined hands/infinity visuals, “Looking Ahead” with the exact line, and a footer with the exact sign-off text.
- Add optional Promise Day background music with autoplay-muted behavior plus play/pause and mute/unmute controls (English-only prompts).
- Set Promise Day-specific HTML title/description when viewing Promise Day, while keeping Rose Day metadata available for the Rose Day experience.
- Reference Promise Day images as static assets under `frontend/public/assets/generated` (no backend routing).

**User-visible outcome:** Visitors can choose between the unchanged Rose Day page and a new Promise Day page featuring a calm, romantic single-page experience with interactive promise cards, a short quiz, optional background music controls, and Promise Day-appropriate styling and metadata.
