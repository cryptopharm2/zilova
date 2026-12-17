import { useEffect, useState } from 'react';
import { CheckCircle2, Info, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { COMPANY_CONFIG, getWhatsAppUrl } from '../config/companies.js';
import { AGRICULTURAL_PRODUCTS, ORENOL_SERVICES } from '../data/catalog.js';
import { ZilovaLogoMark } from './Icons.jsx';

export default function ContactFormSection({
  defaultCompany = 'zilova',
  defaultInterest = '',
  showMap = true,
  lockCompany = false,
}) {
  const [selectedCompany, setSelectedCompany] = useState(defaultCompany);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    serviceOfInterest: defaultInterest,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedCompany(defaultCompany);
  }, [defaultCompany]);

  useEffect(() => {
    if (defaultInterest) {
      setFormData((prev) => ({ ...prev, serviceOfInterest: defaultInterest }));
    }
  }, [defaultInterest]);

  const activeCompany = COMPANY_CONFIG[selectedCompany] || COMPANY_CONFIG.zilova;
  const isZilova = selectedCompany === 'zilova';

  const interestOptions = isZilova
    ? [
        ...AGRICULTURAL_PRODUCTS.map((p) => `Agricultural Export — ${p.name}`),
        'Farmer Partnership & Sourcing',
        'Agricultural Processing & Logistics',
        'Bulk / Containerized Export Quote',
      ]
    : [
        'Agricultural Produce Export (Bulk / Containerized)',
        ...AGRICULTURAL_PRODUCTS.map((p) => `Product Enquiry — ${p.name}`),
        ...ORENOL_SERVICES.map((s) => s.name),
      ];

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!formData.serviceOfInterest) {
      nextErrors.serviceOfInterest = 'Please select a product or service of interest.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief summary of your enquiry (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const whatsappUrl = getWhatsAppUrl(
    selectedCompany,
    `Hello ${activeCompany.name}, my name is ${formData.fullName || 'a prospective partner'}. I am interested in ${
      formData.serviceOfInterest || 'your export and commercial services'
    }.`
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left column: Strictly shows ONLY the selected company's contact details */}
      <div className="lg:col-span-5 space-y-6">
        {selectedCompany === 'orenol' ? (
          <>
            <div className="bg-[#092D57] text-white rounded-3xl p-7 sm:p-8 shadow-sm">
              <div className="text-xs font-medium text-[#EAF5FF]/80 tracking-wide mb-2">
                Corporate Contact Details
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-1">
                {COMPANY_CONFIG.orenol.name}
              </h3>
              <p className="font-mono-tabular text-xs text-[#EAF5FF]/90 mb-6">
                Registration Number: {COMPANY_CONFIG.orenol.registrationNumber}
              </p>

              <div className="space-y-4 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#EAF5FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-white">Head Office</div>
                    <div className="text-slate-300 mt-0.5">
                      {COMPANY_CONFIG.orenol.contact.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#EAF5FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-white">Email Address</div>
                    <a
                      href={`mailto:${COMPANY_CONFIG.orenol.contact.email}`}
                      className="text-slate-200 hover:text-white underline-offset-4 hover:underline break-all mt-0.5 inline-block"
                    >
                      {COMPANY_CONFIG.orenol.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#EAF5FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-white">Telephone &amp; WhatsApp</div>
                    <a
                      href={`tel:${COMPANY_CONFIG.orenol.contact.phone}`}
                      className="text-slate-200 hover:text-white font-mono-tabular mt-0.5 inline-block"
                    >
                      {COMPANY_CONFIG.orenol.contact.phone}
                    </a>
                  </div>
                </div>
              </div>

              {whatsappUrl && (
                <div className="mt-7 pt-6 border-t border-white/15">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#31965B] hover:bg-[#277c4b] text-white font-semibold py-3 px-5 text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Orenol Enquiry</span>
                  </a>
                </div>
              )}
            </div>

            {showMap && (
              <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-display font-semibold text-sm text-[#092D57]">
                      Abuja Corporate Location
                    </div>
                    <div className="text-xs text-slate-500">
                      Suite F5, Febson Mall, Wuse Zone 4, Abuja
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Febson+Mall+Wuse+Zone+4+Abuja+Nigeria"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#0756B9] hover:underline whitespace-nowrap"
                  >
                    Open Maps
                  </a>
                </div>
                <div className="h-56 w-full bg-[#EAF5FF] relative">
                  <iframe
                    title="Orenol Investment Limited Abuja Location Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=7.4560%2C9.0510%2C7.4760%2C9.0670&layer=mapnik&marker=9.0590%2C7.4660"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="bg-[#0B3B1E] text-white rounded-3xl p-7 sm:p-8 shadow-sm space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-white rounded-xl px-3 py-1.5 mb-4 shadow-sm">
                <ZilovaLogoMark className="w-8 h-6" />
                <span className="font-display font-bold text-sm text-[#0B3B1E]">
                  ZILOVA
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                {COMPANY_CONFIG.zilova.name}
              </h3>
              <p className="font-mono-tabular text-xs text-emerald-100/90 mt-1">
                Registration Number: {COMPANY_CONFIG.zilova.registrationNumber}
              </p>
              <p className="text-sm text-emerald-100/85 mt-3 leading-relaxed">
                {COMPANY_CONFIG.zilova.summary}
              </p>
            </div>

            {COMPANY_CONFIG.zilova.contact.isConfigured ? (
              <div className="space-y-4 text-sm text-emerald-50 pt-4 border-t border-white/15">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-200 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{COMPANY_CONFIG.zilova.contact.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-emerald-200 shrink-0 mt-0.5" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY_CONFIG.zilova.contact.email}`}
                    className="hover:text-white underline-offset-4 hover:underline break-all"
                  >
                    {COMPANY_CONFIG.zilova.contact.email}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-emerald-200 shrink-0 mt-0.5" aria-hidden="true" />
                  <a
                    href={`tel:${COMPANY_CONFIG.zilova.contact.phone}`}
                    className="hover:text-white font-mono-tabular"
                  >
                    {COMPANY_CONFIG.zilova.contact.phone}
                  </a>
                </div>
                {whatsappUrl && (
                  <div className="pt-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#14532D] border border-white/25 hover:bg-[#196738] text-white font-semibold py-3 px-5 text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp Zilova Enquiry</span>
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl bg-white/10 border border-white/10 p-5 text-xs sm:text-sm text-emerald-100 space-y-2">
                <div className="flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-white shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Zilova Nigeria Limited’s direct contact details can be updated inside{' '}
                    <code className="font-mono-tabular text-white bg-white/10 px-1.5 py-0.5 rounded">
                      src/config/companies.js
                    </code>
                    .
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right column: Interactive Enquiry Form */}
      <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-3xl p-7 sm:p-10 shadow-sm">
        <div className="mb-7">
          <h3 className="font-display text-2xl font-bold text-[#0B3B1E]">
            {lockCompany ? `Enquire with ${activeCompany.name}` : 'Send an Enquiry'}
          </h3>
          <p className="text-sm text-slate-600 mt-1.5">
            {lockCompany
              ? `Complete the form below to submit your enquiry directly to ${activeCompany.name}.`
              : 'Choose the independent company your enquiry relates to and complete the form below.'}
          </p>
        </div>

        {!lockCompany && (
          <div className="mb-7">
            <label className="block text-xs font-semibold text-[#0B3B1E] mb-2">
              Direct Enquiry To
            </label>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-1.5 bg-[#F4F9F6] rounded-2xl border border-emerald-950/10"
              role="radiogroup"
              aria-label="Select Recipient Company"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedCompany('zilova');
                  setSubmitted(false);
                }}
                className={`px-4 py-3 rounded-xl text-left transition-all cursor-pointer ${
                  isZilova
                    ? 'bg-[#0B3B1E] text-white shadow-sm'
                    : 'bg-transparent text-[#17212F] hover:bg-white'
                }`}
              >
                <div className="font-display font-semibold text-sm">
                  Zilova Nigeria Limited
                </div>
                <div
                  className={`text-xs mt-0.5 ${
                    isZilova ? 'text-emerald-100' : 'text-slate-500'
                  }`}
                >
                  RC 1479488 · Agricultural Exports
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedCompany('orenol');
                  setSubmitted(false);
                }}
                className={`px-4 py-3 rounded-xl text-left transition-all cursor-pointer ${
                  !isZilova
                    ? 'bg-[#0756B9] text-white shadow-sm'
                    : 'bg-transparent text-[#17212F] hover:bg-white'
                }`}
              >
                <div className="font-display font-semibold text-sm">
                  Orenol Investment Limited
                </div>
                <div
                  className={`text-xs mt-0.5 ${
                    !isZilova ? 'text-[#EAF5FF]' : 'text-slate-500'
                  }`}
                >
                  RC 8354241 · Diversified Trade &amp; Services
                </div>
              </button>
            </div>
          </div>
        )}

        {submitted ? (
          <div className="rounded-2xl bg-[#EAF3EE] border border-[#0B3B1E]/20 p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#0B3B1E] text-white flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <h4 className="font-display text-xl font-bold text-[#0B3B1E]">
              Enquiry Prepared for {activeCompany.name}
            </h4>
            <p className="text-sm text-slate-700 max-w-md mx-auto leading-relaxed">
              Thank you, {formData.fullName}. Your enquiry regarding{' '}
              <span className="font-semibold">{formData.serviceOfInterest}</span> has been validated and recorded.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={`mailto:${activeCompany.contact.email}?subject=${encodeURIComponent(
                  `Website Enquiry: ${formData.serviceOfInterest}`
                )}&body=${encodeURIComponent(
                  `Name: ${formData.fullName}\nCompany: ${formData.companyName || 'N/A'}\nPhone: ${
                    formData.phone
                  }\n\n${formData.message}`
                )}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#D9231E] text-white font-semibold px-6 py-2.5 text-sm hover:bg-[#0B3B1E] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send via Email Client</span>
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B3B1E] text-white font-semibold px-6 py-2.5 text-sm hover:bg-[#14532D] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Continue on WhatsApp</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    fullName: '',
                    email: '',
                    phone: '',
                    companyName: '',
                    serviceOfInterest: '',
                    message: '',
                  });
                }}
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white text-[#17212F] font-medium px-5 py-2.5 text-sm hover:bg-slate-50 transition-colors cursor-pointer"
              >
                New Enquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-semibold text-[#0B3B1E] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange('fullName')}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F9F6]/60 px-4 py-3 text-sm text-[#17212F] focus:bg-white focus:border-[#0B3B1E] focus:outline-none focus:ring-2 focus:ring-[#0B3B1E]/15"
                />
                {errors.fullName && (
                  <p className="text-xs text-[#D9231E] mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-[#0B3B1E] mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange('email')}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F9F6]/60 px-4 py-3 text-sm text-[#17212F] focus:bg-white focus:border-[#0B3B1E] focus:outline-none focus:ring-2 focus:ring-[#0B3B1E]/15"
                />
                {errors.email && (
                  <p className="text-xs text-[#D9231E] mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs font-semibold text-[#0B3B1E] mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange('phone')}
                  placeholder="+234 ..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F9F6]/60 px-4 py-3 text-sm text-[#17212F] focus:bg-white focus:border-[#0B3B1E] focus:outline-none focus:ring-2 focus:ring-[#0B3B1E]/15"
                />
                {errors.phone && (
                  <p className="text-xs text-[#D9231E] mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="companyName"
                  className="block text-xs font-semibold text-[#0B3B1E] mb-1.5"
                >
                  Company Name
                </label>
                <input
                  id="companyName"
                  type="text"
                  value={formData.companyName}
                  onChange={handleChange('companyName')}
                  placeholder="Your organization (optional)"
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F9F6]/60 px-4 py-3 text-sm text-[#17212F] focus:bg-white focus:border-[#0B3B1E] focus:outline-none focus:ring-2 focus:ring-[#0B3B1E]/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="serviceOfInterest"
                className="block text-xs font-semibold text-[#0B3B1E] mb-1.5"
              >
                {isZilova
                  ? 'Agricultural Commodity or Service *'
                  : 'Service or Commodity of Interest *'}
              </label>
              <select
                id="serviceOfInterest"
                value={formData.serviceOfInterest}
                onChange={handleChange('serviceOfInterest')}
                className="w-full rounded-xl border border-slate-200 bg-[#F4F9F6]/60 px-4 py-3 text-sm text-[#17212F] focus:bg-white focus:border-[#0B3B1E] focus:outline-none focus:ring-2 focus:ring-[#0B3B1E]/15"
              >
                <option value="">Select an option...</option>
                {interestOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.serviceOfInterest && (
                <p className="text-xs text-[#D9231E] mt-1">{errors.serviceOfInterest}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-semibold text-[#0B3B1E] mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={handleChange('message')}
                placeholder={`Share product specifications, shipment volume, destination port, or service requirements for ${activeCompany.name}...`}
                className="w-full rounded-xl border border-slate-200 bg-[#F4F9F6]/60 px-4 py-3 text-sm text-[#17212F] focus:bg-white focus:border-[#0B3B1E] focus:outline-none focus:ring-2 focus:ring-[#0B3B1E]/15 resize-y"
              />
              {errors.message && (
                <p className="text-xs text-[#D9231E] mt-1">{errors.message}</p>
              )}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                className={`inline-flex items-center justify-center gap-2 rounded-full text-white font-semibold px-7 py-3.5 text-sm transition-colors shadow-sm cursor-pointer whitespace-nowrap ${
                  isZilova
                    ? 'bg-[#D9231E] hover:bg-[#0B3B1E]'
                    : 'bg-[#0756B9] hover:bg-[#092D57]'
                }`}
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Enquiry</span>
              </button>
              <span className="text-xs text-slate-500">
                Submitting to: <strong className="text-[#0B3B1E]">{activeCompany.name}</strong>
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
