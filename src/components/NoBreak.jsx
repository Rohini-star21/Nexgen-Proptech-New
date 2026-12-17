// Keeps hyphenated words together so a heading never splits "Real-" / "Estate".
// Usage: <h1><NoBreak text={title} /></h1>
export default function NoBreak({ text }) {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? <span key={i} className="nb">{part}</span> : part
  )
}
