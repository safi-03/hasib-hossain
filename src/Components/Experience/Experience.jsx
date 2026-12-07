import './experience.css'

export default function Experience({card}) {
    const {number, text} = card || {}
  return (
    <div className="experience-card glass-card">
      <div>{number}</div>
      <div>{text}</div>
    </div>
  )
}
