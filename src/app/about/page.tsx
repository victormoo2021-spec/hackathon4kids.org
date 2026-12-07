import Link from 'next/link'
import { FinalBand } from '../components/mdx-layout'
import '../pages.css'

const EMAIL = 'hackathon4kidsevent@gmail.com'

export const metadata = {
  title: 'About',
  description: 'Founded in 2018 by two high-school students, still built and run by students. Every class and competition is free.',
}

export default function About() {
  return (
    <div className="pg">
      <section className="pg-yellow pg-hero grid-x">
        <h1 data-m="head" className="t-h1 pg-col-8">Built and run by students</h1>
        <p data-m="rise" className="t-fact pg-year pg-col-4" aria-label="Founded in 2018">2018</p>
      </section>

      <section className="pg-sec">
        <div className="grid-x">
          <div className="pg-col-8" style={{ maxWidth: '60ch' }}>
            <p data-m="rise" className="t-body">
              Hackathon4Kids was founded in 2018 by two high-school students who wanted to help students in their community by teaching programming. Since then, the team has grown in size, and Hackathon4Kids has grown by leaps and bounds, in both outreach and offerings. This is a labor of love, built and run by students who are driven to create a powerful impact in their local community and beyond.
            </p>
            <h2 className="t-h2 pg-sub mt-12">Free, always</h2>
            <p className="t-body">Every Hackathon4Kids class and competition is free. Donations go toward helping underprivileged children.</p>
            <p className="mt-4">
              <a href={`mailto:${EMAIL}?subject=Helping%20Hackathon4Kids`} className="pg-link">Email us to help or donate</a>
            </p>
            <p>
              <Link href="/members" className="pg-link">Meet the members</Link>
            </p>
          </div>
        </div>
      </section>

      <FinalBand />
    </div>
  )
}
