# Hoop Five

A browser-based daily NBA quiz: five progressively harder multiple-choice questions, one attempt each, instant explanations, local progress and statistics, daily streaks, a EST (UTC−05:00) reset countdown, and spoiler-free shareable scores.

Open `dist/index.html` in a browser. No build or dependencies are needed. For reliable clipboard sharing and browser storage, serve `dist` through an HTTP static server.

The bank contains 1,860 historical questions: the original 35 plus 1,825 sourced questions (365 per tier). Daily quizzes from October 20, 2026 through October 19, 2027 use five different questions per day without repeats. Earlier archive quizzes retain their original questions. The sequence cycles after one year. Scores and streaks are local to each browser; no account or backend is used.

Deployment configuration is in `.openai/hosting.json`. A private Sites project was created, but publication could not finish because the environment's Git requires unavailable Apple developer tools. JavaScript syntax and simulated game-flow checks passed; visual browser verification remains outstanding.

## Quiz modes

- Daily challenge: five questions that increase in difficulty; contributes to daily statistics and streaks. Resets at midnight EST (UTC−05:00).
- Easy / Medium / Hard: five randomly selected practice questions from the corresponding difficulty pool. Each mode saves its own progress. Choose “Play another five” after finishing to start a new round.
- Past quizzes: select an archived daily challenge from October 14, 2026 through yesterday. Each date saves progress and shows completion status. Completed archive quizzes can be replayed. These games do not contribute to daily statistics or streaks.

Practice draws from the expanded bank and can repeat questions. Daily challenges follow the year-long sequence. See data/SOURCES.md for sources and generation details. To run the game-flow checks, use `node tests/game.cjs`.

## Question timer and private reset controls

Every question has a 15-second shot clock. If time expires before the answer is locked in, it counts as incorrect and the correct answer is revealed. The player can then continue. Deadlines are saved, so refreshing, closing the tab, or switching modes does not restart the current question's clock.

To reset your progress, open **Owner controls** in the footer. Copy your key from `OWNER-KEY.txt`, which is outside the served `dist` directory and excluded from Git. Only its SHA-256 hash is included in the website. Unlocking lasts only for the current tab; “Lock owner controls” revokes it. Choose a question to clear that answer and all following answers, or reset the entire active quiz. A reset provides a new 15-second timer and removes a completed daily game's contribution from stats before replay, preventing double-counting. The old unauthenticated reset URL has been removed.

These controls protect the reset UI. Since game progress remains in browser localStorage, they are not server-side account authorization and cannot prevent a visitor from editing their own browser data.

## Homepage and play screen

The app opens on a homepage with a daily challenge button, practice levels, past-quiz picker, daily statistics, instructions, and owner controls. Starting a quiz opens a focused play screen containing progress, the question, shot clock, answers, and a Home button. Browsing the homepage or the archive picker does not start a new question timer. After a question has started, its original deadline continues if you return Home; resume the quiz to continue your saved game. Today's completed daily game is available through “View today’s results.” Owner resets are accessed from the homepage and return you to the active quiz after resetting.
