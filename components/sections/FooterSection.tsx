import Image from 'next/image';

export function FooterSection() {
  return (
    <footer className="site-footer section-card">
      <div className="site-footer__inner">
        <a className="brand-lockup brand-lockup--footer" href="#home">
          <span className="brand-lockup__mark">
            <Image src="/assets/brand/logo.png" alt="Logo Erwan Lemire" width={28} height={28} />
          </span>
          <span className="brand-lockup__text">Erwan Lemire</span>
        </a>
        <p className="site-footer__meta">© 2026 Erwan Lemire. Tout droits réservés.</p>
      </div>
    </footer>
  );
}
