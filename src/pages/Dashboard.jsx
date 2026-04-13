import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <h1>📊 IncomeX Dashboard</h1>

      <div style={styles.grid}>
        <div style={styles.card}>💰 Earnings: $0</div>
        <div style={styles.card}>📦 Orders: 0</div>
        <div style={styles.card}>⭐ Rating: 0</div>
      </div>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

const styles = {
  container: {
    padding: 40,
    background: "#0f172a",
    color: "white",
    minHeight: "100vh",
  },
  grid: {
    display: "flex",
    gap: 20,
    marginTop: 20,
  },
  card: {
    background: "#1e293b",
    padding: 20,
    borderRadius: 10,
  },
};