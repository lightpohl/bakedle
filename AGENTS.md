# Bakedle

Daily puzzle game: guess a recipe's baking time in 5 attempts. A static React 18 + TypeScript + Vite app with no backend; progress lives in `localStorage`.

## Commands

- `npm run dev`: start the dev server
- `npm run lint`: run ESLint
- `npm run build`: typecheck and build
- `npm run format`: run Prettier on the whole repo

There is no test suite. Before finishing a change, run lint and build, then play through it in the browser.

## Layout

- `src/App.tsx`: top-level state; switches between the daily and leftovers
- `src/components/`: UI, with a CSS Module beside each styled component
- `src/components/GameBoard.tsx`: the game itself, shared by the daily and leftovers
- `src/utils/game.ts`: loads bakes, splits prompts into clues
- `src/components/Timer.tsx`: the display: minutes, hint, time rail, and past guesses
- `src/utils/guess.ts`: hint logic (direction, closeness, and how done a guess is)
- `src/utils/user.ts`: daily save, stats, and streaks
- `src/utils/schedule.ts`: which bake lands on which day, past and future
- `src/utils/leftovers.ts`: past bakes, kept out of stats
- `public/games/NNN.json`: one bake per file, numbered from `001`

## Things to know

- Bake files embed base64 images and can exceed 100 KB. Don't print them whole; read fields other than `image`.
- `solution` is a `[min, max]` pair of minute strings; both are equal for an exact time.
- `prompt` becomes one clue per sentence, so write it as short sentences that each fit on one phone line: `12 servings. 350°F. Bundt pan.`
- A bake's number is permanent. Don't renumber or delete bake files: past days are looked up by number. Add new bakes at the end.
- To put new bakes into rotation, append an entry with a future date to `SCHEDULE` in `src/utils/schedule.ts`. Never edit entries that have already started.
- The bakes loop, so leftovers skip any bake due in the next 100 days to avoid spoiling upcoming dailies.
- Players have existing `save`, `stats`, and `leftovers` data in `localStorage`. Keep changes to those shapes backward compatible.
- Dates are local-time `MM/DD/YYYY` strings; use the helpers in `src/utils/date.ts`.
- The game fits on one screen without scrolling: the photo takes the height the other parts leave. Check short phones (375×553) after layout changes.
- Colors are variables in `src/index.css`. Gold is kept for heat: the timer, the answer, and main buttons.
- No emoji in the app, bake files included. Icons are SVGs in `src/components/Icons.tsx`. Only the shared results text uses emoji (`⬆️ ⬇️ ✅`).
- App icons come from `public/favicon.svg` and the link preview from `design/share.html`. After editing either, run `design/render.sh`.
- Fonts are bundled through `@fontsource` and imported in `src/main.tsx`, one file per weight. Don't load them from Google.
- Styles support dark mode and reduced motion; keep both working.

## Debugging

- `/?debugGame=42` loads a specific bake
- `/?debugDate=12/25/2026` plays as if it were that date
