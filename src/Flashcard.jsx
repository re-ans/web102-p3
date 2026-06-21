import { useState, useEffect } from 'react'
import './App.css'

const normalizeText = (value) => value.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()

const Flashcard = ({ card, onGuessResult, onMastered }) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const [userGuess, setUserGuess] = useState('')
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    setIsFlipped(false)
    setUserGuess('')
    setFeedback('')
  }, [card.id])

  const handleGuessSubmit = (e) => {
    e.preventDefault()
    const normalizedGuess = normalizeText(userGuess)
    const normalizedAnswer = normalizeText(card.answer)

    if (!normalizedGuess) {
      return
    }

    const isCorrect =
      normalizedGuess === normalizedAnswer ||
      normalizedAnswer.includes(normalizedGuess) ||
      normalizedGuess.includes(normalizedAnswer)

    setFeedback(isCorrect ? 'correct' : 'incorrect')
    onGuessResult(isCorrect)
  }

  const getCategoryClass = (cat) => {
    switch (cat) {
      case 'Memory': return 'category-memory';
      case 'Concurrency': return 'category-concurrency';
      case 'Architecture': return 'category-architecture';
      default: return '';
    }
  }

  return (
    <div className="flashcard-wrapper">
      <div className={`flashcard-container ${getCategoryClass(card.category)}`} onClick={() => setIsFlipped(!isFlipped)}>
        <div className={`flashcard-inner ${isFlipped ? 'is-flipped' : ''}`}>
          
          <div className="flashcard-front">
            <span className="category-badge">{card.category}</span>
            <p className="question">{card.question}</p>
          </div>

          <div className="flashcard-back">
            <p className="answer">{card.answer}</p>
          </div>

        </div>
      </div>

      <form className="guess-form" onSubmit={handleGuessSubmit}>
        <input
          type="text"
          value={userGuess}
          onChange={(e) => setUserGuess(e.target.value)}
          placeholder="Enter your guess..."
          className={`guess-input ${feedback}`}
          disabled={isFlipped}
        />
        <button type="submit" className="submit-button" disabled={isFlipped || !userGuess.trim()}>
          Submit Guess
        </button>
      </form>

      <div className="feedback-row" aria-live="polite">
        {feedback === 'correct' && <p className="feedback feedback-correct">Correct. Keep going.</p>}
        {feedback === 'incorrect' && <p className="feedback feedback-incorrect">Not quite. Try again.</p>}
      </div>

      <button className="mastered-button" type="button" onClick={() => onMastered(card)}>
        Mark as mastered
      </button>
    </div>
  )
}

export default Flashcard