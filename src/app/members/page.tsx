import { FinalBand } from '../components/mdx-layout'
import Card from './Card'
import fs from 'node:fs'
import path from 'node:path'
import { team, type Person } from './team'
import '../pages.css'

export const metadata = {
  title: 'Members',
  description: 'The current and past Hackathon4Kids team: high-school students who teach and run the classes.',
}

// Drop-in files win over team.ts: public/team/<first name>.(jpg|jpeg|png|webp) and public/team/<first name>.txt (bio).
const dir = path.join(process.cwd(), 'public/team')
const withFiles = (p: Person): Person => {
  const key = p.name.toLowerCase()
  const img = ['jpg', 'jpeg', 'png', 'webp'].find((x) => fs.existsSync(path.join(dir, `${key}.${x}`)))
  const txt = path.join(dir, `${key}.txt`)
  return {
    ...p,
    photo: img ? `/team/${key}.${img}` : p.photo,
    bio: fs.existsSync(txt) ? fs.readFileSync(txt, 'utf8').trim() : p.bio,
  }
}
const people = team.map(withFiles)

const groups = [
  { id: 'current', title: 'Current team', people: people.filter((p) => p.current) },
  { id: 'past', title: 'Past team', people: people.filter((p) => !p.current) },
]

export default function Members() {
  return (
    <div className="pg">
      <section className="pg-hero pg-hero-short grid-x">
        <h1 data-m="head" className="t-h1 pg-col-8">Members</h1>
      </section>

      {groups.map((g) => (
        <section key={g.id} className="pg-sec" style={{ paddingTop: 0 }} aria-labelledby={`team-${g.id}`}>
          <div className="grid-x">
            <h2 id={`team-${g.id}`} data-m="head" className="t-h2 pg-sub" style={{ gridColumn: '1 / -1' }}>{g.title}</h2>
            <ul className="pg-people" style={{ gridColumn: '1 / -1' }}>
              {g.people.map((p) => <Card key={p.name} person={p} />)}
            </ul>
          </div>
        </section>
      ))}

      <FinalBand />
    </div>
  )
}
