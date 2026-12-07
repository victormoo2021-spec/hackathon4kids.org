# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: parents of kids in grades 3-8 in the Bay Area, deciding whether to sign their child up for a free coding/STEM class and wanting to trust who runs it. Secondary: the kids themselves, who see the site alongside their parent.

## Product Purpose
Hackathon4Kids runs free online computer science and STEM classes, so younger kids build strong fundamentals. Success on the site: a parent joins the mailing list to hear about the next course or competition.

## Positioning
Free, and run entirely by high-school students who teach younger kids in their own community. Founded in 2018 by two high-school students. Donations go toward assisting underprivileged children.

## Operating Context
Classes are online only and change each year. Summer 2026: Intro to Algebra, Intro to Python Programming, Intro to Java / AP Computer Science A, Intro to AI / Machine Learning Systems (`/courses`). The 2027 Winter Coding Competition (grades K-5, January 4-10, 2027) runs on Code.org; students sign in with Google Classroom accounts and parents follow the instructions at `/competition`. Sign-up happens through a Google Form mailing list. Contact is by email.

## Capabilities and Constraints
- Primary action: mailing list, `https://forms.gle/ou5o62fdUXCHUzxA8`.
- Course list: only what ran last season, from `src/app/content/courses.ts`. Competition facts: `src/app/content/contest.ts`.
- Members roster lives in `src/app/members/team.ts`; photos of members are allowed (owner decision, Dec 2026).
- Stack: Next.js on Vercel, Tailwind.
- Undecided: donation link (none exists).

## Brand Commitments
- Name: Hackathon4Kids (H4K). Logo: `public/logo.png`.
- Contact: hackathon4kidsevent@gmail.com.

## Evidence on Hand
- Founding story (2018, two high-school students).
- Member bios and headshots in `public/*.jpg`.
- Posters: `public/flyer-summer-2026.jpg`, `public/competition-winter-2027.jpg`.
- Absent, never fabricate: student counts, class sizes, program counts, testimonials, class photos, partner logos.

## Product Principles
1. Parents first: answer "what will my kid learn, who teaches, what does it cost" fast.
2. Free and student-run is the story; say it plainly.
3. Every page leads to the mailing list.
4. Only true claims; leave room for real stats later.

## Accessibility & Inclusion
WCAG AA contrast, keyboard navigable, readable for parents on phones, reduced-motion respected.
