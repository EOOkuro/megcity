import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SPONSORS, PHOTOS } from "../data/content.js";
import Photo from "../components/Photo.jsx";
import Inquiry from "../components/Inquiry.jsx";

export default function Sponsors() {
  useEffect(() => { document.title = "Sponsors – MegCity Foundation"; }, []);
  return (
    <div className="container prose">
      <h1 className="page-title">SPONSORS</h1>
      <p className="lede"><strong>{SPONSORS.headline}</strong> {SPONSORS.intro}</p>

      <h2>WAYS TO PARTNER</h2>
      <ul className="cards plain">
        {SPONSORS.ways.map((w) => <li className="card" key={w.name}><h3>{w.name}</h3><p>{w.text}</p></li>)}
      </ul>

      <Photo photo={PHOTOS.team} className="narrow" />

      <Inquiry heading="TELL US WHAT YOU HAVE IN MIND" intro="Pick the question closest to yours, or ask your own, and we'll come back with options." subject="Sponsoring MegCity" questions={SPONSORS.questions} light />
      <p className="fine-note">School, community group or local organization? See <Link to="/partners">Partners</Link>.</p>
    </div>
  );
}
