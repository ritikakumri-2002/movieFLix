import { useState } from "react";

function Login({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const userName = isSignUp ? name : email.split("@")[0] || "User";
    onLogin(userName);
  };

  return (
    <div className="login-page">
      <div className="login-overlay">
        <header className="login-header">
          <div className="logo">MovieSelect</div>
        </header>
        <div className="login-container">
          <div className="login-form">
            <h1>{isSignUp ? "Create Account" : "Sign In"}</h1>
            <form onSubmit={handleSubmit}>
              {isSignUp && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              )}
              <input
                type="email"
                placeholder="Email or phone number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" className="sign-in-btn">
                {isSignUp ? "Sign Up" : "Sign In"}
              </button>
            </form>
            <div className="form-footer">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <a href="#">Need help?</a>
            </div>
            <div className="toggle-mode">
              {isSignUp ? (
                <p>
                  Already have an account?{" "}
                  <button onClick={() => setIsSignUp(false)}>Sign in now.</button>
                </p>
              ) : (
                <p>
                  New to MovieSelect?{" "}
                  <button onClick={() => setIsSignUp(true)}>Sign up now.</button>
                </p>
              )}
            </div>
            <button className="guest-btn" onClick={() => onLogin("Guest")}>
              Continue as Guest
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
