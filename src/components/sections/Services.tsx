import { SectionHead } from '../ui/SectionHead';
import { ServiceArt, type ArtKind } from '../ui/ServiceArt';

interface Service {
  kind: ArtKind;
  name: string;
  description: string;
}

/** Polishing and dent repair are featured in the first row */
const FEATURED: Service[] = [
  { kind: 'polishing', name: 'Polimento', description: 'Remove riscos e manchas, refina a superfície e devolve o brilho original da pintura.' },
  { kind: 'dent', name: 'Martelinho de ouro', description: 'Desfaz pequenos amassados na lataria e preserva a pintura original.' },
];

const OTHERS: Service[] = [
  { kind: 'headlight', name: 'Restauração de faróis', description: 'Tira o amarelado e o fosco da lente para o farol voltar a ficar transparente.' },
  { kind: 'full-wash', name: 'Lavagem completa', description: 'Interior profundo, descontaminação externa, enceramento da lataria e plásticos revitalizados.' },
  { kind: 'basic-wash', name: 'Lavagem simples', description: 'Aspiração e higienização interna, lavagem externa com shampoo neutro e pretinho nos pneus.' },
];

function Cards({ services }: { services: Service[] }) {
  return (
    <ul className="cards">
      {services.map((service) => (
        <li key={service.kind} className={`card card-${service.kind}`}>
          <a href="#contato">
            <ServiceArt kind={service.kind} />
            <span className="card-name">{service.name}</span>
            <span className="j card-text">{service.description}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Services() {
  return (
    <section className="section" id="servicos">
      <SectionHead
        title="Serviços"
        intro="O polimento é a nossa especialidade. Os outros serviços completam o cuidado por dentro e por fora. Escolha o que o seu carro precisa e peça o orçamento."
      />
      <div className="card-rows">
        <Cards services={FEATURED} />
        <Cards services={OTHERS} />
      </div>
    </section>
  );
}
