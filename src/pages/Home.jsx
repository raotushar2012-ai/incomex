import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      
      {/* NAVBAR */}
      <div style={styles.nav}>
        <h2 style={styles.logo}>IncomeX</h2>

        <div>
          <button onClick={() => navigate("/login")} style={styles.btn}>
            Login
          </button>
          <button style={styles.primaryBtn}>Join Now</button>
        </div>
      </div>

      {/* HERO */}
      <div style={styles.hero}>
        <h1>Hire top freelancers & grow your business</h1>
        <p>Access expert talent for design, development, marketing and more.</p>

        <div style={styles.search}>
          <input placeholder="Search for services (logo design, ads, website...)" />
          <button>Search</button>
        </div>
      </div>

      {/* TRUST SECTION */}
      <div style={styles.trust}>
        <p>Trusted by 10,000+ businesses worldwide</p>
      </div>

      {/* SERVICES */}
      <div style={styles.section}>
        <h2>Popular Services</h2>

        <div style={styles.grid}>
          <div style={styles.card}>🎨 Logo Design</div>
          <div style={styles.card}>💻 Website Development</div>
          <div style={styles.card}>📱 App Development</div>
          <div style={styles.card}>📢 Digital Marketing</div>
          <div style={styles.card}>✍️ Content Writing</div>
          <div style={styles.card}>🎬 Video Editing</div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={styles.section}>
        <h2>How it works</h2>

        <div style={styles.grid}>
          <div style={styles.card}>
            🔍 <h3>Find Talent</h3>
            <p>Browse freelancers and choose the best fit.</p>
          </div>

          <div style={styles.card}>
            💬 <h3>Collaborate</h3>
            <p>Communicate and manage your project easily.</p>
          </div>

          <div style={styles.card}>
            💰 <h3>Pay Securely</h3>
            <p>Only pay when you’re satisfied with the work.</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={styles.cta}>
        <h2>Start building your project today</h2>
        <button onClick={() => navigate("/login")}>
          Get Started
        </button>
      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        <p>© 2026 IncomeX. Inspired by modern freelance platforms.</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#0f172a",
    color: "white",
    minHeight: "100vh",
    fontFamily: "Arial",
  },

  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 40px",
  },

  logo: {
    color: "#1dbf73",
  },

  btn: {
    marginRight: 10,
    padding: "8px 16px",
    background: "transparent",
    color: "white",
    border: "1px solid white",
  },

  primaryBtn: {
    padding: "8px 16px",
    background: "#1dbf73",
    border: "none",
    color: "white",
  },

  hero: {
    textAlign: "center",
    padding: "80px 20px",
  },

  search: {
    marginTop: 20,
  },

  trust: {
    textAlign: "center",
    opacity: 0.7,
  },

  section: {
    padding: 40,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 20,
    marginTop: 20,
  },

  card: {
    background: "#1e293b",
    padding: 20,
    borderRadius: 10,
  },

  cta: {
    textAlign: "center",
    padding: 60,
  },

  footer: {
    textAlign: "center",
    padding: 20,
    borderTop: "1px solid #334155",
  },
};