import {
  CustomerCare,
  GrievanceOfficers,
  MyEmiEmail,
  RbiComplaintChannels,
} from '@/components/sections/PolicyContacts';
import { PolicyTable } from '@/components/sections/PolicyTable';
import { company } from '@/config/company';
import type { PolicySection } from '@/data/policySections';

export const grievanceRedressal: PolicySection[] = [
  {
    heading: 'Contact customer care',
    content: (
      <>
        <PolicyTable
          caption="Contact Sukhchain or My EMI"
          headers={['Channel', 'How to reach Sukhchain']}
          rows={[
            ['Email or phone', <CustomerCare />],
            [
              'Post or visit',
              <>
                Customer Care, {company.name}, {company.contact.address}
              </>,
            ],
            [
              'My EMI loans',
              <>
                Use the in-app complaint option or email <MyEmiEmail />. You may also contact
                Sukhchain directly.
              </>,
            ],
          ]}
        />
        <p>
          Give your name, a way to reach you, any application or loan reference, what happened and
          the outcome you want. For a failed or duplicate payment, include the date, amount,
          transaction reference and a masked receipt. Never share a password, PIN, card security
          code or one-time password.
        </p>
        <p>
          Tell us immediately about suspected fraud, an unauthorised debit or threatening conduct.
          For an unauthorised debit, also contact your bank immediately. If a payment shows as
          pending, ask us to trace it before paying again.
        </p>
      </>
    ),
  },
  {
    heading: 'Escalate a complaint',
    id: 'grievance-officers',
    content: (
      <>
        <p>
          If you disagree with a response, have received no update or need urgent help, contact the
          relevant officer. Include your complaint reference if available. We will arrange review at
          least one level above the original decision maker.
        </p>
        <GrievanceOfficers />
        <p>
          You can approach Sukhchain without first using My EMI support. Moving a complaint between
          teams does not restart our response period.
        </p>
      </>
    ),
  },
  {
    heading: 'What happens after you complain',
    content: (
      <>
        <PolicyTable
          caption="Complaint response times"
          headers={['Time from receipt', 'Our response']}
          rows={[
            [
              'Within 24 hours',
              'We log the complaint, acknowledge it and give you a reference number.',
            ],
            [
              'Within 7 calendar days',
              'We aim to resolve the issue or explain what remains open and when you can expect a further update.',
            ],
            [
              'Within 30 calendar days',
              'We give a reasoned response or explain the delay and your external options. Any binding shorter deadline takes priority. A progress update does not extend your rights.',
            ],
          ]}
        />
        <p>
          We check the relevant records with the branch, app, agent or payment provider, explain any
          rejection and correct errors, including refunds or compensation due. Where the Internal
          Ombudsman rules apply, we automatically refer eligible complaints that we propose to
          reject fully or partly for independent review. You need not contact that office.
        </p>
        <p>
          <strong>Payment complaints.</strong> We trace the debit against settlement records. If a
          payment was received, we correct the loan balance and any resulting charges. We arrange a
          refund of verified excess receipts and give you the refund reference. For a failed
          transfer, we help trace the reversal with your bank or payment provider.
        </p>
        <p>
          <strong>Credit report errors.</strong> We send corrections to the credit bureau within the
          applicable 21-day period. For eligible disputes unresolved after 30 calendar days from
          first filing with the lender or bureau, compensation is ₹100 per calendar day of delay.
          The responsible parties share liability under RBI rules and credit compensation within
          five working days of resolution.
        </p>
      </>
    ),
  },
  {
    heading: 'When to approach the Reserve Bank of India',
    id: 'rbi-ombudsman',
    content: (
      <>
        <p>
          First complain to Sukhchain and retain proof. If we reject all or part of your complaint
          or you are dissatisfied with the reply, you may approach RBI immediately. If there is no
          reply, wait 30 days from receipt or the longer period prescribed by RBI, NPCI or the card
          network for that matter, if applicable.
        </p>
        <p>
          Under the Reserve Bank – Integrated Ombudsman Scheme, 2026, file within 90 days of the
          later of the applicable response deadline and our last communication. Eligibility depends
          on coverage and the nature of the complaint. RBI may handle matters outside the Scheme
          through its Consumer Education and Protection Cells where applicable.
        </p>
        <p>
          File a complaint with the RBI Ombudsman free of charge through the CMS portal, by email or
          by post. Attach your complaint to Sukhchain, our reply if available, supporting records
          and the relief sought.
        </p>
        <RbiComplaintChannels />
        <h3 id="bhopal-office" className="scroll-mt-20 pt-4 text-xl font-bold text-navy">
          RBI Ombudsman – Bhopal office
        </h3>
        <p>
          For local enquiries, contact the Bhopal office directly. The RBI assigns complaints
          centrally, so you do not need to select an office when filing.
        </p>
        <PolicyTable
          caption="Bhopal office details"
          headers={['Bhopal office', 'Contact details']}
          rows={[
            [
              'Address',
              'C/o Reserve Bank of India, Hoshangabad Road, Post Box No. 32, Bhopal – 462011',
            ],
            [
              'Chief General Manager & Ombudsman',
              <>
                Shri Prem Ranjan Prasad Singh
                <br />
                <a href="tel:+917552573772">+91 755-2573772</a>
              </>,
            ],
            [
              'Deputy General Manager & Deputy Ombudsman',
              <>
                Alka Garde
                <br />
                <a href="tel:+917552573776">+91 755-2573776</a>
              </>,
            ],
            ['Email', <a href="mailto:obo.bhopal@rbi.org.in">obo.bhopal@rbi.org.in</a>],
          ]}
        />
        <p>
          See the{' '}
          <a href="https://www.rbi.org.in/Scripts/AboutUsDisplay.aspx?pg=BankingOmbudsmen.htm">
            RBI Ombudsman addresses
          </a>{' '}
          and the{' '}
          <a href="https://rbi.org.in/regionalbranch/bhopal/depts.aspx">Bhopal office directory</a>.
        </p>
        <p>
          We protect complaint records and periodically report unresolved cases, trends and
          corrective action to the Board. The Board reviews this policy at least annually.
        </p>
      </>
    ),
  },
];
