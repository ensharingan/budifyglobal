import { getTranslations } from 'next-intl/server';
import { initLocale, pageMeta } from '@/lib/page';
import { PageHeader, Section } from '@/components/ui/Page';
import CalendlyEmbed from '@/components/CalendlyEmbed';
import { WHATSAPP_DISPLAY, whatsappUrl } from '@/lib/contact';
import entities from '@root/content/entities.json';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) { return pageMeta(params, 'contact', '/contact'); }

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await initLocale(params);
  const t = await getTranslations('contact');
  return (
    <>
      <PageHeader title={t('title')} intro={t('intro')} />
      <Section>
        <div className="max-w-3xl">
          <p className="mb-6 text-sm text-ink-muted">
            WhatsApp: <a className="font-semibold underline underline-offset-2 hover:text-ink" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{WHATSAPP_DISPLAY}</a>
          </p>
          <CalendlyEmbed url={process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/budify-info/budify-demo'} email={entities.global.generalEmail} whatsapp={whatsappUrl()} whatsappDisplay={WHATSAPP_DISPLAY} />
        </div>
      </Section>
    </>
  );
}
