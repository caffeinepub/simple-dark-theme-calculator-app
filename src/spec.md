# Specification

## Summary
**Goal:** Make the “Join our team” WhatsApp-style CTA (`JoinTeamCTA`) reliably render on initial load in the platform Live view, matching local preview, and provide a visible fallback if it fails.

**Planned changes:**
- Fix frontend Live deployment/UI behavior so `JoinTeamCTA` renders immediately above the calculator on initial load (no user interaction required), and remains visible after refresh on desktop and mobile.
- Add a simple user-visible fallback indicator (English) that appears if `JoinTeamCTA` throws during render, so Live deployment issues are detectable.

**User-visible outcome:** When users open the app via the platform Live view, they immediately see the “Join our team” CTA above the calculator on all screen sizes; if the CTA fails to load, a clear English message is shown instead of it silently disappearing.
