export default function TermsOfService() {
  return (
    <main style={styles.container}>
      <p style={styles.brand}>ServiceVault</p>
      <h1 style={styles.title}>Terms of Service</h1>
      <p style={styles.date}>Last updated: July 2026</p>

      <p style={styles.intro}>
        By using ServiceVault, you agree to these Terms of Service. Please read
        them carefully.
      </p>

      <h2 style={styles.heading}>1. Acceptance of terms</h2>
      <p style={styles.text}>
        By creating an account or using the ServiceVault app, you agree to be
        bound by these terms. If you do not agree, please do not use the app.
      </p>

      <h2 style={styles.heading}>2. Description of service</h2>
      <p style={styles.text}>
        ServiceVault is a mobile application that allows users to store, manage,
        and share vehicle service history records, including receipts and photos.
      </p>

      <h2 style={styles.heading}>3. User accounts</h2>
      <ul style={styles.list}>
        <li style={styles.listItem}>You must provide accurate information when creating an account</li>
        <li style={styles.listItem}>You are responsible for maintaining the security of your account</li>
        <li style={styles.listItem}>You must be at least 18 years old to use ServiceVault</li>
        <li style={styles.listItem}>One account per person — you may not share accounts</li>
      </ul>

      <h2 style={styles.heading}>4. Acceptable use</h2>
      <p style={styles.text}>You agree not to:</p>
      <ul style={styles.list}>
        <li style={styles.listItem}>Upload false or misleading service records</li>
        <li style={styles.listItem}>Use ServiceVault for any illegal purpose</li>
        <li style={styles.listItem}>Attempt to access other users' data</li>
        <li style={styles.listItem}>Reverse engineer or copy the app</li>
      </ul>

      <h2 style={styles.heading}>5. Subscriptions and payments</h2>
      <ul style={styles.list}>
        <li style={styles.listItem}>ServiceVault offers a free tier and a paid Premium subscription</li>
        <li style={styles.listItem}>Premium subscriptions are billed monthly or annually as selected</li>
        <li style={styles.listItem}>Subscriptions auto-renew unless cancelled at least 24 hours before renewal</li>
        <li style={styles.listItem}>Payments are processed by Apple App Store or Google Play Store</li>
        <li style={styles.listItem}>Refunds are subject to Apple and Google's refund policies</li>
      </ul>

      <h2 style={styles.heading}>6. Shared vehicle history</h2>
      <p style={styles.text}>
        When you generate a share link for a vehicle, that vehicle's service
        history becomes publicly accessible to anyone with the link. You are
        responsible for deciding what to share and with whom.
      </p>

      <h2 style={styles.heading}>7. Data accuracy</h2>
      <p style={styles.text}>
        ServiceVault stores the records you enter. We do not independently verify
        the accuracy of service records. The "Verified" label indicates that
        records were entered by a registered ServiceVault user, not that we have
        independently verified their accuracy.
      </p>

      <h2 style={styles.heading}>8. Limitation of liability</h2>
      <p style={styles.text}>
        ServiceVault is provided "as is". We are not liable for any loss or
        damage arising from your use of the app, including reliance on service
        records when buying or selling a vehicle.
      </p>

      <h2 style={styles.heading}>9. Termination</h2>
      <p style={styles.text}>
        We reserve the right to suspend or terminate accounts that violate these
        terms. You may delete your account at any time by contacting us.
      </p>

      <h2 style={styles.heading}>10. Changes to terms</h2>
      <p style={styles.text}>
        We may update these terms from time to time. Continued use of
        ServiceVault after changes constitutes acceptance of the new terms.
      </p>

      <h2 style={styles.heading}>11. Governing law</h2>
      <p style={styles.text}>
        These terms are governed by the laws of England and Wales.
      </p>

      <h2 style={styles.heading}>12. Contact</h2>
      <p style={styles.text}>
        For any questions about these terms, contact us at:
        <br />
        <strong>legal@servicevault.app</strong>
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