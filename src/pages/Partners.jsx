import { useEffect } from "react";
import { PARTNERS, PARTNERS_INTRO, FUNDING, PHOTOS } from "../data/content.js";
import { SITE } from "../data/site.js";
import Photo from "../components/Photo.jsx";
import LogoCard from "../components/LogoCard.jsx";

export default function Partners() {
  useEffect(() => { document.title = "Partners – MegCity Foundation"; }, []);
  return (
    <div className="container prose">
      <h1 className="page-title">PARTNERS</h1>
      <p className="lede"><strong>{PARTNERS_INTRO}</strong></p>

      <h2>HOW PROGRAMS ARE FUNDED</h2>
      <ul className="cards plain">
        {FUNDING.map((f) => <li className="card" key={f.name}><h3>{f.name}</h3><p>{f.text}</p></li>)}
      </ul>

      <h2>OUR PARTNERS</h2>
      <ul className="cards logos plain">
        {PARTNERS.map((p) => (
          <li key={p.name}>
            <LogoCard item={p} meta={[p.type, p.area].filter(Boolean).join(" · ")} action={p.url ? "Visit site ↗" : null} />
          </li>
        ))}
      </ul>

      <h2>FROM THE FIELD</h2>
      <div className="photo-grid">
        <Photo photo={PHOTOS.courtyard} />
        <Photo photo={PHOTOS.park} />
        <Photo photo={PHOTOS.coaches} />
      </div>

      <p><a className="btn" href={"mailto:" + SITE.email + "?subject=Partnering%20with%20MegCity"}>Partner with us</a></p>
    </div>
  );
}
