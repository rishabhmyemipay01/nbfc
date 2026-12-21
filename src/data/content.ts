import {
  Award,
  Car,
  Cog,
  Cpu,
  Eye,
  Handshake,
  HeartHandshake,
  Landmark,
  MapPin,
  MessagesSquare,
  Scale,
  ShieldCheck,
  Truck,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import type { ApproachStep, FAQItem, Service, ValuePoint } from '@/types';

/** Service areas as described in the company's "Brief Summary of Company" document. */
export const services: Service[] = [
  {
    id: 'vehicle-finance',
    title: 'New & Used Vehicle Finance',
    summary:
      'Asset finance for new and used automobiles, including cars, two-wheelers and three-wheelers.',
    icon: Car,
    confirmed: true,
  },
  {
    id: 'commercial-vehicle',
    title: 'Commercial Vehicle Finance',
    summary:
      'Finance facilities that support the growth of the transport and infrastructure sector.',
    icon: Truck,
    confirmed: true,
  },
  {
    id: 'hire-purchase-lease',
    title: 'Hire Purchase & Lease',
    summary: 'Hire purchase and lease finance for equipment and other assets.',
    icon: Cog,
    confirmed: true,
  },
  {
    id: 'loans-investments',
    title: 'Loans, Investments & Wealth',
    summary: 'Loans, investments and wealth management services alongside our asset finance.',
    icon: Wallet,
    confirmed: true,
  },
];

export const whyChooseUs: ValuePoint[] = [
  {
    title: 'Transparency',
    description:
      'Clear information about terms, charges and policies, shared before any commitment.',
    icon: Eye,
  },
  {
    title: 'Responsible Practices',
    description: 'Fair, ethical conduct guided by regulatory expectations and sound judgement.',
    icon: Scale,
  },
  {
    title: 'Professional Service',
    description: 'Courteous, knowledgeable people who respect your time and your business.',
    icon: Handshake,
  },
  {
    title: 'Customer Focus',
    description: 'Every conversation starts with understanding what you are trying to achieve.',
    icon: UserCheck,
  },
  {
    title: 'Clear Communication',
    description: 'Plain language, honest answers and timely updates at every stage.',
    icon: MessagesSquare,
  },
];

/** Strengths drawn from the company's "Brief Summary of Company" document. */
export const strengths: ValuePoint[] = [
  {
    title: 'Established in 1995',
    description:
      'Decades of experience supporting transport and infrastructure sector growth through automobile finance.',
    icon: Award,
  },
  {
    title: 'Experienced Board',
    description:
      'A board with a vast amount of experience in the finance sector, well versed with the latest developments in it.',
    icon: Users,
  },
  {
    title: 'Qualified Staff & Technology',
    description:
      'Managed by qualified staff, with excellent infrastructural facilities and the latest technology.',
    icon: Cpu,
  },
  {
    title: 'Trusted Advisors',
    description:
      'Corporate advisors, company secretary and statutory auditors who are well known in the banking and finance sector.',
    icon: Landmark,
  },
  {
    title: 'Local Presence',
    description: 'Operating in Bhopal, Jabalpur, Sagar and their surrounding locations.',
    icon: MapPin,
  },
  {
    title: 'Clear Loan Terms',
    description: 'We explain the interest rate, fees and repayment schedule before you borrow.',
    icon: MessagesSquare,
  },
];

export const approachSteps: ApproachStep[] = [
  {
    title: 'Listen',
    description: 'We begin by understanding your goals, your business and your circumstances.',
  },
  {
    title: 'Advise',
    description: 'We explain the options available in plain language, with no hidden surprises.',
  },
  {
    title: 'Support',
    description: 'We stay accessible and responsive while you work with us.',
  },
  {
    title: 'Grow together',
    description: 'We build lasting relationships grounded in trust and mutual respect.',
  },
];

export const governancePoints: ValuePoint[] = [
  {
    title: 'Corporate Responsibility',
    description: 'We act with accountability towards customers, regulators and communities.',
    icon: HeartHandshake,
  },
  {
    title: 'Transparency',
    description: 'Policies and disclosures are made available in a clear, accessible form.',
    icon: Eye,
  },
  {
    title: 'Ethical Practices',
    description: 'Fair treatment and integrity guide how we communicate and conduct business.',
    icon: ShieldCheck,
  },
  {
    title: 'Financial Professionalism',
    description:
      'Prudent, disciplined practices that reflect the responsibilities of a financial institution.',
    icon: Scale,
  },
];

export const faqs: FAQItem[] = [
  {
    id: 'what-is-nbfc',
    question: 'What is a Non-Banking Financial Company (NBFC)?',
    answer:
      'An NBFC is a company registered under the Companies Act that provides financial services similar to a bank but does not hold a banking licence. NBFCs cannot accept demand deposits and are regulated by the Reserve Bank of India.',
  },
  {
    id: 'is-bank',
    question: 'Is Sukhchain Hire Purchase Private Limited a bank?',
    answer:
      'No. Sukhchain Hire Purchase Private Limited is a Non-Banking Financial Company and is not a bank.',
  },
  {
    id: 'solutions',
    question: 'Which financial solutions do you offer?',
    answer:
      'We finance equipment and new and used vehicles, including commercial vehicles, cars, two-wheelers and three-wheelers. We also offer hire purchase and leasing. Contact us to discuss eligibility and terms.',
  },
  {
    id: 'locations',
    question: 'Where do you operate?',
    answer: 'We serve Bhopal, Jabalpur, Sagar and the surrounding areas in Madhya Pradesh.',
  },
  {
    id: 'experience',
    question: 'How long has the company been operating?',
    answer:
      'The company was incorporated on 25 May 1995 and has been financing the transport and infrastructure sector for decades.',
  },
  {
    id: 'rates',
    question: 'How are interest rates and charges determined?',
    answer:
      'We consider your repayment capacity, credit history, loan term and the asset you are financing. Our Interest Rate Policy explains how we set rates. We share your rate and charges in writing before you commit.',
  },
  {
    id: 'repayment-support',
    question: 'What should I do if I may miss a repayment?',
    answer:
      'Contact us as early as possible to discuss your circumstances and ask whether a change to your repayment schedule is available. Any change requires approval.',
  },
  {
    id: 'grievance',
    question: 'How can I raise a complaint or grievance?',
    answer:
      'Our Grievance Redressal page explains the process and escalation levels. You can also reach us through the Contact Us page.',
  },
  {
    id: 'privacy',
    question: 'How is my personal information handled?',
    answer:
      'We treat personal information with care. Our Privacy Policy describes what we collect, why we collect it and how it is protected.',
  },
  {
    id: 'contact',
    question: 'How can I get in touch with the team?',
    answer: 'Visit the Contact Us page for the latest contact details of our team.',
  },
];
