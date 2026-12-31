export type Question = {
  id: number
  prompt: string
  answers: string[]
  correctAnswer: string
}

export const questions: Question[] = [
  {
    id: 1,
    prompt: 'Which planet is known as the Red Planet?',
    answers: ['Venus', 'Mars', 'Jupiter', 'Mercury'],
    correctAnswer: 'Mars',
  },
  {
    id: 2,
    prompt: 'What is the largest planet in our solar system?',
    answers: ['Saturn', 'Earth', 'Jupiter', 'Neptune'],
    correctAnswer: 'Jupiter',
  },
  {
    id: 3,
    prompt: 'Which galaxy contains our solar system?',
    answers: ['Andromeda', 'Whirlpool', 'Milky Way', 'Sombrero'],
    correctAnswer: 'Milky Way',
  },
  {
    id: 4,
    prompt: 'What is the name of Earth’s natural satellite?',
    answers: ['The Moon', 'Titan', 'Europa', 'Phobos'],
    correctAnswer: 'The Moon',
  },
]
