import { useRef, useState, type PointerEvent } from 'react';
import { Chevron } from '../ui/Chevron';
import { SectionHead } from '../ui/SectionHead';

interface Example {
  title: string;
  caption: string;
  /** Missing while the owner has not sent the photos */
  before?: string;
  after?: string;
}

const EXAMPLES: Example[] = [
  { title: 'Restauração de faróis', caption: 'Lente amarelada recuperada', before: '/assets/images/farol-1-before.jpg', after: '/assets/images/farol-1-after.jpg' },
  { title: 'Restauração de faróis', caption: 'Lente fosca recuperada', before: '/assets/images/farol-2-before.jpeg', after: '/assets/images/farol-2-after.jpeg' },
  { title: 'Próximo exemplo', caption: 'Espaço para novas fotos' },
  { title: 'Próximo exemplo', caption: 'Espaço para novas fotos' },
];

const SWIPE_PX = 40;

function Shot({ src, stage, title }: { src?: string; stage: 'Antes' | 'Depois'; title: string }) {
  return (
    <figure className={`shot shot-${stage === 'Antes' ? 'before' : 'after'}`}>
      {src ? (
        <img src={src} alt={`${title}, ${stage.toLowerCase()}`} draggable={false} loading="lazy" />
      ) : (
        <div className="placeholder">Foto do {stage.toLowerCase()}</div>
      )}
      <figcaption>{stage}</figcaption>
    </figure>
  );
}

export function BeforeAfter() {
  const [{ index, moves }, setState] = useState({ index: 0, moves: 0 });
  const startX = useRef<number | null>(null);

  const show = (next: number) =>
    setState((state) => ({ index: (next + EXAMPLES.length) % EXAMPLES.length, moves: state.moves + 1 }));

  const onPointerDown = (event: PointerEvent) => {
    startX.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (startX.current === null) return;
    const distance = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(distance) > SWIPE_PX) show(index + (distance < 0 ? 1 : -1));
  };

  return (
    <section className="section" id="antes">
      <SectionHead
        title="Antes e depois"
        intro="Faróis amarelados e foscos voltam a ficar transparentes. Compare o mesmo carro antes e depois do serviço."
      />
      <div className="carousel" role="group" aria-roledescription="carrossel" aria-label="Exemplos de antes e depois">
        {/* Swiping is a pointer shortcut; the buttons below do the same for keyboard users */}
        <div className="viewport" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (startX.current = null)}>
          <div className="track" style={{ transform: `translateX(${-100 * index}%)` }}>
            {EXAMPLES.map((example, i) => (
              <article key={i} className="slide" aria-label={`Exemplo ${i + 1} de ${EXAMPLES.length}`} aria-hidden={i !== index}>
                <div className="shots">
                  <Shot src={example.before} stage="Antes" title={example.title} />
                  <Shot src={example.after} stage="Depois" title={example.title} />
                </div>
                <div className="slide-caption">
                  <h3>{example.title}</h3>
                  <p>{example.caption}</p>
                </div>
              </article>
            ))}
          </div>
          {moves > 0 && <span key={moves} className="sweep" aria-hidden="true" />}
        </div>
        <p className="sr-only" aria-live="polite">
          Exemplo {index + 1} de {EXAMPLES.length}
        </p>
        <div className="controls">
          <button type="button" className="round round-light" aria-label="Exemplo anterior" onClick={() => show(index - 1)}>
            <Chevron direction="previous" />
          </button>
          <div className="markers">
            {EXAMPLES.map((_, i) => (
              <button key={i} type="button" aria-label={`Ver exemplo ${i + 1}`} aria-current={i === index} onClick={() => show(i)} />
            ))}
          </div>
          <button type="button" className="round round-red" aria-label="Próximo exemplo" onClick={() => show(index + 1)}>
            <Chevron direction="next" />
          </button>
        </div>
      </div>
    </section>
  );
}
