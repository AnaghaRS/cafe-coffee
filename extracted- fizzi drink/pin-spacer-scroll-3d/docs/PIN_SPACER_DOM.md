# What is `.pin-spacer`?

When you use **GSAP ScrollTrigger** with **`pin: true`**, ScrollTrigger:

1. Sets the trigger element to `position: fixed` (or similar) for the duration of the scroll range.
2. Inserts a **spacer** element before the pinned element in the DOM. That spacer usually has class **`pin-spacer`** and height equal to the pin duration so the document scroll height stays correct.

You do **not** add `pin-spacer` in JSX—it is **created automatically**. To style or debug, use DevTools and look for the sibling of your pinned section.

## Selectors used in these extracts

| Recipe | Pinned / related |
|--------|------------------|
| SkyDive | Trigger: **`.skydive`** |
| Alternating | Trigger: **`.alternating-text-view`**, end: **`.alternating-text-container`** |

If you change class names, update the `scrollTrigger.trigger` / `endTrigger` strings in the scene files to match.
