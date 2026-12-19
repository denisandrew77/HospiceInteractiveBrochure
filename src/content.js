import { partner } from "./descriptions/partener";
import { House, Pill, Car } from "lucide-react";
export const paths = {
  donator: {
    title: "O vizită care ajută întreaga familie",
    intro:
      "Într-o poveste publicată de Hospice, o fiică își amintește cum echipa l-a ajutat pe tatăl ei să își țină durerea sub control. După pierderea lui, familia a continuat să primească sprijin.",
    source: "https://www.emanuelhospice.org/povesti-hospice-2/",
    link: "Citește poveștile familiilor",
  },
  partener: partner,
};
export const services = [
  [House, 230, "vizită la domiciliu", "vizite la domiciliu"],
  [
    Pill,
    125,
    "zi de medicamente și consumabile",
    "zile de medicamente și consumabile",
  ],
  [Car, 170, "contribuție pentru transport", "contribuții pentru transport"],
];
