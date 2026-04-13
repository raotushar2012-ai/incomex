import { useState } from "react";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const navigate = useNavigate();

  const handleAuth = async () => {
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Signup successful 🎉");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Login successful 🚀");
      }

      navigate("/dashboard");

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h1>{isSignup ? "Create Account" : "Login"}</h1>

      <input 
        placeholder="Email" 
        onChange={(e) => setEmail(e.target.value)} 
      />

      <input 
        type="password"
        placeholder="Password" 
        onChange={(e) => setPassword(e.target.value)} 
      />

      <button onClick={handleAuth}>
        {isSignup ? "Sign Up" : "Login"}
      </button>

      <p onClick={() => setIsSignup(!isSignup)} style={{ cursor: "pointer" }}>
        {isSignup 
          ? "Already have an account? Login" 
          : "Don't have an account? Sign up"}
      </p>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    width: 300,
    margin: "100px auto",
  },
};