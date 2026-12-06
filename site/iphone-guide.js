(() => {
  const SCRIPT_URL = "https://cashbacknorge.no/cashback-varsler.user.js";
  const STAY_URL = "https://apps.apple.com/no/app/stay-for-safari/id1591620171";
  // Stay's own "Tap to install" banner opens this x-callback action, which loads
  // the script in Stay's install screen (shenruisi/Stay: AppDelegate.m, checkUserscript.js).
  const STAY_INSTALL_URL = `stay://x-callback-url/install?scriptURL=${encodeURIComponent(SCRIPT_URL)}`;
  const LANG_KEY = 'cashback-iphone-lang';
  const guide = document.getElementById("iphone-guide");
  const back = document.querySelector('.guide-back');
  // Older cached home pages still request this script and have an inline guide button.
  if (!guide || !back) {
    document.getElementById('iphone-guide-btn')?.addEventListener('click', (event) => {
      event.preventDefault();
      location.assign('iphone/' + location.search);
    });
    if (location.hash === '#iphone-guide') location.replace('iphone/' + location.search);
    return;
  }
  const logo = '<span class="demo-stay-logo">S</span>';
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  // iOS 18 moved app settings under Settings → Apps. Safari 26 still reports 18_x here,
  // which takes the same path. iPad desktop mode has no version: show both paths.
  const iosVersion = Number(navigator.userAgent.match(/OS (\d+)_\d+(?:_\d+)? like Mac OS X/)?.[1]) || 0;

  const T = {
    nb: {
      htmlLang: 'nb',
      pageTitle: 'Installer på iPhone · Cashback Norge',
      back: '← Tilbake til butikkene',
      langGroup: 'Språk',
      settings: 'Innstillinger', apps: 'Apper', extensions: 'Utvidelser', general: 'Generelt',
      otherSites: 'Andre nettsteder', allow: 'Tillat',
      newer: 'iOS 18 og nyere', older: 'iOS 15–17',
      labels: {},
      s1Title: 'Hent Stay',
      s1Cta: 'Åpne App Store',
      s1: ['Last ned <strong>Stay for Safari</strong> (gratis)', 'Kom tilbake hit'],
      s2Title: 'Legg til Cashback Norge',
      s2Cta: 'Legg til i Stay',
      s2: (settingsPath) => ['Trykk på knappen → Stay åpnes', 'Bekreft i Stay', `Automatisk oppdatering: ${settingsPath} → på`],
      s2FallbackTitle: 'Åpnet ikke Stay?',
      s2Fallback: (stayPath) => [`Kopier lenken under`, `I Stay: ${stayPath}`, 'Lim inn → <strong>Continue</strong>'],
      copy: 'Kopier', copied: 'Kopiert ✓', copyLabel: 'Kopier scriptlenken',
      copyOk: 'Lim lenken inn i Stay → Link.',
      copySelected: 'Lenken er markert. Trykk og hold på den, velg Kopier, og lim den inn i Stay.',
      s2Note: 'Menyene i Stay er på engelsk.',
      s3Title: 'Slå på Stay i Safari',
      s3Open: 'Åpne',
      s3: ['Slå på <strong>Tillat utvidelse</strong>', '<strong>Andre nettsteder</strong> → <strong>Tillat</strong>'],
      s3Note: 'Står det «Alle nettsteder»? Velg <strong>Tillat</strong> der.',
      s4Title: 'Prøv det',
      s4: (shop) => [`Åpne ${shop} i Safari`, '<strong>Cashback Norge</strong> dukker opp nede til venstre'],
      s4Note: 'Ser du ingenting? Sjekk steg 3.',
      shopDemo: 'Nettbutikk', benefit: 'Se fordeler for denne butikken',
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Install on iPhone · Cashback Norge',
      back: '← Back to the stores',
      langGroup: 'Language',
      settings: 'Settings', apps: 'Apps', extensions: 'Extensions', general: 'General',
      otherSites: 'Other Websites', allow: 'Allow',
      newer: 'iOS 18 and later', older: 'iOS 15–17',
      labels: {
        steps: 'Installation steps', previous: 'Previous step', next: 'Next step', done: 'Done, back to the stores',
        step: (n, total) => total ? `Step ${n} of ${total}` : `Step ${n}`, loop: 'The animation repeats every 9 seconds',
      },
      s1Title: 'Get Stay',
      s1Cta: 'Open App Store',
      s1: ['Download <strong>Stay for Safari</strong> (free)', 'Come back here'],
      s2Title: 'Add Cashback Norge',
      s2Cta: 'Add to Stay',
      s2: (settingsPath) => ['Tap the button → Stay opens', 'Confirm in Stay', `Automatic updates: ${settingsPath} → on`],
      s2FallbackTitle: 'Stay did not open?',
      s2Fallback: (stayPath) => ['Copy the link below', `In Stay: ${stayPath}`, 'Paste → <strong>Continue</strong>'],
      copy: 'Copy', copied: 'Copied ✓', copyLabel: 'Copy the script link',
      copyOk: 'Paste the link in Stay → Link.',
      copySelected: 'The link is selected. Touch and hold it, choose Copy and paste it in Stay.',
      s2Note: '',
      s3Title: 'Turn on Stay in Safari',
      s3Open: 'Open',
      s3: ['Turn on <strong>Allow Extension</strong>', '<strong>Other Websites</strong> → <strong>Allow</strong>'],
      s3Note: 'Says “All Websites”? Choose <strong>Allow</strong> there.',
      s4Title: 'Try it',
      s4: (shop) => [`Open ${shop} in Safari`, '<strong>Cashback Norge</strong> appears in the bottom left'],
      s4Note: 'Nothing there? Check step 3.',
      shopDemo: 'Online store', benefit: 'See benefits for this store',
    },
  };

  const path = (items) => `<span class="guide-path">${items.map((item) => `<b>${item}</b>`).join('<i aria-hidden="true">›</i><span class="guide-sr"> → </span>')}</span>`;
  const list = (items) => `<ol class="guide-list">${items.map((item) => `<li>${item}</li>`).join('')}</ol>`;
  const cta = (href, text, external) => `<a class="cbn-button cbn-button--primary guide-cta" href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}</a>`;

  const settingsPaths = (t) => {
    const newer = path([t.settings, t.apps, 'Safari', t.extensions, 'Stay']);
    const older = path([t.settings, 'Safari', t.extensions, 'Stay']);
    if (iosVersion >= 18) return [`${t.s3Open} ${newer}`];
    if (iosVersion >= 15) return [`${t.s3Open} ${older}`];
    return [`${t.s3Open}<span class="guide-alt"><small>${t.newer}</small>${newer}</span><span class="guide-alt"><small>${t.older}</small>${older}</span>`];
  };

  const buildSteps = (t) => {
    const tabs = (selected) => `<div class="demo-tabs"><span class="demo-tab ${selected === 'scripts' ? 'selected' : ''}"><b>‹/›</b>Userscripts</span><span class="demo-tab"><b>♧</b>Bookmarks</span><span class="demo-tab ${selected === 'settings' ? 'selected' : ''}"><b>⚙</b>Settings</span></div>`;
    const address = '<div class="demo-address"><span class="demo-menu-icon"></span><span>cashbacknorge.no</span><span style="margin-left:auto">↻</span></div>';
    const settingsRow = (label, tap) => `<div class="demo-row${tap ? ' demo-tap' : ''}"><span>${label}</span><span>›</span></div>`;
    const firstSettingsRow = iosVersion && iosVersion < 18 ? 'Safari' : t.apps;
    const shop = '<a href="https://www.komplett.no/" target="_blank" rel="noopener noreferrer">Komplett.no</a>';
    return [
      {
        title: t.s1Title,
        instruction: cta(STAY_URL, t.s1Cta, true) + list(t.s1),
        demo: `<div class="demo-content"><div class="demo-app-store">App Store</div><div class="demo-app">${logo}<div><strong>Stay for Safari</strong><small>Userscripts &amp; Ad blocking</small></div><span class="demo-pill demo-tap" style="margin-left:auto">HENT</span></div><div class="demo-store-line"></div><div class="demo-store-line"></div></div>`,
      },
      {
        title: t.s2Title,
        instruction: cta(STAY_INSTALL_URL, t.s2Cta, false) + list(t.s2(path(['Settings', 'Silent Userscript Update']))),
        extra: `<details class="guide-fallback"><summary>${t.s2FallbackTitle}</summary>${list(t.s2Fallback(path(['Userscripts', '+', 'Link'])))}<div class="cbn-row guide-link"><code>${SCRIPT_URL}</code><button id="iphone-guide-copy" class="cbn-button guide-copy" type="button" aria-label="${t.copyLabel}">${t.copy}</button></div><p class="guide-note" id="guide-copy-status" role="status"></p></details>`,
        note: t.s2Note,
        dark: true,
        demo: `<div class="demo-phase phase-one"><div class="demo-add-header">Cashback Norge</div><div class="demo-continue demo-tap">${t.s2Cta}</div></div><div class="demo-phase phase-two"><div class="demo-add-header">Cashback Norge <span class="demo-confirm demo-tap">✓</span></div><div class="demo-url">// ==UserScript==<br>// @name Cashback Norge<br>// ==/UserScript==</div></div><div class="demo-phase phase-three"><div class="demo-add-header">Settings</div><div class="demo-small" style="margin:18px 0 10px">GENERAL</div><div class="demo-row demo-tap"><span>Silent Userscript Update</span><span class="demo-toggle on"></span></div></div>${tabs('settings')}`,
      },
      {
        title: t.s3Title,
        instruction: list([...settingsPaths(t), ...t.s3]),
        note: t.s3Note,
        demo: `<div class="demo-phase phase-one"><div class="demo-sheet"><div class="demo-sheet-title">${t.settings}</div>${settingsRow(t.general)}${settingsRow(firstSettingsRow, true)}</div></div><div class="demo-phase phase-two"><div class="demo-sheet"><div class="demo-sheet-title">Safari</div>${settingsRow(t.extensions, true)}</div></div><div class="demo-phase phase-three"><div class="demo-sheet"><div class="demo-sheet-title">Stay</div><div class="demo-row">${logo}<strong>Stay</strong><span class="demo-toggle on"></span></div><div class="demo-row demo-allow demo-tap"><span>${t.otherSites}</span><span>${t.allow}</span></div></div></div>`,
      },
      {
        title: t.s4Title,
        instruction: list(t.s4(shop)),
        note: t.s4Note,
        demo: `<div class="demo-content"><h4>${t.shopDemo}</h4><div class="demo-store-line"></div><div class="demo-store-line"></div><div class="demo-check">✓</div></div><div class="demo-cashback"><img src="../favicon.png?v=quokka-1" alt=""><span><strong>Cashback Norge</strong>${t.benefit}</span></div>${address}`,
      },
    ];
  };

  const copyWithSelection = (text) => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.setAttribute('aria-hidden', 'true');
    field.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:.01;font-size:16px;';
    document.body.append(field);
    field.focus({ preventScroll: true });
    field.select();
    field.setSelectionRange(0, text.length);
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Older browsers may block the legacy copy command. */ }
    field.remove();
    return copied;
  };
  const selectVisibleScriptLink = () => {
    const link = guide.querySelector('.guide-link code');
    if (!link) return;
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(link);
    selection?.removeAllRanges();
    selection?.addRange(range);
  };

  const savedLang = () => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'nb' || saved === 'en') return saved;
    } catch { /* Storage is optional. */ }
    // Settings follow the device language, so match it by default.
    const languages = navigator.languages?.length ? navigator.languages : [navigator.language || ''];
    const first = languages.find((language) => /^(nb|nn|no|en)\b/i.test(language)) || 'nb';
    return /^en\b/i.test(first) ? 'en' : 'nb';
  };

  const switcher = document.createElement('div');
  switcher.className = 'guide-lang';
  switcher.setAttribute('role', 'group');
  switcher.innerHTML = '<button type="button" class="cbn-button cbn-button--quiet" data-lang="nb" lang="nb" aria-label="Norsk" title="Norsk">NO</button><button type="button" class="cbn-button cbn-button--quiet" data-lang="en" lang="en" aria-label="English" title="English">EN</button>';
  back.after(switcher);

  let unmount = () => {};
  let lang;
  const render = (nextLang) => {
    lang = nextLang;
    const t = T[lang];
    document.documentElement.lang = t.htmlLang;
    document.title = t.pageTitle;
    back.textContent = t.back;
    switcher.setAttribute('aria-label', t.langGroup);
    switcher.querySelectorAll('[data-lang]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
    unmount();
    guide.classList.add('install-guide');
    unmount = window.mountInstallGuide({ guide, steps: buildSteps(t), storageKey: 'cashback-iphone-step-v2', labels: t.labels }) || (() => {});
    const copied = (button, status) => { button.textContent = t.copied; status.textContent = t.copyOk; };
    document.getElementById('iphone-guide-copy').addEventListener('click', async function () {
      const status = document.getElementById('guide-copy-status');
      if (isIOS && copyWithSelection(SCRIPT_URL)) return copied(this, status);
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
        await navigator.clipboard.writeText(SCRIPT_URL);
        copied(this, status);
      } catch {
        if (copyWithSelection(SCRIPT_URL)) copied(this, status);
        else {
          selectVisibleScriptLink();
          status.textContent = t.copySelected;
        }
      }
    });
  };
  switcher.addEventListener('click', (event) => {
    const next = event.target.closest('[data-lang]')?.dataset.lang;
    if (!next || next === lang) return;
    try { localStorage.setItem(LANG_KEY, next); } catch { /* Optional. */ }
    render(next);
  });

  const start = () => render(savedLang());
  if (typeof window.mountInstallGuide === 'function') start();
  else {
    // A cached v3 guide page does not yet include the shared carousel script.
    const script = document.createElement('script');
    script.src = '../guide-carousel.js?v=5';
    script.onload = start;
    document.head.append(script);
  }
})();
