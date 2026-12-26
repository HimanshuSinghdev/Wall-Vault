# Stillframe design program

**Rule: design and theme only. New features only when explicitly asked for.**

Goal: make the theme and design better so visitors stay and browse longer. One small change at a time, each one saved in git so we can go back.

## How we work
1. **Pick one idea** from the backlog (or a new one).
2. **Try it on a branch**: `git switch -c design/<short-name>`. Pushing a branch gives a free Vercel preview link, so we can look at it without touching the live site.
3. **Check it** on a phone and a desktop. Keep it only if it is clearly better.
4. **Merge to main** (this publishes it), then mark it as a restore point: on GitHub go to Releases, Draft a new release, create the tag `design-v<N>` on main and publish.
5. **Write one line** in the log below: what changed and what we learned.

## Going back
- Undo one change safely (keeps history): `git revert <commit>` then push.
- Look at an old version: `git switch --detach design-v1` (come back with `git switch main`).
- Fastest emergency undo: Vercel dashboard, Deployments, pick an older one, Promote.
- We never rewrite pushed history (no force-push).

## Log
| Version | What changed | What we learned |
|---|---|---|
| design-v0 (commit 85ed60b) | Baseline before the design program: 4kwallpapers-style layout, wallpaper page, admin tools, background music | Starting point |
| Rounds 1-7 | Type scale, cards, header and tabs, wallpaper page, category menu, browse-by-screen tiles (whole picture shown) | Show the whole wallpaper, keep things centred and scrollable on phones |
| Round 9 | Centred footer (link row, divider, copyright, back-to-top) | A centred footer feels like a website, a left column felt like a wiki page |
| Round 10 | Admin sign-in and music dialog redesign | Dialogs must fit their content on phones |
| Round 11 | Colours: midnight-ink dark theme and warm paper light theme | Accent colour direction still open (less lime, softer green, other) |
| Feature: tone versions | One wallpaper, several tones: swipe or tap colour dots, admin can upload or add tones | Swipe changes tone first, then moves to the next wallpaper |
| Feature: rotate | Turn the preview 90 degrees and download it rotated | Controls live below the picture so nothing covers the wallpaper |
| Speed upgrade | No splash, saved list shows first, faster swiping with preloading and a crossfade, lazy More like this | Swiping should never look like a reload |
| Feature: try on your screen | Lock, Home (bottom dock only) and Desktop previews, drag to choose the crop, rotate | Use own-drawn icons, a website cannot see the real ones |
| Layout polish | One control scale: round icon buttons 44, pills 40, buttons 44, main actions 50 | Mixed sizes looked messy even without overlaps |
| Polish pass | Blurred previews, picture cache, fewer database reads, link previews (/w/id), download progress, reduced motion | Visitors read the list once instead of a live feed |

## Backlog (design and theme only)
- Typography: clearer sizes, weights and spacing rhythm across all pages
- Colour: refine the dark palette, contrast and the green accent; polish the light theme
- Cards: hover and press feel, corner radius, shadows, badge styling
- Loading: skeleton cards and smoother image fade-in
- Motion: smoother page, card and dialog transitions; consistent easing
- Wallpaper page: spacing, button hierarchy, image presentation
- Header and tabs: alignment, sizes and small visual details
- Empty, error and loading states styled to match the theme
- Icons: one consistent style and size
- Mobile: touch target sizes, spacing and thumb reach
- Opening splash screen polish
