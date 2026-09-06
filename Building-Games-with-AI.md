# Building Xaya Games with AI

If you use an AI coding assistant, Xaya publishes two ready-made **Agent Skills** that teach it how to build a Xaya game correctly on the first try: the verified contract addresses, the XayaX bridge flags, the GSP build recipe, the move format, the determinism rules, and the pitfalls that otherwise cost hours (version checks, ZMQ addressing, Docker subnet traps, RPC semantics). Skills follow the open [Agent Skills](https://agentskills.io) format used by Claude Code and other tools.

The skills are maintained alongside the platform and versioned together, so you always get the current pair. They replace the single `building-xaya-games` skill this wiki used to ship — if you copied that one into `~/.claude/skills/` earlier, delete it so the two do not compete.

## The two skills

| Skill | Use it when | Read alongside |
|-------|-------------|----------------|
| `building-persistent-games` | Your game's state lives fully on chain: persistent worlds, MMOs, economies, async or turn-based games where every move is its own Polygon transaction. This is the architecture this wiki teaches. It also covers the foundation every Xaya game rests on — the libxayagame GSP, XayaX, names and moves, determinism, the dockerized deploy, day-2 operations, and testing against a forked chain with no real funds. | [What Makes a GSP](What-Makes-a-GSP), the [Mover tutorial](Tutorial-Mover-Part-1-Setup) |
| `building-channel-games` | Two to four named players play each other directly, in real time or in fast turns, with moves signed off-chain and only open, join, close and dispute on chain — a [game channel](Game-Channels). It covers both the hosted **Xaya Arcade** (you write the rules and a board UI, no servers of your own) and a channel game you host yourself. | [Game Channels](Game-Channels) |

The choice is decided by where the state lives, not by how fast the game is: a chain-persisted world is the first skill, a signed off-chain match between named players is the second.

## Installing the skills

Both skills are published, with the current install instructions and version, at **[arcade.xaya.io/skills](https://arcade.xaya.io/skills)**. Installed under `.claude/skills/` (per project) or `~/.claude/skills/` (every project) they load automatically in Claude Code; other tools that support the Agent Skills format load the same folders, and the same page serves every skill and module as plain markdown for assistants without a skill system.

## Why a skill?

We tested this: an AI agent asked to plan a new Xaya game *without* a skill produced a mostly-reasonable plan but invented bridge flags that don't exist, could only state the contract addresses with "moderate confidence", refused to commit to the registration fee, got `waitforchange` semantics wrong, and chose a build path that recompiles all of libxayagame from source. With the skill, the same task produces a plan built on values checked against the platform source and Polygon mainnet.

Everything in `building-persistent-games` is consistent with this wiki — it is essentially the [Mover tutorial](Tutorial-Mover-Part-1-Setup) and the [GSP concepts](What-Makes-a-GSP) distilled into a form an AI assistant can apply to *your* game, with the operations and fork-testing material this wiki does not yet cover.

## What they cover

- **Verified constants**: XayaAccounts, WCHI, and policy contract addresses on Polygon; the public RPC endpoint; the flat 1 WCHI registration fee — each with the source file that fixes it.
- **The build recipe**: scaffolding a new game from the official mover example, the `Chain::POLYGON` case, the fast Docker build against the `xaya/libxayagame` base image, and the exact XayaX + GSP runtime flags.
- **Working templates**: Dockerfile, docker-compose (with the pinned subnet), and scripts for registering names and sending moves.
- **Pitfalls**: the version-check minimum, JSON-RPC protocol 2, ZMQ service-name addressing, Docker subnet pinning, defensive move parsing, correct `waitforchange` behaviour, SQLite WAL growth, and the silent stale-subscriber wedge after a bridge restart.
- **Determinism**: the rules under which two independently synced GSPs return byte-identical state, and how to prove your logic obeys them.
- **Game channels and the Arcade** (`building-channel-games`): the rules judge, the channel SDK, state proofs and disputes, hidden information, and WCHI stakes on a match.

## Mini games and the Xaya Arcade

If your idea is a mini game — two to four players against each other in real time — do not start from this wiki's on-chain path. The [Xaya Arcade](https://arcade.xaya.io) hosts channel games: you write the rules and a board UI, and the Arcade runs the channels, the relay and the on-chain settlement. Its skills page and the `building-channel-games` skill cover that whole path, including rehearsing on the public playground before a game is listed.

## Using them well

Give your assistant a clear game design (id, move format, state shape, rules) and let it scaffold from the mover example — for instance:

> Using the building-persistent-games skill, create a new Xaya game with game id `gr`: players claim cells on an infinite 2D grid with moves like `{"c":[x,y]}`; the first claimer owns the cell. Scaffold the GSP from the mover example, build it for Polygon, and show me how to test it.

The assistant should produce a project matching the structure of `examples/mover-polygon/` in this wiki's repository — and you can always cross-check anything it does against the [Mover tutorial](Tutorial-Mover-Part-1-Setup), since both are derived from the same verified run.
