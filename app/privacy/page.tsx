 export default function PrivacyPolicy() {
  return (
    <main style={styles.container}>
      <p style={styles.brand}>ServiceVault</p>
      <h1 style={styles.title}>Privacy Policy</h1>
      <p style={styles.date}>Last updated: July 2026</p>

      <p style={styles.intro}>
        ServiceVault ("we", "our", or "us") is committed to protecting your
        privacy. This policy explains what data we collect, how we use it, and
        your rights.
      </p>

      <h2 style={styles.heading}>1. What we collect</h2>
      <p style={styles.text}>We collect the following information when you use ServiceVault:</p>
      <ul style={styles.list}>
        <li style={styles.listItem}><strong>Account information</strong> — your email address and encrypted password</li>
        <li style={styles.listItem}><strong>Vehicle information</strong> — make, model, year, registration, and MOT expiry date</li>
        <li style={styles.listItem}><strong>Service records</strong> — service type, date, mileage, cost, garage name, notes</li>
        <li style={styles.listItem}><strong>Receipt photos</strong> — images you upload or photograph within the app</li>
        <li style={styles.listItem}><strong>Usage data</strong> — basic app usage analytics to improve performance</li>
      </ul>

      <h2 style={styles.heading}>2. How we use your data</h2>
      <ul style={styles.list}>
        <li style={styles.listItem}>To provide and maintain the ServiceVault service</li>
        <li style={styles.listItem}>To store and display your vehicle service history</li>
        <li style={styles.listItem}>To generate shareable links and QR codes when you choose to share</li>
        <li style={styles.listItem}>To send service reminders (when enabled)</li>
        <li style={styles.listItem}>To process subscription payments via RevenueCat</li>
      </ul>

      <h2 style={styles.heading}>3. Data sharing</h2>
      <p style={styles.text}>
        We do not sell your personal data. We share data only with:
      </p>
      <ul style={styles.list}>
        <li style={styles.listItem}><strong>Supabase</strong> — our database and authentication provider</li>
        <li style={styles.listItem}><strong>RevenueCat</strong> — our subscription management provider</li>
        <li style={styles.listItem}><strong>Third parties you choose to share with</strong> — when you generate a share link, vehicle history becomes publicly viewable by anyone with that link</li>
      </ul>

      <h2 style={styles.heading}>4. Data retention</h2>
      <p style={styles.text}>
        We retain your data for as long as your account is active. You can
        delete your account and all associated data at any time by contacting us
        at the email below.
      </p>

      <h2 style={styles.heading}>5. Security</h2>
      <p style={styles.text}>
        Your data is stored securely using Supabase's infrastructure with
        row-level security ensuring only you can access your own data. All data
        is transmitted over HTTPS.
      </p>

      <h2 style={styles.heading}>6. Your rights</h2>
      <p style={styles.text}>Under UK GDPR you have the right to:</p>
      <ul style={styles.list}>
        <li style={styles.listItem}>Access the personal data we hold about you</li>
        <li style={styles.listItem}>Request correction of inaccurate data</li>
        <li style={styles.listItem}>Request deletion of your data</li>
        <li style={styles.listItem}>Object to processing of your data</li>
      </ul>

      <h2 style={styles.heading}>7. Children's privacy</h2>
      <p style={styles.text}>
        ServiceVault is not directed at children under 13. We do not knowingly
        collect data from children under 13.
      </p>

      <h2 style={styles.heading}>8. Contact us</h2>
      <p style={styles.text}>
        For any privacy questions or to exercise your rights, contact us at:
        <br />
        <strong>privacy@servicevault.app</strong>
      </p>

      <p style={styles.footer}>
        © 2026 ServiceVault. All rights reserved.
      </p>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: 680,
    margin: "0 auto",
    padding: "40px 24px 80px",
    fontFamily: "system-ui, sans-serif",
    color: "#111",
    lineHeight: 1.7,
  },
  brand: {
    fontSize: 13,
    fontWeight: 600,
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 700,
    margin: "0 0 8px",
  },
  date: {
    fontSize: 13,
    color: "#999",
    marginBottom: 32,
  },
  intro: {
    fontSize: 15,
    marginBottom: 32,
    color: "#444",
  },
  heading: {
    fontSize: 18,
    fontWeight: 600,
    marginTop: 32,
    marginBottom: 12,
  },
  text: {
    fontSize: 14,
    color: "#444",
    marginBottom: 12,
  },
  list: {
    paddingLeft: 20,
    marginBottom: 12,
  },
  listItem: {
    fontSize: 14,
    color: "#444",
    marginBottom: 6,
  },
  footer: {
    fontSize: 12,
    color: "#bbb",
    marginTop: 60,
    paddingTop: 20,
    borderTop: "1px solid #eee",
  },
};
