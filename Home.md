# Xaya Developer Documentation

Xaya is a platform for building **fully decentralized blockchain games**. The entire game world — every player, every move, every outcome — is derived from on-chain data by open-source software that anyone can run. There are no game servers to shut down, no admins who can alter outcomes, and players truly own their identities and moves.

Xaya games currently run on **Polygon PoS**, giving you ~2-second blocks and sub-cent transaction fees. The same stack also works on other EVM chains and on the original Xaya Core blockchain — see [Other Chains](Other-Chains).

These docs are focused on the **backend**: the Game State Processor (GSP) that turns blockchain data into game state, and the JSON-RPC interface any client can use to read it. Every command and output in the tutorials has been run and verified against Polygon mainnet.

## How a Xaya game works (in one paragraph)

Players own **names** (NFTs like `p/alice`) and send **moves** (small JSON payloads) as ordinary transactions to the XayaAccounts contract on Polygon. The **XayaX** bridge translates the chain into a uniform interface, and your **GSP** — a daemon built on [libxayagame](https://github.com/xaya/libxayagame) plus your game rules — processes the moves in block order to compute the authoritative game state. Anyone running your GSP computes the exact same state. Read [Xaya Architecture](Xaya-Architecture) for the full picture.

## Start here

| Step | Page | What you get |
|------|------|--------------|
| 0 | [Blockchain Gaming Basics](Blockchain-Gaming-Basics) | Why fully on-chain games work, for newcomers |
| 1 | [Xaya Architecture](Xaya-Architecture) | The components and how data flows |
| 2 | [What Makes a GSP](What-Makes-a-GSP) | The core concepts you'll implement |
| 3 | [Names and Moves](Names-and-Moves) | The XayaAccounts contract: identity, registration, sending moves |
| 4 | [Running XayaX](Running-XayaX) | Set up the Polygon bridge |
| 5 | [Tutorial: Mover Part 1](Tutorial-Mover-Part-1-Setup) | Build and run a real game's GSP on Polygon |
| 6 | [Tutorial: Mover Part 2](Tutorial-Mover-Part-2-Playing) | Send real moves on-chain and read the state back |
| 7 | [Tutorial: Mover Part 3](Tutorial-Mover-Part-3-Code-Walkthrough) | Understand every line of the game logic |

## Reference

- [GSP RPC Interface](GSP-RPC-Interface) — the JSON-RPC API every GSP exposes
- [Glossary](Glossary) — every term used in these docs

## Going further

- [Game Channels](Game-Channels) — off-chain real-time gameplay (overview and a XayaShips case study; full tutorial planned)
- [Example Games](Example-Games) — real GSPs to study, from Mover to Taurion and Soccerverse
- [Building Games with AI](Building-Games-with-AI) — install the Xaya skills so your AI assistant scaffolds your game from verified facts

## Prerequisites for the tutorials

- Docker with Docker Compose
- A wallet private key with a little POL for gas (moves cost well under $0.01)
- 1 WCHI if you need to register a new name
- Basic command-line comfort; C++ reading ability helps for the code walkthrough

## Get help

Questions? Join the [Xaya Development Discord](https://discord.gg/sFfuK7F).

Key repositories: [libxayagame](https://github.com/xaya/libxayagame) (GSP library + mover example) • [XayaX](https://github.com/xaya/xayax) (chain bridge)
