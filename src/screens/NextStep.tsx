export default function NextStep({
  setScreen,
}: {
  setScreen: (s: any) => void;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F5F7FA",
        display: "flex",
        justifyContent: "center",
        paddingTop: 60,
      }}
    >
      <div
        style={{
          width: 600,
          background: "#FFFFFF",
          borderRadius: 16,
          padding: 32,
          boxShadow: "0 10px 28px rgba(0,0,0,0.12)",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 20 }}>
          What next?
        </h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <button
            onClick={() => setScreen("reflection")}
            style={{
              height: 48,
              background: "#EAFBF2",
              borderRadius: 12,
              border: "none",
              cursor: "pointer",
            }}
          >
            Concept Reflection
          </button>

          <button
            onClick={() => setScreen("gaps")}
            style={{
              height: 48,
              background: "#FFF4E5",
              borderRadius: 12,
              border: "none",
              cursor: "pointer",
            }}
          >
            Identify Learning Gaps
          </button>

          <button
            onClick={() => setScreen("support")}
            style={{
              height: 48,
              background: "#F1ECFF",
              borderRadius: 12,
              border: "none",
              cursor: "pointer",
            }}
          >
            Get AI Support
          </button>

          <button
            onClick={() => setScreen("dashboard")}
            style={{
              height: 48,
              background: "#FFFFFF",
              border: "1px solid #CBD5E1",
              borderRadius: 12,
              cursor: "pointer",
            }}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}