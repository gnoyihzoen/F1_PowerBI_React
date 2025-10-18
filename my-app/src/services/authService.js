export function login(username, password) {
  if (username === "admin" && password === "1234") {
    alert("✅ Login successful!");
  } else {
    alert("❌ Invalid username or password!");
  }
}
