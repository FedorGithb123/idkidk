# Hoop Five

A browser-based daily NBA quiz: five progressively harder multiple-choice questions, one attempt each, instant explanations, local progress and statistics, daily streaks, a EST (UTC−05:00) reset countdown, and spoiler-free shareable scores.

From the repository root, open `docs/index.html` in a browser. No build or dependencies are needed. For reliable clipboard sharing and browser storage, serve `docs` through an HTTP static server.

The bank contains 1,860 historical questions: the original 35 plus 1,825 sourced questions (365 per tier). Daily quizzes from October 20, 2026 through October 19, 2027 use five different questions per day without repeats. Earlier archive quizzes retain their original questions. The sequence cycles after one year. Scores and streaks are local to each browser; no account or backend is used.

## Publishing

GitHub Pages serves the repository’s top-level `docs/` folder. In **Settings → Pages**, select **Deploy from a branch**, **main**, and **/docs**. A push to `main` publishes the site at [Hoop Five](https://fedorgithb123.github.io/idkidk/). The `.nojekyll` file lets GitHub Pages serve the files directly. Asset URLs are relative so they resolve under `/idkidk/`. When changing a public asset, update its `v` query parameter in `docs/index.html` to refresh browser caches.

For the separate Sites deployment, run `node scripts/build-site.cjs` from `hoop-five` to package the same public files into `dist/`.

## Quiz modes

- Daily challenge: five questions that increase in difficulty; contributes to daily statistics and streaks. Resets at midnight EST (UTC−05:00).
- Easy / Medium / Hard: five randomly selected practice questions from the corresponding difficulty pool. Each mode saves its own progress. Choose “Play another five” after finishing to start a new round.
- Past quizzes: select an archived daily challenge from October 14, 2026 through yesterday. Each date saves progress and shows completion status. Completed archive quizzes can be replayed. These games do not contribute to daily statistics or streaks.

Practice draws from the expanded bank and can repeat questions. Daily challenges follow the year-long sequence. See data/SOURCES.md for sources and generation details. To run the game-flow checks, use `node tests/game.cjs`.

## Question timer and reset controls

Every question has a 15-second shot clock. If time expires before the answer is locked in, it counts as incorrect and the correct answer is revealed. The player can then continue. Deadlines are saved, so refreshing, closing the tab, or switching modes does not restart the current question's clock.

To reset your progress, open **Owner controls** in the footer. Choose a question to clear that answer and all following answers, or reset the entire active quiz. A reset provides a new 15-second timer and removes a completed daily game's contribution from stats before replay, preventing double-counting. Resets affect only the progress saved in the current browser.

## Homepage and play screen

The app opens on a homepage with a daily challenge button, practice levels, past-quiz picker, daily statistics, instructions, and owner controls. Starting a quiz opens a focused play screen containing progress, the question, shot clock, answers, and a Home button. Browsing the homepage or the archive picker does not start a new question timer. After a question has started, its original deadline continues if you return Home; resume the quiz to continue your saved game. Today's completed daily game is available through “View today’s results.” Owner resets are accessed from the homepage and return you to the active quiz after resetting.
