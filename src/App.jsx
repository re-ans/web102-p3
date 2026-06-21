import { useEffect, useState } from 'react'
import Flashcard from './Flashcard'
import './App.css'

const initialCards = [
  { id: 1, category: 'Architecture', question: 'What is a Process?', answer: 'An instance of a program in execution, consisting of an address space, execution state, and OS resources.' },
  { id: 2, category: 'Concurrency', question: 'What is a Thread?', answer: 'A single execution sequence that represents a separately schedulable task within a process.' },
  { id: 3, category: 'Memory', question: 'What is Virtual Memory?', answer: 'An abstraction that gives each process the illusion of a large, private, contiguous address space.' },
  { id: 4, category: 'Memory', question: 'What causes a Page Fault?', answer: 'Occurs when a process attempts to access a memory page that is not currently mapped into physical RAM.' },
  { id: 5, category: 'Concurrency', question: 'What is a Critical Section?', answer: 'A piece of code that accesses shared data/resources and must not be concurrently executed by more than one thread.' },
  { id: 6, category: 'Concurrency', question: 'What are the four necessary conditions for Deadlock?', answer: 'Mutual exclusion, Hold and wait, No preemption, and Circular wait.' }
]

const shuffleCards = (cards) => [...cards].sort(() => Math.random() - 0.5)

function App() {
  const [deck, setDeck] = useState(initialCards)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentStreak, setCurrentStreak] = useState(0)
  const [longestStreak, setLongestStreak] = useState(0)
  const [masteredCards, setMasteredCards] = useState([])

  const currentCard = deck[currentIndex]

  useEffect(() => {
    if (deck.length === 0) {
      setCurrentIndex(0)
      return
    }

    if (currentIndex > deck.length - 1) {
      setCurrentIndex(deck.length - 1)
    }
  }, [deck, currentIndex])

  const handleNextCard = () => {
    if (currentIndex < deck.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handlePrevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const handleShuffle = () => {
    setDeck((currentDeck) => shuffleCards(currentDeck))
    setCurrentIndex(0)
  }

  const handleResetDeck = () => {
    setDeck(initialCards)
    setCurrentIndex(0)
    setCurrentStreak(0)
    setLongestStreak(0)
    setMasteredCards([])
  }

  const handleGuessResult = (isCorrect) => {
    if (isCorrect) {
      setCurrentStreak((previousStreak) => {
        const nextStreak = previousStreak + 1
        setLongestStreak((previousLongest) => Math.max(previousLongest, nextStreak))
        return nextStreak
      })
      return
    }

    setCurrentStreak(0)
  }

  const handleMastered = (cardToRemove) => {
    const nextDeck = deck.filter((card) => card.id !== cardToRemove.id)

    setDeck(nextDeck)
    setCurrentIndex((previousIndex) => {
      if (nextDeck.length === 0) {
        return 0
      }

      return Math.min(previousIndex, nextDeck.length - 1)
    })
    setMasteredCards((currentMastered) => {
      if (currentMastered.some((card) => card.id === cardToRemove.id)) {
        return currentMastered
      }

      return [...currentMastered, cardToRemove]
    })
  }

  const atDeckStart = currentIndex === 0
  const atDeckEnd = currentIndex === deck.length - 1
  const hasCards = deck.length > 0

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <h1>CS 439: Operating Systems</h1>
        <p>Test your knowledge on concurrency, memory management, and OS architecture.</p>
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Current card</span>
            <strong>{hasCards ? `${currentIndex + 1} / ${deck.length}` : 'Deck complete'}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Current streak</span>
            <strong>{currentStreak}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Longest streak</span>
            <strong>{longestStreak}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Mastered</span>
            <strong>{masteredCards.length}</strong>
          </div>
        </div>
      </section>

      {hasCards ? (
        <Flashcard
          card={currentCard}
          onGuessResult={handleGuessResult}
          onMastered={handleMastered}
        />
      ) : (
        <section className="empty-state">
          <h2>You mastered the deck</h2>
          <p>Reset the cards to study again, or keep the completed streak as your score.</p>
          <button className="primary-button" onClick={handleResetDeck}>
            Restore all cards
          </button>
        </section>
      )}

      <section className="deck-controls">
        <button
          className="nav-button"
          onClick={handlePrevCard}
          disabled={!hasCards || atDeckStart}
        >
          Previous
        </button>
        <button
          className="nav-button secondary"
          onClick={handleShuffle}
          disabled={!hasCards}
        >
          Shuffle deck
        </button>
        <button
          className="nav-button"
          onClick={handleNextCard}
          disabled={!hasCards || atDeckEnd}
        >
          Next
        </button>
      </section>
    </main>
  )
}

export default App