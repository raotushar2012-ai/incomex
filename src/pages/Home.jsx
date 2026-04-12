import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      
      {/* NAVBAR */}
      <div style={styles.nav}>
        <h2 style={{ color: "#1dbf73" }}>IncomeX</h2>

        <div style={styles.navLinks}>
          <button onClick={() => navigate("/login")} style={styles.btn}>
            Login
          </button>
          <button style={styles.btnPrimary}>
            Join
          </button>
        </div>
      </div>

      {/* HERO SECTION */}
      <div style={styles.hero}>
        <h1>Find the perfect freelance service for your business</h1>
        <p>Connect with skilled freelancers and grow your income faster.</p>

        <div style={styles.searchBox}>
          <input placeholder="Search services (logo design, ads, dev...)" />
          <button>Search</button>
        </div>
      </div>

      {/* CATEGORIES */}
      <div style={styles.section}>
        <h2>Popular Services</h2>

        <div style={styles.grid}>
          <div style={styles.card}>🎨 Logo Design</div>
          <div style={styles.card}>💻 Web Development</div>
          <div style={styles.card}>📱 App Development</div>
          <div style={styles.card}>📢 Digital Marketing</div>
          <div style={styles.card}>✍️ Content Writing</div>
          <div style={styles.card}>🎬 Video Editing</div>
        </div>
      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        <p>© 2026 IncomeX - Freelance Marketplace</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial",
    background: "#0f172a",
    color: "white",
    minHeight: "100vh",
  },

  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 40px",
    alignItems: "center",
  },

  navLinks: {
    display: "flex",
    gap: 10,
  },

  btn: {
    padding: "8px 16px",
    background: "transparent",
    color: "white",
    border: "1px solid white",
    cursor: "pointer",
  },

  btnPrimary: {
    padding: "8px 16px",
    background: "#1dbf73",
    color: "white",
    border: "none",
    cursor: "pointer",
  },

  hero: {
    textAlign: "center",
    padding: "80px 20px",
  },

  searchBox: {
    marginTop: 20,
  },

  section: {
    padding: "40px",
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
    textAlign: "center",
  },

  footer: {
    textAlign: "center",
    padding: 20,
    borderTop: "1px solid #334155",
    marginTop: 40,
  },
};