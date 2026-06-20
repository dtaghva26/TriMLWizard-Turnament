export const rounds = [
  {
    round: 1,
    title: "Round 1: The Linear Regression Duel",
    setting: "Hogwarts Arena — The Great Hall transformed into a tournament stage",
    bgGradient: 'linear-gradient(135deg, rgba(88,28,135,0.85) 0%, rgba(30,27,75,0.85) 100%)',
    mentor: "Hermione",
    challenge: "A real estate company needs to predict house prices. You have: square footage, bedrooms, bathrooms, age. Draco claims Ridge Regression is superior — prove him wrong with the simpler, more elegant solution.",
    question: "What's the best algorithm for this prediction task?",
    options: [
      {
        id: "linear",
        label: "Linear Regression (OLS)",
        correct: true,
        dracoWould: false,
        hint: "Simple, interpretable, and perfect for this linear relationship.",
        feedback: "Hermione nods approvingly. 'Excellent choice. Linear regression is elegant and interpretable. Draco would overcomplicate this.'"
      },
      {
        id: "ridge",
        label: "Ridge Regression",
        correct: false,
        dracoWould: true,
        hint: "Draco's choice — adds unnecessary complexity.",
        feedback: "Hermione frowns. 'Ridge adds regularization, but why add complexity when the data doesn't need it? That's Draco's style — overengineering.'"
      },
      {
        id: "neural",
        label: "Neural Network",
        correct: false,
        dracoWould: false,
        hint: "Way too complex for this problem.",
        feedback: "Hermione sighs. 'A neural network? That's overkill. You're not even close to thinking like a proper data scientist.'"
      },
      {
        id: "kmeans",
        label: "K-Means Clustering",
        correct: false,
        dracoWould: false,
        hint: "That's for unsupervised learning!",
        feedback: "Hermione looks disappointed. 'K-Means is for clustering, not regression. You're mixing up the fundamentals, I'm afraid.'"
      }
    ]
  },
  {
    round: 2,
    title: "Round 2: The Preprocessing Puzzle",
    setting: "The Dueling Chamber — Magical data floats around you and Draco",
    bgGradient: 'linear-gradient(135deg, rgba(59,130,246,0.85) 0%, rgba(30,27,75,0.85) 100%)',
    mentor: "Dumbledore",
    challenge: "Your dataset has missing values in 5% of rows. Draco is imputing them carelessly. What's your move?",
    question: "How do you handle missing values?",
    options: [
      {
        id: "impute",
        label: "Impute with mean/median",
        correct: true,
        dracoWould: false,
        hint: "Smart handling of small amounts of missing data.",
        feedback: "Dumbledore strokes his beard thoughtfully. 'Wise. Imputation preserves your data and relationships. A thoughtful approach.'"
      },
      {
        id: "drop",
        label: "Drop rows with missing values",
        correct: true,
        dracoWould: false,
        hint: "Also valid for small percentages.",
        feedback: "Dumbledore nods. 'An acceptable choice. Losing 5% of data is often preferable to introducing bias through imputation.'"
      },
      {
        id: "ignore",
        label: "Ignore missing values",
        correct: false,
        dracoWould: true,
        hint: "Draco's lazy approach — leads to errors.",
        feedback: "Dumbledore's eyes glow with disappointment. 'Ignoring them? That's how Draco operates — recklessly. Your model will crash.'"
      },
      {
        id: "fill_zero",
        label: "Fill all missing with zero",
        correct: false,
        dracoWould: false,
        hint: "Introduces artificial bias.",
        feedback: "Dumbledore shakes his head. 'Filling with zero distorts your data. That's not strategic thinking.'"
      }
    ]
  },
  {
    round: 3,
    title: "Round 3: The Scaling Showdown",
    setting: "The Library — Ancient ML tomes glow as you strategize",
    bgGradient: 'linear-gradient(135deg, rgba(139,92,246,0.85) 0%, rgba(30,27,75,0.85) 100%)',
    mentor: "McGonagall",
    challenge: "Your features have wildly different scales: age (0–100), salary (0–500,000). Draco skips scaling entirely. What do you do?",
    question: "How do you prepare your features?",
    options: [
      {
        id: "standard",
        label: "StandardScaler (mean=0, std=1)",
        correct: true,
        dracoWould: false,
        hint: "The standard choice for linear regression.",
        feedback: "McGonagall approves. 'Excellent. StandardScaler normalizes your features fairly. Draco's model will be biased toward high-magnitude features.'"
      },
      {
        id: "minmax",
        label: "MinMaxScaler (0–1 range)",
        correct: true,
        dracoWould: false,
        hint: "Also valid — bounds everything between 0 and 1.",
        feedback: "McGonagall nods curtly. 'A competent choice. MinMaxScaler works well here too. Both approaches beat Draco's negligence.'"
      },
      {
        id: "none",
        label: "No scaling (Draco's approach)",
        correct: false,
        dracoWould: true,
        hint: "Leads to biased coefficients.",
        feedback: "McGonagall's lips thin. 'No scaling? Your model will give enormous weight to salary simply because it has larger numbers. That's Malfoy-level carelessness.'"
      },
      {
        id: "log",
        label: "Log transformation only",
        correct: false,
        dracoWould: false,
        hint: "Not needed for linear regression with linear data.",
        feedback: "McGonagall frowns. 'Log transformation is for skewed distributions, not routine scaling. You're overthinking this.'"
      }
    ]
  },
  {
    round: 4,
    title: "Round 4: The Overfitting Oracle",
    setting: "The Astronomy Tower — Constellations of training curves float overhead",
    bgGradient: 'linear-gradient(135deg, rgba(16,185,129,0.85) 0%, rgba(15,23,42,0.85) 100%)',
    mentor: "Hermione",
    challenge: "Your model scores 99% accuracy on training data but only 61% on the test set. Draco declares victory on training score alone. You know better.",
    question: "What is happening and what should you do?",
    options: [
      {
        id: "overfit",
        label: "The model is overfitting — simplify it or add regularization",
        correct: true,
        dracoWould: false,
        hint: "The gap between train and test accuracy is the telltale sign.",
        feedback: "Hermione beams. 'Exactly. A 38-point gap screams overfitting. You need a simpler model, more data, or regularization. Draco would ship that 99% and call it genius.'"
      },
      {
        id: "underfit",
        label: "The model is underfitting — add more features",
        correct: false,
        dracoWould: false,
        hint: "Underfitting gives poor training AND test scores.",
        feedback: "Hermione shakes her head. 'Underfitting means the model fails on training data too. Here training is near-perfect — the problem is the opposite.'"
      },
      {
        id: "more_epochs",
        label: "Train longer — the model just needs more iterations",
        correct: false,
        dracoWould: true,
        hint: "More training will make the overfitting worse, not better.",
        feedback: "Hermione winces. 'That's Draco's instinct — brute force. More training on an already over-memorized model only digs the hole deeper.'"
      },
      {
        id: "good",
        label: "99% training accuracy is great — ship the model",
        correct: false,
        dracoWould: false,
        hint: "Test accuracy is what matters in the real world.",
        feedback: "Hermione sighs deeply. 'A model that memorizes training data is useless in production. The test set is reality. Never ignore it.'"
      }
    ]
  },
  {
    round: 5,
    title: "Round 5: The Evaluation Enigma",
    setting: "The Final Chamber — The Golden Algorithm Trophy glows before you",
    bgGradient: 'linear-gradient(135deg, rgba(217,119,6,0.85) 0%, rgba(88,28,135,0.85) 100%)',
    mentor: "Dumbledore",
    challenge: "You've built a fraud-detection classifier. Only 1% of transactions are fraud. Your model predicts 'not fraud' for everything and achieves 99% accuracy. Draco is celebrating. You are not.",
    question: "Why is 99% accuracy misleading here, and what metric should you use instead?",
    options: [
      {
        id: "precision_recall",
        label: "Accuracy is misleading on imbalanced data — use Precision, Recall, or F1",
        correct: true,
        dracoWould: false,
        hint: "A model that never catches fraud is worthless despite high accuracy.",
        feedback: "Dumbledore smiles warmly. 'Precisely. When classes are imbalanced, accuracy lies. Recall tells you how many frauds you caught. F1 balances both concerns. Draco will never understand this.'"
      },
      {
        id: "more_data",
        label: "Collect more data until classes are balanced",
        correct: false,
        dracoWould: false,
        hint: "Useful, but doesn't fix the metric problem you're facing right now.",
        feedback: "Dumbledore raises an eyebrow. 'Collecting data is wise in the long run, but your immediate problem is how you are measuring success. A better metric is needed now.'"
      },
      {
        id: "accuracy_fine",
        label: "99% is excellent — Draco is right to celebrate",
        correct: false,
        dracoWould: true,
        hint: "A model that catches zero fraud still gets 99% accuracy here.",
        feedback: "Dumbledore's expression grows grave. 'Then you and Draco share the same blind spot. A dummy classifier achieves 99% by predicting nothing. Every fraud slips through undetected.'"
      },
      {
        id: "auc",
        label: "Switch to AUC-ROC to measure class separation",
        correct: false,
        dracoWould: false,
        hint: "AUC-ROC is strong, but Precision/Recall is more directly interpretable for fraud.",
        feedback: "Dumbledore tilts his head. 'AUC-ROC is a legitimate tool and not wrong — but Precision and Recall speak more plainly to the cost of missing a fraud. A thoughtful answer, if not the sharpest one.'"
      }
    ]
  }
];
