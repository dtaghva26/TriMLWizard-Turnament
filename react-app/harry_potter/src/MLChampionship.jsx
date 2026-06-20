import React, { useState } from 'react';
import { ChevronRight, BookOpen, Users, Trophy, Zap, AlertCircle, CheckCircle } from 'lucide-react';
import sortingHatBg from './assets/sortinghat.jpg';
export default function MLChampionship() {
    
  const [gameState, setGameState] = useState('intro');
  const [currentRound, setCurrentRound] = useState(1);
  const [playerScore, setPlayerScore] = useState(0);
  const [dracoScore, setDracoScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [mentorMessage, setMentorMessage] = useState(null);

  const rounds = [
    {
      round: 1,
      title: "Round 1: The Linear Regression Duel",
      setting: "Hogwarts Arena - The Great Hall transformed into a tournament stage",
      bgGradient: 'linear-gradient(135deg, rgba(88,28,135,0.85) 0%, rgba(30,27,75,0.85) 100%)',
      mentor: "Hermione",
      challenge: "A real estate company needs to predict house prices. You have: square footage, bedrooms, bathrooms, age. Draco claims Ridge Regression is superior—prove him wrong with the simpler, more elegant solution.",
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
          hint: "Draco's choice—adds unnecessary complexity.",
          feedback: "Hermione frowns. 'Ridge adds regularization, but why add complexity when the data doesn't need it? That's Draco's style—overengineering.'"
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
      setting: "The Dueling Chamber - Magical data floats around you and Draco",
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
          hint: "Draco's lazy approach—leads to errors.",
          feedback: "Dumbledore's eyes glow with disappointment. 'Ignoring them? That's how Draco operates—recklessly. Your model will crash.'"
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
      setting: "The Library - Ancient ML tomes glow as you strategize",
      bgGradient: 'linear-gradient(135deg, rgba(139,92,246,0.85) 0%, rgba(30,27,75,0.85) 100%)',
      mentor: "McGonagall",
      challenge: "Your features have wildly different scales: age (0-100), salary (0-500000). Draco skips scaling entirely. What do you do?",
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
          label: "MinMaxScaler (0-1 range)",
          correct: true,
          dracoWould: false,
          hint: "Also valid, bounds everything between 0 and 1.",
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
          label: "Log transformation",
          correct: false,
          dracoWould: false,
          hint: "Not needed for linear regression with linear data.",
          feedback: "McGonagall frowns. 'Log transformation is for skewed distributions, not routine scaling. You're overthinking this.'"
        }
      ]
    }
  ];

  const handleSelectAnswer = (optionId) => {
    setSelectedAnswer(optionId);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;

    const currentChallenge = rounds[currentRound - 1];
    const selectedOption = currentChallenge.options.find(o => o.id === selectedAnswer);
    
    if (selectedOption.correct) {
      setPlayerScore(playerScore + 10);
      setMentorMessage({
        mentor: currentChallenge.mentor,
        text: selectedOption.feedback,
        type: 'success'
      });
    } else {
      setDracoScore(dracoScore + 10);
      setMentorMessage({
        mentor: "Draco",
        text: `Draco smirks. 'Wrong again. My approach is superior.' ${selectedOption.feedback}`,
        type: 'error'
      });
    }

    setShowFeedback(true);
  };

  const handleNextRound = () => {
    if (currentRound < rounds.length) {
      setCurrentRound(currentRound + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setMentorMessage(null);
    } else {
      setGameState('tournament');
    }
  };

  // Intro Screen
  if (gameState === 'intro') {
    return (
      <div style={{
        minHeight: '100vh',
        background: `linear-gradient(to bottom right, rgba(88, 28, 135, 0.82), rgba(55, 48, 163, 0.82), rgba(15, 23, 42, 0.82)), url(${sortingHatBg}) center / cover no-repeat`,
        padding: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <div style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h1 style={{
              fontSize: '48px',
              fontWeight: 'bold',
              background: 'linear-gradient(to right, rgb(251, 191, 36), rgb(253, 224, 71))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              margin: '0 0 8px',
              lineHeight: '1.2'
            }}>
              The ML Championship
            </h1>
            <p style={{ fontSize: '20px', color: 'rgb(196, 181, 253)', marginBottom: '16px', lineHeight: '1.5' }}>
              At Hogwarts School of Machine Learning & Witchcraft
            </p>
          </div>

          <div style={{
            background: 'rgba(30, 41, 59, 0.6)',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(168, 85, 247, 0.5)',
            borderRadius: '12px',
            padding: '32px',
            marginBottom: '24px'
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: 'rgb(251, 146, 60)', marginBottom: '16px' }}>
              📜 The Challenge
            </h2>
            <p style={{ color: 'rgb(226, 232, 240)', marginBottom: '16px', lineHeight: '1.7' }}>
              For years, <span style={{ color: 'rgb(248, 113, 113)', fontWeight: 'bold' }}>Draco Malfoy</span> has dominated the Hogwarts ML Championship. His methods are flashy but sloppy. His algorithms are complex but unnecessary.
            </p>
            <p style={{ color: 'rgb(226, 232, 240)', marginBottom: '16px', lineHeight: '1.7' }}>
              This year, <span style={{ color: 'rgb(96, 165, 250)', fontWeight: 'bold' }}>you</span> are competing. You'll face him in <span style={{ color: 'rgb(251, 146, 60)', fontWeight: 'bold' }}>3 tournament rounds</span>, solving real ML problems. Your mentors—Hermione, Dumbledore, and McGonagall—will guide you.
            </p>
            <p style={{ color: 'rgb(203, 213, 225)', fontStyle: 'italic', lineHeight: '1.6' }}>
              Winner takes the Golden Algorithm Trophy. Let's prove that elegant, thoughtful code beats brute force and arrogance.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.2)', border: '1px solid rgba(59, 130, 246, 0.5)', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
              <BookOpen style={{ width: '24px', height: '24px', color: 'rgb(96, 165, 250)', margin: '0 auto 8px' }} />
              <p style={{ fontSize: '14px', color: 'rgb(147, 197, 253)', fontWeight: '600' }}>Learn sklearn</p>
            </div>
            <div style={{ background: 'rgba(168, 85, 247, 0.2)', border: '1px solid rgba(168, 85, 247, 0.5)', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
              <Users style={{ width: '24px', height: '24px', color: 'rgb(168, 85, 247)', margin: '0 auto 8px' }} />
              <p style={{ fontSize: '14px', color: 'rgb(196, 181, 253)', fontWeight: '600' }}>Mentor Guidance</p>
            </div>
            <div style={{ background: 'rgba(251, 146, 60, 0.2)', border: '1px solid rgba(251, 146, 60, 0.5)', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
              <Trophy style={{ width: '24px', height: '24px', color: 'rgb(251, 146, 60)', margin: '0 auto 8px' }} />
              <p style={{ fontSize: '14px', color: 'rgb(254, 215, 170)', fontWeight: '600' }}>Beat Draco</p>
            </div>
          </div>

          <button
            onClick={() => setGameState('challenge')}
            style={{
              width: '100%',
              background: 'linear-gradient(to right, rgb(217, 119, 6), rgb(234, 179, 8))',
              color: 'rgb(17, 24, 39)',
              fontWeight: 'bold',
              padding: '16px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '18px',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            Begin Tournament <ChevronRight style={{ width: '20px', height: '20px' }} />
          </button>
        </div>
      </div>
    );
  }

  // Challenge Screen
  if (gameState === 'challenge') {
    const challenge = rounds[currentRound - 1];

    return (
      <div style={{
        minHeight: '100vh',
        background: challenge.bgGradient,
        backgroundAttachment: 'fixed',
        padding: '24px',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <div style={{ maxWidth: '1024px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <div style={{ color: 'rgb(192, 132, 250)', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
                  {challenge.setting}
                </div>
                <h1 style={{ fontSize: '36px', fontWeight: 'bold', background: 'linear-gradient(to right, rgb(251, 191, 36), rgb(253, 224, 71))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0, lineHeight: '1.2' }}>
                  {challenge.title}
                </h1>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'rgb(148, 163, 184)', fontSize: '14px', marginBottom: '8px', lineHeight: '1.4' }}>Round {currentRound}/3</p>
                <div style={{ display: 'flex', gap: '16px', fontSize: '20px', fontWeight: 'bold' }}>
                  <div><span style={{ color: 'rgb(96, 165, 250)' }}>You:</span> <span style={{ color: 'rgb(251, 146, 60)' }}>{playerScore}</span></div>
                  <div><span style={{ color: 'rgb(248, 113, 113)' }}>Draco:</span> <span style={{ color: 'rgb(203, 213, 225)' }}>{dracoScore}</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* Mentor Intro */}
          <div style={{ background: 'rgba(168, 85, 247, 0.2)', borderLeft: '4px solid rgb(168, 85, 247)', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
            <p style={{ color: 'rgb(226, 232, 240)' }}>
              <span style={{ fontWeight: 'bold', color: 'rgb(196, 181, 253)' }}>{challenge.mentor}:</span> "{challenge.challenge}"
            </p>
          </div>

          {/* Challenge */}
          <div style={{ background: 'rgba(30, 41, 59, 0.6)', backdropFilter: 'blur(10px)', border: '1px solid rgb(51, 65, 85)', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', margin: '0 0 24px', lineHeight: '1.4' }}>{challenge.question}</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {challenge.options.map(option => (
                <button
                  key={option.id}
                  onClick={() => handleSelectAnswer(option.id)}
                  disabled={showFeedback}
                  style={{
                    textAlign: 'left',
                    padding: '16px',
                    borderRadius: '8px',
                    border: selectedAnswer === option.id ? '2px solid rgb(251, 146, 60)' : '2px solid rgb(71, 85, 105)',
                    background: selectedAnswer === option.id ? 'rgba(251, 146, 60, 0.1)' : 'rgba(51, 65, 85, 0.3)',
                    cursor: showFeedback ? 'not-allowed' : 'pointer',
                    opacity: showFeedback ? 0.5 : 1,
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ width: '20px', height: '20px', minWidth: '20px', borderRadius: '50%', border: '2px solid', borderColor: selectedAnswer === option.id ? 'rgb(251, 146, 60)' : 'rgb(71, 85, 105)', background: selectedAnswer === option.id ? 'rgb(251, 146, 60)' : 'transparent', marginTop: '4px' }} />
                    <div>
                      <p style={{ fontWeight: '600', color: 'white', fontSize: '16px', lineHeight: '1.4' }}>{option.label}</p>
                      <p style={{ fontSize: '14px', color: 'rgb(148, 163, 184)', marginTop: '4px', lineHeight: '1.4' }}>{option.hint}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {!showFeedback && (
              <button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                style={{
                  width: '100%',
                  marginTop: '24px',
                  background: 'linear-gradient(to right, rgb(37, 99, 235), rgb(59, 130, 246))',
                  color: 'white',
                  fontWeight: 'bold',
                  padding: '12px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: selectedAnswer ? 'pointer' : 'not-allowed',
                  opacity: selectedAnswer ? 1 : 0.5,
                  fontSize: '16px'
                }}
              >
                Submit Answer
              </button>
            )}
          </div>

          {/* Mentor Feedback */}
          {showFeedback && mentorMessage && (
            <div style={{
              borderRadius: '12px',
              padding: '24px',
              marginBottom: '24px',
              border: '2px solid',
              borderColor: mentorMessage.type === 'success' ? 'rgba(16, 185, 129, 0.5)' : 'rgba(239, 68, 68, 0.5)',
              background: mentorMessage.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'
            }}>
              <p style={{
                fontWeight: 'bold',
                marginBottom: '8px',
                lineHeight: '1.4',
                color: mentorMessage.type === 'success' ? 'rgb(16, 185, 129)' : 'rgb(239, 68, 68)'
              }}>
                {mentorMessage.mentor}:
              </p>
              <p style={{ color: 'rgb(226, 232, 240)', lineHeight: '1.6' }}>{mentorMessage.text}</p>
            </div>
          )}

          {showFeedback && (
            <button
              onClick={handleNextRound}
              style={{
                width: '100%',
                background: 'linear-gradient(to right, rgb(126, 34, 206), rgb(79, 70, 229))',
                color: 'white',
                fontWeight: 'bold',
                padding: '12px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              {currentRound < rounds.length ? 'Next Round' : 'See Final Results'}
            </button>
          )}
        </div>
      </div>
    );
  }

  // Tournament Results Screen
  if (gameState === 'tournament') {
    const playerWins = playerScore > dracoScore;

    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom right, rgb(88, 28, 135), rgb(55, 48, 163), rgb(15, 23, 42))',
        padding: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <div style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <Trophy style={{ width: '80px', height: '80px', margin: '0 auto 16px', color: playerWins ? 'rgb(251, 146, 60)' : 'rgb(148, 163, 184)' }} />
            <h1 style={{
              fontSize: '48px',
              fontWeight: 'bold',
              margin: '0 0 16px',
              lineHeight: '1.2',
              color: playerWins ? 'rgb(251, 146, 60)' : 'rgb(148, 163, 184)'
            }}>
              {playerWins ? 'Champion!' : 'Defeated...'}
            </h1>
          </div>

          <div style={{
            background: 'rgba(30, 41, 59, 0.6)',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(168, 85, 247, 0.5)',
            borderRadius: '12px',
            padding: '32px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
              <div style={{
                textAlign: 'center',
                padding: '16px',
                borderRadius: '8px',
                background: playerWins ? 'rgba(59, 130, 246, 0.2)' : 'rgba(51, 65, 85, 0.3)',
                border: playerWins ? '1px solid rgba(59, 130, 246, 0.5)' : 'none'
              }}>
                <p style={{ color: 'rgb(148, 163, 184)', marginBottom: '8px' }}>Your Score</p>
                <p style={{ fontSize: '32px', fontWeight: 'bold', color: 'rgb(96, 165, 250)' }}>{playerScore}</p>
              </div>
              <div style={{
                textAlign: 'center',
                padding: '16px',
                borderRadius: '8px',
                background: !playerWins ? 'rgba(239, 68, 68, 0.2)' : 'rgba(51, 65, 85, 0.3)',
                border: !playerWins ? '1px solid rgba(239, 68, 68, 0.5)' : 'none'
              }}>
                <p style={{ color: 'rgb(148, 163, 184)', marginBottom: '8px' }}>Draco's Score</p>
                <p style={{ fontSize: '32px', fontWeight: 'bold', color: 'rgb(248, 113, 113)' }}>{dracoScore}</p>
              </div>
            </div>

            <div style={{ borderTop: '1px solid rgb(51, 65, 85)', paddingTop: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: 'white', margin: '0 0 16px', lineHeight: '1.4' }}>📖 What You Learned</h2>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'rgb(203, 213, 225)' }}>
                <li style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ color: 'rgb(16, 185, 129)' }}>✓</span>
                  <span>Linear Regression is elegant and interpretable for linear relationships</span>
                </li>
                <li style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ color: 'rgb(16, 185, 129)' }}>✓</span>
                  <span>Handling missing data requires thoughtfulness, not negligence</span>
                </li>
                <li style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ color: 'rgb(16, 185, 129)' }}>✓</span>
                  <span>Feature scaling prevents bias toward high-magnitude features</span>
                </li>
                <li style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ color: 'rgb(16, 185, 129)' }}>✓</span>
                  <span>Simple, well-understood solutions beat complex ones</span>
                </li>
              </ul>
            </div>

            {playerWins && (
              <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(251, 146, 60, 0.2)', border: '1px solid rgba(251, 146, 60, 0.5)', borderRadius: '8px' }}>
                <p style={{ color: 'rgb(254, 215, 170)', fontStyle: 'italic', lineHeight: '1.6' }}>
                  "Congratulations," Dumbledore says, placing the Golden Algorithm trophy in your hands. "You've learned that true mastery lies not in complexity, but in understanding. Draco could learn much from you."
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              setGameState('intro');
              setCurrentRound(1);
              setPlayerScore(0);
              setDracoScore(0);
              setSelectedAnswer(null);
              setShowFeedback(false);
              setMentorMessage(null);
            }}
            style={{
              width: '100%',
              background: 'linear-gradient(to right, rgb(126, 34, 206), rgb(79, 70, 229))',
              color: 'white',
              fontWeight: 'bold',
              padding: '12px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }
}