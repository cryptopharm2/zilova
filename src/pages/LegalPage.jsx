import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { COMPANY_CONFIG } from '../config/companies.js';

export function PrivacyPolicyPage() {
  return (
    <div>
      <PageMeta
        title="Privacy Policy | Zilova Nigeria Limited & Orenol Investment Limited"
        description="Privacy policy governing enquiries submitted through the corporate website of Zilova Nigeria Limited and Orenol Investment Limited."
      />
      <PageBanner
        eyebrow="Legal Information"
        title="Privacy Policy"
        description="How we handle enquiry data submitted to Zilova Nigeria Limited and Orenol Investment Limited."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <p>
            This website represents two independent Nigerian legal entities: <strong>{COMPANY_CONFIG.zilova.name}</strong> and <strong>{COMPANY_CONFIG.orenol.name} ({COMPANY_CONFIG.orenol.registrationNumber})</strong>.
          </p>
          <h2 className="font-display text-xl font-bold text-[#092D57] pt-2">
            1. Information We Collect
          </h2>
          <p>
            When you submit an enquiry through our contact form, we collect your name, email address, telephone number, organization name, selected company recipient, and message details solely for responding to your commercial or agricultural request.
          </p>
          <h2 className="font-display text-xl font-bold text-[#092D57] pt-2">
            2. Independent Company Routing
          </h2>
          <p>
            Enquiries directed to Zilova Nigeria Limited are handled solely for agricultural sourcing, processing, and export communications. Enquiries directed to Orenol Investment Limited are routed to Orenol’s corporate team in Abuja, Nigeria.
          </p>
          <h2 className="font-display text-xl font-bold text-[#092D57] pt-2">
            3. Contact for Privacy Questions
          </h2>
          <p>
            For enquiries concerning Orenol Investment Limited, email{' '}
            <a
              href={`mailto:${COMPANY_CONFIG.orenol.contact.email}`}
              className="text-[#0756B9] underline"
            >
              {COMPANY_CONFIG.orenol.contact.email}
            </a>{' '}
            or call {COMPANY_CONFIG.orenol.contact.phone}.
          </p>
          <div className="pt-4">
            <Link to="/contact" className="text-sm font-semibold text-[#0756B9] hover:underline">
              Return to Contact Page
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  return (
    <div>
      <PageMeta
        title="Terms and Conditions | Zilova Nigeria Limited & Orenol Investment Limited"
        description="Terms and conditions for using the corporate website of Zilova Nigeria Limited and Orenol Investment Limited."
      />
      <PageBanner
        eyebrow="Legal Information"
        title="Terms and Conditions"
        description="Corporate terms governing website information, separate legal entity disclosures, and commercial enquiries."
        breadcrumbs={[{ label: 'Terms and Conditions' }]}
      />
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <h2 className="font-display text-xl font-bold text-[#092D57]">
            1. Separate Legal Entities
          </h2>
          <p>
            Zilova Nigeria Limited and Orenol Investment Limited (RC 8354241) are separate and independent corporate entities registered in Nigeria. Neither company operates as a parent or subsidiary of the other. Commercial contracts, invoices, export agreements, and service engagements are executed exclusively with the specific contracting entity.
          </p>
          <h2 className="font-display text-xl font-bold text-[#092D57] pt-2">
            2. Commodity Specifications &amp; Commercial Quotes
          </h2>
          <p>
            Product descriptions and packaging formats listed on this website are indicative of export capabilities. Final moisture tolerances, grade specifications, shipping schedules, and Incoterms are confirmed in formal written proforma invoices and sales contracts.
          </p>
          <h2 className="font-display text-xl font-bold text-[#092D57] pt-2">
            3. Intellectual Property
          </h2>
          <p>
            All brand names, corporate text, and visual assets published on this website remain the property of their respective corporate owners. © 2026. All Rights Reserved.
          </p>
          <div className="pt-4">
            <Link to="/companies" className="text-sm font-semibold text-[#0756B9] hover:underline">
              View Our Companies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
