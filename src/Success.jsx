import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Success() {
  const [seconds, setSeconds] = useState(8);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    if (seconds === 0) {
      window.location.replace("./");
      return;
    }
    const timer = setInterval(() => {
      if (!document.hidden) setSeconds((n) => n - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [seconds, paused]);

  return (
    <section className="success-page">
      <div className="success-card">
        <svg
          className="success-mark"
          aria-hidden="true"
          viewBox="0 0 160 160"
          fill="none"
          strokeLinecap="round"
        >
          <circle cx="80" cy="80" r="68" fill="#dff6ec" />
          <circle cx="80" cy="80" r="55" fill="#15635e" />
          <path
            pathLength="1"
            d="M53 81 72 100 109 61"
            stroke="white"
            strokeWidth="10"
            strokeLinejoin="round"
          />
          <g stroke="#ec9100" strokeWidth="5">
            <path d="M19 37 10 30 M38 18 33 8 M125 20 131 10 M141 38 151 32 M141 123 151 131 M18 122 9 129" />
          </g>
        </svg>
        <h1>Mesajul tău este pregătit!</h1>
        <p>
          Mulțumim că vrei să ajuți. Apasă „Trimite” în aplicația de e-mail
          pentru ca mesajul să ajungă la Hospice Emanuel.
        </p>
        <a className="btn" href="./">
          Înapoi la pagina principală <ArrowRight size={19} />
        </a>
        <div className="redirect-info">
          {!paused && (
            <span>
              Revenire automată în {seconds}{" "}
              {seconds === 1 ? "secundă" : "secunde"}
            </span>
          )}
          <button type="button" onClick={() => setPaused(!paused)}>
            {paused ? "Reia redirecționarea" : "Oprește redirecționarea"}
          </button>
        </div>
        <a
          className="retry-contact"
          href="./contact.html"
          onClick={(event) => {
            if (
              document.referrer &&
              new URL(document.referrer).origin === location.origin &&
              new URL(document.referrer).pathname.endsWith("/contact.html")
            ) {
              event.preventDefault();
              window.history.back();
            }
          }}
        >
          Nu s-a deschis aplicația? Revino la formular
        </a>
      </div>
    </section>
  );
}
