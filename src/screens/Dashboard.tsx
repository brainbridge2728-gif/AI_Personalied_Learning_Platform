export default function Dashboard({
  setScreen,
}: {
  setScreen: (s: any) => void;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#EEEEEE",
        display: "flex",
        justifyContent: "center",
        paddingTop: 80,
      }}
    >
      <div
        style={{
          width: 1200,
          height: 640,
          background: "#FFFFFF",
          borderRadius: 14,
          boxShadow: "0 6px 20px rgba(0,0,0,0.10)",
          padding: 48,
          position: "relative",
        }}
      >
        {/* AI CHAT BUTTON */}
        <div
          onClick={() => setScreen("chatbot")}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 18px",
            borderRadius: 999,
            background: "linear-gradient(135deg,#4F8DF7,#3B6FEA)",
            color: "#FFFFFF",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          🤖 AI ChatBot
        </div>

        {/* START SESSION */}
        <div
          style={{
            width: 900,
            height: 240,
            background: "#EAF2FF",
            borderRadius: 16,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 24 }}>
            Start Study Session
          </h2>

          <button
            onClick={() => setScreen("setup")}
            style={{
              width: 140,
              height: 140,
              borderRadius: "50%",
              background: "#2563EB",
              color: "#FFFFFF",
              border: "none",
              fontSize: 18,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Start
            <br />
            Session
          </button>
        </div>

        {/* QUICK CARDS */}
        <div
          style={{
            marginTop: 48,
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
            justifyItems: "center",
          }}
        >
          {[
            {
              label: "Concept Reflection",
              bg: "#EAFBF2",
              target: "reflection",
            },
            {
              label: "Progress Snapshot",
              bg: "#FFF4E5",
              target: "insights",
            },
            {
              label: "AI Tools",
              bg: "#F1ECFF",
              target: "ai-search",
            },
            {
              label: "Mini Test",
              bg: "#FFFDE6",
              target: "mini-test",
            },
          ].map((card) => (
            <div
              key={card.label}
              onClick={() => setScreen(card.target)}
              style={{
                width: 200,
                height: 160,
                background: card.bg,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                cursor: "pointer",
              }}
            >
              {card.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}