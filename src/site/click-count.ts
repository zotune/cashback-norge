// Counts clicks on links to shops and programmes with GoatCounter, the same anonymous
// counter that counts page visits. Nothing about the visitor is added, only the link.
type GoatCounter = { count?: (vars: { path: string; title: string; event: true }) => void };

/** "klikk/spareborsen/talkmore.no" for a link marked with data-click, otherwise undefined. */
export function getClickPath(target: EventTarget | null): string | undefined {
  const link = (target as Element | null)?.closest?.("a[data-click]") as HTMLElement | null | undefined;
  const key = link?.dataset.click?.trim().toLowerCase();
  return key ? `klikk/${key}` : undefined;
}

export function installClickCount(root: Document): void {
  const onClick = (event: MouseEvent): void => {
    // auxclick also fires for the right button, which only opens a menu.
    if (event.type === "auxclick" && event.button !== 1) return;
    const path = getClickPath(event.target);
    if (!path) return;
    // The counter is missing when it is blocked or not loaded yet; the link must work anyway.
    const counter = (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
    try { counter?.count?.({ path, title: `Klikk: ${path.slice("klikk/".length)}`, event: true }); } catch { /* Counting never blocks a click. */ }
  };
  root.addEventListener("click", onClick, true);
  root.addEventListener("auxclick", onClick, true);
}
