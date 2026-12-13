const initials = (n) => n.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

// One card for a partner or a club: logo (or initials), name, and optional lines under it.
import { LOGOS } from "../data/images.js";

export default function LogoCard({ item, meta, action }) {
  const body = (
    <>
      <div className="logo-box">
        {item.logo && LOGOS[item.logo]
          ? <img src={LOGOS[item.logo]} alt="" loading="lazy" />
          : <span className="monogram" aria-hidden="true">{item.mono || initials(item.name)}</span>}
      </div>
      <h3>{item.name}</h3>
      {meta && <p className="meta">{meta}</p>}
      {action && <span className="go">{action}</span>}
    </>
  );
  return item.url
    ? <a className="card logo-card" href={item.url} target="_blank" rel="noreferrer">{body}</a>
    : <div className="card logo-card">{body}</div>;
}
