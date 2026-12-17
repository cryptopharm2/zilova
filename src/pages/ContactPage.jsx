import { useSearchParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner.jsx';
import PageMeta from '../components/PageMeta.jsx';
import ContactFormSection from '../components/ContactFormSection.jsx';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const companyParam = searchParams.get('company');
  const topicParam = searchParams.get('topic') || '';

  const defaultCompany = companyParam === 'orenol' ? 'orenol' : 'zilova';
  const isOrenolDirect = companyParam === 'orenol';

  return (
    <div>
      <PageMeta
        title={
          isOrenolDirect
            ? 'Contact Orenol Investment Limited | Abuja, Nigeria'
            : 'Contact Zilova Nigeria Limited | Agricultural Export Enquiries'
        }
        description={
          isOrenolDirect
            ? 'Contact Orenol Investment Limited (RC 8354241) at Suite F5, Febson Mall, Wuse Zone 4, Abuja, Nigeria.'
            : 'Send agricultural sourcing, processing, and export enquiries directly to Zilova Nigeria Limited.'
        }
      />

      <PageBanner
        eyebrow={isOrenolDirect ? 'Orenol Investment Limited · RC 8354241' : 'Contact Us'}
        title={
          isOrenolDirect
            ? 'Contact Orenol Investment Limited'
            : 'Send an Enquiry'
        }
        description={
          isOrenolDirect
            ? 'Reach Orenol Investment Limited in Abuja, Nigeria for international trade, agricultural produce, solid minerals, and diversified services.'
            : 'Submit an agricultural export enquiry to Zilova Nigeria Limited, or select Orenol Investment Limited if your enquiry relates to Orenol’s diversified divisions.'
        }
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactFormSection
            defaultCompany={defaultCompany}
            defaultInterest={topicParam}
            showMap={true}
            lockCompany={false}
          />
        </div>
      </section>
    </div>
  );
}
