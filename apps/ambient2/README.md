# Ambient 2

Our own copy of **Ambient config 2.8.15** by cauliflowermossgrape
([github.com/cauliflowermossgrape/idrive7-apps](https://github.com/cauliflowermossgrape/idrive7-apps), `apps/ambient_config`,
MIT, see `LICENSE-upstream-MIT`), taken on Dec 14 2026 so we can change it freely.

What changed from upstream:

- id `ambient2`, title "Ambient 2", loggingId `OAK2`, so it installs next to the original without clashing.
- The two on-screen warnings name "Ambient 2".
- 2.8.16: a setting **Light show and sequences also while driving** (Strobe settings, off by default, only for use
  on private property). With it on, the light show and the sequencer no longer stop when the car moves. Stealth
  (headlights dark) stays blocked while driving.

Notes:

- **Don't run it together with the original Ambient config.** Both write the same ambient lights and lamps through the
  body controller and the head unit's diagnostic link, which takes one request at a time. Uninstall Ambient config
  first.
- It needs the tools **GPU renderer** (`idrive7-renderd`) and **Controller gate** (`mgu-inputgate`). They come from the
  cauliflowermossgrape source in the MGU Store; this repo does not publish them.
- The kit tests `node kit/tools/test_ambient_*.js` point at this app. On Windows, `test_ambient_others.js` can't open
  its Unix socket, and `test_ambient_rgb.js` fails a few timing checks now and then; both happen with upstream's copy
  too.
- The exterior light functions (Strobe tab, light show, sequences, Stealth) are only for private property, exactly
  as upstream says.
