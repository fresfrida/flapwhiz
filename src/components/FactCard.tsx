import type { Question } from '../../shared/types.ts'

/** After a wrong answer: the full correct fact, answer in green, so the child sees it right. */
export function FactCard({ question }: { question: Question }) {
  const sum = question.text.replace(/\s*=\s*\?\s*$/, '')
  return (
    <div className="factcard" role="status">
      <span>{sum} = </span><span className="factcard__answer">{question.answer}</span>
    </div>
  )
}
