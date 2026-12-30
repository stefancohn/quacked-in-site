export type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __quackedAnalyticsInit?: boolean;
  }
}

/** Send a GA4 event through gtag.js (falls back to a plain dataLayer push). */
export function trackEvent(event: string, params: AnalyticsParams = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  } else {
    window.dataLayer.push({ event, ...params });
  }
}

function paramsFromDataset(el: HTMLElement, extra: AnalyticsParams = {}): AnalyticsParams {
  const params: AnalyticsParams = { ...extra };
  if (el.dataset.trackLocation) params.location = el.dataset.trackLocation;
  if (el.dataset.trackLabel) params.label = el.dataset.trackLabel;
  return params;
}

/** Global listeners for elements annotated with data-track, mailto links, downloads and FAQ toggles. */
export function initAnalyticsTracking(): void {
  if (typeof document === 'undefined' || window.__quackedAnalyticsInit) return;
  window.__quackedAnalyticsInit = true;

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    const tracked = event.target.closest<HTMLElement>('[data-track]');
    if (tracked) {
      const name = tracked.dataset.track;
      if (name) trackEvent(name, paramsFromDataset(tracked));
      return;
    }

    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (!link) return;

    const href = link.getAttribute('href') || '';
    const linkText = (link.textContent || '').trim();

    if (href.startsWith('mailto:')) {
      trackEvent('email_click', paramsFromDataset(link, { link_url: href, link_text: linkText }));
      return;
    }

    if (link.hasAttribute('download')) {
      const fileName = href.split('/').pop()?.split('?')[0] || href;
      trackEvent('file_download', paramsFromDataset(link, { file_name: fileName, link_text: linkText }));
    }
  });

  document.addEventListener(
    'toggle',
    (event) => {
      const details = event.target;
      if (!(details instanceof HTMLDetailsElement)) return;
      if (!details.classList.contains('faq-item') || !details.open) return;
      const question = (details.querySelector('summary')?.textContent || '').trim();
      if (question) trackEvent('faq_open', { faq_question: question });
    },
    true
  );
}
