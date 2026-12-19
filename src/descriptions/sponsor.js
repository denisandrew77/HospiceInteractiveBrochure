import {
  BedDouble,
  Stethoscope,
  Handshake,
  Award,
  Compass,
  Landmark,
} from "lucide-react";

export const levels = [
  {
    name: "Partener",
    minimum: 5000,
    icon: Handshake,
    tone: "#173a4b",
    description:
      "Fiecare zid are nevoie de oameni care cred în el. Contribuția ta ajută la ridicarea primului centru de îngrijiri paliative pentru adulți și copii din Bihor.",
    thanks:
      "Compania ta primește o plachetă de recunoaștere și apare pe peretele sponsorilor.",
  },
  {
    name: "Partener principal",
    minimum: 100000,
    icon: Award,
    tone: "#245b56",
    description:
      "Saloanele și spațiile de terapie sunt locurile unde pacienții își găsesc liniștea, iar familiile, puterea de a merge mai departe.",
    thanks:
      "Numele companiei tale va fi asociat cu un salon sau un spațiu de terapie.",
  },
  {
    name: "Partener strategic",
    minimum: 250000,
    icon: Compass,
    tone: "#354b79",
    description:
      "Centrul de zi, ambulatoriul și centrul de îngrijire la domiciliu sunt inima prin care Hospice ajunge la sute de pacienți în fiecare an.",
    thanks:
      "Numele companiei tale va fi asociat cu centrul de zi, ambulatoriul sau serviciul de îngrijire la domiciliu.",
  },
  {
    name: "Partener fondator",
    minimum: 500000,
    icon: Landmark,
    tone: "#583e62",
    description:
      "Ctitorii de altădată ridicau locuri care rămâneau după ei. Tu poți ridica o întreagă unitate în care adulți sau copii vor fi îngrijiți cu demnitate până la final.",
    thanks:
      "Numele companiei tale va fi asociat cu una dintre unitățile de spitalizare ale centrului.",
  },
];

export const projects = [
  {
    id: "comunitar",
    name: "Centrul comunitar",
    icon: Stethoscope,
    area: "1.000 m²",
    work: "Finanțezi finalizarea cabinetelor de consultații și a spațiilor pentru echipele care merg la domiciliu.",
    target: 350000,
    purpose: "finalizare",
  },
  {
    id: "rezidential",
    name: "Centrul rezidențial",
    icon: BedDouble,
    area: "5.000 m²",
    work: "Contribui la construcția centrului de zi și a saloanelor cu 28 de paturi pentru adulți și 6 pentru copii.",
    target: 4500000,
    purpose: "cofinanțare",
  },
];
export const minimum = levels[0].minimum,
  maximum = levels.at(-1).minimum;
export const euro = (n) => n.toLocaleString("ro-RO") + " €";

export const sponsorDefault =
  "Aș dori să discutăm despre sponsorizarea centrului Hospice Emanuel din Oradea.";
export function sponsorMessage(params) {
  const project = projects.find((item) => item.id === params.get("proiect"));
  if (!project) return sponsorDefault;
  const tier = levels.find(
    (item) => item.minimum === Number(params.get("nivel")),
  );
  if (tier) {
    const price =
      (tier.minimum === maximum ? "de " : "de la ") + euro(tier.minimum);
    return `Bună ziua,\n\nSuntem interesați de nivelul „${tier.name}” pentru ${project.name}, cu o sponsorizare ${price}. Ne puteți transmite mai multe detalii despre proiect și pașii următori?`;
  }
  const amount = Number(params.get("suma"));
  const valid =
    Number.isInteger(amount) && amount >= minimum && amount <= maximum;
  const level = levels.findLast((l) => amount >= l.minimum);
  return valid
    ? `Bună ziua,\n\nCompania noastră dorește să discute o sponsorizare de ${euro(amount)} pentru ${project.name} (nivelul „${level.name}”).\n\nNe puteți indica lucrările prioritare și pașii următori?`
    : `Bună ziua,\n\nDorim să discutăm despre o sponsorizare pentru ${project.name}.`;
}
