/**
 * ============================================================================
 * CENTRALIZED COMPANY CONFIGURATION FILE
 * ============================================================================
 * Zilova Nigeria Limited and Orenol Investment Limited are two separate,
 * independent Nigerian legal entities (not parent and subsidiary).
 *
 * EDITING INSTRUCTIONS FOR ZILOVA NIGERIA LIMITED:
 * Update `zilova.contact` fields below once official office address, email,
 * phone number, and WhatsApp digits are finalized. Leave `isConfigured: false`
 * until confirmed so placeholder details are never falsely displayed.
 */

export const COMPANY_CONFIG = {
  zilova: {
    id: 'zilova',
    name: 'Zilova Nigeria Limited',
    shortName: 'ZILOVA',
    registrationNumber: 'RC 1479488',
    legalStatus: 'Independent Nigerian Agricultural Company',
    focusLabel: 'Strictly Agricultural Sourcing, Processing & Global Exports',
    tagline: 'Agricultural Excellence. Global Reach.',
    summary:
      'Zilova Nigeria Limited is an established and internationally recognized Nigerian agricultural company dedicated exclusively to produce sourcing, processing, farmer partnerships, and international agricultural commodity exports.',
    contact: {
      // Editable corporate details from Zilova letterhead
      isConfigured: true,
      address: 'Febson Mall Suite F5, Wuse Zone 4, Abuja, Nigeria.',
      email: 'zilovagroups@gmail.com',
      phone: '+2348138210015',
      // Digits only with country code for WhatsApp
      whatsappNumber: '2348138210015',
    },
    social: {
      linkedin: '#zilova-linkedin',
      instagram: '#zilova-instagram',
      x: '#zilova-x',
    },
  },

  orenol: {
    id: 'orenol',
    name: 'Orenol Investment Limited',
    shortName: 'ORENOL',
    registrationNumber: 'RC 8354241',
    legalStatus: 'Independent Nigerian Investment & Trading Company',
    focusLabel: 'Diversified Trading, Agricultural Export & Multi-Sector Services',
    tagline: 'Rooted in Africa. Trusted Worldwide.',
    summary:
      'Orenol Investment Limited (RC 8354241) is a diversified Nigerian investment and trading company operating across international trade, agricultural produce exports, solid minerals, sports management, entertainment, insurance brokerage, engineering, marketing, and private investigation.',
    contact: {
      isConfigured: true,
      address: 'Suite F5, Febson Mall, Wuse Zone 4, Abuja, Nigeria.',
      email: 'orenolinvestmentgroups@gmail.com',
      phone: '+2348138210015',
      // Digits only with country code for WhatsApp integration
      whatsappNumber: '2348138210015',
    },
    social: {
      linkedin: '#orenol-linkedin',
      instagram: '#orenol-instagram',
      x: '#orenol-x',
    },
  },
};

/**
 * Helper to build a pre-filled WhatsApp enquiry URL when a number is configured.
 */
export function getWhatsAppUrl(companyId, customMessage) {
  const company = COMPANY_CONFIG[companyId];
  if (!company || !company.contact.whatsappNumber) {
    return null;
  }
  const cleanNumber = company.contact.whatsappNumber.replace(/[^\d]/g, '');
  if (!cleanNumber) return null;
  const text = encodeURIComponent(
    customMessage ||
      `Hello ${company.name}, I would like to make an enquiry regarding your services.`
  );
  return `https://wa.me/${cleanNumber}?text=${text}`;
}
