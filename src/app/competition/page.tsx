import Image from 'next/image'
import { FinalBand } from '../components/mdx-layout'
import { contest } from '../content/contest'
import poster from 'public/competition-winter-2027.jpg'
import '../pages.css'

export const metadata = {
  title: 'Coding competition',
  description: `${contest.title}: grades ${contest.grades}, ${contest.dates}. Free to join, on Code.org at your own pace, with prizes for top achievers in each age group.`,
}

const EMAIL = 'hackathon4kidsevent@gmail.com'
const facts = [`Grades ${contest.grades}`, contest.dates, 'Free']

export default function Competition() {
  return (
    <div className="pg">
      <section className="pg-hero grid-x">
        <h1 data-m="head" className="t-h1 pg-col-8">Coding competition</h1>
        <p data-m="rise" className="t-h3" style={{ gridColumn: '1 / -1', margin: 0 }}>{contest.title}</p>
        <ul aria-label="At a glance" className="pg-slabs t-slab" style={{ gridColumn: '1 / -1', marginTop: 0 }}>
          {facts.map((f) => (
            <li key={f} data-m="rise">{f}</li>
          ))}
        </ul>
      </section>

      <section className="pg-sec" style={{ paddingTop: 0 }}>
        <div className="grid-x">
          <div className="pg-split-text">
            <a href={contest.register} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
              Register
              <span className="sr-only"> (opens in a new tab)</span>
            </a>

            <h2 className="t-h2 pg-sub mt-12">How it works</h2>
            <p className="t-body">Kids in grades K to 5 work through Code.org at their own pace during the competition week. Top achievers in each age group win prizes.</p>

            <h2 className="t-h2 pg-sub mt-12">Free to join</h2>
            <p className="t-body">The competition is free, like every Hackathon4Kids class. It&apos;s run by high-school students.</p>

            <h2 className="t-h2 pg-sub mt-12">Signing in to Code.org</h2>
            <p className="t-body">Sign in with your child&apos;s Google Classroom account.</p>
            <ol className="pg-steps">
              <li><p className="t-body">Go to <a href="https://studio.code.org/" className="pg-inline">studio.code.org</a> and click <strong>Sign In</strong>.</p></li>
              <li><p className="t-body">Choose <strong>Continue with Google</strong>.</p></li>
              <li><p className="t-body">Add your email in <strong>Account Settings</strong> to follow along.</p></li>
            </ol>

            <p className="t-body mt-12">
              Questions? <a href={`mailto:${EMAIL}`} className="pg-inline">{EMAIL}</a>
            </p>
          </div>

          <figure className="pg-poster">
            <a href={contest.poster} target="_blank" rel="noopener noreferrer" aria-label="Open full-size poster (opens in a new tab)">
              <Image
                src={poster}
                alt="Poster: Hackathon4Kids 2027 Winter Coding Competition, kindergarten to 5th grade, January 4th to 10th. Free to participate. Progress at your own pace through code.org. Top achievers in each age group win prizes. Register at tinyurl.com/h4k-winter2027."
                sizes="(min-width: 64rem) 33vw, 100vw"
              />
            </a>
          </figure>
        </div>
      </section>

      <FinalBand />
    </div>
  )
}
