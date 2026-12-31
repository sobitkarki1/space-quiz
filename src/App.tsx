import { useState } from 'react'
import { questions } from './questions'

export default function App() {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [complete, setComplete] = useState(false)

  const question = questions[questionIndex]

  function chooseAnswer(answer: string) {
    if (selectedAnswer) return
    setSelectedAnswer(answer)
    if (answer === question.correctAnswer) setScore((current) => current + 1)
  }

  function nextQuestion() {
    if (questionIndex === questions.length - 1) {
      setComplete(true)
      return
    }
    setQuestionIndex((current) => current + 1)
    setSelectedAnswer(null)
  }

  function restart() {
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setComplete(false)
  }

  if (complete) {
    return (
      <main className="quiz-shell">
        <section className="quiz-card results" aria-live="polite">
          <span className="eyebrow">Mission complete</span>
          <div className="planet planet-results" aria-hidden="true" />
          <h1>{score === questions.length ? 'Perfect orbit!' : 'Flight check complete'}</h1>
          <p className="result-score">You scored <strong>{score}</strong> / {questions.length}</p>
          <button className="primary-button" onClick={restart}>Try again</button>
        </section>
      </main>
    )
  }

  return (
    <main className="quiz-shell">
      <section className="quiz-card">
        <header className="quiz-header">
          <div>
            <span className="eyebrow">Space quiz</span>
            <p className="progress-label">Question {questionIndex + 1} of {questions.length}</p>
          </div>
          <div className="score">Score <strong>{score}</strong></div>
        </header>

        <div className="progress-track" aria-label={`Question ${questionIndex + 1} of ${questions.length}`}>
          <div
            className="progress-fill"
            style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div className="planet" aria-hidden="true" />
        <h1>{question.prompt}</h1>

        <div className="answers">
          {question.answers.map((answer) => {
            const isSelected = selectedAnswer === answer
            const isCorrect = answer === question.correctAnswer
            const showCorrect = selectedAnswer !== null && isCorrect
            const showIncorrect = isSelected && !isCorrect

            return (
              <button
                key={answer}
                type="button"
                aria-label={answer}
                className={[
                  'answer-button',
                  showCorrect ? 'correct' : '',
                  showIncorrect ? 'incorrect' : '',
                ].join(' ').trim()}
                onClick={() => chooseAnswer(answer)}
                disabled={selectedAnswer !== null}
              >
                <span className="answer-letter">
                  {String.fromCharCode(65 + question.answers.indexOf(answer))}
                </span>
                <span>{answer}</span>
              </button>
            )
          })}
        </div>

        {selectedAnswer !== null && (
          <button className="primary-button" onClick={nextQuestion}>
            {questionIndex === questions.length - 1 ? 'See results' : 'Next question'}
          </button>
        )}
      </section>
    </main>
  )
}
