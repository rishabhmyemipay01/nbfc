import type { CompanyInfo } from '@/types';

/**
 * Single source of truth for company details.
 * Any field set to null is rendered as a clearly marked placeholder and MUST be replaced with
 * officially approved information before the site is made public.
 * Facts below come from the company's "Brief Summary of Company" document.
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
  rbiOffice: 'RBI Bhopal',
  operatingLocations: ['Bhopal', 'Jabalpur', 'Sagar'],
  cin: null,
  rbiRegistrationNumber: null,
  registeredOffice: null,
  contact: {
    email: null,
    phone: null,
    address: null,
    officeHours: null,
  },
};

export const PLACEHOLDER_TEXT = '[To be provided by the company]';
