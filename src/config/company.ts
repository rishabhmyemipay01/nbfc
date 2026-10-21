import type { CompanyInfo } from '@/types';

/**
 * Single source of truth for company details.
 * Any field set to null is rendered as a clearly marked placeholder and MUST be replaced with
 * officially approved information before the site is made public.
 * Contact details, CIN and registered office come from the company letterhead.
 * Other facts come from the company's "Brief Summary of Company" document.
 */
export const company: CompanyInfo = {
  name: 'Sukhchain Hire Purchase Private Limited',
  shortName: 'Sukhchain Hire Purchase',
  tagline: 'Financial Solutions for a Stronger Tomorrow',
  description:
    'Sukhchain Hire Purchase Private Limited is a Non-Banking Financial Company, established in 1995, financing new and used automobiles with ethical and transparent dealings.',
  foundedYear: 1995,
  incorporationDate: '25 May 1995',
  incorporationRoc: 'ROC Punjab',
  currentRoc: 'ROC Gwalior',
  formerName: 'Sukhchain Hire Purchase Limited',
  rbiOffice: 'RBI Bhopal',
  operatingLocations: ['Bhopal', 'Jabalpur', 'Sagar'],
  cin: 'U65921MP1995PTC024674',
  rbiRegistrationNumber: null,
  registeredOffice: 'E-2/180, 1st Floor, Arera Colony, Bhopal - 462016',
  contact: {
    email: 'sukhchain@sukhchain.in',
    phone: '0755 - 4202308, 4276976',
    phoneNumbers: ['0755-4202308', '0755-4276976'],
    address: 'E-2/180, 1st Floor, Arera Colony, Bhopal - 462016',
    officeHours: null,
  },
};

export const PLACEHOLDER_TEXT = '[To be provided by the company]';
