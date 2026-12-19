// Match only the link used for this navigation, even when several links
// on a page lead to the same contact form.
const panels = {
  sponsor: ".company .company-grid",
  partener: ".offers",
  donator: ".donor.gift-layout",
  "calculator-donator": ".gift-panel",
  contact: ".contact-form",
};

function sharePanel(element, transition) {
  if (!element || !transition) return;
  element.dataset.transitionPanel = "";
  const clear = () => delete element.dataset.transitionPanel;
  transition.finished.then(clear, clear);
}

let source;
document.addEventListener("click", (event) => {
  source = event.target.closest("a[href]");
});

window.addEventListener("pageswap", (event) => {
  if (source && source.href === event.activation?.entry?.url) {
    sharePanel(source, event.viewTransition);
  }
  source = null;
});

window.addEventListener("pagereveal", (event) => {
  const selector = panels[document.body.dataset.page];
  if (
    selector &&
    event.viewTransition &&
    window.navigation?.activation?.navigationType === "push"
  ) {
    sharePanel(document.querySelector(selector), event.viewTransition);
  }
});
