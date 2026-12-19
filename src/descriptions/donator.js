export const recommended = 415;
export const sliderMin = 40;
export const sliderMax = 4150;
export const gifts = [
  [40, "Combustibil pentru o zi, ca echipa să ajungă la pacienți."],
  [75, "Materiale medicale pentru o zi de îngrijire."],
  [
    200,
    "O vizită a psihologului, a asistentului social sau a kinetoterapeutului.",
  ],
  [300, "O vizită la domiciliu a medicului sau a asistentei medicale."],
  [recommended, "O zi completă de îngrijire acasă."],
];

export function careDays(count) {
  const unit =
    count === 1
      ? "zi completă"
      : count % 100 >= 20 || count % 100 === 0
        ? "de zile complete"
        : "zile complete";
  return `${count.toLocaleString("ro-RO")} ${unit} de îngrijire acasă`;
}

export const donorDefault =
  "Aș dori să aflu cum pot susține îngrijirea la domiciliu printr-o donație individuală.";
export function donorMessage(params) {
  const amount = Number(params.get("suma"));
  if (!Number.isInteger(amount) || amount < sliderMin || amount > sliderMax)
    return donorDefault;
  const monthly = params.get("lunar") === "1";
  const formatted = amount.toLocaleString("ro-RO") + " lei";
  const impact =
    amount >= recommended
      ? careDays(Math.floor(amount / recommended))
      : gifts
          .findLast(([price]) => price <= amount)[1]
          .toLocaleLowerCase("ro")
          .replace(/\.$/, "");
  return `Bună ziua,\n\nAș dori să fac o donație ${monthly ? "lunară" : "unică"} de ${formatted} pentru a susține ${impact}. Cum pot proceda?`;
}
