// Behaviour for the pages under /butikk/: tooltips and the copy buttons. The offers are plain HTML.
window.CashbackTooltips?.attach(document);
document.addEventListener("click", async (event) => {
  const button = event.target.closest(".shop-copy");
  if (!button) return;
  let label = "Kopiert!";
  try { await navigator.clipboard.writeText(button.dataset.code); } catch { label = "Merk og kopier"; }
  button.textContent = label;
  setTimeout(() => { button.textContent = "Kopier"; }, 1500);
});
