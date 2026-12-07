import Link from 'next/link'
import Image from 'next/image'
import posterImg from 'public/competition-winter-2027.jpg'
import { contest } from '../../content/contest'
import EmailCta from '../EmailCta'
import { categories, type Course } from '../../content/courses'
import HeroSheet from './HeroSheet'
import Proof from './Proof'
import { JoinFx } from './Lazy'
import { INK } from '../../press/ink'
import './scenes.css'

const POSTER_ALT = 'Poster: Hackathon4Kids 2027 Winter Coding Competition, kindergarten to 5th grade, January 4th to 10th. Free to participate. Progress at your own pace through code.org. Top achievers in each age group win prizes. Register at tinyurl.com/h4k-winter2027.'
const H1 = ['Free', 'coding', 'classes']

export function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-h1">
      <HeroSheet />
      <div className="hero-in grid-x">
        <h1 id="hero-h1" className="t-h1 hero-h1">
          {H1.map((w, i) => (
            <span key={w} data-t={w} className="ln" style={{ '--n': i } as React.CSSProperties}>{w}</span>
          ))}
        </h1>
        <p className="t-slab hero-slab">Grades 3–8 · Online</p>
        <div className="hero-cta" id="hero-cta">
          <EmailCta size="lg" />
          <Link href="#courses" className="lnk t-body">See the courses</Link>
        </div>
      </div>
    </section>
  )
}

const STMT = 'Started in 2018 by two high-school students. Still taught by high-school students. Still free, in the Bay Area.'.split(' ')

export function Statement() {
  return (
    <section id="statement" className="band statement">
      <div className="grid-x">
        <p className="t-stmt" data-m="stmt">
          {STMT.map((w, i) => (
            <span key={i}>
              {i > 0 && ' '}
              <span className={w.startsWith('free') ? 'w acc' : 'w'} style={{ '--w': i } as React.CSSProperties}>{w}</span>
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}

const { bg, s2, text, accent, glow } = INK
// [paper, ink, ghost]
export const INKS: Record<string, [string, string, string]> = {
  Code: [s2, accent, glow],
  AI: [accent, bg, glow],
  Math: [s2, text, glow],
}

export function Courses() {
  let n = 0
  return (
    <section id="courses" aria-labelledby="courses-title" className="band">
      <div className="grid-x">
        <div className="courses-head">
          <h2 id="courses-title" className="t-h2 plate" data-m="head" data-plate data-t="Courses">Courses</h2>
          <Link href="/courses" className="lnk t-body">All courses</Link>
        </div>
        <ul className="tiles" data-m="tiles">
          {categories.flatMap((c) =>
            (c.courses as readonly Course[]).map((name, ci) => {
              const [bg, fg, ghost] = INKS[c.name]
              const i = n++ % 5
              return (
                <li key={name} className="tile">
                  <Proof name={name} col={i} paper={bg} ink={fg} ghost={ghost} className="tile-a">
                    {ci === 0 && <span className="cat t-mono" style={{ background: fg, color: bg }}>{c.name}</span>}
                    <span className="bar t-h3">{name}</span>
                  </Proof>
                </li>
              )
            }),
          )}
        </ul>
      </div>
    </section>
  )
}

export function Competition() {
  return (
    <section id="competition" aria-labelledby="competition-title" className="band">
      <div className="grid-x comp-grid">
        <Link href={contest.href} className="comp-poster">
          <Image src={posterImg} alt={POSTER_ALT} sizes="(min-width: 48rem) 33vw, 320px" />
        </Link>
        <div className="comp-text">
          <h2 id="competition-title" className="t-h2 plate" data-m="head" data-plate data-t={contest.title}>{contest.title}</h2>
          <p className="t-slab comp-slab">Grades {contest.grades} · <span className="nw">{contest.datesShort}</span> · Free</p>
          <p className="t-body">Kids work at their own pace on Code.org. Top achievers in each age group win prizes.</p>
          <div className="comp-cta">
            <div className="cta">
              <a href={contest.register} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                Register<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
            <Link href={contest.href} className="lnk t-body">How it works</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section id="join" aria-labelledby="join-title" className="band accent final">
            <JoinFx pivot="80%" />
      <div className="grid-x">
        <div className="final-in">
          <h2 id="join-title" className="t-h2 plate" data-plate data-t="Get class dates">Get class dates</h2>
          <div className="final-cta"><EmailCta size="lg" /></div>
        </div>
      </div>
    </section>
  )
}
