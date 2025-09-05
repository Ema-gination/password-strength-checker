import { useState } from "react";

function PasswordChecker() {
  const [password, setPassword] = useState("");
  const [result, setResult] = useState("");

  const checkPassword = async () => {
    const response = await fetch("http://127.0.0.1:8000/check_password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await response.json();
    setResult(data.strength);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>🔐 Password Strength Checker</h1>
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: "0.5rem", marginRight: "1rem" }}
      />
      <button onClick={checkPassword}>Check</button>

      {result && (
        <p style={{ marginTop: "1rem" }}>
          <strong>Strength:</strong> {result}
        </p>
      )}

      <div style={{ marginTop: "1rem", padding: "1rem",  }}>
        <p><b>Guidelines for a strong password:</b></p>
        <ul>
          <li>Use at least 12–16 characters</li>
          <li>Include uppercase, lowercase, numbers, and symbols</li>
          <li>Avoid common passwords like "123456" or "password"</li>
          <li>Don’t use personal info (name, birthday, phone number)</li>
          <li>Use a unique password for every account</li>
        </ul>
      </div>
    </div>
  );
}

export default PasswordChecker;
