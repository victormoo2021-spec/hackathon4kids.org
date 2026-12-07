import Image from 'next/image'
import type { Person } from './team'

export default function Card({ person }: { person: Person }) {
  const { name, role, photo, bio, tags } = person
  return (
    <li className="pg-card">
      {photo ? (
        <Image src={photo} alt={`Photo of ${name}`} width={176} height={176} sizes="88px" className="pg-avatar" />
      ) : (
        <span className="pg-avatar pg-mono t-h3" aria-hidden>{name.charAt(0)}</span>
      )}
      <h3 className="t-h3">{name}</h3>
      {role && <p className="t-body">{role}</p>}
      {bio && <p className="t-body">{bio}</p>}
      {tags?.length ? <p className="t-body pg-tags">Taught: {tags.join(', ')}</p> : null}
    </li>
  )
}
