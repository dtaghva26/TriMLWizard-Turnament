# sklearn00 — ML Championship at Hogwarts
![alt text]({C366D35E-D54D-40B5-B00B-3A62A57A273F}.png)

An interactive, Harry Potter-themed game that teaches scikit-learn concepts through a tournament-style quiz. Students must pass a statistics qualifier before entering the ML Championship and facing off against Draco Malfoy.

---

## What's Inside

### React App — `react-app/harry_potter/`

A browser-based learning game built with React + Vite.

**Flow:**
1. **Statistics Qualifier** — 5 questions on stats fundamentals (mean, p-values, correlation, train/test split). Pass 4/5 to unlock the arena.
2. **ML Championship** — 3 rounds of real ML decision-making challenges, each guided by a Hogwarts mentor:
   - Round 1: Linear Regression Duel (Hermione)
   - Round 2: Preprocessing Puzzle (Dumbledore)
   - Round 3: Feature Scaling Showdown (McGonagall)

Each correct answer earns you 10 points. Each wrong answer earns Draco 10 points. Winner takes the Golden Algorithm Trophy.

---

## Running the App

```bash
cd react-app/harry_potter
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## Project Structure

```
sklearn00/
├── react-app/
│   └── harry_potter/
│       └── src/
│           ├── App.jsx                        # routing: qualifier → championship
│           ├── PrepereForMLChampionship.jsx   # qualifier wrapper
│           ├── MLChampionship.jsx             # main tournament component
│           ├── hooks/
│           │   └── useQuiz.js                 # quiz state management
│           ├── components/
│           │   ├── IntroScreen/               # qualifier intro
│           │   ├── QuizScreen/                # question + answer UI
│           │   └── ResultScreen/              # pass/fail + score
│           └── data/
│               ├── questions.js               # qualifier questions (stats)
│               └── questions_championship.js  # championship rounds (sklearn)
└── readme.md
```

---

## Concepts Covered

| Round | Concept | Key Takeaway |
|-------|---------|--------------|
| Qualifier | Statistics basics | Mean, std dev, p-values, correlation |
| Round 1 | Algorithm selection | Linear Regression over Ridge when data is simple |
| Round 2 | Missing data | Imputation vs. dropping rows |
| Round 3 | Feature scaling | StandardScaler / MinMaxScaler prevent magnitude bias |

---

## Tech Stack

- **React 18** + **Vite** — fast dev server, no CRA overhead
- **lucide-react** — icons (Trophy, BookOpen, etc.)
- No CSS framework — all styling is inline for portability
