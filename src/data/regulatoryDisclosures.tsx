import { Link } from 'react-router-dom';
import {
  CustomerCare,
  GrievanceOfficers,
  RbiComplaintChannels,
} from '@/components/sections/PolicyContacts';
import { PolicyTable } from '@/components/sections/PolicyTable';
import { company } from '@/config/company';
import { corporateAdvisor, directors, statutoryAuditor } from '@/data/management';
import type { PolicySection } from '@/data/policySections';

export const regulatoryDisclosures: PolicySection[] = [
  {
    heading: 'Company and registration',
    content: (
      <PolicyTable
        caption="Corporate and regulatory information"
        headers={['Particular', 'Details']}
        rows={[
          [
            'Legal name',
            <>
              {company.name}
              {company.formerName && (
                <>
                  <br />
                  Formerly {company.formerName}
                </>
              )}
            </>,
          ],
          ['Corporate Identity Number (CIN)', company.cin],
          ['Date of incorporation', company.incorporationDate],
          ['Current Registrar of Companies', company.currentRoc],
          [
            'Registered office',
            <>
              {company.registeredOffice}
              <br />
              <CustomerCare />
            </>,
          ],
          [
            'RBI registration',
            <>
              {company.rbiRegistrationNumber} dated 3 November 2021, {company.rbiOffice}
            </>,
          ],
          [
            'Business',
            'Non-deposit-taking non-banking financial company. Sukhchain is not a bank and cannot accept or hold public deposits.',
          ],
        ]}
      />
    ),
  },
  {
    heading: 'RBI registration disclaimer',
    id: 'rbi-registration',
    paragraphs: [
      'The company is having a valid Certificate of Registration dated November 3, 2021 issued by the Reserve Bank of India under section 45 IA of the Reserve Bank of India Act, 1934. However, the Reserve Bank of India does not accept any responsibility or guarantee about the present position as to the financial soundness of the company or for the correctness of any of the statements or representations made or opinions expressed by the company and for the repayment of deposits/discharge of liabilities by the company.',
    ],
  },
  {
    heading: 'Governance and financial information',
    content: (
      <>
        <PolicyTable
          caption="Company governance"
          headers={['Role', 'Name and designation']}
          rows={[
            [
              'Directors',
              <ul className="space-y-2">
                {directors.map((director) => (
                  <li key={director.name}>
                    {director.name} ({director.role})
                  </li>
                ))}
              </ul>,
            ],
            [corporateAdvisor.role, corporateAdvisor.name],
            [statutoryAuditor.role, statutoryAuditor.name],
          ]}
        />
        <p>
          To request audited financial statements, annual returns, credit ratings, liquidity
          disclosures or statutory notices,{' '}
          {company.contact.email ? (
            <>
              email <a href={`mailto:${company.contact.email}`}>{company.contact.email}</a>
            </>
          ) : (
            <Link to="/contact-us">contact Sukhchain</Link>
          )}
          .
        </p>
      </>
    ),
  },
  {
    heading: 'Asset finance',
    paragraphs: [
      'We offer vehicle and equipment finance, hire purchase and leasing in and around Bhopal, Jabalpur and Sagar.',
    ],
  },
  {
    heading: 'Who provides your digital loan',
    id: 'digital-lending',
    content: (
      <>
        <PolicyTable
          caption="Responsibilities for My EMI loans"
          headers={['Role', 'Service and responsibility']}
          rows={[
            [
              'Lender and merchant',
              <>
                {company.name} assesses your application, decides the terms, disburses the loan,
                receives repayments and handles complaints.
              </>,
            ],
            [
              'Product',
              <>
                <a href="https://myemipay.com/">My EMI</a> short-term personal loan. Funds go to
                your verified bank account. You remain responsible for your original EMI.
              </>,
            ],
            [
              'Lending service provider and app',
              'Insur Lender Dynamics LLP operates My EMI. It supports onboarding, applications, document collection, payment reminders and customer queries.',
            ],
            [
              'Repayment',
              'Where offered, Easebuzz processes payments for Sukhchain. Use an authorised mandate or link. The payment provider does not sanction loans. Report duplicate or uncredited debits to Sukhchain with the reference number.',
            ],
          ]}
        />
        <p>
          RBI listing of an app does not amount to an endorsement. We pay our lending service
          provider directly. See the <Link to="/interest-rate-policy">Interest Rate Policy</Link>{' '}
          for pricing and charges and the <Link to="/fair-practices-code">Fair Practices Code</Link>{' '}
          for your rights. Read the <Link to="/privacy-policy">Sukhchain privacy policy</Link> and{' '}
          <a href="https://myemipay.com/privacy">My EMI privacy policy</a>.
        </p>
      </>
    ),
  },
  {
    heading: 'Support and complaints',
    id: 'support',
    content: (
      <>
        <p>
          Contact Sukhchain at <CustomerCare />. You may also complain in the My EMI app.
        </p>
        <GrievanceOfficers />
        <p>
          See our <Link to="/grievance-redressal">Grievance Redressal Policy</Link> or{' '}
          <a href="https://myemipay.com/grievance-redressal">My EMI complaint channels</a>. Report
          unauthorised deposit collection on the{' '}
          <a href="https://sachet.rbi.org.in/">RBI Sachet portal</a>.
        </p>
        <h3 className="pt-4 text-xl font-bold text-navy">RBI Ombudsman</h3>
        <p>
          First raise your complaint with Sukhchain. See{' '}
          <Link to="/grievance-redressal#rbi-ombudsman">when to approach the RBI</Link> for
          eligibility and deadlines. For local enquiries,{' '}
          <Link to="/grievance-redressal#bhopal-office">contact the Bhopal office</Link>.
        </p>
        <RbiComplaintChannels />
      </>
    ),
  },
  {
    heading: 'Original documents for legal heirs',
    id: 'legal-heirs',
    content: (
      <p>
        If a sole or joint borrower dies, contact the servicing office with the loan reference,
        death certificate, identification and evidence of succession or authority. We explain any
        further evidence needed, verify the claim and arrange documented handover to the person
        legally entitled, subject to settlement and applicable law. See the{' '}
        <Link to="/fair-practices-code#original-documents">Fair Practices Code</Link> for document
        return timelines.
      </p>
    ),
  },
];
