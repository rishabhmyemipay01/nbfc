import { Link } from 'react-router-dom';
import { CustomerCare } from '@/components/sections/PolicyContacts';
import { PolicyTable } from '@/components/sections/PolicyTable';
import type { PolicySection } from '@/data/policySections';

export const fairPracticesCode: PolicySection[] = [
  {
    heading: 'Access and fair treatment',
    paragraphs: [
      'We explain our products and communicate decisions in the local language or another language you understand. You may ask for an accessible format or help with an application, identification or complaint. Disability, including visual impairment, will not be a reason to deny access. We train staff and agents to treat you fairly and protect your privacy.',
    ],
  },
  {
    heading: 'Applying for finance',
    paragraphs: [
      'Before you apply, we explain the documents required, eligibility conditions, security, interest, fees, refund rules and other terms you need to compare offers. We acknowledge every application and indicate the expected decision time. We will tell you if anything is missing.',
      'We assess your ability to repay using relevant information such as age, occupation, income, existing commitments, repayment history and the asset being financed. We record the assessment. We do not increase a digital credit limit automatically. We need your express request and a fresh assessment.',
    ],
  },
  {
    heading: 'Understanding the offer',
    content: (
      <>
        <p>
          We give you a written sanction letter stating the amount, tenure, annual interest rate,
          calculation method, payment dates, charges and conditions. We explain how the risk
          assessment affects your rate and record your acceptance. Any security, guarantor
          obligations or conditions for release are set out in writing.
        </p>
        <p>
          For retail and MSME term loans we provide a numbered Key Facts Statement (KFS) before you
          sign. It shows the net amount you receive, Annual Percentage Rate (APR), calculation
          sheet, repayment schedule and charges. We explain it, obtain your acknowledgement and
          include the summary in the agreement.
        </p>
        <PolicyTable
          caption="Minimum time to accept the Key Facts Statement"
          headers={['Contractual loan term', 'Minimum time to accept the KFS']}
          rows={[
            ['Less than 7 days', '1 working day'],
            ['7 days or longer', '3 working days'],
          ]}
        />
        <p>
          We honour the terms if you accept within that period. This offer period is separate from
          your right to exit a digital loan after disbursement.
        </p>
      </>
    ),
  },
  {
    heading: 'Your documents and any changes',
    paragraphs: [
      'We give every borrower the agreement and all referenced enclosures at sanction or disbursement. Late payment charges appear in bold in the agreement. Digital borrowers automatically receive digitally signed documents on our letterhead by verified email or SMS, including the KFS, product summary, sanction, terms, relevant privacy policies and account statements as applicable.',
      'We tell you in advance of changes to the disbursement schedule, rates, service fees or prepayment terms. The agreement provides that changes in rates and charges take effect prospectively. We recall a facility or accelerate payments only in accordance with the agreement.',
    ],
  },
  {
    heading: 'Disbursement and repayment',
    paragraphs: [
      'For a My EMI loan, we transfer funds to your verified bank account. You remain responsible for paying your existing lender. The new loan creates a separate repayment obligation. For other digital loans we pay your account directly except where RBI rules permit another route, such as payment to an identified end beneficiary for a specified purpose.',
      'Use the authorised payment instructions for your loan. Digital repayments go to Sukhchain’s bank account without a third-party pool or pass-through account. Our lending service provider (LSP) cannot control the funds. We pay its service fees directly. Never pay an agent’s personal account.',
    ],
  },
  {
    heading: 'Your right to exit a digital loan',
    content: (
      <p>
        You can exit during the period shown in your KFS, which is at least one day. Contact us or
        use My EMI to request a closure amount. Pay the principal and the proportionate cost at the
        APR for the period used, without penalty. We may retain only a reasonable one-time
        processing fee disclosed upfront for this purpose, without double counting it. After that
        period, the <Link to="/interest-rate-policy">Interest Rate Policy</Link> applies.
      </p>
    ),
  },
  {
    heading: 'Personal information and credit reporting',
    content: (
      <>
        <p>
          We explain each purpose and record your explicit consent before collecting necessary app
          data. We seek consent before sharing it unless disclosure is legally required. You may
          refuse specific uses, restrict sharing, withdraw consent and request correction or
          deletion, subject to legal retention duties. We explain if a service cannot proceed
          without essential information.
        </p>
        <p>
          Our lending apps do not access contact lists, files, media, call logs or phone functions.
          One-time access to the camera, microphone or location requires your express consent for
          necessary onboarding or identity checks. We limit LSP storage to essential records and
          keep digital lending data on servers in India.
        </p>
        <p>
          We report all digital loans to credit information companies, including short-term loans.
          You may dispute an inaccurate entry through our{' '}
          <Link to="/grievance-redressal">Grievance Redressal Policy</Link>.
        </p>
      </>
    ),
  },
  {
    heading: 'Conduct during recovery',
    paragraphs: [
      'We respect your privacy and do not interfere in your affairs beyond the agreement, except where previously undisclosed information comes to light. We prohibit force, intimidation, repeated or anonymous calls, public shaming, misleading messages and pressure on relatives, friends or referees.',
      'For the products covered here, we limit recovery calls and visits to 8 am–7 pm local time, subject to any stricter rule. We send the assigned recovery agent’s details and any replacement’s details by email or SMS before contact on a digital loan. Ask for identification and written authority. We issue receipts and credit any permitted cash recovery on an overdue digital loan in full the same day.',
    ],
  },
  {
    heading: 'Vehicle repossession and sale',
    paragraphs: [
      'We rely only on a legally enforceable repossession clause. The agreement specifies the notice period, any lawful conditions for waiving notice, how we take possession, how you can regain possession and the sale or auction procedure. We provide a record of possession and a final opportunity to repay before sale. We account for the proceeds, return any surplus and explain any shortfall.',
    ],
  },
  {
    heading: 'Transfers, closure and original documents',
    id: 'original-documents',
    paragraphs: [
      'We communicate consent or objections to a loan transfer within 21 days of your request. After repayment, we release security subject to a lawful lien or right of set-off. If we retain anything, we give written details of the remaining claim and conditions for release.',
      'For covered personal loans, we return original movable or immovable property documents and remove registered charges within 30 days of full repayment or settlement. Your sanction letter identifies the timing and location. Choose the servicing branch or another office holding the documents.',
    ],
  },
  {
    heading: 'Complaints and oversight',
    content: (
      <p>
        Contact <CustomerCare />. See our{' '}
        <Link to="/grievance-redressal">Grievance Redressal Policy</Link> for escalation. Management
        reports compliance and recurring issues to the Board periodically. The Board reviews this
        Code at least annually and when regulations change.
      </p>
    ),
  },
];
