import { Icon } from "@/scripts/Icon";
import { contactChannels, siteConfig } from "@/data";

/**
 * Coluna lateral de canais alternativos.
 * Medidas de `claude-design-nova-ui-aydara/Contato.dc.html:68-84`.
 */

const linkClass =
  "flex items-center gap-3 text-[15px] font-medium text-ink no-underline transition-colors hover:text-primary-500";

export function ContactChannels() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  return (
    <aside className="flex flex-col gap-7">
      <div className="flex flex-col gap-5 rounded-card bg-surface p-8">
        <h2 className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
          {contactChannels.heading}
        </h2>

        <a href={whatsappHref} target="_blank" rel="noopener" className={linkClass}>
          <Icon name="iconWhatsapp" size={20} aria-hidden="true" />
          {contactChannels.whatsapp}
        </a>

        <a href={`mailto:${siteConfig.email}`} className={linkClass}>
          <Icon name="iconMail" size={20} aria-hidden="true" />
          {siteConfig.email}
        </a>

        <a href={`tel:+${siteConfig.whatsapp}`} className={linkClass}>
          <Icon name="iconPhone" size={20} aria-hidden="true" />
          {siteConfig.phone}
        </a>

        <div className="flex items-center gap-3 text-[15px] text-ink2">
          <Icon name="iconPin" size={20} aria-hidden="true" />
          {siteConfig.city}
        </div>
      </div>
    </aside>
  );
}
