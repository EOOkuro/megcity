import { useEffect } from "react";
import { FEDOS, PHOTOS } from "../data/content.js";
import Photo from "../components/Photo.jsx";

export default function FedOs() {
  useEffect(() => { document.title = "FedOS – MegCity Foundation"; }, []);
  return (
    <div>
      <section className="fedos-hero">
        <p className="eyebrow">FedOS</p>
        <h1>{FEDOS.headline}</h1>
        <p className="hero-copy">{FEDOS.intro}</p>
        <div className="hero-actions">
          <a className="hero-button" href={FEDOS.signup} target="_blank" rel="noreferrer">Create your free account</a>
          <a className="text-link" href={FEDOS.demo}>Book a demo</a>
        </div>
        <p className="fine">Already running a league on FedOS? <a href={FEDOS.login} target="_blank" rel="noreferrer">Sign in</a></p>
      </section>

      <section className="band why">
        <h2>{FEDOS.why.heading}</h2>
        <p className="lede">{FEDOS.why.lede}</p>
        <ul className="cards plain">
          {FEDOS.why.points.map((w) => <li className="card" key={w.name}><h3>{w.name}</h3><p>{w.text}</p></li>)}
        </ul>
      </section>

      <section className="band tight-top">
        <h2>Running on FedOS in Chicago</h2>
        <ul className="chips plain">{FEDOS.running.map((n) => <li className="chip" key={n}>{n}</li>)}</ul>
      </section>

      <section className="band alt">
        <h2>Everything a season needs, in one login</h2>
        <ul className="feature-grid plain">
          {FEDOS.features.map((f, i) => (
            <li key={f.name}><span className="step-num">{i + 1}</span><h3>{f.name}</h3><p>{f.text}</p></li>
          ))}
        </ul>
      </section>

      <section className="band">
        <h2>Built for each person in the game</h2>
        <ul className="cards plain">
          {FEDOS.audiences.map((a) => <li className="card" key={a.name}><h3>{a.name}</h3><p>{a.text}</p></li>)}
        </ul>
        <Photo photo={PHOTOS.park} className="wide" />
      </section>

      <section className="band alt">
        <h2>From sign-up to first whistle</h2>
        <ol className="feature-grid four plain">
          {FEDOS.steps.map((s, i) => (
            <li key={s.name}><span className="step-num">{i + 1}</span><h3>{s.name}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </section>

      <section className="band">
        <div className="fedos-two">
          <div>
            <h2>Pricing</h2>
            <p className="lede">{FEDOS.pricing}</p>
            <p><a className="btn" href={FEDOS.demo}>Talk to us about pricing</a></p>
          </div>
          <div>
            <h2>Questions</h2>
            {FEDOS.faq.map((f) => (
              <details className="faq" key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="band cta-band">
        <h2>Ready for the next season?</h2>
        <div className="hero-actions">
          <a className="hero-button" href={FEDOS.signup} target="_blank" rel="noreferrer">Create your free account</a>
          <a className="text-link" href={FEDOS.demo}>Book a demo</a>
        </div>
      </section>
    </div>
  );
}
