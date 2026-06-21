import { useState } from 'react'
import Flashcard from './Flashcard'
import './App.css'

// Keep your original array outside the component
const cs439Cards = [
  { category: "Architecture", question: "What is a Process?", answer: "An instance of a program in execution, consisting of an address space, execution state, and OS resources." },
  { category: "Concurrency", question: "What is a Thread?", answer: "A single execution sequence that represents a separately schedulable task within a process." },
  { category: "Memory", question: "What is Virtual Memory?", answer: "An abstraction that gives each process the illusion of a large, private, contiguous address space." },
  { category: "Memory", question: "What causes a Page Fault?", answer: "Occurs when a process attempts to access a memory page that is not currently mapped into physical RAM." },
  { category: "Concurrency", question: "What is a Critical Section?", answer: "A piece of code that accesses shared data/resources and must not be concurrently executed by more than one thread." },
  { category: "Concurrency", question: "What are the four necessary conditions for Deadlock?", answer: "Mutual exclusion, Hold and wait, No preemption, and Circular wait." }
]

function App() {
  const [deck, setDeck] = useState(cs439Cards)
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleNextCard = () => {
    if (currentIndex < deck.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  }

  const handlePrevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }

  // Shuffles the deck and resets to the first card
  const handleShuffle = () => {
    const shuffledDeck = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffledDeck);
    setCurrentIndex(0);
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>CS 439: Operating Systems</h1>
        <p>Test your knowledge on concurrency, memory management, and OS architecture.</p>
        <p>Card {currentIndex + 1} of {deck.length}</p>
      </div>

      {/* Notice we now pass props from 'deck' instead of 'cs439Cards' */}
      <Flashcard 
        question={deck[currentIndex].question} 
        answer={deck[currentIndex].answer} 
        category={deck[currentIndex].category}
      />

      <div className="button-group">
        <button 
          className="nav-button" 
          onClick={handlePrevCard} 
          disabled={currentIndex === 0}
        >
          ⬅ Back
        </button>
        <button 
          className="nav-button" 
          onClick={handleNextCard} 
          disabled={currentIndex === deck.length - 1}
        >
          Next ➔
        </button>
        <button 
          className="nav-button shuffle-button" 
          onClick={handleShuffle}
        >
          🔀 Shuffle
        </button>
      </div>
    </div>
  )
}

export default App