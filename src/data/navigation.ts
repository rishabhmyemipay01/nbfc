import type { FooterColumn, NavigationItem } from '@/types';

export const mainNavigation: NavigationItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Financial Solutions', to: '/financial-solutions' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  {
    label: 'Resources',
    to: '/faqs',
    children: [
      { label: 'FAQs', to: '/faqs' },
      { label: 'Policies & Disclosures', to: '/policies' },
      { label: 'Grievance Redressal', to: '/grievance-redressal' },
    ],
  },
  { label: 'Contact Us', to: '/contact-us' },
];

export const footerColumns: FooterColumn[] = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about-us' },
      { label: 'Why Choose Us', to: '/why-choose-us' },
      { label: 'Contact Us', to: '/contact-us' },
    ],
  },
  {
    title: 'Financial Solutions',
    links: [
      { label: 'Our Solutions', to: '/financial-solutions' },
      { label: 'Interest Rate Policy', to: '/interest-rate-policy' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'FAQs', to: '/faqs' },
      { label: 'Grievance Redressal', to: '/grievance-redressal' },
      { label: 'Regulatory Disclosures', to: '/regulatory-disclosures' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Policies & Disclosures', to: '/policies' },
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms-and-conditions' },
      { label: 'Fair Practices Code', to: '/fair-practices-code' },
    ],
  },
];
