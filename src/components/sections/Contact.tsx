import { EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_LABEL } from '../../lib/contact';
import { waLink } from '../../lib/whatsapp';

const CHANNELS = [
  { label: 'WhatsApp', value: PHONE_LABEL, href: waLink() },
  { label: 'Instagram', value: INSTAGRAM_HANDLE, href: INSTAGRAM_URL },
  { label: 'E-mail', value: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'Atendimento', value: 'A domicílio, em Sorocaba e região' },
  { label: 'Horário', value: 'Segunda a sábado, das 8h às 18h' },
];

export function Contact() {
  return (
    <section id="contato">
      <div className="contact-hero">
        <div className="contact-inner">
          <h2>
            Vamos cuidar
            <br />
            do seu carro?
          </h2>
          <p className="j">
            Me chame no WhatsApp com o modelo do carro e o que você precisa. Eu vou até você, em Sorocaba e região.
          </p>
          <a className="button button-white" href={waLink()} target="_blank" rel="noopener noreferrer">
            Chamar no WhatsApp
          </a>
        </div>
      </div>

      <dl className="channels">
        {CHANNELS.map((channel) => (
          <div key={channel.label}>
            <dt>{channel.label}</dt>
            <dd>
              {channel.href ? (
                <a className="link" href={channel.href} {...(channel.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
                  {channel.value}
                </a>
              ) : (
                channel.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
