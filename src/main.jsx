import "./transitions";
import { flushSync } from "react-dom";
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Heart,
  ArrowDown,
  ArrowUpRight,
  Building2,
  HandHeart,
  Handshake,
  Phone,
  Mail,
} from "lucide-react";
import { paths, services } from "./content";
import Success from "./Success";
import Contact from "./Contact";
import { contactLink } from "./contactLink";
import Donor, { DonorCalculator } from "./Donor";
import Sponsor from "./Sponsor";
import logo from "../assets/Hospice-logo.png";
import photo from "../care.jpg";
import "../style.css";

function Icon({ glyph: Glyph }) {
  return (
    <i aria-hidden="true">
      <Glyph strokeWidth={1.7} />
    </i>
  );
}

function Header() {
  return (
    <header>
      <div className="wrap bar">
        <a className="brand" href="./#sus" aria-label="Hospice Emanuel, acasă">
          <img src={logo} width="160" height="53" alt="Hospice Emanuel" />
        </a>
        {page === "sponsor" ? (
          <a className="btn" href="#calculator">
            Calculator <Icon glyph={ArrowDown} />
          </a>
        ) : page === "donator" ? (
          <a className="btn" href="./calculator-donator.html">
            Calculator
          </a>
        ) : page === "calculator-donator" ? (
          <a className="btn" href="./donator.html">
            Vezi costurile
          </a>
        ) : (
          <a className="btn" href="./donator.html#donatie">
            <Icon glyph={Heart} />
            Donează
          </a>
        )}
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="hero">
      <div className="photo">
        <img
          src={photo}
          alt="Imagine ilustrativă cu o asistentă și o femeie în vârstă zâmbindu-și"
        />
        <svg
          className="sketch"
          viewBox="0 0 160 145"
          fill="none"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M82 130C74 109 1 77 17 42 28 17 61 39 74 64 77 22 107 1 127 14 163 39 102 121 72 135" />
        </svg>
      </div>
      <div className="wrap">
        <div className="intro">
          <h1>
            Fiecare zi merită
            <br />
            trăită <em>cu demnitate.</em>
          </h1>
          <p>
            Oferim îngrijire paliativă gratuită copiilor și adulților din Oradea
            și împrejurimi și sprijin familiilor lor.
          </p>
          <a className="btn" href="./#implicare">
            Descoperă cum poți ajuta <Icon glyph={ArrowDown} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section className="wrap paths" id="implicare">
      <h2>Cum vrei să fii alături de noi?</h2>
      <div className="cards">
        <a href="./sponsor.html">
          <Icon glyph={Building2} />
          <Icon glyph={ArrowUpRight} />
          <strong>Sunt o companie</strong>
          <span>Vreau să sponsorizez Hospice Emanuel.</span>
        </a>
        <a href="./donator.html">
          <Icon glyph={HandHeart} />
          <Icon glyph={ArrowUpRight} />
          <strong>Vreau să donez</strong>
          <span>Vreau să ajut pacienții și familiile lor.</span>
        </a>
        <a href="./partener.html">
          <Icon glyph={Handshake} />
          <Icon glyph={ArrowUpRight} />
          <strong>Vreau să fiu partener</strong>
          <span>Pot oferi materiale, servicii sau alte resurse.</span>
        </a>
      </div>
    </section>
  );
}

function Partnerships({ path }) {
  return (
    <div className="wrap partnerships">
      <h1>{path.title}</h1>
      <p>{path.intro}</p>
      <div className="offers">
        {path.options.map(({ icon, title, text, action, id }) => {
          const link = contactLink("partener", { categorie: id });
          return (
            <article key={title}>
              <Icon glyph={icon} />
              <h2>{title}</h2>
              <p>{text}</p>
              <a href={link}>
                {action} <Icon glyph={Mail} />
              </a>
            </article>
          );
        })}
      </div>
    </div>
  );
}
function Journey({ path }) {
  return (
    <section className="journey">
      <div className="wrap journey-back">
        <a href="./#implicare">← Cum poți ajuta</a>
      </div>
      <Partnerships path={path} />
    </section>
  );
}

function Results({ amount }) {
  const valid = Number.isInteger(amount) && amount >= 1 && amount <= 1000000;
  const packages = valid ? services.filter(([, cost]) => cost <= amount) : [];
  return (
    <div
      id="results"
      aria-live="polite"
      style={packages.length < 2 ? { gridTemplateColumns: "1fr" } : undefined}
    >
      {!valid
        ? "Introdu o sumă întreagă între 1 și 1.000.000 lei."
        : !packages.length
          ? "Donația ta poate acoperi o parte dintr-un pachet. Primul pachet complet este de 125 lei."
          : packages.map(([glyph, cost, one, many]) => {
              const count = Math.floor(amount / cost);
              const de = count % 100 >= 20 || count % 100 === 0 ? "de " : "";
              return (
                <div key={cost}>
                  <Icon glyph={glyph} />
                  <b>{count.toLocaleString("ro-RO")}</b>
                  {count === 1 ? one : de + many}
                  <small>{cost} lei / pachet</small>
                </div>
              );
            })}
    </div>
  );
}
function Calculator() {
  const [value, setValue] = useState("5000");
  const amount = Number(value);
  function change(e) {
    setValue(e.target.value);
  }
  return (
    <section id="impact">
      <div className="wrap">
        <h2>Ce poate susține donația ta?</h2>
        <div className="amount">
          <input
            type="number"
            value={value}
            onChange={change}
            min="1"
            max="1000000"
            id="sum"
            aria-label="Donația în lei"
            required
          />{" "}
          lei
        </div>
        <input
          type="range"
          min="1"
          max="50000"
          step="1"
          value={Math.min(50000, Math.max(1, amount))}
          onChange={change}
          id="slider"
          aria-label="Alege suma până la 50.000 lei"
        />
        <div className="presets">
          {[5000, 10000, 25000].map((n) => (
            <button
              key={n}
              aria-pressed={amount === n}
              onClick={() => setValue(String(n))}
            >
              {n.toLocaleString("ro-RO")} lei
            </button>
          ))}
        </div>
        <Results amount={amount} />
        <p className="note">
          Estimări pentru îngrijire la domiciliu, în curs de validare de către
          echipa Hospice. Fiecare variantă folosește întreaga sumă, rotunjind în
          jos la pachete complete. Nu se cumulează.
        </p>
        <details>
          <summary>Cum am calculat?</summary>
          <p>
            Împărțim suma la valoarea unui pachet de pe{" "}
            <a href="https://hospice.shopia.ro/">platforma de donații</a>.
            Folosim{" "}
            <a href="https://www.emanuelhospice.org/">
              descrierile Hospice Emanuel
            </a>
            . Un pachet de transport este o contribuție la cheltuielile echipei.
            Estimările nu garantează destinația donației și nu se aplică
            fondurilor pentru construcție.
          </p>
        </details>
        <a className="btn" id="action" href="https://hospice.shopia.ro/">
          Donează pe platforma Hospice <Icon glyph={ArrowUpRight} />
        </a>
      </div>
    </section>
  );
}
function About() {
  return (
    <section id="despre" className="wrap split">
      <div>
        <h2>Îngrijire acasă, alături de familie</h2>
      </div>
      <div>
        <p>
          La Hospice Emanuel Oradea, medici, asistenți medicali, asistenți
          sociali și voluntari ajută copiii și adulții cu boli incurabile în
          stadii avansate. Serviciile sunt gratuite pentru pacienții eligibili.
        </p>
        <p>
          Ajutăm la controlul durerii, arătăm familiei cum să ofere îngrijire și
          oferim sprijin emoțional și spiritual, inclusiv în perioada de doliu.
        </p>
        <a href="https://www.emanuelhospice.org/servicii/">
          Descoperă serviciile Hospice ↗
        </a>
      </div>
    </section>
  );
}
function Footer({ href }) {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Hospice Emanuel Oradea</h2>
        <a href={href}>
          <Icon glyph={Mail} />
          office@emanuelhospice.org
        </a>
        <a href="tel:+40259475222">
          <Icon glyph={Phone} />
          0259 475 222
        </a>
      </div>
    </footer>
  );
}
const page = document.body.dataset.page;
const legacyPage = window.location.hash.slice(1);
if (!page && (legacyPage === "sponsor" || Object.hasOwn(paths, legacyPage))) {
  window.location.replace(`./${legacyPage}.html`);
}

function App() {
  const [contact, setContact] = useState(() =>
    page === "contact"
      ? "#formular"
      : contactLink(
          page === "calculator-donator"
            ? "donator"
            : page === "succes"
              ? "general"
              : page || "general",
        ),
  );
  useEffect(() => {
    // The target may not exist yet when the browser first reads the fragment.
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <>
      <Header />
      <main>
        {page === "succes" ? (
          <Success />
        ) : page === "contact" ? (
          <Contact />
        ) : page === "calculator-donator" ? (
          <DonorCalculator story={paths.donator} onContact={setContact} />
        ) : page === "donator" ? (
          <Donor />
        ) : page === "sponsor" ? (
          <Sponsor onContact={setContact} />
        ) : page ? (
          <Journey path={paths[page]} />
        ) : (
          <>
            <Hero />
            <Audience />
          </>
        )}
      </main>
      <Footer href={contact} />
    </>
  );
}
const root = createRoot(document.getElementById("root"));
// Render the destination before the browser captures its transition snapshot.
flushSync(() => root.render(<App />));
