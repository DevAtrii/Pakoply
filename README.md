# PAKOPLY

A Pakistani property party game for 2 to 8 players. The board runs on a TV or laptop, and every phone is a player's hand: dice, money and deals.

**Play it: https://devatrii.github.io/Pakoply/**

1. Open the link on the TV or laptop.
2. Scan the QR code with your phone, or type the 4 letters. No app, no account.
3. The first phone to join is the host. It starts the game and works as the TV remote.

The same Wi-Fi is fastest. Friends elsewhere can join with the same code or link.

## The game

- 5 cities, 60 famous places (20 are drawn for every game) and 15 boards, each with its own road, scenery and music.
- Buy places, collect rent, build, sell to one player or to the highest bidder, and take a place by *Qabza* once per game.
- Load shedding, Police Naka, Rishta Aunty, Chai Dhaba and the Committee wheel.
- Prices follow the start cash the host picks, so every game is equally fair.
- Hidden jokes in every city. Tap things.

It is an original game with its own boards, rules, art and sounds. The notes are game money and say so.

## Run it on your computer

Needs Node 22.

```bash
npm install
npm run dev
```

Open the address it prints on the TV or laptop. Phones on the same Wi-Fi join by scanning the code.

| Command | What it does |
|---|---|
| `npm test` | Rules, thousands of simulated games, sounds, layout |
| `npm run check` | Types |
| `npm run test:e2e` | Real browsers: one TV and several phones (needs Chrome and internet) |
| `./tools/ci.sh` | Types, tests and build at once, as the Test workflow does |

## How phones reach the TV

The TV runs the game. Phones only ask, and the TV decides.

1. The TV and a phone find each other through the free PeerJS service, or through a public message service if that one is busy.
2. They then talk directly over WebRTC.
3. If a network allows no direct connection, the game goes through a relay you set up, or through the message service. That is slower but works.

Everything sent through the message service is encrypted with a key made from the room code. A 4-letter code keeps passers-by out, but it is not strong security, and the game sends nothing private. These are free public services without a guarantee.

To use your own relay (TURN), copy `.env.example` to `.env`, or add the repository secrets `TURN_URLS`, `TURN_USER` and `TURN_PASS`. Anyone can read these values in the published site, so use an account with a limit.

## Where things are

| Folder | Contents |
|---|---|
| `src/engine` | All rules, without any screen or network code |
| `src/content` | Cities, places, cards, boards, dice, voice lines |
| `src/net` | Rooms, connections, saving |
| `src/three` | The 3D board, dice, vehicles and scenery |
| `src/screen`, `src/phone`, `src/ui` | TV, phone, and what both use |
| `tools` | Scripts that made the art and sounds, and pages to look at single parts |

Every push to `main` is built and published by the **Deploy** workflow. The checks are a workflow of their own, **Test**: start it from the Actions tab, or open a pull request.
