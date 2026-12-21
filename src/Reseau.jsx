import { Server, Monitor, Laptop, Router, Printer } from 'lucide-react'
import { useReducedMotion } from 'motion/react'

const noeuds = [
  { x: 200, y: 140, Icon: Router, nom: 'Routeur' },
  { x: 60, y: 50, Icon: Server, nom: 'Serveur' },
  { x: 340, y: 50, Icon: Monitor, nom: 'Poste 1' },
  { x: 60, y: 230, Icon: Printer, nom: 'Imprimante' },
  { x: 340, y: 230, Icon: Laptop, nom: 'Poste 2' },
]

export default function Reseau() {
  const calme = useReducedMotion()
  return (
    <svg viewBox="0 0 400 290" className="w-full" role="img" aria-label="Schéma d'un réseau local : serveur, postes et imprimante reliés à un routeur">
      {noeuds.slice(1).map((n, i) => {
        const d = `M${n.x} ${n.y} L200 140`
        return (
          <g key={n.nom}>
            <path d={d} fill="none" stroke="var(--mint)" strokeWidth="2" className="flux" />
            {!calme && <circle r="5" fill="var(--accent)">
              <animateMotion dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={d} />
            </circle>}
          </g>
        )
      })}
      {noeuds.map(({ x, y, Icon, nom }) => (
        <g key={nom}>
          <circle cx={x} cy={y} r="29" fill="var(--card)" stroke="var(--line)" strokeWidth="2" />
          <Icon x={x - 13} y={y - 13} width="26" height="26" color="var(--ink)" />
          <text x={x} y={y + 46} textAnchor="middle" fontSize="12" fill="var(--muted)">{nom}</text>
        </g>
      ))}
    </svg>
  )
}
