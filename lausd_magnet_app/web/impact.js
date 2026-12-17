/*
 * Anonymous impact counts for The STEM in Me.
 * Sends only an allowlisted action name and the UI language, at most once per
 * action per tab session. Never sends school names, grades, interests, chat
 * text, or identifiers. Skipped when the browser signals Global Privacy Control
 * or Do Not Track.
 */
const IMPACT_SESSION_KEY = 'stem_impact_sent';
const IMPACT_EVENT_NAMES = ['finder_completed', 'shared_link_opened', 'school_saved', 'comparison_added', 'shortlist_shared',
  'shortlist_printed', 'checklist_started', 'official_portal_opened', 'school_source_opened', 'chat_question_sent'];
const IMPACT_SENT = new Set();

function impactOptedOut() {
  return navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1';
}
function impactAlreadySent(event) {
  if (IMPACT_SENT.has(event)) return true;
  try { return JSON.parse(sessionStorage.getItem(IMPACT_SESSION_KEY) || '[]').includes(event); } catch { return false; }
}
function rememberImpact(event) {
  IMPACT_SENT.add(event);
  try { sessionStorage.setItem(IMPACT_SESSION_KEY, JSON.stringify([...IMPACT_SENT])); } catch {}
}
/* Fire-and-forget: counting must never block or break the family's task. */
function trackImpact(event) {
  try {
    if (!IMPACT_EVENT_NAMES.includes(event) || impactOptedOut() || impactAlreadySent(event)) return;
    rememberImpact(event);
    const lang = typeof LANG !== 'undefined' && LANG === 'es' ? 'es' : 'en';
    fetch('/api/impact', {
      method: 'POST', keepalive: true, credentials: 'omit',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, lang }),
    }).catch(() => {});
  } catch {}
}

/* A results or shortlist link opened fresh, not a reload after this tab built it. */
function trackSharedLinkOpened() {
  if (!impactAlreadySent('finder_completed') && !impactAlreadySent('comparison_added')) trackImpact('shared_link_opened');
}

/* Outbound official links: the LAUSD portal, and sources on school cards. */
document.addEventListener('click', event => {
  const link = event.target.closest && event.target.closest('a[href]');
  if (!link) return;
  let url;
  try { url = new URL(link.href, location.href); } catch { return; }
  if (url.hostname === 'apply.lausd.net') return trackImpact('official_portal_opened');
  if (url.origin !== location.origin && !link.classList.contains('map-link') &&
    link.closest('.card, .rcard, .comparison-card, .chat-sources, .chat-program-card')) trackImpact('school_source_opened');
}, true);
