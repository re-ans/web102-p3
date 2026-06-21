import { useState } from 'react'
import Flashcard from './Flashcard'
import './App.css'

const cs439Cards = [
  { 
    category: "Architecture",
    question: "What is a Process?", 
    answer: "An instance of a program in execution, consisting of an address space, execution state, and OS resources." 
  },
  { 
    category: "Concurrency",
    question: "What is a Thread?", 
    answer: "A single execution sequence that represents a separately schedulable task within a process." 
  },
  { 
    category: "Memory",
    question: "What is Virtual Memory?", 
    answer: "An abstraction that gives each process the illusion of a large, private, contiguous address space." 
  },
  { 
    category: "Memory",
    question: "What causes a Page Fault?", 
    answer: "Occurs when a process attempts to access a memory page that is not currently mapped into physical RAM." 
  },
  { 
    category: "Concurrency",
    question: "What is a Critical Section?", 
    answer: "A piece of code that accesses shared data/resources and must not be concurrently executed by more than one thread." 
  },
  { 
    category: "Concurrency",
    question: "What are the four necessary conditions for Deadlock?", 
    answer: "Mutual exclusion, Hold and wait, No preemption, and Circular wait." 
  }
]

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Picks a random card that isn't the current one
  const handleNextCard = () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * cs439Cards.length);
    } while (nextIndex === currentIndex && cs439Cards.length > 1);
    
    setCurrentIndex(nextIndex);
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>Operating Systems</h1>
        <br></br>
        <p>Test your knowledge on concurrency, memory management, and OS architecture.</p>
        <p>Total Cards: {cs439Cards.length}</p>
      </div>

      <Flashcard 
        question={cs439Cards[currentIndex].question} 
        answer={cs439Cards[currentIndex].answer} 
        category={cs439Cards[currentIndex].category}
      />

      <button className="next-button" onClick={handleNextCard}>
        Next Card ➔
      </button>
    </div>
  )
}

export default App