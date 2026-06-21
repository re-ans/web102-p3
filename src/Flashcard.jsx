import { useState, useEffect } from 'react'
import './App.css'

const Flashcard = ({ question, answer, category }) => {
  const [isFlipped, setIsFlipped] = useState(false)

  // Reset the flip state whenever a new card is drawn
  useEffect(() => {
    setIsFlipped(false)
  }, [question])

  // Map the category to a specific CSS class for dynamic coloring
  const getCategoryClass = (cat) => {
    switch (cat) {
      case 'Memory': return 'category-memory';
      case 'Concurrency': return 'category-concurrency';
      case 'Architecture': return 'category-architecture';
      default: return '';
    }
  }

  return (
    <div className={`flashcard-container ${getCategoryClass(category)}`} onClick={() => setIsFlipped(!isFlipped)}>
      <div className={`flashcard-inner ${isFlipped ? 'is-flipped' : ''}`}>
        
        {/* FRONT OF CARD */}
        <div className="flashcard-front">
          <span className="category-badge">{category}</span>
          <p className="question">{question}</p>
        </div>

        {/* BACK OF CARD */}
        <div className="flashcard-back">
          <p className="answer">{answer}</p>
        </div>

      </div>
    </div>
  )
}

export default Flashcard