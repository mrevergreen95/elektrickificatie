const CALL_LEAD_URL = 'https://elektrickificatie.leadswebdashagency.nl/api/leads';
const CALL_TRACK_TIMEOUT_MS = 3000;
const CALL_SELECTOR = 'a[href^="tel:"], button[onclick*="tel:"], [onclick*="tel:"], [data-call-track]';

function sendCallLead(): void {
  fetch(CALL_LEAD_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      naam: 'Telefoon (Click-to-Call)',
      telefoon: 'Onbekend (Beller)',
      omschrijving: `Telefonisch contact via bel-knop vanaf pagina: ${window.location.pathname}`,
      lead_type: 'voice_ai',
      bron_site: 'Website',
    }),
    keepalive: true,
    signal: AbortSignal.timeout(CALL_TRACK_TIMEOUT_MS),
  }).catch(() => {});
}

export function initCallTracking(): void {
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target;
      if (target instanceof Element && target.closest(CALL_SELECTOR)) {
        sendCallLead();
      }
    },
    true,
  );
}
