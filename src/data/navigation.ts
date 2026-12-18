import type { FooterColumn, NavigationItem } from '@/types';

/** Header links scroll to sections of the landing page instead of opening separate pages. */
export const mainNavigation: NavigationItem[] = [
  { label: 'Home', to: '/#home' },
  { label: 'About Us', to: '/#about' },
  { label: 'Financial Solutions', to: '/#solutions' },
  { label: 'Why Choose Us', to: '/#why-choose-us' },
  { label: 'FAQs', to: '/#faqs' },
  { label: 'Contact Us', to: '/#contact' },
];

/** Section ids on the landing page, in page order, used to highlight the active link. */
export const navSectionIds: readonly string[] = mainNavigation.map(
  (item) => item.to.split('#')[1] ?? '',
);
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
      { label: 'Loan Charges', to: '/interest-rate-policy#loan-charges' },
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
