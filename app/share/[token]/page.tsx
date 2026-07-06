import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_KEY!
);

type ServiceRecord = {
  id: string;
  service_type: string;
  garage_name: string;
  cost: number;
  service_date: string;
  notes: string;
  mileage: number | null;
  receipt_url: string | null;
};

type Vehicle = {
  id: string;
  make: string;
  model: string;
  year: string;
  registration: string;
};

export default async function SharePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const { data: vehicle } = await supabase
    .from("vehicles")
    .select("*")
    .eq("share_token", token)
    .single<Vehicle>();

  if (!vehicle) {
    return (
      <main style={styles.container}>
        <p style={styles.notFound}>This link is invalid or has expired.</p>
      </main>
    );
  }

  const { data: records } = await supabase
    .from("service_records")
    .select("*")
    .eq("vehicle_id", vehicle.id)
    .order("service_date", { ascending: false })
    .returns<ServiceRecord[]>();

  const totalCost = records?.reduce((sum, r) => sum + (r.cost ?? 0), 0) ?? 0;
  const recordCount = records?.length ?? 0;
  const latestMileage = records
    ?.filter((r) => r.mileage)
    .sort((a, b) => (b.mileage ?? 0) - (a.mileage ?? 0))[0]?.mileage;

  function formatUK(dateStr: string) {
    return dateStr.split("-").reverse().join("/");
  }

  return (
    <main style={styles.container}>
      <div style={styles.header}>
        <p style={styles.brand}>ServiceVault</p>
        <h1 style={styles.title}>
          {vehicle.year} {vehicle.make} {vehicle.model}
        </h1>
        {vehicle.registration && (
          <p style={styles.reg}>{vehicle.registration}</p>
        )}
        <p style={styles.verified}>✓ Verified service history</p>
      </div>

      <div style={styles.statsRow}>
        <div style={styles.statCard}>
          <p style={styles.statValue}>{recordCount}</p>
          <p style={styles.statLabel}>Records</p>
        </div>
        <div style={styles.statCard}>
          <p style={styles.statValue}>£{totalCost.toFixed(0)}</p>
          <p style={styles.statLabel}>Total spent</p>
        </div>
        {latestMileage && (
          <div style={styles.statCard}>
            <p style={styles.statValue}>
              {latestMileage.toLocaleString()}
            </p>
            <p style={styles.statLabel}>Last mileage</p>
          </div>
        )}
      </div>

      {!records || records.length === 0 ? (
        <p style={styles.empty}>No service records yet.</p>
      ) : (
        <div style={styles.list}>
          {records.map((record) => (
            <div key={record.id} style={styles.card}>
              {record.receipt_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={record.receipt_url}
                  alt="Receipt"
                  style={styles.image}
                />
              )}
              <div style={styles.cardBody}>
                <div style={styles.cardRow}>
                  <span style={styles.cardTitle}>{record.service_type}</span>
                  {record.cost && (
                    <span style={styles.cardCost}>£{record.cost}</span>
                  )}
                </div>
                <p style={styles.cardSub}>
                  {record.garage_name ? `${record.garage_name} · ` : ""}
                  {formatUK(record.service_date)}
                  {record.mileage
                    ? ` · ${record.mileage.toLocaleString()} mi`
                    : ""}
                </p>
                {record.notes && (
                  <p style={styles.cardNotes}>{record.notes}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <p style={styles.footer}>
        Shared via ServiceVault · servicevault-web.vercel.app
      </p>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: 600,
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily: "system-ui, sans-serif",
    backgroundColor: "#fff",
  },
  header: {
    marginBottom: 24,
    paddingBottom: 24,
    borderBottom: "1px solid #eee",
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
    fontSize: 26,
    fontWeight: 700,
    margin: 0,
    color: "#111",
  },
  reg: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  verified: {
    fontSize: 13,
    color: "#0a8a3f",
    fontWeight: 600,
    marginTop: 12,
  },
  statsRow: {
    display: "flex",
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    border: "1px solid #eee",
    borderRadius: 10,
    padding: "12px 16px",
    textAlign: "center",
  } as React.CSSProperties,
  statValue: {
    fontSize: 20,
    fontWeight: 700,
    color: "#111",
    margin: 0,
  },
  statLabel: {
    fontSize: 11,
    color: "#999",
    marginTop: 4,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  } as React.CSSProperties,
  empty: {
    color: "#666",
  },
  notFound: {
    color: "#cc3333",
    textAlign: "center",
    marginTop: 60,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  card: {
    border: "1px solid #eee",
    borderRadius: 10,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    maxHeight: 300,
    objectFit: "cover",
    display: "block",
  },
  cardBody: {
    padding: 16,
  },
  cardRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: "#111",
  },
  cardCost: {
    fontSize: 15,
    fontWeight: 600,
    color: "#111",
  },
  cardSub: {
    fontSize: 13,
    color: "#666",
    marginTop: 4,
  },
  cardNotes: {
    fontSize: 13,
    color: "#888",
    marginTop: 8,
    fontStyle: "italic",
  },
  footer: {
    fontSize: 11,
    color: "#bbb",
    textAlign: "center",
    marginTop: 40,
    paddingTop: 16,
    borderTop: "1px solid #eee",
  },
};