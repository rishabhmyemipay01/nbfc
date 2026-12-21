import { PolicyTable } from '@/components/sections/PolicyTable';
import type { PolicySection } from '@/data/policySections';

export const interestRatePolicy: PolicySection[] = [
  {
    heading: 'How we set your interest rate',
    content: (
      <>
        <p>
          We start with the cost of funding for the period of the loan. We allow for operating and
          servicing costs, an appropriate margin and a risk premium. We account for expenses
          recovered through separate fees to avoid charging twice. We review the result against
          product limits, market conditions and affordability.
        </p>
        <PolicyTable
          caption="Factors affecting your interest rate"
          headers={['Risk factor', 'How it can affect the offer']}
          rows={[
            [
              'Repayment capacity',
              'Stable verified income or business cash flow and lower existing commitments may reduce the risk premium.',
            ],
            [
              'Credit history',
              'A consistent payment record may support a lower premium. We consider missed payments in context and assess applicants with limited credit history individually.',
            ],
            [
              'Security and asset',
              'A higher borrower contribution or readily saleable security can reduce the expected loss. Age, condition, use and resale value matter for vehicles and equipment.',
            ],
            [
              'Term and structure',
              'A longer exposure, greater uncertainty of repayment or lack of security may increase the premium. A higher rate cannot substitute for adequate repayment capacity.',
            ],
          ]}
        />
        <p>
          We apply the same criteria to comparable cases. We explain the rate, risk grading and
          reasons for different pricing in the application form and sanction letter. A service
          provider cannot change your rate. A credit score alone does not determine your price.
        </p>
      </>
    ),
  },
  {
    heading: 'How interest accrues',
    paragraphs: [
      'We charge interest on funds actually disbursed for the period they remain outstanding. Interest starts on disbursement. For a cheque, the handover date matters. We account for part-payments, staged disbursements and advance instalments, and provide updated schedules when these change your payments.',
      'We state the annual rate, calculation basis, dates and frequency in your agreement. For daily simple interest, we multiply outstanding principal by the annual rate expressed as a decimal and by days outstanding, then divide by the stated days in the year. We round transactions to the nearest rupee, with 50 paise rounded up.',
    ],
  },
  {
    heading: 'Total cost of credit',
    paragraphs: [
      'The interest rate is the annual price of borrowing principal. The Annual Percentage Rate (APR) also reflects fees and other required costs. A fixed fee on a short loan can make the APR much higher than the quoted interest rate. Compare the net amount received, APR, total repayment and due dates.',
      'For covered loans, the Key Facts Statement (KFS) shows the APR calculation and repayment schedule. We separately disclose actual third-party costs collected by us, include them in APR as required and provide receipts. We do not impose an omitted charge without your explicit consent and only where permitted. Contingent costs, such as late payment charges, are disclosed separately.',
    ],
  },
  {
    heading: 'Fixed and floating rates',
    paragraphs: [
      'A fixed rate applies for the agreed period. A floating rate follows the stated benchmark and spread at disclosed reset intervals. We explain the possible effect on instalments and tenure before sanction. We notify you of changes prospectively and immediately communicate any increase in instalments or tenure following a reset.',
      'On an eligible floating-rate instalment personal loan, you can increase the instalment, extend the term, combine these choices or prepay in part or full. We explain any available fixed-rate switch and its cost. An extension must cover accruing interest. Quarterly statements show principal and interest paid, the instalment, remaining instalments and annualised rate or APR.',
    ],
  },
  {
    heading: 'Early repayment',
    content: (
      <>
        <p>
          We charge no prepayment fee on floating-rate non-business loans to individuals sanctioned
          or renewed from 1 January 2026, even with co-borrowers. The protection also applies to
          earlier eligible floating-rate non-business term loans. For qualifying new loans, it
          covers full and partial prepayment regardless of funding source, without a minimum
          lock-in.
        </p>
        <p>
          For floating-rate business loans to individuals and micro and small enterprises sanctioned
          or renewed from 1 January 2026, the prohibition applies to an Upper Layer NBFC and to a
          Middle Layer NBFC for limits up to ₹50 lakh. For dual-rate loans, the rate type at
          prepayment determines protection. We charge nothing when we initiate prepayment of a loan
          sanctioned or renewed from that date.
        </p>
        <p>
          Where RBI co-lending rules apply, your interest rate is the average of the lenders’ rates
          weighted by their shares of funding. We identify your main service contact, communicate
          changes to the blended rate and include additional applicable charges in the APR.
        </p>
        <p>
          Other permitted term-loan charges apply only to the amount prepaid. We disclose them in
          the sanction letter, agreement and KFS where required. We never reinstate an earlier
          waiver retrospectively. During the digital cooling-off period, the exit provisions below
          apply.
        </p>
        <h3 id="interest-rates" className="scroll-mt-20 pt-4 text-xl font-bold text-navy">
          Interest rates and service charges
        </h3>
        <p>
          Annual interest rates exclude fees. Your individual KFS shows the APR and total repayment.
        </p>
        <PolicyTable
          caption="Annual interest rates and fees by facility"
          headers={['Facility', 'Annual rate and type', 'Processing fee', 'Full prepayment charge']}
          rows={[
            [
              'New two-wheeler finance',
              '9% to 13%, fixed',
              '1% to 3%',
              '3% of outstanding principal',
            ],
            [
              'Used two-wheeler finance',
              '13% to 17%, fixed',
              '2% to 4%',
              '3% of outstanding principal',
            ],
            [
              'Used commercial vehicle finance',
              '11% to 16%, fixed',
              '2% to 4%',
              '3% of outstanding principal',
            ],
          ]}
        />
        <p>
          Where section 5 prohibits a charge, the amount is zero. For a partial prepayment of a term
          loan, any permitted charge applies only to the amount prepaid. For a lease, the rental
          schedule specifies the payment structure and any end-of-term obligations.
        </p>
      </>
    ),
  },
  {
    heading: 'Other charges and the right to exit',
    content: (
      <>
        <h3 id="loan-charges" className="scroll-mt-20 text-xl font-bold text-navy">
          Loan charges schedule
        </h3>
        <p>
          This schedule applies to used vehicles (USED), three-wheelers (3WHEELER), personal loans
          (PL), two-wheelers (TW) and CV/CE.
        </p>
        <PolicyTable
          caption="Loan charges across all five product categories"
          headers={['Service or event', 'Charge and conditions']}
          rows={[
            ['Cheque bounce', '₹450'],
            ['Failed mandate or returned payment', '₹450 plus GST per event'],
            ['Overdue EMI', '3% per month on the overdue EMI amount'],
            ['Swapping', '₹500'],
            ['Statement of account (SOA)', '₹100'],
            [
              'Foreclosure',
              'Allowed after six months from disbursement, as per the agreement, subject to the protections in section 5 and the digital cooling-off period.',
            ],
            ['Duplicate interest certificate', '₹100'],
            ['Document retrieval', '₹500'],
            [
              'Loan cancellation',
              'Interest from the date of disbursement to the date of cancellation plus ₹500, subject to the digital cooling-off provisions below.',
            ],
            ['Duplicate no-objection certificate (NOC)', '₹500'],
          ]}
        />
        <p>Taxes apply as per government rules.</p>
        <h3 className="pt-4 text-xl font-bold text-navy">My EMI pricing and cooling-off period</h3>
        <p>
          Before you accept a My EMI loan, check your Key Facts Statement (KFS) for the interest
          rate, fees, annual percentage rate (APR), total repayment amount and due date.
        </p>
        <p>
          Your KFS shows the cooling-off period, which is at least one day. During the cooling-off
          period, repay the principal plus the proportionate APR cost for the time used, without
          penalty. We retain a reasonable one-time processing fee only if disclosed upfront in the
          KFS. We do not recover the same fee twice.
        </p>
      </>
    ),
  },
  {
    heading: 'Penal charges and review',
    paragraphs: [
      'We disclose each material breach and the amount in the agreement and KFS. We repeat it in reminders and explain each levy. A payment default attracts a reasonable charge only on the amount in default. We never add penal interest, charge interest on penalties or impose a fresh penalty on an unpaid penalty.',
      'Comparable breaches attract consistent charges. For personal non-business loans these cannot exceed those for similar breaches by non-individuals. We update published rates when they change. The Board reviews pricing, exceptions and charges at least annually.',
    ],
  },
];
