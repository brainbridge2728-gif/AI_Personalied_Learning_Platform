export default function Setup({
  setScreen,
  minutes,
  setMinutes,
}: {
  setScreen: (s: any) => void;
  minutes: number;
  setMinutes: (m: number) => void;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F2F4F8",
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
        }}
      >
        {/* TITLE */}
        <h2
          style={{
            textAlign: "center",
            fontSize: 24,
            fontWeight: 600,
            marginBottom: 8,
          }}
        >
          Study Session
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#64748B",
            marginBottom: 28,
          }}
        >
          Define what you're about to study
        </p>

        {/* SUBJECT */}
        <label style={{ fontWeight: 500 }}>Subject</label>
        <select
          style={{
            width: "100%",
            height: 48,
            borderRadius: 10,
            border: "1px solid #CBD5E1",
            padding: "0 12px",
            marginTop: 8,
            marginBottom: 20,
          }}
        >
          <option>Select subject</option>
          <option>Maths</option>
          <option>Physics</option>
          <option>Chemistry</option>
          <option>Computer</option>
        </select>

        {/* GOAL */}
        <label style={{ fontWeight: 500 }}>Study Goal</label>
        <input
          type="text"
          placeholder="E.g., Understand Integration by Parts"
          style={{
            width: "100%",
            height: 48,
            borderRadius: 10,
            border: "1px solid #CBD5E1",
            padding: "0 12px",
            marginTop: 8,
            marginBottom: 20,
          }}
        />

        {/* DURATION */}
        <label style={{ fontWeight: 500 }}>
          Planned Duration (minutes)
        </label>
        <input
          type="number"
          value={minutes}
          onChange={(e) => setMinutes(Number(e.target.value))}
          style={{
            width: "100%",
            height: 48,
            borderRadius: 10,
            border: "1px solid #CBD5E1",
            padding: "0 12px",
            marginTop: 8,
          }}
        />

        <p
          style={{
            textAlign: "center",
            fontSize: 13,
            color: "#94A3B8",
            marginTop: 10,
            marginBottom: 20,
          }}
        >
          Recommended: minimum 25 minutes
        </p>

        {/* BUTTON */}
        <button
          onClick={() => setScreen("session")}
          style={{
            width: "100%",
            height: 52,
            background: "linear-gradient(135deg,#4F8DF7,#3B6FEA)",
            color: "#FFFFFF",
            borderRadius: 12,
            border: "none",
            fontSize: 16,
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
          }}
        >
          Start Study Session
        </button>

        {/* BACK */}
        <p
          onClick={() => setScreen("dashboard")}
          style={{
            textAlign: "center",
            marginTop: 18,
            color: "#3B82F6",
            cursor: "pointer",
          }}
        >
          Back to Dashboard
        </p>
      </div>
    </div>
  );
}