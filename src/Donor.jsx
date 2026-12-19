import {
  gifts,
  recommended,
  sliderMin,
  sliderMax,
  careDays,
} from "./descriptions/donator";
import { contactLink } from "./contactLink";
import React, { useState } from "react";
import {
  ArrowUpRight,
  HouseHeart,
  Car,
  BriefcaseMedical,
  HeartHandshake,
  Stethoscope,
  MessageSquare,
} from "lucide-react";

function SmsDonation() {
  const isAppleMobile =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return (
    <aside className="sms-donation" aria-label="Donație prin SMS">
      <MessageSquare aria-hidden="true" size={30} />
      <div>
        <p>
          Trimite un SMS cu textul <strong>CONFORT</strong> la{" "}
          <strong>8864</strong> și donezi <strong>4 € lunar</strong> pentru
          îngrijirea pacienților Hospice Emanuel.
        </p>
        <a
          className="btn"
          href={
            isAppleMobile ? "sms:8864&body=CONFORT" : "sms:8864?body=CONFORT"
          }
        >
          Trimite SMS
        </a>
      </div>
    </aside>
  );
}

export default function Donor() {
  return (
    <section className="journey" id="donatie">
      <div className="wrap journey-back">
        <a href="./#implicare">← Cum poți ajuta</a>
      </div>
      <div className="wrap donor-heading">
        <h1>Donație individuală</h1>
      </div>
      <div className="wrap donor gift-layout">
        <div className="gift-intro">
          <p>
            Cu <strong>{recommended} lei</strong> poți susține o zi completă de
            îngrijire acasă. Poți contribui și la o singură parte din costuri.
          </p>
          <a className="btn" href="./calculator-donator.html">
            Calculează impactul donației <ArrowUpRight size={18} />
          </a>
        </div>
        <dl className="gift-list">
          {gifts.map(([cost, description]) => (
            <div className="gift-row" key={cost}>
              <dt>
                <strong>{cost} lei</strong>
              </dt>
              <dd>
                {description}
                {cost === recommended && <small>Recomandat</small>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const illustrations = {
  40: [Car, "#255379", "Drumul echipei până la pacienți"],
  75: [BriefcaseMedical, "#206055", "Materiale pentru îngrijire"],
  200: [HeartHandshake, "#5e4568", "Sprijin de specialitate"],
  300: [Stethoscope, "#23546a", "Îngrijire medicală"],
  415: [HouseHeart, "#173a4b", "Îngrijire la domiciliu"],
};

function ImpactCard({ amount, monthly }) {
  const [cost, description] = gifts.findLast(([price]) => price <= amount);
  const [Glyph, tone, label] = illustrations[cost];
  const days = Math.floor(amount / recommended);
  const annualDays = Math.floor((amount * 12) / recommended);
  return (
    <section
      className="care-card"
      style={{ "--tone": tone }}
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="care-copy">
        <h2 key={days || cost}>{days ? careDays(days) : description}</h2>
        {monthly && (
          <p>
            În 12 luni, {(amount * 12).toLocaleString("ro-RO")} lei
            {annualDays > 0 && <> pot susține {careDays(annualDays)}</>}.
          </p>
        )}
      </div>
      <div className="care-art" aria-hidden="true">
        <Glyph key={label} size={78} strokeWidth={1.45} />
      </div>
    </section>
  );
}

export function DonorCalculator({ story, onContact }) {
  const [monthly, setMonthly] = useState(false);
  const [amount, setAmount] = useState(recommended);
  const formatted = amount.toLocaleString("ro-RO") + " lei";
  const contact = contactLink("donator", {
    suma: amount,
    lunar: monthly ? 1 : 0,
  });
  React.useEffect(() => onContact(contact), [onContact, contact]);
  const progress = (100 * (amount - sliderMin)) / (sliderMax - sliderMin);
  return (
    <>
      <section className="journey">
        <div className="wrap journey-back">
          <a href="./donator.html">← Ce înseamnă donația ta</a>
        </div>
        <div className="wrap donor care-calculator">
          <h1>Calculează impactul donației</h1>
          <div className="gift-panel">
            <div
              className="frequency"
              role="group"
              aria-label="Frecvența donației"
            >
              <button aria-pressed={!monthly} onClick={() => setMonthly(false)}>
                Donație unică
              </button>
              <button aria-pressed={monthly} onClick={() => setMonthly(true)}>
                Lunar
              </button>
            </div>
            <div className="donor-range">
              <label htmlFor="donor-slider">
                {monthly ? "Donația lunară" : "Suma donației"}
              </label>
              <strong>{formatted}</strong>
              <input
                id="donor-slider"
                type="range"
                min={sliderMin}
                max={sliderMax}
                step="1"
                value={amount}
                aria-valuetext={formatted}
                style={{ "--progress": progress + "%" }}
                onChange={(event) => setAmount(event.target.valueAsNumber)}
              />
              <span>{sliderMin} lei</span>
              <span>{sliderMax.toLocaleString("ro-RO")} lei</span>
            </div>
            <ImpactCard amount={amount} monthly={monthly} />
            <a
              className="btn"
              href="https://hospice.shopia.ro/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Donează {formatted}
              {monthly ? " lunar" : ""} <ArrowUpRight size={19} />
            </a>
            <p className="checkout-note">
              Pe platforma Hospice, introdu {formatted} la „Altă sumă”
              {monthly ? " și bifează donația lunară" : ""}.
            </p>
            <a className="contact-question" href={contact}>
              Am o întrebare despre donație →
            </a>
          </div>
        </div>
      </section>
      <SmsDonation />
      <section className="wrap split">
        <h2>{story.title}</h2>
        <div>
          <p>{story.intro}</p>
          <a href={story.source}>{story.link} ↗</a>
        </div>
      </section>
    </>
  );
}
