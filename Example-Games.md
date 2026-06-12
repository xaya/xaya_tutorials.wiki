# Example Games

Real, working GSPs you can read and learn from, ordered from simplest to most complex. Studying these — alongside the [Mover tutorial](Tutorial-Mover-Part-1-Setup) and the [GSP concepts](What-Makes-a-GSP) — is the fastest way to see how the pieces fit together at different scales.

## Mover — the minimal game

The official teaching example, and the game this wiki's tutorial builds, runs, and plays on Polygon. About 400 lines of game code implementing the full `GameLogic` callback set with protobuf state and undo data.

- Source: [`mover/` in libxayagame](https://github.com/xaya/libxayagame/tree/master/mover)
- Our verified Polygon port: `examples/mover-polygon/` in this wiki's repository
- Game ID: `mv` — live on Polygon (we verified it by playing it; see [Part 2](Tutorial-Mover-Part-2-Playing))

**Read it to learn:** the three callbacks, undo data, move validation, `DefaultMain` wiring.

## XayaShips — the game-channel example

Battleships, the canonical **[game channel](Game-Channels)** game: matches are played off-chain through signed state updates, while the chain only carries channel opens, closes, and disputes. The GSP combines `SQLiteGame` with libxayagame's `gamechannel` library.

- Source: [`ships/` in libxayagame](https://github.com/xaya/libxayagame/tree/master/ships)
- The [Game Channels](Game-Channels) page walks through how it works.

**Read it to learn:** channel lifecycle handling in a GSP, board rules that get verified on-chain during disputes, per-name win/loss state in SQLite.

## Taurion — the complex one

A fully decentralized MMO strategy game by the Xaya team: persistent world map, units, combat, resources, prospecting — all of it on-chain game state computed by the GSP. This is what `SQLiteGame` looks like at scale, and it runs on Polygon today (game ID `tn` — we verified a synced instance while writing these docs).

- Source: [taurion_gsp](https://github.com/xaya/taurion_gsp)

**Read it to learn:** large SQLite schemas for game state, performance patterns for big worlds, structuring a real game's move set, extensive unit and integration testing of game logic.

## Soccerverse — commercial production title

A football (soccer) management game built on the same Xaya stack, live at [soccerverse.com](https://soccerverse.com). Its GSP is not public yet, but it's proof of the architecture carrying a full commercial multiplayer game.

---

Building something yourself? Start from Mover (this wiki's [tutorial](Tutorial-Mover-Part-1-Setup)), or let your AI assistant scaffold it with the [building-xaya-games skill](Building-Games-with-AI).
