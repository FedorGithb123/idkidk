# Historical NBA question data

The checked-in `all_seasons.csv` contains historical NBA regular-season player data from 1996–97 through 2019–20. The generated questions use only completed historical seasons.

- Original dataset: **NBA Players**, Justinas Cirtautas, https://www.kaggle.com/datasets/justinas/nba-players-data
- Downloaded CSV mirror: https://raw.githubusercontent.com/sethrkeim/nba_stats_explorer/main/all_seasons.csv
- Retrieved: October 19, 2026

`node scripts/build-questions.cjs` deterministically creates `../docs/questions.js` from this snapshot. It creates 365 questions in each of five tiers: recognizable scoring seasons, draft years, listed college backgrounds, complete season stat lines, and precise historical averages. Questions contain their source URL and the facts used to generate them. Correct answer positions are shuffled, numerical options are distinct, and source facts are not reused across generated questions.

The 35 original hand-written questions remain in `app.js` for archive compatibility and practice. The new 365-day sequence begins October 20, 2026 and runs through October 19, 2027. It cycles after that year. Earlier archive dates retain the original selection algorithm. Unlimited practice samples this finite bank and can repeat questions; the no-repeat guarantee applies to daily challenges in the new year-long sequence.

Validation: `node tests/questions.cjs` audits every generated answer and the statistical distractors against the CSV. `node tests/game.cjs` checks a full year of daily selections plus saved progress, modes, archive replay, scores, streaks, and the midnight EST reset.
