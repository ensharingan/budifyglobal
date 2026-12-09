import { useTranslations } from 'next-intl';

/** Inline Calendly scheduler. The URL comes from NEXT_PUBLIC_CALENDLY_URL (e.g. https://calendly.com/your-name/30min). */
export default function CalendlyEmbed({ url, email, whatsapp, whatsappDisplay }: { url: string; email: string; whatsapp: string; whatsappDisplay: string }) {
  const t = useTranslations('contact.book');
  if (!url) {
    return (
      <p className="rounded-md bg-warn-soft p-4 font-medium text-warn">
        {t('fallback')} <a className="underline" href={whatsapp} target="_blank" rel="noopener noreferrer">{whatsappDisplay}</a> · <a className="underline" href={`mailto:${email}`}>{email}</a>
      </p>
    );
  }
  const src = `${url}${url.includes('?') ? '&' : '?'}hide_gdpr_banner=1&primary_color=15803d`;
  return (
    <div>
      <iframe src={src} title={t('iframeTitle')} loading="lazy" className="h-[760px] w-full rounded-lg border border-ink-muted/30 bg-white" />
      <p className="mt-3 text-sm text-ink-muted">
        <a className="font-semibold underline underline-offset-2" href={url} target="_blank" rel="noopener noreferrer">{t('open')}</a>
        {' · '}{t('emailLabel')}: <a className="underline" href={`mailto:${email}`}>{email}</a>
      </p>
    </div>
  );
}
