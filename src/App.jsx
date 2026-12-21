import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { House, FolderKanban, Route, Cpu, Send, Sun, Moon, Phone, Mail, ArrowUpRight, Copy, Check, GraduationCap, MapPin, Network } from 'lucide-react'
import photo from './assets/photo.webp'
import Reseau from './Reseau.jsx'
import { PROFIL, ROLES, PROJETS, COMPETENCES, RESEAUX, AUTRES, INTERETS, PARCOURS } from './data.js'

const VUES = [
  { id: 'accueil', nom: 'Accueil', Icon: House },
  { id: 'projets', nom: 'Projets', Icon: FolderKanban },
  { id: 'parcours', nom: 'Parcours', Icon: Route },
  { id: 'competences', nom: 'Compétences', Icon: Cpu },
  { id: 'contact', nom: 'Contact', Icon: Send },
]

const liste = { show: { transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 130, damping: 18 } } }
const Bloc = ({ className = '', ...p }) => <motion.div variants={item} className={`card p-6 md:p-7 ${className}`} {...p} />
const Titre = ({ sur, children }) => (
  <motion.header variants={item} className="mb-7">
    <p className="label">{sur}</p>
    <h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight mt-2 text-balance">{children}</h1>
  </motion.header>
)
const lireVue = () => VUES.find(v => '#' + v.id === location.hash)?.id ?? 'accueil'

function Role() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % ROLES.length), 2600); return () => clearInterval(t) }, [])
  return (
    <span className="block h-9 overflow-hidden text-accent font-mono text-base md:text-xl">
      <AnimatePresence mode="wait">
        <motion.span key={i} className="block" initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -28, opacity: 0 }}>
          {ROLES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Accueil() {
  const technos = [...new Set(Object.values(COMPETENCES).flat())]
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-3">
        <Bloc className="lg:col-span-2 flex flex-col justify-center">
          <p className="label">{PROFIL.titre} · {PROFIL.pays}</p>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight leading-[1.05] my-4">
            Traoré Zakaria<br /><span className="text-accent">Abdoul Faride</span>
          </h1>
          <p className="text-muted text-lg">Je conçois des</p>
          <Role />
          <div className="flex flex-wrap gap-3 mt-6">
            <a className="btn btn-main" href="#projets">Voir mes projets <ArrowUpRight size={18} /></a>
            <a className="btn" href="#contact">Me contacter</a>
          </div>
        </Bloc>
        <Bloc className="grid place-items-center">
          <motion.div className="ring rounded-[28px] p-[3px] w-full max-w-72" whileHover={{ scale: 1.03, rotate: -1 }}>
            <img src={photo} alt={`Portrait de ${PROFIL.nom}`} width="640" height="759" className="block w-full h-auto rounded-[26px]" />
          </motion.div>
        </Bloc>
        <Bloc>
          <GraduationCap className="text-mint mb-3" aria-hidden />
          <h2 className="font-display font-bold text-xl">{PROFIL.diplome}</h2>
          <p className="text-muted mt-2">Développement, modélisation UML et Merise, bases de données.</p>
        </Bloc>
        <Bloc>
          <Network className="text-mint mb-3" aria-hidden />
          <h2 className="font-display font-bold text-xl">Réseaux et systèmes</h2>
          <p className="text-muted mt-2">Configuration, maintenance et applications multi-postes en réseau local.</p>
        </Bloc>
        <Bloc>
          <MapPin className="text-mint mb-3" aria-hidden />
          <h2 className="font-display font-bold text-xl">Une passion d’enfance</h2>
          <p className="text-muted mt-2">Transmise par mon père, informaticien, et pratiquée à ses côtés en entreprise.</p>
        </Bloc>
      </div>
      <motion.div variants={item} className="overflow-hidden mt-6 py-2" aria-hidden>
        <div className="marquee">
          {[...technos, ...technos].map((t, i) => <span key={i} className="chip font-mono mr-3 whitespace-nowrap">{t}</span>)}
        </div>
      </motion.div>
    </>
  )
}

function Projets() {
  const [ouvert, setOuvert] = useState('gare')
  return (
    <>
      <Titre sur="Projets">Des logiciels pour des métiers réels</Titre>
      <div className="grid gap-4">
        {PROJETS.map(p => {
          const actif = ouvert === p.id
          return (
            <motion.article variants={item} key={p.id} className={`card overflow-hidden transition-colors ${actif ? '!border-accent' : ''}`}>
              <h2>
                <button className="w-full flex items-center gap-4 md:gap-6 text-left p-5 md:p-7" aria-expanded={actif} onClick={() => setOuvert(actif ? null : p.id)}>
                  <span className="font-display font-extrabold text-3xl md:text-5xl text-accent">{p.n}</span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-display font-bold text-2xl md:text-3xl">{p.nom}</span>
                    <span className="block text-muted">{p.type}</span>
                  </span>
                  <span className="chip hidden sm:block">{p.cat}</span>
                  <motion.span animate={{ rotate: actif ? 90 : 0 }}><ArrowUpRight aria-hidden /></motion.span>
                </button>
              </h2>
              <AnimatePresence initial={false}>
                {actif && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <div className="px-5 md:px-7 pb-7 border-t border-dashed border-line pt-5">
                      <p className="max-w-2xl">{p.desc}</p>
                      <motion.ul className="flex flex-wrap gap-2 mt-4" variants={liste} initial="hidden" animate="show">
                        {p.points.map(x => <motion.li variants={item} className="chip" key={x}>{x}</motion.li>)}
                      </motion.ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          )
        })}
      </div>
    </>
  )
}

function Parcours() {
  return (
    <>
      <Titre sur="Parcours">Les stations de mon itinéraire</Titre>
      <ol className="relative grid gap-4 pl-9">
        <motion.span aria-hidden className="absolute left-2 top-3 bottom-3 w-1 rounded bg-accent origin-top" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.2 }} />
        {PARCOURS.map(e => (
          <motion.li variants={item} key={e.titre} className="relative card p-6">
            <span aria-hidden className="absolute -left-[35px] top-7 size-5 rounded-full bg-bg border-4 border-accent" />
            <p className="label">{e.quand}</p>
            <h2 className="font-display font-bold text-2xl mt-1">{e.titre}</h2>
            <p className="text-muted mt-2 max-w-3xl">{e.texte}</p>
          </motion.li>
        ))}
      </ol>
      <Bloc className="mt-6">
        <h2 className="font-display font-bold text-xl mb-4">Ce qui m’attire</h2>
        <ul className="flex flex-wrap gap-2">{INTERETS.map(x => <li className="chip" key={x}>{x}</li>)}</ul>
      </Bloc>
    </>
  )
}

function Competences() {
  const cles = Object.keys(COMPETENCES)
  const [cat, setCat] = useState(cles[0])
  return (
    <>
      <Titre sur="Compétences">Développement et réseaux</Titre>
      <Bloc>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Catégorie de compétences">
          {cles.map(k => (
            <button key={k} aria-pressed={k === cat} onClick={() => setCat(k)} className="relative min-h-11 px-4 rounded-full border border-line font-semibold">
              {k === cat && <motion.span layoutId="pastille" className="absolute inset-0 rounded-full bg-accent" />}
              <span className={`relative ${k === cat ? 'text-bg' : ''}`}>{k}</span>
            </button>
          ))}
        </div>
        <motion.ul key={cat} variants={liste} initial="hidden" animate="show" className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          {COMPETENCES[cat].map(c => (
            <motion.li variants={item} whileHover={{ y: -4 }} key={c} className="rounded-2xl border border-line p-4 font-mono text-sm md:text-base">{c}</motion.li>
          ))}
        </motion.ul>
      </Bloc>
      <motion.h2 variants={item} className="font-display font-extrabold text-3xl mt-10 mb-4">Compétences réseaux</motion.h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bloc className="grid place-items-center"><Reseau /></Bloc>
        <div className="grid gap-4 sm:grid-cols-2">
          {RESEAUX.map(r => (
            <Bloc key={r.titre}>
              <h3 className="font-display font-bold text-lg">{r.titre}</h3>
              <p className="text-muted mt-2">{r.texte}</p>
            </Bloc>
          ))}
        </div>
      </div>
      <Bloc className="mt-4">
        <h2 className="font-display font-bold text-xl mb-4">Aussi</h2>
        <ul className="flex flex-wrap gap-2">{AUTRES.map(x => <li className="chip" key={x}>{x}</li>)}</ul>
      </Bloc>
    </>
  )
}

function Contact() {
  const [copie, setCopie] = useState('')
  const copier = async v => { try { await navigator.clipboard.writeText(v); setCopie(v); setTimeout(() => setCopie(''), 1800) } catch { /* presse-papiers indisponible */ } }
  const envoyer = e => {
    e.preventDefault()
    const f = new FormData(e.target)
    location.href = `mailto:${PROFIL.email}?subject=${encodeURIComponent(f.get('sujet'))}&body=${encodeURIComponent(f.get('message') + '\n\n' + f.get('nom'))}`
  }
  const moyens = [
    { nom: 'Téléphone', v: PROFIL.telephone, href: 'tel:' + PROFIL.telephone.replace(/\s/g, ''), Icon: Phone },
    { nom: 'E-mail', v: PROFIL.email, href: 'mailto:' + PROFIL.email, Icon: Mail },
    { nom: 'GitHub', v: PROFIL.github, texte: PROFIL.github.replace('https://', ''), href: PROFIL.github, Icon: ArrowUpRight },
  ]
  const champ = 'w-full mt-1 rounded-xl border border-line bg-bg px-4 py-3 text-base'
  return (
    <>
      <Titre sur="Contact">Travaillons ensemble</Titre>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="grid gap-4 content-start">
          {moyens.map(({ nom, v, texte, href, Icon }) => (
            <Bloc key={nom} className="flex items-center gap-4 !p-5">
              <Icon className="text-mint shrink-0" aria-hidden />
              <a className="flex-1 min-w-0" href={href} target={nom === 'GitHub' ? '_blank' : undefined} rel="noreferrer">
                <span className="label block">{nom}</span>
                <span className="block break-all font-semibold text-sm sm:text-base">{texte ?? v}</span>
              </a>
              <button className="btn !px-0 w-12 shrink-0" onClick={() => copier(v)} aria-label={`Copier : ${nom}`}>
                {copie === v ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </Bloc>
          ))}
          <p role="status" className="text-mint min-h-6">{copie && 'Copié !'}</p>
        </div>
        <Bloc>
          <form onSubmit={envoyer} className="grid gap-4">
            <label>Votre nom<input name="nom" required className={champ} /></label>
            <label>Sujet<input name="sujet" required className={champ} /></label>
            <label>Message<textarea name="message" required rows="5" className={champ} /></label>
            <button className="btn btn-main">Préparer l’e-mail <Send size={18} /></button>
            <p className="text-muted text-sm">Le message s’ouvre dans votre application de messagerie.</p>
          </form>
        </Bloc>
      </div>
    </>
  )
}

const PAGES = { accueil: Accueil, projets: Projets, parcours: Parcours, competences: Competences, contact: Contact }

export default function App() {
  const [vue, setVue] = useState(lireVue)
  const [mode, setMode] = useState('sombre')
  useEffect(() => {
    const f = () => { setVue(lireVue()); window.scrollTo({ top: 0 }) }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => { document.documentElement.dataset.mode = mode }, [mode])
  const Page = PAGES[vue]
  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden className="aura size-96 -top-20 -left-20 bg-mint" />
      <div aria-hidden className="aura size-96 bottom-0 -right-20 bg-accent" />
      <header className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
        <a href="#accueil" className="font-display font-extrabold text-xl min-h-11 flex items-center">Zakaria<span className="text-accent">.</span>Traoré</a>
        <button className="btn !px-0 w-12" onClick={() => setMode(mode === 'sombre' ? 'clair' : 'sombre')} aria-label={mode === 'sombre' ? 'Passer en mode clair' : 'Passer en mode sombre'}>
          {mode === 'sombre' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>
      <nav aria-label="Navigation principale" className="fixed z-20 bottom-3 inset-x-3 md:inset-x-0 md:mx-auto md:w-max flex justify-between md:gap-1 p-1.5 card !bg-card shadow-2xl">
        {VUES.map(({ id, nom, Icon }) => (
          <a key={id} href={'#' + id} aria-current={vue === id ? 'page' : undefined} className="relative flex-1 min-w-0 flex flex-col md:flex-row items-center gap-1 md:gap-2 justify-center min-h-12 md:px-4 rounded-2xl text-[11px] md:text-sm font-semibold">
            {vue === id && <motion.span layoutId="actif" className="absolute inset-0 rounded-2xl bg-accent" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
            <Icon size={18} className={`relative ${vue === id ? 'text-bg' : ''}`} aria-hidden />
            <span className={`relative ${vue === id ? 'text-bg' : ''}`}>{nom}</span>
          </a>
        ))}
      </nav>
      <main className="max-w-6xl mx-auto px-4 pt-2 pb-32 min-h-[80vh]">
        <AnimatePresence mode="wait">
          <motion.div key={vue} variants={liste} initial="hidden" animate="show" exit={{ opacity: 0, y: -16, transition: { duration: 0.18 } }}>
            <Page />
          </motion.div>
        </AnimatePresence>
      </main>
    </MotionConfig>
  )
}
