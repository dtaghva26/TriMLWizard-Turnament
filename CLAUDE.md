# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Purpose

This module introduces scikit-learn (sklearn) using the same "lazy-programmer" style as the rest of this repo — flat scripts with no functions or classes, teaching one concept per file.

## Established Conventions

**Script structure** — every `lazy-programmer.py` in this repo follows three labeled sections:
1. `# 1. THE DATA` — load a CSV from `./dataset/`
2. `# 2. THE PREP` — isolate/transform the columns needed
3. `# 3. THE WHEEL YOU DIDN'T INVENT` — call the sklearn estimator

**Dataset** — reuse `./dataset/tips.csv` (same file used across `mathematics/` modules) unless the concept specifically needs different data. Copy it in rather than pointing to a sibling directory.

**Output style** — always `print()` a plain-English conclusion at the end (see the `if p_value < 0.05` pattern in hypothesis-testing and correlation).

## Environment Setup

Create a local venv before adding packages:

```bash
cd learn_ml_libs/sklearn00
python -m venv .venv
.venv\Scripts\activate       # Windows
pip install -r requirements.txt
```

Minimum `requirements.txt`:

```
pandas
numpy
scikit-learn
```

## Running Scripts

```bash
cd learn_ml_libs/sklearn00
python lazy-programmer.py
```

Always run from the `sklearn00/` directory so `./dataset/` paths resolve correctly.

## Parent Repo Patterns

- See `mathematics/hypothesis-testing/lazy-programmer.py` for the canonical script template.
- The `/reflect` skill (defined in `skills/reflect.md`) is available for error post-mortems.
- The `/code-review` skill is available for quick sanity checks before running new scripts.
