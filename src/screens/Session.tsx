import { useState, useEffect } from "react";

export default function Session(props: any) {
  return <ActiveSession {...props} />;
}

/* ================= ACTIVE SESSION ================= */

function ActiveSession({
  minutes,
  onEnd,
  onUpdateMinutes,
  onViewPeers,
  onUseAI,
}: {
  minutes: number;
  onEnd: () => void;
  onUpdateMinutes: (m: number) => void;
  onViewPeers: () => void;
  onUseAI: () => void;
}) {
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    if (secondsLeft <= 0) {
      onEnd();
      return;
    }

    const timer = setTimeout(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [secondsLeft, paused, onEnd]);

  const mm = Math.floor(secondsLeft / 60);
  const ss = secondsLeft % 60;

  const addMinutes = (m: number) => {
    setSecondsLeft((s) => s + m * 60);
    onUpdateMinutes(minutes + m);
  };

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
          width: 560,
          background: "#FFFFFF",
          borderRadius: 16,
          padding: 32,
          boxShadow: "0 10px 28px rgba(0,0,0,0.12)",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 24 }}>
          Study Session in Progress
        </h2>

        {/* TIMER */}
        <div
          style={{
            width: 180,
            height: 180,
            borderRadius: "50%",
            border: "10px solid #E5E7EB",
            margin: "0 auto 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36,
            fontWeight: 600,
            color: "#1F2937",
          }}
        >
          {mm}:{ss.toString().padStart(2, "0")}
        </div>

        {/* CONTROLS */}
        <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
          <button
            onClick={() => setPaused(!paused)}
            style={{
              width: 180,
              height: 44,
              background: "#2563EB",
              color: "#FFFFFF",
              border: "none",
              borderRadius: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {paused ? "Resume" : "Pause"}
          </button>

          <button
            onClick={onEnd}
            style={{
              width: 180,
              height: 44,
              background: "#FFFFFF",
              border: "1px solid #CBD5E1",
              color: "#475569",
              borderRadius: 12,
              cursor: "pointer",
            }}
          >
            End Session
          </button>
        </div>

        {/* SUPPORT CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            marginTop: 28,
          }}
        >
          <div
            onClick={onViewPeers}
            style={{
              background: "#EAFBF2",
              borderRadius: 12,
              padding: 16,
              cursor: "pointer",
            }}
          >
            <strong>Peer Study Activity</strong>
            <div style={{ fontSize: 13, marginTop: 6 }}>
              View live activity →
            </div>
          </div>

          <div
            onClick={onUseAI}
            style={{
              background: "#F1ECFF",
              borderRadius: 12,
              padding: 16,
              cursor: "pointer",
            }}
          >
            <strong>AI Tools</strong>
            <div style={{ fontSize: 13, marginTop: 6 }}>
              Open AI tools →
            </div>
          </div>
        </div>

        {/* TIME EXTENSION */}
        <div
          style={{
            marginTop: 24,
            display: "flex",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <button onClick={() => addMinutes(1)}>+1 min</button>
          <button onClick={() => addMinutes(5)}>+5 min</button>
          <button onClick={() => addMinutes(10)}>+10 min</button>
        </div>
      </div>
    </div>
  );
}