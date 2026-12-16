export function modalHeader(eyebrow, title, { closable = true } = {}) {
  const closeButton = closable
    ? '<button class="close-button" type="button" aria-label="Fermer">×</button>'
    : "";
  return `<div class="modal-header"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2></div>${closeButton}</div>`;
}
