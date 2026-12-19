import { Stethoscope, HardHat, Handshake } from "lucide-react";
export const partner = {
  title: "Cum poți sprijini Hospice Emanuel?",
  intro:
    "Spune-ne ce poți oferi. Echipa noastră îți va confirma ce nevoi există acum și cum putem colabora.",
  options: [
    {
      id: "medical",
      icon: Stethoscope,
      title: "Aparatură medicală și medicamente",
      text: "Avem nevoie de aparatură medicală pentru îngrijirea pacienților la domiciliu și de medicamente pentru calmarea durerii și ameliorarea altor simptome.",
      action: "Propun un parteneriat medical",
      prompt: "Ce aparatură sau medicamente putem oferi și în ce cantități: ",
    },
    {
      id: "materiale",
      icon: HardHat,
      title: "Materiale de construcții",
      text: "Poți contribui la construirea centrului de îngrijire paliativă din Oradea. Spune-ne ce materiale ai la dispoziție, în ce cantitate și când le poți livra.",
      action: "Ofer materiale",
      prompt: "Sunt deschis la colaborare.",
    },
    {
      id: "servicii",
      icon: Handshake,
      title: "Alte servicii și resurse",
      text: "Poți oferi transport, reparații sau servicii IT? Primim cu drag și alte propuneri care ar putea ajuta pacienții, familiile sau echipa Hospice.",
      action: "Propun o colaborare",
      prompt:
        "Sunt deschis la colaborări și mi-ar plăcea să discutăm despre cum pot sprijini echipa Hospice Emanuel.",
    },
  ],
};
export const partnerDefault =
  "Aș dori să discutăm despre un parteneriat cu Hospice Emanuel.";
export function partnerMessage(params) {
  const option = partner.options.find(
    (item) => item.id === params.get("categorie"),
  );
  if (!option) return partnerDefault;
  return `Bună ziua,\n\nAș dori să propun un parteneriat în domeniul „${option.title}”.\n\n${option.prompt}`;
}
