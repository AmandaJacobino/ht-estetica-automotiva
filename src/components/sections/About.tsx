import { useRef, useState } from 'react';

interface Certificate {
  tab: string;
  /** Missing while the owner has not sent the file */
  image?: { src: string; alt: string; course: string; summary: string; /** Show the photo without the white frame */ bare?: boolean };
}

const CERTIFICATES: Certificate[] = [
  {
    tab: 'Martelinho de ouro',
    image: {
      src: '/assets/images/certificate-dent-repair.jpg',
      alt: 'Certificado do Curso Completo de Martelinho de Ouro, da R-Line, em nome de Henrique',
      course: 'Curso Completo de Martelinho de Ouro, R-Line.',
      summary: 'Remoção de amassados grandes e pequenos e análise de riscos e danos na pintura.',
    },
  },
  {
    tab: 'Polimento técnico',
    image: {
      src: '/assets/images/certificate-polishing.jpg',
      bare: true,
      alt: 'Certificado do curso Polimento Técnico (Carro e Moto), da Fullpower Pro, em nome de Henrique',
      course: 'Polimento Técnico (Carro e Moto), Fullpower Pro.',
      summary: 'Carga horária de 16 horas, concluído em agosto de 2024.',
    },
  },
];

export function About() {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const { image } = CERTIFICATES[selected]!;

  return (
    <section className="about" id="sobre">
      <div className="portrait">
        <div className="portrait-back" aria-hidden="true" />
        <img className="portrait-photo" src="/assets/images/henrique.jpg" alt="Henrique, dono da HT Estética Automotiva" loading="lazy" />
      </div>

      <div className="about-body">
        <h2>
          Prazer,
          <br />
          Henrique.
        </h2>
        <p className="j about-text">
          Meu nome é Henrique, eu fundei este serviço movido por uma paixão genuína por automóveis e um respeito
          profundo pelo trabalho bem feito.
        </p>
        <p className="j about-text">
          O seu veículo é muito mais que um meio de transporte — <b>ele é testemunha das suas conquistas</b>. Por isso,
          meu compromisso não é simplesmente em polir, mas honrar essa história com o cuidado que ela merece.
        </p>

        <div className="certificates">
          <div className="tabs" role="group" aria-label="Certificados">
            {CERTIFICATES.map((certificate, i) => (
              <button
                key={certificate.tab}
                type="button"
                className={i === 0 ? 'tab tab-gold' : 'tab'}
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
              >
                {certificate.tab}
              </button>
            ))}
          </div>

          {image ? (
            <>
              <button type="button" className={image.bare ? 'certificate-frame bare' : 'certificate-frame'} aria-label={`Ampliar: ${image.alt}`} onClick={() => dialog.current?.showModal()}>
                <img src={image.src} alt={image.alt} width="1152" height="864" loading="lazy" />
              </button>
              <p className="j certificate-text">
                <strong>{image.course}</strong> {image.summary}
              </p>
              <dialog ref={dialog} className="lightbox" aria-label="Certificado ampliado">
                <div className="lightbox-scroll">
                  <img src={image.src} alt={image.alt} width="1152" height="864" loading="lazy" />
                </div>
                <p className="lightbox-hint">Arraste para o lado para ler tudo</p>
                <form method="dialog">
                  <button type="submit" className="button">
                    Fechar
                  </button>
                </form>
              </dialog>
            </>
          ) : (
            <div className="certificate-frame">
              <div className="placeholder">Foto do certificado</div>
            </div>
          )}
        </div>

        <div className="actions">
          <a className="button" href="#contato">
            Falar com o Henrique
          </a>
        </div>
      </div>
    </section>
  );
}
