# Nutcracker • The Marzipan Palace

A silent cooperative board game for three heroes on a shared iPad or computer. Find the Krakatuk nut and the palace key, then bring both to the gold center space before the melt clock strikes twelve.

## Play

[Open the GitHub Pages build](https://jk-summerlin-tech.github.io/nutcracker/) once Pages is enabled. For a local copy, download the repository ZIP, extract it and open `docs/index.html` in a recent browser. This single file contains the game and its artwork.

- Select each pawn and a color, then begin. Each hero has three actions. Tap Move and step through highlighted spaces. Tap Stop to end a move early.
- Entering a space resolves frost, items, events and threats in order. Tap a named token to inspect it. Use the bottom trays to inspect, drop or use cards. Heroes on one space can trade for free.
- Beat enemies to earn clues. Reveal an item with room in hand to check 3d6 plus clues against 18. Finding the nut resets clues to −3. Tap Clues to locate discovered quest items.
- Block a pursuing enemy with another hero. Losing the last heart sends a hero to jail with two hearts and all unused actions. Frost turns the clock back one position.
- Tap the weather for recent rolls, the plus sign for a closer view, or the question mark for rules. Progress saves in the current browser for this site. Local and hosted saves are separate.
- Open the menu and choose **Card guide** to inspect 16 events, 17 enemy types, four orders and 16 items including the two quest items. The guide records which once-per-game cards have appeared.

## Once per game

The Last Chime, The Royal Ledger, Midwinter Feast and The Snowmaker leave the deck when drawn. Mouserinks, the Rat King, Old Man Hoarfrost, the Clockwork Maestro and the Duke of Roquefort retire their spawn cards only after they actually enter play. A failed placement at the enemy cap leaves the unit eligible for a later shuffle. Starting a fresh adventure resets both lists.

## Development

Use Node 22.16 or later. Run `npm ci`, `npm test` and `npm run build`. The build creates both the static site in `dist` and the portable file in `docs`. Run `npm run dev` for development. For a trusted Wi-Fi test, run `npm run dev -- --host 0.0.0.0` and open the printed Network address in Safari.

## Hosting

In the repository's **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/docs**, then save. Commit the regenerated `docs/index.html` after changes. The published game contains no account credentials, analytics or external assets.

## Test coverage

- `npm test` checks board geometry, card timing, save replay, blocking, quest recovery and game outcomes.
- `npm run playtest` runs 60 complete games with a simple deterministic strategy.
- `npm run browser-test` exercises the portable build over HTTP in Edge and WebKit. Install Edge and run `npx playwright install webkit` first. The tests use disposable browser contexts.
- `npm run lan` starts Vite for Wi-Fi playtesting. Use it only on a trusted network. Run `npm run build` again after making changes to the source.

To inspect the design, start with `data.ts` for card definitions, `engine.ts` for turn resolution and `board.ts` for the seeded map. All artwork is generated locally in `art.ts`. The three enemy families share simplified illustrations. The Queen and King can each appear only once per game.
