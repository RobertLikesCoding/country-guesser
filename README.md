## Country Guesser

https://robertlikescoding.github.io/country-guesser/

### Why I built this

I built this tiny app to practice recognizing flags since my colleagues always have an advantage when playing GeoGuesser because they know their flags.

I wanted to build something dynamic without the help of a framework or libraries. Just HTML, CSS and JavaScript. I have to say I do enjoy the tidiness and modularity of working with Vue.js or React but I wanted to get out of my comfort zone and see how tidy and lightweight I can keep a small quiz app. 

The answer is: Not as tidy as I would have liked it to be but good enough. 

**Here are a few things I've learned:**

- separating logic into modules helps de-cluttering a big js file
- using the spread operator to avoid mutating data
- shuffling the order of an array is not as simple as I thought
- avoid tracking the state of something in two places -> have one source of truth
- exporting functions from a module feels like working with composables in Vue
- hover state doesn't exist on mobile devices and can create problems depending on the set specificity
  - a common trick seems to be using `@media (hover: hover)` to only apply hover to devices that support it
 
### Feature Documentation

- **Flag guessing** — a random country's flag is shown, and you pick the correct country name from 3 multiple-choice options
- **Lives system** — start with 3 lives; a wrong guess costs a life, game ends when lives run out
- **Scoring** — correct guesses increase your score, which is the number of countries you've guessed
- **Persistent highscore** — best score is saved to localStorage and shown on the start screen across sessions
- **Progress tracking** — a progress bar and counter show how many of the 196 countries you've encountered so far
- **No repeats within a playthrough** — once a country appears as the correct answer, it's removed from the pool so you don't see it again until you restart
- **Multi-continent pool** — countries are grouped by continent, and options are drawn across continents for variety
- **End screen** — shows a win or game-over message depending on whether you ran out of lives or completed the full list, plus your final score
- **Restart flow** — play again from the end screen, resetting score, lives, and the remaining country pool

### Tech Stack
 - HTML, CSS, JS
 - Vitest
 - Github Actions
