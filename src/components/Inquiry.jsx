import { SITE } from "../data/site.js";

const mail = (subject, body = "") =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${body ? "&body=" + encodeURIComponent(body) : ""}`;

// Question-led inquiry: pick the question closest to yours and it opens an email with it filled in.
export default function Inquiry({ heading, intro, subject, questions, light = false }) {
  return (
    <section className={"inquiry" + (light ? " light" : "")}>
      <h2>{heading}</h2>
      {intro && <p className="lede">{intro}</p>}
      <ul className="questions plain">
        {questions.map((q) => (
          <li key={q}>
            <a className="question" href={mail(subject, q + "\n\n")}>
              <span>{q}</span><span className="go">Ask this →</span>
            </a>
          </li>
        ))}
      </ul>
      <p><a className="btn" href={mail(subject, "My question:\n\n")}>Ask your own question</a></p>
    </section>
  );
}
