import { siteConfig } from "@/data/site-config";
import { Icon } from "@/scripts/Icon";
import { mailtoHref, telHref, whatsappHref } from "@/utils/format";

export function ContactChannels() {
  return (
    <aside className="flex flex-col gap-8 rounded-card border border-line bg-neutral-25 p-8">
      <div className="flex flex-col gap-2">
        <h2 className="TypographyEyebrow">Canal direto</h2>
        <p className="TypographyBody">{siteConfig.responseTime}</p>
      </div>

      <ul className="flex flex-col gap-4">
        <li>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-11 items-center gap-3 text-base font-medium text-ink transition-colors hover:text-ink2"
          >
            <Icon name="iconWhatsapp" className="shrink-0" />
            WhatsApp
            <Icon
              name="iconArrowUpRight"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </li>
        <li>
          <a
            href={mailtoHref("Contato pelo site da Aydara")}
            className="flex min-h-11 items-center gap-3 text-base font-medium text-ink transition-colors hover:text-ink2"
          >
            <Icon name="iconMail" className="shrink-0" />
            {siteConfig.email}
          </a>
        </li>
        <li>
          <a
            href={telHref()}
            className="flex min-h-11 items-center gap-3 text-base font-medium text-ink transition-colors hover:text-ink2"
          >
            <Icon name="iconPhone" className="shrink-0" />
            {siteConfig.phone}
          </a>
        </li>
        <li className="flex items-center gap-3 text-base text-ink2">
          <Icon name="iconPin" className="shrink-0" />
          {siteConfig.cityFull}
        </li>
      </ul>
    </aside>
  );
}
