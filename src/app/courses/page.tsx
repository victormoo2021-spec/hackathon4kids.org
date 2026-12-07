import Image, { type StaticImageData } from 'next/image'
import { FinalBand } from '../components/mdx-layout'
import { categories, season, type Course } from '../content/courses'
import flyerSummer2026 from 'public/flyer-summer-2026.jpg'
import ProofStatic from '../components/spot/ProofStatic'
import { INKS } from '../components/spot/Sections'
import '../pages.css'

export const metadata = {
  title: 'Courses',
  description: 'Free online classes for grades 3-8. Summer 2026: Intro to Algebra, Python, Java / AP Computer Science A, and AI / Machine Learning.',
}

const blurbs: Record<Course, string> = {
  'Intro to Python Programming': 'A first text-based programming language, written and run line by line.',
  'Intro to Java / AP CSA': 'Java programming, following the AP Computer Science A course.',
  'Intro to AI / Machine Learning': 'How computers learn patterns from data, and how AI systems are put together.',
  'Intro to Algebra': 'Variables, expressions, and equations, the start of algebra.',
}

// Anchor ids: lowercase, runs of non-alphanumerics become "-": "Git + GitHub" -> git-github, "AMC 8" -> amc-8.
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const facts = ['Grades 3–8', 'Free', 'Online']

function Flyer({ src, file, alt, caption }: { src: StaticImageData; file: string; alt: string; caption: string }) {
  return (
    <figure>
      <a href={`/${file}`} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size flyer: ${caption}`}>
        <Image src={src} alt={alt} sizes="280px" />
      </a>
      <figcaption className="t-body">{caption}</figcaption>
    </figure>
  )
}

export default function Courses() {
  return (
    <div className="pg">
      <section className="pg-hero grid-x">
        <h1 data-m="head" className="t-h1 pg-col-8" style={{ fontSize: 'clamp(3rem, 1.5rem + 7vw, 9rem)' }}>Courses</h1>
        <p data-m="rise" className="t-body" style={{ gridColumn: '1 / -1' }}>
          Courses change each year. Here&apos;s what we offered last year:
        </p>
        <ul aria-label="At a glance" className="pg-slabs t-slab" style={{ gridColumn: '1 / -1', marginTop: 0 }}>
          {facts.map((f) => (
            <li key={f} data-m="rise">{f}</li>
          ))}
        </ul>
      </section>

      <section className="pg-sec" style={{ paddingTop: 0 }} aria-labelledby="courses">
        <div className="grid-x">
          <h2 id="courses" data-m="head" className="t-h2" style={{ gridColumn: '1 / -1' }}>{season}</h2>
          <div style={{ gridColumn: '1 / -1' }}>
            {categories.map((c) => (
              <section key={c.name} className="pg-cat" aria-labelledby={`cat-${c.name}`}>
                <h3 id={`cat-${c.name}`} className="t-h3">{c.name}</h3>
                <ul className="pg-courses">
                  {c.courses.map((name, i) => (
                    <li key={name} id={slug(name)} data-m="rise" className="pg-course">
                      <ProofStatic name={name as Course} paper={INKS[c.name][0]} ink={INKS[c.name][1]} ghost={INKS[c.name][2]} className={`pg-proof cat-${c.name.toLowerCase()}`} />
                      <div>
                        <h4 className="t-h3">{name}</h4>
                        <p className="t-body">{blurbs[name]}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-sec" style={{ paddingTop: 0 }} aria-labelledby="past">
        <div className="grid-x">
          <div style={{ gridColumn: '1 / -1' }}>
            <h2 id="past" data-m="head" className="t-h2">Past programs</h2>
            <h3 className="t-h3" style={{ marginTop: 32 }}>Summer 2026</h3>
            <div className="pg-flyers">
              <Flyer src={flyerSummer2026} file="flyer-summer-2026.jpg" caption="Summer 2026 class flier" alt="Flyer: Hackathon4Kids free online STEM classes. Intro to Algebra, 7/27–7/31, 11 am–12 pm. Intro to Python Programming, 8/1–8/2, 8/8–8/9, 8/15–8/16, 3–4:30 pm. Intro to Java/AP Computer Science A, 8/3–8/7, 5–6 pm. Intro to AI/Machine Learning Systems, 8/9–8/14, 2–3 pm." />
            </div>
          </div>
        </div>
      </section>

      <FinalBand />
    </div>
  )
}
