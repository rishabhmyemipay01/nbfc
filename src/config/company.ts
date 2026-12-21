import type { CompanyInfo } from '@/types';

const registeredOffice =
  '188, 1st Floor, Rachna Nagar, Subhash Nagar, Huzur Bhopal, Madhya Pradesh 462023';

/**
 * Single source of truth for company details.
 * The website policies supply the current registered office and RBI registration.
 * Other facts come from the company's "Brief Summary of Company" document.
 */
export const company: CompanyInfo = {
  name: 'Sukhchain Hire Purchase Private Limited',
  shortName: 'Sukhchain Hire Purchase',
  tagline: 'Financial Solutions for a Stronger Tomorrow',
  description:
    'Sukhchain Hire Purchase Private Limited is a Bhopal-based NBFC specialising in vehicle and equipment financing, hire purchase and leasing.',
  foundedYear: 1995,
  incorporationDate: '25 May 1995',
  incorporationRoc: 'ROC Punjab',
  currentRoc: 'ROC Gwalior',
  formerName: 'Sukhchain Hire Purchase Limited',
  rbiOffice: 'RBI Bhopal',
  operatingLocations: ['Bhopal', 'Jabalpur', 'Sagar'],
  cin: 'U65921MP1995PTC024674',
  rbiRegistrationNumber: 'B-03.00180',
  registeredOffice,
  contact: {
    email: 'sukhchain@sukhchain.in',
    phone: '0755 - 4202308, 4276976',
    phoneNumbers: ['0755-4202308', '0755-4276976'],
    address: registeredOffice,
    officeHours: null,
  },
};

export const companyProfile = `Established in ${company.foundedYear}, ${company.name} is a non-banking financial company with its registered office in Bhopal, Madhya Pradesh. We specialise in vehicle and equipment financing, hire purchase and leasing, supporting individuals and businesses with accessible and transparent financial solutions.`;
