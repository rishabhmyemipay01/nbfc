import type { ReactNode } from 'react';
import { company } from '@/config/company';
import { fairPracticesCode } from './fairPracticesCode';
import { grievanceRedressal } from './grievanceRedressal';
import { interestRatePolicy } from './interestRatePolicy';
import { regulatoryDisclosures } from './regulatoryDisclosures';

export interface PolicyFact {
  label: string;
  value: string;
}

export interface PolicySection {
  heading: string;
  paragraphs?: string[];
  id?: string;
  content?: ReactNode;
  facts?: PolicyFact[];
}

const name = company.name;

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
      facts: company.contact.email
        ? [{ label: 'Privacy contact email', value: company.contact.email }]
        : undefined,
    },
    {
      heading: 'Changes to this policy',
      paragraphs: [
        'We review this policy periodically and publish the latest version on this page.',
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
      heading: 'Governing law',
      paragraphs: [
        'These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of the competent courts and authorities under applicable law.',
      ],
    },
  ],
  'fair-practices-code': fairPracticesCode,
  'grievance-redressal': grievanceRedressal,
  'interest-rate-policy': interestRatePolicy,
  'regulatory-disclosures': regulatoryDisclosures,
};
