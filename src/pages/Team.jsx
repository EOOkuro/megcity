import { useEffect } from "react";
import { Link } from "react-router-dom";
import { LEADERSHIP, COACHES, PARTNERS, CLUBS } from "../data/content.js";
import PersonCard from "../components/PersonCard.jsx";
import LogoCard from "../components/LogoCard.jsx";

export default function Team() {
  useEffect(() => { document.title = "Team – MegCity Foundation"; }, []);
  return (
    <div className="container prose">
      <h1 className="page-title">TEAM</h1>

      <h2>LEADERSHIP</h2>
      <ul className="cards people plain">
        {LEADERSHIP.map((p) => <li key={p.name}><PersonCard person={p} /></li>)}
      </ul>

      <h2>COACHES</h2>
      <ul className="cards people plain">
        {COACHES.map((p) => <li key={p.name}><PersonCard person={p} /></li>)}
      </ul>

      <h2>PARTNERS</h2>
      <ul className="cards logos plain">
        {PARTNERS.map((p) => (
          <li key={p.name}>
            <LogoCard item={p} meta={[p.type, p.area].filter(Boolean).join(" · ")} action={p.url ? "Visit site ↗" : null} />
          </li>
        ))}
      </ul>
      <p><Link className="text-link" to="/partners">About our partners</Link></p>

      <h2>CLUBS IN INCUBATION</h2>
      <ul className="cards logos plain">
        {CLUBS.map((c) => <li key={c.name}><LogoCard item={c} meta={c.area} /></li>)}
      </ul>
      <p><Link className="text-link" to="/incubation">About incubation</Link></p>
    </div>
  );
}
