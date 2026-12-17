import { useRef } from 'react';

const SECTIONS = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#antes', label: 'Antes e depois' },
  { href: '#trabalho', label: 'Como trabalho' },
  { href: '#sobre', label: 'Quem sou eu' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contato', label: 'Contato' },
];

const ICON = (
  <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="#C80000" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
    <path d="M2 2h18M2 10h11" />
  </svg>
);

/**
 * Floating button that opens the list of sections. The popover API handles Escape and outside clicks.
 * The open panel sits in the top layer above the button, so it repeats the button to close itself.
 */
export function SectionMenu() {
  const panel = useRef<HTMLElement>(null);

  return (
    <div className="menu">
      <button type="button" className="menu-button" popovertarget="section-menu">
        {ICON}
        Menu
      </button>
      <nav ref={panel} id="section-menu" className="menu-panel" popover="auto" aria-label="Seções do site">
        {SECTIONS.map((section) => (
          <a key={section.href} href={section.href} onClick={() => panel.current?.hidePopover()}>
            {section.label}
          </a>
        ))}
        <button type="button" className="menu-button menu-close" popovertarget="section-menu" popovertargetaction="hide" aria-label="Fechar menu">
          {ICON}
          Menu
        </button>
      </nav>
    </div>
  );
}
