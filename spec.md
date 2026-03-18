# Parckfarm VZW

## Current State
Multilingual (NL/FR/EN) one-pager for Parckfarm VZW with Nature-Tech design. Site has navbar, hero, urgency, approach, testimonials, progress bar, impact units, certificates, and admin dashboard.

## Requested Changes (Diff)

### Add
- English certificate overlay text (new translation key)
- Location suffixes to testimonial author names

### Modify
- Navbar: text color from white to dark/black for readability
- CertificateSection: overlay text to use translated content (NL/FR/EN)
- Certificate badge: "3 klassen" → children count (e.g. "10 kinderen")
- UrgencySection: stat value "20+" → "11"
- VoortgangSection: update labels to reflect total budget €50.000, €25.000 found, €25.000 remaining target for visitors
- TestimonialsSection: add locations to author names (Molenbeek, Laken, Laken, Brussel)
- LanguageContext: add certificate overlay translation keys for NL/FR/EN; fix FR "80/eu per kind" → "80 € par enfant"; update voortgang translation strings

### Remove
- Nothing removed

## Implementation Plan
1. Update LanguageContext.tsx: add cert overlay keys (NL/FR/EN), fix FR price text, update voortgang labels
2. Update Navbar.tsx: change text colors to dark
3. Update CertificateSection.tsx: use t() for overlay text, fix children count
4. Update TestimonialsSection.tsx: add locations to author names
5. Update UrgencySection.tsx: change stat value from "20+" to "11"
6. Update VoortgangSection.tsx: update labels to show €50.000 total, €25.000 raised, €25.000 remaining
