import SiteFooter from './SiteFooter';
import {
  ADDRESS_CITY_LINE,
  ADDRESS_STREET,
  EMAIL,
  LEGAL_ENTITY,
  LOCATION_NAME,
  PHONE_DISPLAY,
  SITE_BRAND,
  SITE_URL,
  WARRANTY_URL,
} from './site';

type LegalKind = 'privacy' | 'terms';

function LegalHeader() {
  return (
    <header className="border-b border-white/[0.06] bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between gap-4 px-6">
        <a href="/" className="flex shrink-0 items-center">
          <img
            src="/assets/images/impact-labs-logo.png"
            alt={SITE_BRAND}
            className="h-16 w-auto sm:h-20"
          />
        </a>
        <nav className="flex items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">
          <a href="/" className="transition-colors hover:text-white">
            Home
          </a>
          <a href="/catalog.html" className="transition-colors hover:text-white">
            Catalog
          </a>
          <a href="/#location" className="transition-colors hover:text-white">
            Visit Us
          </a>
        </nav>
      </div>
    </header>
  );
}

function PrivacyBody() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="lead">
        This policy describes how {LEGAL_ENTITY} (“we,” “us”), doing business as {SITE_BRAND},
        collects, uses, and shares information when you visit {SITE_URL}, shop in our online
        catalog, register a warranty, leave a review, or contact us.
      </p>
      <p>Last updated: December 5, 2026.</p>

      <h2>Who we are</h2>
      <p>
        {LOCATION_NAME}, {ADDRESS_STREET}, {ADDRESS_CITY_LINE}. You can reach us at{' '}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or by WhatsApp or phone at {PHONE_DISPLAY}.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Contact details</strong> you give us, such as your name, email address, phone
          number, and messages sent by email, WhatsApp, or other channels.
        </li>
        <li>
          <strong>Purchase and warranty details</strong> you submit through our catalog checkout or
          warranty portal (for example, product, purchase date, and location). Keep your receipt;
          we may ask for it if you request warranty service.
        </li>
        <li>
          <strong>Reviews</strong> you choose to submit, including the display name, rating, and
          comment you provide. Those may be published on our website.
        </li>
        <li>
          <strong>Payment information</strong> when you buy online. Card payments are processed by
          Stripe. We do not store full card numbers on our servers.
        </li>
        <li>
          <strong>Technical data</strong> that is typically collected when you visit a website, such
          as IP address, browser type, device information, and pages viewed. Our site is hosted by
          Vercel.
        </li>
      </ul>

      <h2>How we use information</h2>
      <ul>
        <li>To respond to questions, complete orders, and provide customer support.</li>
        <li>To register warranties and handle service or replacement requests.</li>
        <li>To publish reviews you submit, as described on the review form.</li>
        <li>To operate, secure, and improve this website and our services.</li>
        <li>To meet legal, accounting, or tax obligations.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Sharing</h2>
      <p>We may share information with service providers who help us operate the business, including:</p>
      <ul>
        <li>Stripe, for payment processing.</li>
        <li>Vercel, for website hosting.</li>
        <li>The warranty and review portal hosted at {WARRANTY_URL}.</li>
        <li>WhatsApp / Meta, if you choose to message us there.</li>
      </ul>
      <p>
        We may also disclose information if required by law, to protect our rights or customers, or
        in connection with a business transfer. Links to third-party sites (including Facebook,
        Google Maps, and WhatsApp) are governed by those parties’ own policies.
      </p>

      <h2>Cookies and similar technologies</h2>
      <p>
        The site may use cookies or similar technologies that are needed to run the site or to
        remember basic preferences. Your browser can block or delete cookies; some features may not
        work if you do.
      </p>

      <h2>Retention and security</h2>
      <p>
        We keep information only as long as needed for the purposes above, including warranty
        support and legal requirements. We take reasonable steps to protect information, but no
        internet transmission is completely secure.
      </p>

      <h2>Your choices</h2>
      <p>
        You may ask us to access, correct, or delete personal information we hold about you, or to
        discuss a review you submitted, by emailing <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We may
        need to keep certain records (for example, completed orders or legal records). If you are a
        California resident or have other rights under applicable law, contact us at the same
        address and we will review your request.
      </p>

      <h2>Children</h2>
      <p>This site is not directed to children under 13, and we do not knowingly collect information from them.</p>

      <h2>Changes</h2>
      <p>
        We may update this policy from time to time. The updated version will be posted on this page
        with a new “last updated” date.
      </p>

      <h2>Contact</h2>
      <p>
        Privacy questions: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. {LOCATION_NAME},{' '}
        {ADDRESS_STREET}, {ADDRESS_CITY_LINE}.
      </p>
    </>
  );
}

function TermsBody() {
  return (
    <>
      <h1>Terms of Use</h1>
      <p className="lead">
        These terms govern your use of {SITE_URL} and purchases from {SITE_BRAND}, a brand of{' '}
        {LEGAL_ENTITY} (“we,” “us”). By using the site or buying a product, you agree to these
        terms.
      </p>
      <p>Last updated: December 5, 2026.</p>

      <h2>Who we are</h2>
      <p>
        {LOCATION_NAME}, {ADDRESS_STREET}, {ADDRESS_CITY_LINE}. Contact:{' '}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or {PHONE_DISPLAY}.
      </p>

      <h2>The website</h2>
      <p>
        This site is provided for information and, where checkout is available, for online
        purchases. Content may change without notice. We try to keep product descriptions and
        availability accurate, but we do not warrant that the site is always complete, current, or
        error-free. Product photos and videos are for illustration; actual items may differ.
      </p>

      <h2>In-store visits</h2>
      <p>
        You are welcome to visit our stand at The Florida Mall in Orlando for product demos and
        in-person purchases. Walk-ins are welcome during mall hours: Monday–Thursday 10 AM–8 PM, Friday–Saturday
        10 AM–9 PM, and Sunday 11 AM–7 PM. Holiday hours may vary. Mall rules also apply.
      </p>

      <h2>Orders and prices</h2>
      <p>
        Online catalog prices are shown in U.S. dollars and do not include applicable taxes unless
        stated at checkout. We may decline or cancel an order if a product is unavailable, if a
        price or description was listed in error, or if we suspect fraud. Online payments are
        processed by Stripe. You are responsible for providing accurate checkout and contact
        information.
      </p>

      <h2>Warranty and support</h2>
      <p>
        Warranty terms for eligible products are described in our warranty portal at{' '}
        <a href={WARRANTY_URL}>{WARRANTY_URL}</a>. Register your product and keep your purchase
        details and receipt. Local support is available at our Orlando stand where possible.
        Warranty coverage depends on the product and the terms presented at registration or sale.
      </p>

      <h2>Reviews</h2>
      <p>
        If you submit a review, you grant us permission to publish your display name, rating, and
        comment on our website. Do not include anyone’s contact details or sensitive information.
        We may remove content that is unlawful, misleading, or inappropriate.
      </p>

      <h2>Acceptable use</h2>
      <p>
        You may not misuse the site, attempt to disrupt or probe it, copy it for a competing
        service, or use it for any unlawful purpose.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The site design, text, logos, and original photos and videos are owned by us or used with
        permission. You may not copy or use them except as needed to use the site, or with our
        written consent. HiDow and other third-party names are trademarks of their owners.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {LEGAL_ENTITY} and {SITE_BRAND} are not liable for
        indirect, incidental, special, or consequential damages, or for lost profits, arising from
        your use of the site or products, even if we have been advised of the possibility. Our
        total liability for any claim relating to the site or a purchase is limited to the amount
        you paid us for the product at issue, or ten U.S. dollars if you did not make a purchase.
        Some states do not allow certain limitations; in those states, our liability is limited to
        the maximum extent permitted by law. Nothing in these terms limits liability that cannot
        legally be limited, including for gross negligence or willful misconduct where such a
        limitation is prohibited.
      </p>
      <p>
        Product information on this site is not medical advice. Follow the instructions that come
        with your device and consult a qualified professional if you have a medical condition or
        questions about use.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Florida, without regard to conflict of
        law rules. If a dispute cannot be resolved informally, the state or federal courts located
        in Florida will have exclusive jurisdiction, except where applicable law requires
        otherwise.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time by posting a new version on this page. Continued
        use of the site after an update means you accept the revised terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. {LOCATION_NAME},{' '}
        {ADDRESS_STREET}, {ADDRESS_CITY_LINE}.
      </p>
    </>
  );
}

export default function LegalPage({ kind }: { kind: LegalKind }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      <LegalHeader />
      <main className="legal-copy mx-auto max-w-3xl px-6 py-16 lg:py-20">
        {kind === 'privacy' ? <PrivacyBody /> : <TermsBody />}
      </main>
      <SiteFooter />
    </div>
  );
}
