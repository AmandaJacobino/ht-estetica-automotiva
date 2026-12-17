import { useState } from 'react';
import { Chevron } from '../ui/Chevron';
import { SectionHead } from '../ui/SectionHead';

const TESTIMONIALS = [
  { name: 'Carlos M.', car: 'Volkswagen Jetta', text: 'Trabalho impecável! Meu carro parece ter saído da concessionária. Recomendo demais!' },
  { name: 'Maria G.', car: 'Honda Civic', text: 'Adorei o resultado final do meu carro. Atendimento excelente e muito atencioso.' },
  { name: 'Arthur B.', car: 'Toyota Corolla', text: 'O Henrique ressuscitou o brilho do meu carro, que trabalho incrível!' },
  { name: 'Bia H.', car: 'Jeep Compass', text: 'Adorei o resultado do meu carro, com certeza vou contratá-lo novamente!' },
  { name: 'Rafael P.', car: 'Chevrolet Onix', text: 'Profissionalismo do começo ao fim. A cor do meu preto voltou a ser preta de verdade.' },
  { name: 'Lívia S.', car: 'Hyundai HB20', text: 'Melhor custo-benefício da região. Super atencioso e pontual. Sumiram os riscos!' },
];

/** One testimonial at a time */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const testimonial = TESTIMONIALS[index]!;
  const step = (distance: number) => setIndex((i) => (i + distance + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="section" id="depoimentos">
      <SectionHead title="Depoimentos" />
      <div className="quote">
        <figure aria-live="polite">
          <blockquote className="j">{testimonial.text}</blockquote>
          <figcaption>
            <strong>{testimonial.name}</strong>
            {testimonial.car}
          </figcaption>
        </figure>
        <div className="controls">
          <span className="count">
            {index + 1} de {TESTIMONIALS.length}
          </span>
          <div className="pair">
            <button type="button" className="round round-line" aria-label="Depoimento anterior" onClick={() => step(-1)}>
              <Chevron direction="previous" />
            </button>
            <button type="button" className="round round-line" aria-label="Próximo depoimento" onClick={() => step(1)}>
              <Chevron direction="next" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
