import { FaLongArrowAltRight } from "react-icons/fa";
import './searchconsole.css'
export default function SearchConsole( {searchConsole}) {
    const {title, clicksCurrent, clicksPrevious, period} = searchConsole || {}
    console.log(searchConsole)
  return (
    <div className="glass-card console-card">
        <h2>{title}</h2>
        <p>{clicksCurrent}<FaLongArrowAltRight className="text-icon" /> {clicksPrevious}</p>
        <p>Click</p>
        <p>{period}</p>
    </div>
  )
}
