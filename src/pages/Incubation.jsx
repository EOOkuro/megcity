import { useEffect } from "react";
import { Link } from "react-router-dom";
import { INCUBATION, CLUBS, PHOTOS } from "../data/content.js";
import { SITE } from "../data/site.js";
import Photo from "../components/Photo.jsx";
import LogoCard from "../components/LogoCard.jsx";

export default function Incubation() {
  useEffect(() => { document.title = "Incubation – MegCity Foundation"; }, []);
  return (
    <div className="container prose">
      <h1 className="page-title">INCUBATION</h1>
      <p className="lede"><strong>{INCUBATION.statement}</strong> {INCUBATION.intro}</p>

      <h2>THE PATH TO INDEPENDENCE</h2>
      <ol className="steps plain">
        {INCUBATION.steps.map((s, i) => (
          <li className="card" key={s.name}><span className="step-num">{i + 1}</span><h3>{s.name}</h3><p>{s.text}</p></li>
        ))}
      </ol>

      <h2>CHICAGO AND THE WINAM GULF REGION</h2>
      <p>{INCUBATION.connect}</p>
      <ul className="cards plain">
        {INCUBATION.places.map((p) => (
          <li className="card" key={p.name}><h3>{p.name}</h3><p className="meta">{p.role}</p><p>{p.text}</p></li>
        ))}
      </ul>

      <h2>CLUBS IN INCUBATION</h2>
      <ul className="cards logos plain">
        {CLUBS.map((c) => <li key={c.name}><LogoCard item={c} meta={c.area} action={c.url ? "See on FKF Leagues ↗" : null} /></li>)}
      </ul>

      <div className="photo-grid">
        <Photo photo={PHOTOS.team} />
        <Photo photo={PHOTOS.coaches} />
      </div>

      <aside className="callout">
        <h3>Start with a partnership</h3>
        <p>Many incubated entities begin as a partner program. Schools, community groups and local organizations can start with a program and grow from there.</p>
        <Link className="text-link" to="/partners">See our partners</Link>
      </aside>

      <p><a className="btn" href={"mailto:" + SITE.email + "?subject=Incubating%20a%20club"}>Talk to us about incubation</a></p>
    </div>
  );
}
