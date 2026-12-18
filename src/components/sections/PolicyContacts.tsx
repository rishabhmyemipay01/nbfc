import { Fragment } from 'react';
import { company } from '@/config/company';
import { PolicyTable } from './PolicyTable';

export function CustomerCare() {
  const { email, phoneNumbers } = company.contact;
  return (
    <>
      {email && <a href={`mailto:${email}`}>{email}</a>}
      {phoneNumbers.map((phone, index) => (
        <Fragment key={phone}>
          {email || index > 0 ? ' or ' : ''}
          <a className="whitespace-nowrap" href={`tel:${phone.replace(/[^+\d]/g, '')}`}>
            {phone}
          </a>
        </Fragment>
      ))}
    </>
  );
}

export function MyEmiEmail() {
  return <a href="mailto:support@myemipay.com">support@myemipay.com</a>;
}

export function GrievanceOfficers() {
  return (
    <PolicyTable
      caption="Grievance officers for Sukhchain and My EMI"
      headers={['Responsible officer', 'Direct contact']}
      rows={[
        [
          'Sukhchain nodal grievance officer',
          <>
            Shashi Raj Singh, Assistant General Manager
            <br />
            <a href="mailto:shashirajsingh@sukhchain.in">shashirajsingh@sukhchain.in</a>
            <br />
            10 am–6 pm IST
            <br />
            Write to the registered office above.
          </>,
        ],
        [
          'My EMI grievance officer (Insur Lender Dynamics LLP)',
          <>
            Shameer, <a href="tel:+919071779779">+91 90717 79779</a>, 10 am–6 pm IST
            <br />
            <MyEmiEmail />
            <br />
            1st Floor, Urban Vault 19, 18th Cross Rd, Sector 6, HSR Layout, Bengaluru, Karnataka
            560102.
          </>,
        ],
      ]}
    />
  );
}

export function RbiComplaintChannels() {
  return (
    <>
      <PolicyTable
        caption="How to file a complaint with the RBI Ombudsman"
        headers={['Channel', 'How to reach the RBI']}
        rows={[
          ['Online', <a href="https://cms.rbi.org.in/">RBI Complaints Portal (CMS)</a>],
          ['Email', <a href="mailto:crpc@rbi.org.in">crpc@rbi.org.in</a>],
          [
            'Post',
            'Send a signed complaint to the Centralised Receipt and Processing Centre, 4th Floor, Reserve Bank of India, Central Vista, Sector 17, Chandigarh 160017.',
          ],
          [
            'Toll-free helpline',
            <>
              <a href="tel:14448">14448</a> for guidance and complaint tracking.
            </>,
          ],
        ]}
      />
      <p>
        Read the{' '}
        <a href="https://rbidocs.rbi.org.in/rdocs/content/pdfs/SCHEME16012026_A.pdf">
          Reserve Bank – Integrated Ombudsman Scheme, 2026 (PDF)
        </a>{' '}
        and the RBI’s{' '}
        <a href="https://rbi.org.in/Scripts/FAQDisplay.aspx?Id=153">
          eligibility and filing guidance
        </a>
        .
      </p>
    </>
  );
}
