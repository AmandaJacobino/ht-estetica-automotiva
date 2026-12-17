import { useLacquerShader } from '../../hooks/useLacquerShader';

export function Hero() {
  const canvas = useLacquerShader();

  return (
    <section className="hero" id="inicio">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="hero-content">
        <h1>
          HT Estética
          <br />
          Automotiva
        </h1>
        <p className="j hero-text">
          Cuido da pintura, dos faróis e do interior do seu carro, da lavagem ao polimento. Cada etapa é feita com
          atenção e paciência, para o brilho voltar e durar.
        </p>
        <p className="hero-slogan">Cuide do que chega antes de você</p>
        <div className="actions">
          <a className="button" href="#contato">
            Solicitar orçamento gratuito
          </a>
          <a className="link" href="#servicos">
            Conhecer serviços
          </a>
        </div>
      </div>
    </section>
  );
}
