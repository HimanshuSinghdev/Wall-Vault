# Stillframe design program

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

## Backlog
- Endless scrolling instead of page numbers
- "More like this" strip at the end of the wallpaper page
- Favourites (heart) saved on the device, with a Favourites tab
- Skeleton loading cards and smoother image fade-in
- Browse by colour
- Wallpaper of the day as a large hero
- Page and card transitions that feel smoother
- Light theme polish
- Speed: faster first load on phones
