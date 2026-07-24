export default function Summary({
  plannedMinutes,
  actualMinutes,
  pauses,
  onContinue,
  onEnd,
}: {
  plannedMinutes: number;
  actualMinutes: number;
  pauses: number;
  onContinue: () => void;
  onEnd: () => void;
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
          Session Summary
        </h2>

        {/* STATS */}
        <div style={{ marginBottom: 24 }}>
          <p>Planned Time: {plannedMinutes} min</p>
          <p>Actual Time: {actualMinutes} min</p>
          <p>Pauses: {pauses}</p>
        </div>

        {/* BUTTONS */}
        <button
          onClick={onContinue}
          style={{
            width: "100%",
            height: 48,
            background: "#2563EB",
            color: "#FFFFFF",
            borderRadius: 12,
            border: "none",
            fontWeight: 600,
            marginBottom: 12,
            cursor: "pointer",
          }}
        >
          Continue
        </button>

        <button
          onClick={onEnd}
          style={{
            width: "100%",
            height: 48,
            background: "#FFFFFF",
            border: "1px solid #CBD5E1",
            borderRadius: 12,
            cursor: "pointer",
          }}
        >
          End Session
        </button>
      </div>
    </div>
  );
}