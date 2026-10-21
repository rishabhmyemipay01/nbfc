import { company } from '@/config/company';
import { corporateAdvisor, directors, statutoryAuditor } from '@/data/management';

export interface PolicyFact {
  label: string;
  /** null renders as a placeholder until the company supplies the value. */
  value: string | null;
}

export interface PolicySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  facts?: PolicyFact[];
}

const name = company.name;

/**
 * Draft page content. Facts come from the company's "Brief Summary of Company" document; the
 * policy wording is general NBFC practice and MUST be reviewed and approved by the company's
 * legal / compliance team before the site is made public.
 */
export const policySections: Record<string, PolicySection[]> = {
  'privacy-policy': [
    {
      heading: 'Overview',
      paragraphs: [
        `This Privacy Policy explains how ${name} ("we", "us") handles information in connection with this website.`,
        'This website is informational. It has no login, application forms, payment features or user accounts.',
      ],
    },
    {
      heading: 'Information we collect through this website',
      paragraphs: [
        'We do not ask visitors to submit personal information through this website.',
        'Like most websites, the hosting provider may automatically record technical data such as IP address, browser type and the pages visited in server logs. This is used to keep the website secure and working properly.',
      ],
    },
    {
      heading: 'Third-party services and cookies',
      paragraphs: [
        'This website loads fonts from Google Fonts, so your browser connects to Google servers and your IP address is visible to them. We do not use advertising trackers.',
        'This website does not set cookies of its own.',
      ],
    },
    {
      heading: 'Information shared with us directly',
      paragraphs: [
        'If you contact us by phone, email or in person, or deal with us as a customer, we collect the information needed to respond or to provide our services, including information required under applicable know-your-customer norms.',
        'Such information is used only for the purpose for which it was provided, kept confidential, and shared only where required by law, by regulators, or with service providers bound by confidentiality.',
      ],
    },
    {
      heading: 'Security and retention',
      paragraphs: [
        'We take reasonable steps to protect information against unauthorised access, loss or misuse, and retain it only for as long as needed for the stated purpose or as required by law.',
      ],
    },
    {
      heading: 'Your rights and contact',
      paragraphs: [
        'You may contact us to ask what information we hold about you or to request a correction.',
      ],
      facts: [{ label: 'Privacy contact email', value: company.contact.email }],
    },
    {
      heading: 'Changes to this policy',
      paragraphs: [
        'We may update this policy from time to time. The latest version is always published on this page.',
      ],
    },
  ],
  'terms-and-conditions': [
    {
      heading: 'Acceptance of terms',
      paragraphs: [
        `By using this website you agree to these Terms & Conditions. If you do not agree, please do not use the website.`,
      ],
    },
    {
      heading: 'Informational purpose only',
      paragraphs: [
        'Content on this website is general information. It is not an offer, solicitation, invitation or financial advice.',
        'Any financial product is subject to the company’s policies, applicable regulations and written documentation agreed with the customer.',
      ],
    },
    {
      heading: 'Not a bank',
      paragraphs: [`${name} is a Non-Banking Financial Company and is not a bank.`],
    },
    {
      heading: 'Intellectual property',
      paragraphs: [
        'The name, logo, text and design of this website belong to the company or its licensors. You may not copy, reproduce or distribute them without prior written permission.',
      ],
    },
    {
      heading: 'Accuracy of content',
      paragraphs: [
        'We make reasonable efforts to keep information accurate and current, but provide no warranty that it is complete or error-free.',
      ],
    },
    {
      heading: 'Third-party links',
      paragraphs: [
        'Links to external websites, if any, are provided for convenience. We are not responsible for their content.',
      ],
    },
    {
      heading: 'Limitation of liability',
      paragraphs: [
        'To the extent permitted by law, the company is not liable for any loss arising from the use of, or reliance on, this website.',
      ],
    },
    {
      heading: 'Governing law and jurisdiction',
      paragraphs: ['These terms are governed by the laws of India.'],
      facts: [{ label: 'Courts having jurisdiction', value: null }],
    },
  ],
  'fair-practices-code': [
    {
      heading: 'Our commitment',
      paragraphs: [
        'Our guiding principles are a commitment to excellence and adherence to ethical and transparent dealings. This Fair Practices Code sets out how we deal with customers.',
      ],
    },
    {
      heading: 'Information and transparency',
      paragraphs: [
        'We provide customers with clear information about loan terms, interest, charges and obligations in writing, in a language the customer understands, before any commitment is made.',
      ],
    },
    {
      heading: 'Loan appraisal and terms',
      bullets: [
        'Applications are assessed fairly and consistently.',
        'Sanction terms and conditions are communicated in writing and a copy of the loan agreement is provided to the borrower.',
        'Changes to terms are made only with prior notice to the customer.',
      ],
    },
    {
      heading: 'Interest and charges',
      paragraphs: [
        'Interest and other charges are determined and disclosed as described in our Interest Rate Policy.',
      ],
    },
    {
      heading: 'Collection and recovery',
      paragraphs: [
        'We follow lawful, courteous and respectful practices. We do not use harassment, intimidation or unreasonable contact in collection, and we contact customers only at reasonable hours.',
      ],
    },
    {
      heading: 'Customer information and confidentiality',
      paragraphs: [
        'Customer information is kept confidential and used only for the purpose for which it was provided, except where disclosure is required by law.',
      ],
    },
    {
      heading: 'Grievance redressal',
      paragraphs: [
        'Customers who are dissatisfied can follow the process described on our Grievance Redressal page.',
      ],
    },
    {
      heading: 'Review of this code',
      paragraphs: [
        'This code is reviewed periodically and is subject to the guidelines issued by the Reserve Bank of India from time to time.',
      ],
      facts: [{ label: 'Date of board approval', value: null }],
    },
  ],
  'grievance-redressal': [
    {
      heading: 'How to raise a grievance',
      paragraphs: [
        'If you have a complaint about our service, please contact us using the details below. Please mention your name, contact details and a brief description of the issue.',
      ],
      facts: [
        { label: 'Customer care email', value: company.contact.email },
        { label: 'Customer care phone', value: company.contact.phone },
        { label: 'Office address', value: company.contact.address },
      ],
    },
    {
      heading: 'Level 1: Customer care',
      paragraphs: [
        'Your complaint will be acknowledged and examined by our customer care team, and we will respond with the outcome or the next step.',
      ],
      facts: [{ label: 'Acknowledgement and resolution timeline', value: null }],
    },
    {
      heading: 'Level 2: Grievance Redressal Officer',
      paragraphs: [
        'If you are not satisfied with the response, you may escalate the matter to our Grievance Redressal Officer.',
      ],
      facts: [
        { label: 'Name of Grievance Redressal Officer', value: null },
        { label: 'Contact number', value: null },
        { label: 'Email', value: null },
      ],
    },
    {
      heading: 'Level 3: Reserve Bank of India',
      paragraphs: [
        `If your complaint is not resolved within 30 days, or you are not satisfied with our response, you may lodge a complaint with the Reserve Bank of India under the RBI Integrated Ombudsman Scheme through the RBI complaint portal at https://cms.rbi.org.in.`,
        `${name} functions under the RBI regional office at Bhopal.`,
      ],
    },
  ],
  'interest-rate-policy': [
    {
      heading: 'Objective and scope',
      paragraphs: [
        `This policy describes the principles ${name} follows in setting interest rates and charges on its vehicle and asset finance, hire purchase, lease and loan products.`,
      ],
    },
    {
      heading: 'Factors considered in pricing',
      bullets: [
        'Cost of funds and operating costs',
        'Tenure of the facility',
        'Type of asset financed, including new or used vehicles',
        'Credit profile and risk assessment of the customer',
        'Regulatory requirements and prevailing market conditions',
      ],
    },
    {
      heading: 'Rates and charges',
      paragraphs: [
        'No specific interest rates are published on this website. The applicable rate and all charges are communicated to the customer in writing before the facility is sanctioned.',
      ],
      facts: [
        { label: 'Range of interest rates', value: null },
        { label: 'Processing and other charges', value: null },
      ],
    },
    {
      heading: 'Disclosure to customers',
      paragraphs: [
        'We do not levy any charge that has not been disclosed to the customer in the loan agreement or sanction terms.',
      ],
    },
    {
      heading: 'Review of this policy',
      paragraphs: ['Rates and this policy are reviewed periodically by the Board of Directors.'],
      facts: [{ label: 'Date of last board review', value: null }],
    },
  ],
  'regulatory-disclosures': [
    {
      heading: 'Corporate identity',
      facts: [
        { label: 'Legal name', value: name },
        { label: 'Formerly known as', value: company.formerName },
        { label: 'Corporate Identification Number (CIN)', value: company.cin },
        { label: 'Date of incorporation', value: company.incorporationDate },
        { label: 'Originally registered with', value: company.incorporationRoc },
        { label: 'Presently registered with', value: company.currentRoc },
        { label: 'Registered office', value: company.registeredOffice },
      ],
    },
    {
      heading: 'RBI registration',
      paragraphs: [
        `${name} is a Non-Banking Financial Company engaged in asset finance in the automobile sector (new and used). It is not a bank.`,
      ],
      facts: [
        { label: 'Regulator office', value: company.rbiOffice },
        { label: 'RBI Certificate of Registration number', value: company.rbiRegistrationNumber },
      ],
    },
    {
      heading: 'Board of Directors',
      bullets: directors.map((d) => `${d.name} (${d.role})`),
    },
    {
      heading: 'Corporate advisor and statutory auditors',
      bullets: [
        `${corporateAdvisor.name}, ${corporateAdvisor.role}`,
        `${statutoryAuditor.name}, ${statutoryAuditor.role}`,
      ],
    },
    {
      heading: 'Business operations and arrangements',
      paragraphs: [
        `The company operates in ${company.operatingLocations.join(', ')} and their surrounding locations.`,
        'The company is also involved in a co-lending or BC business model with Shriram Finance Limited.',
      ],
    },
    {
      heading: 'Credit ratings',
      facts: [{ label: 'Credit rating and rating agency', value: null }],
    },
    {
      heading: 'Financial disclosures',
      facts: [{ label: 'Latest audited financial statements', value: null }],
    },
    {
      heading: 'Other statutory notices',
      paragraphs: [
        'Additional statutory notices, if any, will be published here as required by law.',
      ],
    },
  ],
};
