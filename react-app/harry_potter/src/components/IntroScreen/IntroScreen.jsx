import { ChevronRight, BookOpen, Star, CheckCircle } from 'lucide-react';
import './IntroScreen.css';

const badges = [
  { icon: BookOpen, className: 'badge badge--blue', label: '5 Questions' },
  { icon: Star,     className: 'badge badge--gold', label: 'Pass: 4 / 5' },
  { icon: CheckCircle, className: 'badge badge--green', label: 'Unlock Arena' },
];

export default function IntroScreen({ onStart }) {
  return (
    <div className="intro-page">
      <div className="intro-container">
        <div className="intro-hero">
          <Star className="intro-star-icon" />
          <h1 className="intro-title">Qualifier Round</h1>
          <p className="intro-subtitle">Hogwarts Statistics Trial — Entry Gate to the ML Championship</p>
        </div>

        <div className="intro-card">
          <h2 className="intro-card-heading">📜 Before You Can Challenge Draco...</h2>
          <p className="intro-card-body">
            The Hogwarts board requires every competitor to pass a{' '}
            <span className="highlight-gold">Statistics Qualifier</span> before entering the ML
            Championship. Only candidates who truly understand the foundations may face Draco Malfoy.
          </p>
          <p className="intro-card-body intro-card-body--secondary">
            You will face <strong className="text-white">5 questions</strong> covering mean, standard
            deviation, p-values, train/test splits, and correlation. Score{' '}
            <strong className="highlight-gold">4 or higher</strong> to earn your entry.
          </p>
        </div>

        <div className="badge-grid">
          {badges.map(({ icon: Icon, className, label }) => (
            <div key={label} className={className}>
              <Icon className="badge__icon" />
              <p className="badge__label">{label}</p>
            </div>
          ))}
        </div>

        <button className="btn-primary" onClick={onStart}>
          Begin Qualifier <ChevronRight className="btn-primary__icon" />
        </button>
      </div>
    </div>
  );
}
