# Timesnake

A co-op race through history for 1–6 players, playable in the browser (solo or pass-and-play on one device).

## Play it

Open `index.html` in a browser. Nothing to install and no build step. To host it, turn on GitHub Pages for this repo (Settings → Pages → deploy from `main`, root folder).

## The story

Your time machine was supposed to make one quick hop. Instead it cracked open a prison at the dawn of history, and the **Timesnake** slithered out. It feeds on history, and every bite makes it longer. You set it loose, so you have to fix it: race back to the present before it devours all of history, and you along with it.

## Rules

**Goal:** get every traveler through each era's portal: Stone Age → The Ancient World → Middle Ages → Renaissance → Modern Times. Everyone wins together or loses together. You lose if the Timesnake grows to **20 segments** (24 with 3–4 players, 28 with 5–6).

**Your turn**
1. Roll your white die and the snake's green die.
2. Move up to your number, up/down/left/right. You can't move diagonally or cross the snake.
3. The snake moves its number toward the portal. It *can* move diagonally.
4. Answer a multiple-choice history question about the current era. The snake's roll sets the difficulty (1 easy → 6 brutal).
   - **Wrong:** the snake rolls again and moves again.
   - **Right:** bonus roll. **1 or 6:** move the door, sliding a portal up to 3 spaces left or right along the far edge. **2–5:** draw a card, good or bad.

**Snake eyes (double 1s):** your turn is over, you go back to the start of the era, the snake moves 2, and you draw a Snake Eyes card.

**The Timesnake**
- Takes the shortest route to the portal, around walls. If it can't reach the portal, it hunts the nearest traveler.
- Lands on you → you go back to the start of the era, and it grows 1.
- Reaches the portal first → it eats that slice of history, grows 2, returns to its rift, and skips its next move while it digests.
- Bites its own body → it stops for the rest of that turn.
- With 3+ players it only moves on every second turn. Wrong answers on a rest turn move it half its roll; snake eyes always move it.

**Walls** block the snake and travelers. You can't build on a portal or seal one off. All walls come down when the era ends.

**Modern Times** has no portal at first. Answer 3 questions correctly as a team and the Present Gate opens.

## Travelers (skill usable once per era)

| Traveler | Skill |
|---|---|
| Scientist | **Recalculate:** reroll the snake's die before it moves. |
| Archaeologist | **Expert Eye:** remove two wrong answers from a question. |
| Rich Benefactor | **Funding:** place a wall for free. |
| Nepo Kid | **Dad Knows a Guy:** skip a question; it counts as correct. |
| Activist | **Blockade:** the snake can't move this turn. |
| Dog | **Squeeze Through:** move through snake segments this turn. |

## Cards

**Time cards (good):** Place a Wall · Food (move 3 more) · Attack! (keep; chop off a snake segment when you're beside it) · Assistance (move any traveler 2) · Confusion (the snake skips its next roll) · Discovery! (add a portal on the far edge) · Breakthrough! (advance to the portal, pushing teammates ahead of you through too)

**Hazards (bad):** Poison (lose your next turn) · Disease (half movement for 2 turns; in the Middle Ages it's the Plague and spreads to neighbors) · Lost (move 2 left or right)

**Snake Eyes cards:** Fortify (walls go up around you, one toward the portal) · Hiss (next turn only the snake rolls) · Shed Skin (untouchable until your next turn, but you can't move then)

## Project layout

- `index.html`: screens and markup
- `css/style.css`: all styling
- `js/game.js`: game engine, snake AI and UI
- `js/questions.js`: question bank (5 eras × 6 difficulties); the first answer listed is the correct one

The game saves at the start of every turn in the browser's local storage, so you can close it and use **Continue game**.
