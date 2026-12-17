import { SectionHead } from '../ui/SectionHead';

/** The pictures are generated illustrations, not photos of real jobs */
const STEPS = [
  { title: 'Correção de riscos', description: 'Elimina arranhões, manchas e imperfeições profundas usando técnicas de corte profissional.', image: '/assets/images/step-scratches.jpg', alt: 'Lâmpada de inspeção mostrando riscos circulares na pintura vermelha' },
  { title: 'Aplicação de polimento', description: 'Refinamento da superfície para restaurar o brilho original e uniformizar a pintura.', image: '/assets/images/step-polishing.jpg', alt: 'Politriz em um capô vermelho dividido por uma fita' },
  { title: 'Proteção e selagem', description: 'Camada protetora contra raios UV, chuva ácida e poluentes atmosféricos.', image: '/assets/images/step-protection.jpg', alt: 'Gotas de água sobre a pintura protegida' },
  { title: 'Resultado final', description: 'Brilho profundo e duradouro.', image: '/assets/images/step-result.jpg', alt: 'Carro vermelho com a pintura espelhando as luzes do estúdio' },
];

export function WorkSteps() {
  return (
    <section className="section" id="trabalho">
      <SectionHead
        title="Como trabalho"
        intro="Não se trata apenas de limpar, mas de restaurar e proteger. Cada etapa é executada com atenção e paciência."
      />
      <ol className="steps">
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <div className="step-picture">
              <img src={step.image} alt={step.alt} width="800" height="1000" loading="lazy" />
            </div>
            <div className="step-body">
              <div className="step-title">
                <span aria-hidden="true">{i + 1}</span>
                <h3>{step.title}</h3>
              </div>
              <p className="j">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
