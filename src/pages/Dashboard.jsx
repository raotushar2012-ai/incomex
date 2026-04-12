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
    <div style={{ padding: 40, background: "#0f172a", color: "white", minHeight: "100vh" }}>
      <h1>📊 IncomeX Dashboard</h1>

      <div style={{ marginTop: 20 }}>
        <p>💰 Revenue: $0</p>
        <p>👥 Users: 0</p>
        <p>⚡ Plan: Free</p>
      </div>

      <button onClick={logout}>Logout</button>
    </div>
  );
}