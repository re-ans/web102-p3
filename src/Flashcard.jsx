import { useState, useEffect } from 'react'
import './App.css'

const Flashcard = ({ question, answer, category }) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const [userGuess, setUserGuess] = useState('')
  const [feedback, setFeedback] = useState('') // 'correct', 'incorrect', or ''

  // Reset state when the card changes
  useEffect(() => {
    setIsFlipped(false)
    setUserGuess('')
    setFeedback('')
  }, [question])

  const handleGuessSubmit = (e) => {
    e.preventDefault()
    // Simple validation (can be upgraded to fuzzy matching later)
    if (userGuess.toLowerCase().trim() === answer.toLowerCase().trim()) {
      setFeedback('correct')
    } else {
      setFeedback('incorrect')
    }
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
      <div className={`flashcard-container ${getCategoryClass(category)}`} onClick={() => setIsFlipped(!isFlipped)}>
        <div className={`flashcard-inner ${isFlipped ? 'is-flipped' : ''}`}>
          
          <div className="flashcard-front">
            <span className="category-badge">{category}</span>
            <p className="question">{question}</p>
          </div>

          <div className="flashcard-back">
            <p className="answer">{answer}</p>
          </div>

        </div>
      </div>

      {/* Input Form Below the Card */}
      <form className="guess-form" onSubmit={handleGuessSubmit}>
        <input 
          type="text" 
          value={userGuess}
          onChange={(e) => setUserGuess(e.target.value)}
          placeholder="Enter your guess..."
          className={`guess-input ${feedback}`}
          disabled={isFlipped}
        />
        <button type="submit" className="submit-button" disabled={isFlipped || !userGuess}>
          Submit Guess
        </button>
      </form>
      
    </div>
  )
}

export default Flashcard