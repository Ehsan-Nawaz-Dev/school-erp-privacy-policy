export const metadata = {
  title: 'Privacy Policy – School ERP by Good Luck Technologies',
};

const UPDATED = '24 December 2026';

export default function PrivacyPolicy() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

  return (
    <article className="doc">
      <h1>Privacy Policy</h1>
      <p className="muted">Last updated: {UPDATED}</p>

      <p>
        This policy explains how <strong>School ERP</strong> (the Android app <code>com.goodlucktech.school_erp</code> and
        the website at <a href="https://school.goodlucktech.com">school.goodlucktech.com</a>), made by{' '}
        <strong>Good Luck Technologies</strong> (&quot;we&quot;, &quot;us&quot;), handles information.
      </p>

      <h2>1. Who this applies to</h2>
      <p>
        School ERP is school management software. Schools, colleges and academies (&quot;the school&quot;) use it to
        manage students, staff, attendance, fees, exams and communication with parents. The app is for people the school
        has given an account to: administrators, office staff, teachers, parents and students. There is no public sign-up.
      </p>
      <p>
        The school decides what information is entered and who can see it, and is responsible for that information. We
        provide and run the software on the school&apos;s behalf and only use the information to provide the service.
      </p>

      <h2>2. Information we handle</h2>
      <h3>Account information</h3>
      <ul>
        <li>School code, name, email address and role of each user account created by the school.</li>
        <li>Passwords are stored only in hashed (one-way encrypted) form. We cannot read them.</li>
        <li>After you sign in, the app keeps a sign-in token in the phone&apos;s secure storage so you stay signed in.</li>
      </ul>
      <h3>School records entered by the school</h3>
      <ul>
        <li>Student details: name, admission number, class, date of birth, photo, guardian names and phone numbers.</li>
        <li>Attendance: QR ID card scans, fingerprint machine check-ins and attendance marked by staff.</li>
        <li>Fees: vouchers, payments, discounts, fines and receipts.</li>
        <li>Academic records: exams, marks, results, homework and behaviour notes.</li>
        <li>Staff records: employment details, attendance, leave and payroll.</li>
        <li>Messages and notices between the school, teachers and parents.</li>
      </ul>

      <h2>3. Phone permissions</h2>
      <ul>
        <li>
          <strong>Camera</strong>: to scan student and staff QR ID cards for attendance, and to take a photo when you
          choose to attach one. The camera is used only while you are on those screens.
        </li>
        <li>
          <strong>Photos and files</strong>: only the photo or file you pick yourself, for example a student photo or a
          homework attachment.
        </li>
        <li>
          <strong>Internet</strong>: to connect to the school&apos;s School ERP account.
        </li>
      </ul>
      <p>The app does not access your contacts, location, microphone or call logs.</p>

      <h2>4. How the information is used</h2>
      <ul>
        <li>To run the school&apos;s day-to-day work: attendance, fee vouchers and receipts, results, timetables and notices.</li>
        <li>
          To send messages the school has switched on, such as absence alerts, fee reminders and arrival notifications, to
          parents and staff by SMS, WhatsApp, email or in-app notice.
        </li>
        <li>To keep the service secure, prevent misuse and fix problems.</li>
      </ul>
      <p>
        We do <strong>not</strong> sell information, show advertising, or use advertising or analytics tracking in the
        app.
      </p>

      <h2>5. Sharing</h2>
      <p>Information is shared only as needed to provide the service:</p>
      <ul>
        <li>Within the school, according to each user&apos;s role (for example, parents see only their own children).</li>
        <li>With the messaging services the school uses to send SMS, WhatsApp and email messages.</li>
        <li>
          With payment providers (such as JazzCash, Easypaisa or the school&apos;s bank) when a parent pays fees online.
          Card and wallet details are entered with the payment provider. We do not store them.
        </li>
        <li>With our hosting provider, which stores the data on secure servers.</li>
        <li>When required by law.</li>
      </ul>

      <h2>6. Security</h2>
      <ul>
        <li>All connections between the app, the website and our servers are encrypted (HTTPS).</li>
        <li>Each school&apos;s data is kept in its own separate database.</li>
        <li>Passwords are hashed and stored service credentials are encrypted.</li>
        <li>Access is limited by role, and important changes are recorded in an audit log.</li>
      </ul>

      <h2>7. How long information is kept</h2>
      <p>
        Information is kept while the school uses School ERP, because schools need student records over many years. When a
        school stops using the service, its data is deleted on request or after the agreed period, except where the law
        requires it to be kept.
      </p>

      <h2>8. Children</h2>
      <p>
        Student records, including those of children, are entered and managed by the school as part of its normal work.
        Student and parent accounts are created by the school. We do not knowingly collect information from children
        directly for any other purpose.
      </p>

      <h2>9. Your choices and rights</h2>
      <ul>
        <li>To see, correct or delete your information, contact your school&apos;s administration. They manage your records.</li>
        <li>
          To delete your app account, see <a href={`${base}/account-deletion/`}>Account Deletion</a>.
        </li>
        <li>You can sign out of the app at any time. This removes the sign-in token from your phone.</li>
      </ul>

      <h2>10. Changes to this policy</h2>
      <p>
        We may update this policy as the software changes. The date at the top shows when it was last updated.
      </p>

      <h2>11. Contact us</h2>
      <p>
        <strong>Good Luck Technologies</strong>
        <br />
        Phone / WhatsApp: <a href="tel:+923048799087">0304 8799087</a>
        <br />
        Website: <a href="https://school.goodlucktech.com">school.goodlucktech.com</a>
      </p>
    </article>
  );
}
