import { projects, minimum, maximum, euro } from "./descriptions/sponsor";
import { contactLink } from "./contactLink";
import React, { useState } from "react";
import { ArrowDown, ArrowDownRight, Mail } from "lucide-react";
import SponsorLevels, { PartnerCard } from "./SponsorLevels";
import "./sponsor.css";

function Estimate({ amount, project }) {
  const covered = Math.min(amount, project.target);
  const percent = (100 * covered) / project.target;
  const formatted = percent.toLocaleString("ro-RO", {
    maximumFractionDigits: 2,
  });
  return (
    <div className="estimate">
      <div aria-live="polite">
        <h3>{project.name}</h3>
        <strong>{formatted}%</strong>
        <p>
          din cei {euro(project.target)} necesari pentru {project.purpose}
        </p>
        <div className="funding-track">
          <span style={{ width: percent + "%" }} />
        </div>
      </div>
    </div>
  );
}

export default function Sponsor({ onContact }) {
  const calculator = React.useRef(null);
  const [calculatorVisible, setCalculatorVisible] = useState(false);
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setCalculatorVisible(entry.isIntersecting),
      { rootMargin: "-15% 0px -20% 0px" },
    );
    observer.observe(calculator.current);
    return () => observer.disconnect();
  }, []);
  const [selectedProject, setProject] = useState(projects[0]);
  const [value, setValue] = useState(String(minimum));
  const amount = Number(value);
  const project = amount > 100000 ? projects[1] : selectedProject;
  const valid =
    Number.isInteger(amount) && amount >= minimum && amount <= maximum;
  const contact = contactLink("sponsor", {
    proiect: project.id,
    ...(valid ? { suma: amount } : {}),
  });
  React.useEffect(() => onContact(contact), [onContact, contact]);
  const change = (e) => setValue(e.target.value);
  return (
    <>
      <section className="company">
        <div className="wrap">
          <a className="company-back" href="./#implicare">
            ← Cum poți ajuta
          </a>
          <div className="company-grid">
            <div>
              <h1>
                Un centru de îngrijire paliativă pentru{" "}
                <em>adulții și copiii din Bihor</em>
              </h1>
              <p>
                La Oradea, construim două clădiri în care pacienții vor putea
                primi consultații, îngrijire de zi și internare atunci când
                familia nu îi mai poate îngriji acasă.
              </p>
              <a className="btn" href="#calculator">
                Calculează sponsorizarea <ArrowDown size={18} />
              </a>
            </div>
            <div className="project-links">
              {projects.map(
                ({ name, area, icon: Icon, work, target, purpose }, i) => (
                  <a
                    key={name}
                    href="#calculator"
                    onClick={() => setProject(projects[i])}
                  >
                    <div>
                      <Icon aria-hidden="true" />
                      <h2>{name}</h2>
                      <ArrowDownRight aria-hidden="true" />
                    </div>
                    <p>{work}</p>
                    <small>
                      {area} · {euro(target)} pentru {purpose}
                    </small>
                  </a>
                ),
              )}
            </div>
          </div>
        </div>
      </section>
      <section
        ref={calculator}
        className="company-calc"
        id="calculator"
        tabIndex={-1}
      >
        <div className="wrap">
          <h2>Ce fel de partener devii?</h2>
          <div className="company-grid">
            <div className="budget">
              <div role="group" aria-label="Proiectul ales">
                {projects.map((p) => (
                  <button
                    key={p.name}
                    aria-pressed={p === project}
                    disabled={amount > 100000 && p === projects[0]}
                    onClick={() => setProject(p)}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
              <label htmlFor="euros">Bugetul firmei în euro</label>
              <div className="euro-field">
                <input
                  type="number"
                  min={minimum}
                  max={maximum}
                  step="1"
                  value={value}
                  onChange={change}
                  id="euros"
                  aria-invalid={!valid}
                  aria-describedby="limits"
                />{" "}
                €
              </div>
              <input
                type="range"
                aria-valuetext={euro(amount)}
                min={minimum}
                max={maximum}
                step="1"
                value={Math.min(maximum, Math.max(minimum, amount))}
                aria-label="Buget în euro"
                onFocus={(event) => {
                  if (!valid) change(event);
                }}
                onInput={change}
              />
              <div id="limits">
                <span>Min. {euro(minimum)}</span>
                <span>Max. {euro(maximum)}</span>
              </div>
              {valid && <PartnerCard amount={amount} />}
            </div>
            {valid ? (
              <Estimate amount={amount} project={project} />
            ) : (
              <p className="estimate" role="alert">
                Introdu o sumă întreagă între 5.000 și 500.000 €.
              </p>
            )}
          </div>
        </div>
      </section>
      {calculatorVisible && valid && (
        <div className="sponsor-mobile-action">
          <a className="btn" href={contact}>
            <Mail size={18} />
            Discută sponsorizarea <span>{euro(amount)}</span>
          </a>
        </div>
      )}
      <details className="recognition">
        <summary>Vezi nivelurile de sponsorizare și cum îți mulțumim</summary>
        <SponsorLevels project={project.id} />
      </details>
    </>
  );
}
