interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quanto tempo leva para fazer o polimento?',
    answer: 'O polimento técnico leva em média de 4 a 8 horas, dependendo do estado da pintura. Lavagens completas levam cerca de 1h30 a 2h. Todo o serviço é feito com calma, sem pressa — qualidade exige tempo.',
  },
  {
    question: 'O polimento tira riscos de chave e arranhões?',
    answer: 'Riscos superficiais (que não prenderam a unha) saem completamente. Riscos profundos podem ser atenuados — eu avalio caso a caso e te falo com honestidade o que é possível atingir antes de começar o trabalho.',
  },
  {
    question: 'Quanto tempo dura o resultado?',
    answer: 'Com enceramento profissional, o brilho dura cerca de 30 a 45 dias de proteção ativa. Com selantes e coatings (serviços premium), essa durabilidade se estende por muitos meses.',
  },
  {
    question: 'Atende em condomínio? Preciso de autorização?',
    answer: 'Sim, atendemos em condomínios. Recomendo que você avise a portaria e, se necessário, solicite autorização à administração. Levamos toda a estrutura: água, energia, produtos e equipamentos.',
  },
  {
    question: 'Gasta muita água e energia, já que é em casa?',
    answer: 'Não. Utilizamos técnicas de lavagem a seco e a baixo consumo quando necessário. Em média, gastamos menos de 30 litros de água por veículo — bem menos que uma lavagem tradicional.',
  },
  {
    question: 'Quais regiões atendem?',
    answer: 'Atendemos Sorocaba e cidades vizinhas. Para regiões mais distantes, consulte a disponibilidade e pode haver uma pequena taxa de deslocamento.',
  },
];

/** Native exclusive accordion: elements sharing a name open one at a time */
export function Faq() {
  return (
    <section className="section faq" id="faq">
      <h2 className="title">Dúvidas frequentes</h2>
      <div className="faq-list">
        {FAQ_ITEMS.map((item, i) => (
          // The open attribute only sets the initial state
          <details key={item.question} name="faq" open={i === 0 ? true : undefined}>
            <summary>
              {item.question}
              <svg width="18" height="18" viewBox="0 0 18 18" stroke="#FF3131" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M2 9h14" />
                <path className="faq-vertical" d="M9 2v14" />
              </svg>
            </summary>
            <p className="j">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
