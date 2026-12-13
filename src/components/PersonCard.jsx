import { PEOPLE_SRC } from "../data/people-images.js";

const initials = (n) => n.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

// One card for a person: photo (or initials), name, role, organization, optional link.
export default function PersonCard({ person }) {
  return (
    <div className="card person-card">
      {person.photo && PEOPLE_SRC[person.photo]
        ? <img className="person-photo" src={PEOPLE_SRC[person.photo]} alt={person.name} loading="lazy" />
        : <span className="person-photo person-mono" aria-hidden="true">{initials(person.name)}</span>}
      <h3>{person.name}</h3>
      <p className="meta">{person.role}</p>
      {person.org && <p>{person.org}</p>}
      {person.url && <a className="go" href={person.url} target="_blank" rel="noreferrer">{person.link || "Profile"} ↗</a>}
    </div>
  );
}
