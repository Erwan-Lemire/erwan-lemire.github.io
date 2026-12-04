import Image from 'next/image';
import { useLocale } from '@/contexts/LocaleContext';

export function FooterSection({ homePage = true }: { homePage?: boolean }) {
  const { t } = useLocale();

  return (
    <footer className="site-footer section-card">
      <div className="site-footer__inner">
        <a className="brand-lockup brand-lockup--footer" href={homePage ? '#home' : '/#home'} aria-label={t.header.homeLabel}>
          <span className="brand-lockup__mark">
            <Image src="/assets/brand/logo.png" alt={t.header.logoAlt} width={28} height={28} />
          </span>
          <span className="brand-lockup__text">Erwan Lemire</span>
        </a>
        <p className="site-footer__meta">{t.footer.rights}</p>
      </div>
    </footer>
  );
}
