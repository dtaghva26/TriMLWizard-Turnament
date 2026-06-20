export const PASS_THRESHOLD = 0;

export const questions = [
  {
    id: 1,
    question: "What does the mean of a dataset represent?",
    options: [
      { id: 'a', label: 'The middle value when sorted', hint: 'That describes the median.' },
      { id: 'b', label: 'The most frequently occurring value', hint: 'That describes the mode.' },
      { id: 'c', label: 'The sum of all values divided by the count', hint: 'Classic average — correct!', correct: true },
      { id: 'd', label: 'The difference between the largest and smallest', hint: 'That describes the range.' },
    ],
    feedback: {
      correct: "Hermione nods. 'The mean balances the dataset. Every data scientist must know this cold.'",
      wrong: "Hermione sighs. 'The mean is simply sum ÷ count. Review your basics before the tournament.'"
    }
  },
  {
    id: 2,
    question: "When is the standard deviation of a dataset large?",
    options: [
      { id: 'a', label: 'When all values are identical', hint: 'Identical values give zero spread.' },
      { id: 'b', label: 'When values are spread far from the mean', hint: 'Correct — high spread, high std.', correct: true },
      { id: 'c', label: 'When the mean is very high', hint: 'The mean magnitude does not affect spread.' },
      { id: 'd', label: 'When the dataset has many rows', hint: 'Dataset size does not determine spread.' },
    ],
    feedback: {
      correct: "Dumbledore smiles. 'Standard deviation measures how far values wander from their center. Well reasoned.'",
      wrong: "Dumbledore raises an eyebrow. 'Spread, not size or magnitude. The standard deviation cares only about distance from the mean.'"
    }
  },
  {
    id: 3,
    question: "A p-value of 0.03 in a hypothesis test (α = 0.05) tells you:",
    options: [
      { id: 'a', label: 'There is a 3% chance the null hypothesis is true', hint: 'Common misconception — p-value is not that.' },
      { id: 'b', label: 'The result is statistically significant; reject H₀', hint: '0.03 < 0.05, so we reject. Correct!', correct: true },
      { id: 'c', label: 'The effect is very large', hint: 'p-value says nothing about effect size.' },
      { id: 'd', label: 'Fail to reject the null hypothesis', hint: "0.03 < 0.05, so we don't fail to reject — we reject." },
    ],
    feedback: {
      correct: "McGonagall approves. 'p < α means the result is unlikely under H₀. You reject the null. Precisely correct.'",
      wrong: "McGonagall frowns. 'p = 0.03 is below α = 0.05. That crosses the threshold — we reject H₀. Review hypothesis testing.'"
    }
  },
  {
    id: 4,
    question: "Why do we split data into a training set and a test set?",
    options: [
      { id: 'a', label: 'To make the dataset smaller and faster to process', hint: 'Speed is a side effect, not the reason.' },
      { id: 'b', label: 'To evaluate model performance on unseen data', hint: 'Exactly — the test set simulates real-world use.', correct: true },
      { id: 'c', label: 'Because sklearn requires it', hint: 'The reason is conceptual, not a library requirement.' },
      { id: 'd', label: 'To remove outliers from training', hint: 'Outlier handling is a separate step.' },
    ],
    feedback: {
      correct: "Hermione beams. 'The test set is data the model has never seen. It reveals true generalization, not memorization.'",
      wrong: "Hermione looks disappointed. 'Without a held-out test set you cannot know if your model learned patterns or just memorized the training data.'"
    }
  },
  {
    id: 5,
    question: "A correlation coefficient of –0.9 between two features means:",
    options: [
      { id: 'a', label: 'The features are unrelated', hint: 'Near zero means unrelated; –0.9 is strong.' },
      { id: 'b', label: 'As one increases, the other tends to increase strongly', hint: 'That would be a positive correlation.' },
      { id: 'c', label: 'As one increases, the other tends to decrease strongly', hint: 'Strong negative relationship — correct!', correct: true },
      { id: 'd', label: 'One feature causes the other to decrease', hint: 'Correlation is not causation.' },
    ],
    feedback: {
      correct: "Dumbledore nods wisely. 'Near –1 signals a powerful inverse relationship. You read correlations like a true analyst.'",
      wrong: "Dumbledore strokes his beard. 'Negative correlation means an inverse relationship. –0.9 is near –1: very strong inverse.'"
    }
  }
];
