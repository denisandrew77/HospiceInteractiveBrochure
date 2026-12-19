import { contactLink } from "./contactLink";
import React from "react";

import { levels } from "./descriptions/sponsor";
export function PartnerCard({ amount }) {
  const {
    name,
    icon: Glyph,
    tone,
    thanks,
  } = levels.findLast((level) => amount >= level.minimum);
  return (
    <section
      className="care-card partner-card"
      aria-live="polite"
      aria-atomic="true"
      style={{ "--tone": tone }}
    >
      <div className="care-copy" key={name}>
        <h3>{name}</h3>
        <p>{thanks}</p>
      </div>
      <div className="care-art" aria-hidden="true">
        <Glyph key={name} size={52} strokeWidth={1.5} />
      </div>
    </section>
  );
}

export default function SponsorLevels({ project }) {
  return (
    <section className="sponsor-levels" aria-label="Niveluri de sponsorizare">
      <div className="wrap">
        {levels.map(({ name, minimum, description, thanks }) => {
          const amount =
            (minimum === levels.at(-1).minimum ? "" : "De la ") +
            minimum.toLocaleString("ro-RO") +
            " €";
          const link = contactLink("sponsor", {
            proiect: project,
            nivel: minimum,
          });
          return (
            <article key={name}>
              <h2>{name}</h2>
              <strong className="sponsor-amount">{amount}</strong>
              <p>{description}</p>
              <p>{thanks}</p>
              <a href={link} aria-label={"Haide să discutăm – " + name}>
                Haide să discutăm
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
