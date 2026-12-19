export function contactLink(tip = "general", selection = {}) {
  return "./contact.html#" + new URLSearchParams({ tip, ...selection });
}
