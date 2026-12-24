// Counts the visit with GoatCounter. No cookies, nothing stored in the browser.
// Sends only the page and the site the visitor came from, never what they type.
if (location.hostname === 'yurtarmehmet.github.io' && !navigator.webdriver) {
  const from = document.referrer ? new URL(document.referrer).hostname : '';
  const visit = new URLSearchParams({ p: '/', t: document.title, r: from, rnd: Math.random().toString(36).slice(2) });
  fetch(`https://yurtarmehmet.goatcounter.com/count?${visit}`, {
    mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
  }).catch(() => {});
}
