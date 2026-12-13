import { SITE } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <p><strong>{SITE.name}</strong></p>
        <p>Soccer for all, from first kick to last.</p>
        <p>© {new Date().getFullYear()} {SITE.name}</p>
      </div>
      <div>
        <ul className="footer-links plain">
          {SITE.social.map((s) => <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}
          <li><a href={"mailto:" + SITE.email}>Contact</a></li>
        </ul>
        {SITE.sister.url && <p><a href={SITE.sister.url}>{SITE.sister.label}</a></p>}
      </div>
    </footer>
  );
}
