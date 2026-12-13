import { useEffect } from "react";
import { Link } from "react-router-dom";
import { PARTNERS, PARTNERS_INTRO, PARTNER_PATHS, PARTNER_QUESTIONS, PHOTOS } from "../data/content.js";
import Photo from "../components/Photo.jsx";
import LogoCard from "../components/LogoCard.jsx";
import Inquiry from "../components/Inquiry.jsx";

export default function Partners() {
  useEffect(() => { document.title = "Partners – MegCity Foundation"; }, []);
  return (
    <div className="container prose">
      <h1 className="page-title">PARTNERS</h1>
      <p className="lede"><strong>{PARTNERS_INTRO}</strong></p>

      <ul className="cards plain">
        {PARTNER_PATHS.map((p) => (
          <li className="card" key={p.name}>
            <h3>{p.name}</h3>
            <p>{p.text}</p>
            {p.to && <Link className="go" to={p.to}>{p.link} →</Link>}
          </li>
        ))}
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

      <Inquiry heading="START WITH A QUESTION" intro="Send us a question or an idea and we'll work out together what fits." subject="Partnering with MegCity" questions={PARTNER_QUESTIONS} light />
      <p className="fine-note">Commercial brand? See <Link to="/sponsors">Sponsors</Link>.</p>
    </div>
  );
}
