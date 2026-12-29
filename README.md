# The Self Learner

A lightweight study website for students, with free study resources and interactive practice tools.

## Study tools

- **Question Bank** — browse and filter practice questions by exam, subject, and difficulty.
- **Timed Mock Tests** — practise under a timer and review your score.
- **Fix Mistakes** — revisit questions you answered incorrectly.
- **Mastery Map** — track accuracy by chapter and subtopic.
- **Paper Builder** — create and print a question paper with a separate answer key.
- **PDF Library and Roadmap** — explore resources and follow a study sequence from the home page.

Learner progress and theme preference are stored in the browser. The static study tools work without the optional Flask backend.

## Run locally

From the repository root, start a static server:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. The site uses relative paths and can also be hosted as a static site.
