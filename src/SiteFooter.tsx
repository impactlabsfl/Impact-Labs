import {
  EMAIL,
  FACEBOOK_URL,
  HOURS_HOLIDAY_NOTE,
  HOURS_LINES,
  LEGAL_ENTITY,
  LOCATION_NAME,
  ADDRESS_STREET,
  ADDRESS_CITY_LINE,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_E164,
  SITE_BRAND,
  WARRANTY_URL,
  WHATSAPP_URL,
} from './site';

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const linkClass = 'transition-colors hover:text-brand-blue';

  return (
    <footer className="relative border-t border-white/[0.06] bg-black px-6 py-16">
      <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/[0.03] to-transparent" />
      <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div>
          <a href="/" className="inline-flex shrink-0 items-center">
            <img
              src="/assets/images/impact-labs-logo.png"
              alt={SITE_BRAND}
              className="h-20 w-auto sm:h-24"
            />
          </a>
          <p className="mt-5 max-w-xs text-xs leading-relaxed text-white/35">
            {LOCATION_NAME}
            <br />
            {ADDRESS_STREET}
            <br />
            {ADDRESS_CITY_LINE}
          </p>
          <p className="mt-4 text-[11px] text-white/30">
            Operated by {LEGAL_ENTITY}.
          </p>
        </div>

        <div className="text-xs leading-relaxed text-white/45">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-white/30">
            Contact
          </p>
          <ul className="space-y-2">
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                WhatsApp {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`tel:${PHONE_E164}`} className={linkClass}>
                Call {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={linkClass}>
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Facebook
              </a>
            </li>
            <li>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Get directions
              </a>
            </li>
          </ul>
          <div className="mt-5 text-white/35">
            <p className="font-semibold text-white/50">Hours</p>
            <ul className="mt-1 space-y-0.5">
              {HOURS_LINES.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="mt-1 text-white/30">{HOURS_HOLIDAY_NOTE}</p>
          </div>
        </div>

        <div className="text-xs text-white/45">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-white/30">
            Links
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <a href="/catalog.html" className={linkClass}>
                Catalog
              </a>
            </li>
            <li>
              <a href={WARRANTY_URL} className={linkClass}>
                Register Warranty
              </a>
            </li>
            <li>
              <a href="/privacy" className={linkClass}>
                Privacy
              </a>
            </li>
            <li>
              <a href="/terms" className={linkClass}>
                Terms
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="relative mx-auto mt-12 max-w-7xl text-xs tracking-wider text-white/30">
        &copy; {year} {SITE_BRAND}. {LEGAL_ENTITY}. All rights reserved.
      </p>
    </footer>
  );
}
