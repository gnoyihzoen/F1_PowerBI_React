import { useState } from "react";
import { login } from "../services/authService";

export default function LoginPage() {
  // useState keeps track of what the user types
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    // Pass the user's actual input to the login() function
    login(username, password);
  }

  return (
    <div>
      <h1>Login Page</h1>

      {/* Input fields */}
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)} // update state as user types
      />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      {/* Button calls handleLogin */}
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
