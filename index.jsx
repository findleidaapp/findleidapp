import { useState } from "react";

const links = {
  streaming: [
    { label: "YouTube", sub: "@artofleida", url: "https://www.youtube.com/@artofleida" },
    { label: "Amazon Music", sub: "Stream on Amazon", url: "https://music.amazon.com/artists/B0GGC9TY2M/leida-margaretha-rosenbrook" },
    { label: "Spotify", sub: "Listen now", url: "https://open.spotify.com/user/31ahaxyzgj4gaf2kmhxzvsqpg4ra" },
    { label: "YouTube Music", sub: "Stream on YouTube Music", url: "https://music.youtube.com/search?q=leida+margaretha-rosenbrook" },
    { label: "iTunes / Apple Music", sub: "Listen on Apple", url: "https://music.apple.com/us/artist/leida-margaretha-rosenbrook/1868420967" },
  ],
  shop: [
    { label: "Order CD & Vinyl", sub: "elasticstage.com/songsbyleida", url: "https://elasticstage.com/songsbyleida" },
    { label: "Temple", sub: "Groover Temple Profile", url: "https://temple.groover.co/leidamargaretharosenbrook" },
    { label: "Groover", sub: "Band profile", url: "https://groover.co/en/band/profile/0.leida-margaretha-rosenbrook" },
    { label: "SongTools", sub: "plc.fan/SP9YTD10BD", url: "https://plc.fan/SP9YTD10BD" },
    { label: "SongBlog", sub: "Song Q&A · Perspective", url: "https://songblog.io/en/649380/song-qa/leida-margaretha-rosenbrook-perspective-done-with-adams" },
    { label: "Jango", sub: "Listen on Jango Radio", url: "https://jango.com/music/Leida+Margaretha+Rosenbrook" },
  ],
};

function LinkBtn({ label, sub, url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 22px",
        textDecoration: "none",
        color: "#ffffff",
        border: "1px solid rgba(204,31,31,0.35)",
        background: "#0d0d0d",
        marginBottom: "10px",
        fontFamily: "Georgia, serif",
        transition: "all 0.2s",
        cursor: "pointer",
      }}
      onMouseEnter={e => e.currentTarget.style.background = "rgba(204,31,31,0.08)"}
      onMouseLeave={e => e.currentTarget.style.background = "#0d0d0d"}
    >
      <div>
        <div style={{ fontWeight: "bold", fontSize: "15px" }}>{label}</div>
        <div style={{ fontSize: "11px", color: "#888888", fontWeight: "bold", marginTop: "3px" }}>{sub}</div>
      </div>
      <span style={{ color: "#cc1f1f", fontSize: "18px", fontWeight: "bold" }}>→</span>
    </a>
  );
}

function Divider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", margin: "8px 0 24px" }}>
      <div style={{ flex: 1, height: "1px", background: "rgba(204,31,31,0.3)" }} />
      <div style={{ width: "5px", height: "5px", background: "#cc1f1f", borderRadius: "50%", boxShadow: "0 0 6px #cc1f1f" }} />
      <div style={{ flex: 1, height: "1px", background: "rgba(204,31,31,0.3)" }} />
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ width: "100%", textAlign: "center", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#cc1f1f", marginBottom: "16px", fontFamily: "Georgia, serif", fontWeight: "bold" }}>
      {children}
    </div>
  );
}

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  function sendMessage() {
    if (!name || !email || !msg) { alert("Please fill in all fields."); return; }
    const subject = encodeURIComponent("Message from " + name + " via your link page");
    const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + msg);
    window.location.href = "mailto:cohenrosen326@gmail.com?subject=" + subject + "&body=" + body;
    setSent(true);
  }

  return (
    <div style={{ background: "#000000", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", fontFamily: "Georgia, serif" }}>
      <div style={{ width: "100%", maxWidth: "540px", padding: "60px 24px 100px", display: "flex", flexDirection: "column", alignItems: "center", background: "#000000" }}>

        {/* Deco line */}
        <div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, transparent, #cc1f1f)", marginBottom: "32px" }} />

        {/* Monogram */}
        <div style={{ width: "80px", height: "80px", border: "1.5px solid #cc1f1f", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", color: "#e83333", marginBottom: "24px", boxShadow: "0 0 20px rgba(204,31,31,0.3)", fontWeight: "bold" }}>L</div>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(22px, 5vw, 30px)", fontWeight: "bold", color: "#ffffff", lineHeight: 1.2, marginBottom: "6px", fontStyle: "normal" }}>
            Leida <span style={{ color: "#e83333" }}>Margaretha</span>-Rosenbrook
          </h1>
          <p style={{ fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#aaaaaa", fontWeight: "bold" }}>Author & Artist</p>
        </div>

        {/* Website */}
        <SectionLabel>Official Website</SectionLabel>
        <a href="https://booksbyleida.com" target="_blank" rel="noopener noreferrer"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", width: "100%", padding: "20px", textDecoration: "none", background: "#cc1f1f", color: "#ffffff", fontFamily: "Georgia, serif", fontSize: "16px", letterSpacing: "0.08em", marginBottom: "40px", fontWeight: "bold", transition: "all 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.background = "#e83333"}
          onMouseLeave={e => e.currentTarget.style.background = "#cc1f1f"}
        >
          ✦ &nbsp; booksbyleida.com &nbsp; ✦
        </a>

        {/* Streaming */}
        <Divider />
        <SectionLabel>Music & Streaming</SectionLabel>
        {links.streaming.map(l => <LinkBtn key={l.label} {...l} />)}

        {/* Shop */}
        <Divider />
        <SectionLabel>Shop & Discover</SectionLabel>
        {links.shop.map(l => <LinkBtn key={l.label} {...l} />)}

        {/* Calendly */}
        <Divider />
        <SectionLabel>Book a Meeting</SectionLabel>
        <LinkBtn label="📅 Schedule with Leida" sub="Book a time via Calendly" url="https://calendly.com/leidaadiel" />

        {/* Footer */}
        <div style={{ marginTop: "32px", width: "1px", height: "40px", background: "linear-gradient(to top, transparent, #cc1f1f)" }} />
        <p style={{ marginTop: "16px", fontSize: "11px", letterSpacing: "0.15em", color: "#666666", fontWeight: "bold", textAlign: "center" }}>© Leida Margaretha-Rosenbrook · All Rights Reserved</p>
      </div>

      {/* Chat FAB */}
      <button onClick={() => setChatOpen(!chatOpen)}
        style={{ position: "fixed", bottom: "28px", right: "28px", width: "58px", height: "58px", borderRadius: "50%", background: "#cc1f1f", color: "#fff", border: "none", cursor: "pointer", fontSize: "22px", boxShadow: "0 4px 20px rgba(204,31,31,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
        ✉
      </button>

      {/* Chat Panel */}
      {chatOpen && (
        <div style={{ position: "fixed", bottom: "100px", right: "28px", width: "310px", background: "#111111", border: "1px solid rgba(204,31,31,0.35)", boxShadow: "0 12px 48px rgba(0,0,0,0.9)", zIndex: 999, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ background: "#cc1f1f", padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: "14px", fontWeight: "bold", color: "#fff" }}>Message Leida</div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: "10px", color: "rgba(255,255,255,0.75)", marginTop: "2px", fontWeight: "bold" }}>She'll get back to you by email</div>
            </div>
            <button onClick={() => setChatOpen(false)} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: "18px" }}>✕</button>
          </div>
          <div style={{ padding: "16px 18px", background: "#111111" }}>
            {!sent ? (
              <>
                <p style={{ fontFamily: "Georgia, serif", fontSize: "13px", color: "#aaaaaa", lineHeight: 1.6, marginBottom: "12px", fontWeight: "bold" }}>Have a question? Send Leida a message!</p>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" style={{ width: "100%", background: "#000", border: "1px solid rgba(204,31,31,0.3)", color: "#fff", fontFamily: "Georgia, serif", fontSize: "13px", padding: "10px 12px", outline: "none", marginBottom: "8px", fontWeight: "bold" }} />
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email" type="email" style={{ width: "100%", background: "#000", border: "1px solid rgba(204,31,31,0.3)", color: "#fff", fontFamily: "Georgia, serif", fontSize: "13px", padding: "10px 12px", outline: "none", marginBottom: "8px", fontWeight: "bold" }} />
                <textarea value={msg} onChange={e => setMsg(e.target.value)} placeholder="Your message..." rows={4} style={{ width: "100%", background: "#000", border: "1px solid rgba(204,31,31,0.3)", color: "#fff", fontFamily: "Georgia, serif", fontSize: "13px", padding: "10px 12px", outline: "none", marginBottom: "8px", resize: "none", fontWeight: "bold" }} />
                <button onClick={sendMessage} style={{ width: "100%", background: "#cc1f1f", color: "#fff", border: "none", padding: "11px", fontFamily: "Georgia, serif", fontSize: "13px", letterSpacing: "0.1em", cursor: "pointer", fontWeight: "bold" }}>Send Message</button>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "20px", color: "#e83333", fontFamily: "Georgia, serif", fontSize: "13px", lineHeight: 1.8, fontWeight: "bold" }}>✦ Thank you! Your message has been sent.<br />Leida will be in touch soon.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
