import { Link } from 'react-router';
import { Logo } from '@/shared/components/brand/Logo';
import { JohnnyQuote } from '@/shared/components/johnny/JohnnyQuote';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import { FOOTER_COLUMNS } from '../data/footer-links.data';
import { SOCIAL_LINKS } from '../data/social-links.data';
import { FOOTER_LINK_CLASSES } from '../styles/layout.styles';

export const Footer = () => {
  const johnnyLine = useJohnnyLine('footer');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-oxblood bg-ink text-chrome">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div className="flex flex-col gap-6">
          <Link to="/" aria-label="SilverHand, página inicial" className="w-fit">
            <Logo className="h-14" />
          </Link>
          <p className="max-w-xs text-sm">
            Guitarras, contrabaixos e violões escolhidos a dedo. Rock clássico, cromo e nenhuma
            corporação no caminho.
          </p>
          <JohnnyQuote line={johnnyLine} className="max-w-xs text-sm" />
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="mb-4 text-sm font-semibold tracking-widest text-bone uppercase">
              {column.title}
            </h2>
            <ul className="flex flex-col gap-2">
              {column.links.map((footerLink) => (
                <li key={footerLink.label}>
                  <Link to={footerLink.to} className={FOOTER_LINK_CLASSES}>
                    {footerLink.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-widest text-bone uppercase">
            O projeto
          </h2>
          <ul className="flex gap-3">
            {SOCIAL_LINKS.map((socialLink) => (
              <li key={socialLink.label}>
                <a
                  href={socialLink.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={socialLink.label}
                  className="flex size-10 items-center justify-center rounded-control border border-stage-raised text-bone transition-colors hover:border-ember hover:text-ember focus-visible:outline-2 focus-visible:outline-ember"
                >
                  <socialLink.icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm">
            Pagamentos aceitos: <span className="text-bone">Pix e cartão</span> (simulados).
          </p>
        </div>
      </div>

      <div className="border-t border-stage-raised">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs sm:px-6 lg:flex-row lg:justify-between lg:px-8">
          <p>
            Projeto acadêmico de fã, sem fins comerciais: nenhuma compra é real. Cyberpunk 2077 e
            Johnny Silverhand são marcas da CD PROJEKT RED.
          </p>
          <p>
            © 2024–{currentYear} SilverHand · Desenvolvido por{' '}
            <span className="text-bone">Cristian Daniel</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
