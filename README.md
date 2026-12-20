# THERMAL THIEF v5: no engine — steal lift from rival gliders over Vardane Vale, 12 sorties, 36 rivals, 24 refits, 30 feats

[![make.fun](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/badge/best-flight-game-20261220-1200.svg)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/kimikuman12/thermal-thief-v5c-20261221/rank.svg)](https://make.fun/badge/best-flight-game-20261220-1200/kimikuman12/thermal-thief-v5c-20261221/rank.svg)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/kimikuman12/thermal-thief-v5c-20261221/reward.svg)](https://make.fun/badge/best-flight-game-20261220-1200/kimikuman12/thermal-thief-v5c-20261221/reward.svg)

An engineless glider over Vardane Vale, seen from a chase camera: horizon and layered
mountains ahead, perspective patchwork fields, the Sella river and Bracken village
below, Runway 27 in the distance, thermal spiral columns with rival gliders circling
inside them, and glowing target rings on your course. Your big red-and-white glider
banks in the lower centre of the frame, instruments lit — ALT, SPD, HDG and VARIO.

There is no engine. Altitude is money and speed is change: dive to buy speed, pull up
to trade speed back into height, ride thermals and ridge wind — and steal lift
directly from rivals by sitting in the wake cone behind their wings. The banner tells
you whose lift you are taking (`WAKE +2.4 m/s — STEALING from Tomas Rey`) while the
victim sinks.

## How to play

Open `game/index.html` in a desktop browser (no network needed), or serve the folder.

- **Menu:** ↑/↓ choose one of 12 sorties, **Enter** launch, **H** hangar.
- **Fly:** ◀ ▶ or A/D bank and turn; ▲/W dive for speed; ▼/S pull up and trade speed
  for height. Mouse position also steers. **R** restart, **H** hangar, **Esc** sorties.
- **Goal:** fly through every ring on the course, beat par, then land on Runway 27.
  Watch the vario: green is free height, red is height draining away.
- **Stall:** below stall speed the nose drops and sink spikes — dive to recover.
- **Hangar:** spend credits on 24 refits (each one really changes sink, drag, turn,
  stall speed, thermal/ridge capture or wake-steal strength), track season grades
  across the 12 sorties and 30 feats. Progress saves in `localStorage`.

## Systems

- **12 sorties** across Vardane Vale sectors (meadows, river bend, village circuit,
  ridge, cumulus street, wake market, lake glass, dawn patrol, storm edge, champions
  gaggle, vale crossing, the grand theft) with ring counts, par times, wind, thermal
  strength, rival counts and rewards.
- **36 named rivals** with their own colours, glider types, skill and aggression,
  circling in thermals ahead of you; each can be wake-stolen and sinks as you climb.
- **48 thermals** with core/edge lift profiles and tops, plus ridge lift on the
  windward side of Kestrel Ridge and wind drift on every sortie.
- **Flight model:** energy exchange between height and speed, a sink polar around
  best-glide speed, bank-induced sink and turn rate, stall and recovery, wake-cone
  geometry (behind, centred, near the rival's altitude), ring capture and runway
  landing detection.
- **24 refits** in aero/frame/wake/instrument/safety slots, all wired into the model;
  **30 feats**; grades, credits and a season table in the hangar.

## Build / verify

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory, checks each
screenshot against the 256 KiB cap, writes `dossier.json` via the vendored
`vendor/makefun-game.ts`, and prints a deterministic receipt (hashes and counts, no
timestamps). Screenshots are real browser renders of `game/index.html?shot=1|2|3` —
midday chase core loop, dawn ridge/lake wake steal, and the hangar/season screen —
drawn by the same code as the game.
