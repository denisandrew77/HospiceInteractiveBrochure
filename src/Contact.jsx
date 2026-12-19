import { sponsorDefault, sponsorMessage } from "./descriptions/sponsor";
import { donorDefault, donorMessage } from "./descriptions/donator";
import { partnerDefault, partnerMessage } from "./descriptions/partener";
import React, { useState } from "react";
import { Mail, Phone } from "lucide-react";
import "./contact.css";

const types = {
  sponsor: "Companie sponsor",
  donator: "Donator individual",
  partener: "Partener",
  general: "Întrebare generală",
};
const defaults = {
  sponsor: sponsorDefault,
  donator: donorDefault,
  partener: partnerDefault,
  general: "",
};
const descriptions = {
  sponsor: sponsorMessage,
  donator: donorMessage,
  partener: partnerMessage,
};
const address = "office@emanuelhospice.org";
export default function Contact() {
  const params = new URLSearchParams(location.hash.slice(1));
  const initial = Object.hasOwn(types, params.get("tip"))
    ? params.get("tip")
    : "general";
  const [type, setType] = useState(initial);
  const [messages, setMessages] = useState(() => ({
    ...defaults,
    [initial]: descriptions[initial]?.(params) ?? defaults[initial],
  }));
  const [status, setStatus] = useState("");
  const business = type === "sponsor" || type === "partener";
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name").trim();
    const message = messages[type].trim();
    if (!name || !message) {
      setStatus("Completează numele și mesajul.");
      return;
    }
    const body = [
      message,
      "",
      name,
      data.get("company")?.trim(),
      `E-mail de contact: ${data.get("email")}`,
      data.get("phone").trim(),
    ]
      .filter((line) => line !== undefined)
      .join("\r\n")
      .trim();
    window.location.href =
      "mailto:" +
      address +
      "?subject=" +
      encodeURIComponent("Hospice Emanuel – " + types[type]) +
      "&body=" +
      encodeURIComponent(body);
    // Allow the browser to hand off the draft before navigating.
    window.setTimeout(() => window.location.assign("./succes.html"), 450);
  }
  return (
    <section className="journey" id="formular">
      <div className="wrap journey-back">
        <a href="./#implicare">← Cum poți ajuta</a>
      </div>
      <div className="wrap contact-layout">
        <div>
          <h1>Hai să discutăm</h1>
          <p>
            Spune-ne cum vrei să ajuți sau ce întrebări ai pentru echipa Hospice
            Emanuel.
          </p>
          <div className="contact-info">
            <Mail size={19} />
            {address}
          </div>
          <a className="contact-info" href="tel:+40259475222">
            <Phone size={19} />
            0259 475 222
          </a>
        </div>
        <form
          className="contact-form"
          onSubmit={submit}
          onChange={() => setStatus("")}
        >
          <label>
            Tip de donator
            <select value={type} onChange={(e) => setType(e.target.value)}>
              {Object.entries(types).map(([key, title]) => (
                <option key={key} value={key}>
                  {title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Nume și prenume
            <input name="name" autoComplete="name" required maxLength={90} />
          </label>
          {business && (
            <label>
              Companie sau organizație (opțional)
              <input
                name="company"
                autoComplete="organization"
                maxLength={100}
              />
            </label>
          )}
          <div className="contact-pair">
            <label>
              E-mail personal
              <input
                name="email"
                type="email"
                placeholder="nume@exemplu.ro"
                autoComplete="email"
                maxLength={150}
                required
              />
            </label>
            <label>
              Telefon (opțional)
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={35}
              />
            </label>
          </div>
          <label>
            Mesaj
            <textarea
              rows={6}
              name="message"
              required
              maxLength={1200}
              value={messages[type]}
              placeholder="Scrie mesajul tău…"
              onChange={(e) =>
                setMessages({ ...messages, [type]: e.target.value })
              }
            />
          </label>
          <div className="contact-actions">
            <button className="btn" type="submit">
              <Mail size={18} />
              Trimite email
            </button>
          </div>
          {status && <p role="status">{status}</p>}
        </form>
      </div>
    </section>
  );
}
