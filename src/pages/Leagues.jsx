import { useEffect } from "react";
import { Link } from "react-router-dom";
import Photo from "../components/Photo.jsx";
import Inquiry from "../components/Inquiry.jsx";
import { LEAGUES, LEGACY, LEAGUE_QUESTIONS, PHOTOS } from "../data/content.js";

export default function Leagues() {
  useEffect(() => { document.title = "Leagues – MegCity Foundation"; }, []);
  return (
    <div className="container prose">
      <h1 className="page-title">OUR LEAGUES</h1>
      <p>Each league has its own site for schedules, teams and registration. Teams and clubs: pick the league that fits and register or view schedules there.</p>

      <h2>ACTIVE LEAGUES</h2>
      <ul className="cards plain">
        {LEAGUES.map((l) => (
          <li key={l.name}>
            <a className="card league-card" href={l.url} target="_blank" rel="noreferrer">
              {l.logo && <img className="league-logo" src={l.logo} alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} />}
              <h3>{l.name}</h3>
              <p className="meta">{l.facts}</p>
              <p>{l.blurb}</p>
              <span className="go">{l.action} ↗</span>
            </a>
          </li>
        ))}
      </ul>

      <Inquiry heading="NOT SURE WHERE YOUR TEAM FITS?" subject="Joining a MegCity league" questions={LEAGUE_QUESTIONS} light />

      <div className="photo-grid">
        <Photo photo={PHOTOS.park} />
        <Photo photo={PHOTOS.team} />
        <Photo photo={PHOTOS.coaches} />
      </div>

      <h2>MORE MEGCITY LEAGUE PAGES</h2>
      <p>Earlier and seasonal pages from the MegCity site, kept for reference. For current sign-ups, use the active leagues above.</p>
      <ul className="chips plain">{LEGACY.map((l) => <li key={l.to}><Link className="tag" to={l.to}>{l.label}</Link></li>)}</ul>
    </div>
  );
}
