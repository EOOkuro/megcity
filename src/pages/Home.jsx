import { useEffect } from "react";
import { Link } from "react-router-dom";
import { LOGOS } from "../data/images.js";
import Photo from "../components/Photo.jsx";
import ModelGrid from "../components/ModelGrid.jsx";
import { MISSION, MODEL, HOME_PATHS, LEAGUES, INCUBATION, CLUBS, PARTNERS, PARTNERS_INTRO, PHOTOS } from "../data/content.js";

export default function Home() {
  useEffect(() => { document.title = "MegCity Foundation | Soccer for all, from first kick to last"; }, []);
  return (
    <div>
      <section className="hero">
        <div>
          <h1>Soccer for all, from first kick to last.</h1>
          <p className="hero-copy">{MISSION}</p>
          <div className="hero-actions">
            <Link className="hero-button" to="/leagues">See our leagues</Link>
            <Link className="text-link" to="/about">Read our story</Link>
          </div>
        </div>
        <div className="hero-image" role="img" aria-label="Players on a Chicago field" />
      </section>

      <section className="mission">
        <h2>{MODEL.statement}</h2>
        <ModelGrid />
      </section>

      <section className="band">
        <h2>Find your way in</h2>
        <ul className="cards plain">
          {HOME_PATHS.map((p) => (
            <li className="card" key={p.name}>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <p className="path-links">{p.links.map((l) => <Link key={l.to} className="go" to={l.to}>{l.label} →</Link>)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band tight-top">
        <div className="band-head"><h2>Our leagues</h2><Link className="text-link" to="/leagues">All leagues</Link></div>
        <ul className="feature-row plain">
          {LEAGUES.map((l) => (
            <li key={l.name}>
              <a href={l.url} target="_blank" rel="noreferrer">
                <h3>{l.name}</h3><p className="meta">{l.facts}</p><span className="go">{l.action} ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="band tight">
        <div className="photo-grid four">
          <Photo photo={PHOTOS.courtyard} />
          <Photo photo={PHOTOS.park} />
          <Photo photo={PHOTOS.coaches} />
          <Photo photo={PHOTOS.team} />
        </div>
      </section>

      <section className="band">
        <div className="band-head"><h2>Partners</h2><Link className="text-link" to="/partners">All partners</Link></div>
        <p className="lede">{PARTNERS_INTRO}</p>
        <ul className="logo-strip plain">
          {PARTNERS.map((p) => <li key={p.name}><img src={LOGOS[p.logo]} alt={p.name} title={p.name} loading="lazy" /></li>)}
        </ul>
      </section>

      <section className="band alt">
        <div className="band-head"><h2>Incubation</h2><Link className="text-link" to="/incubation">The path to independence</Link></div>
        <p className="lede">{INCUBATION.statement} {INCUBATION.intro}</p>
        <ul className="chips plain">{INCUBATION.places.map((p) => <li className="chip" key={p.name}>{p.name}</li>)}</ul>
        <ul className="logo-strip plain on-dark">
          {CLUBS.filter((c) => LOGOS[c.logo]).map((c) => <li key={c.name}><img src={LOGOS[c.logo]} alt={c.name} title={c.name} loading="lazy" /></li>)}
        </ul>
      </section>
    </div>
  );
}
