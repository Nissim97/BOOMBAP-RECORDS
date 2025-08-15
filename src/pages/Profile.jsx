import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showRegister, setShowRegister] = useState(false);
  const [name, setName] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState(""); 
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      setLoggedInUser(currentUser);
    }
  }, []);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!isValidEmail(email)) {
      setErrorMsg("Please enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      setLoggedInUser(user);
      navigate("/");
    } else {
      setErrorMsg("User not found, you can Sign up.");
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!isValidEmail(email)) {
      setErrorMsg("Please enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find((u) => u.email === email)) {
      setErrorMsg("A user with this email already exists.");
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    setLoggedInUser(newUser);
    setShowRegister(false);
    navigate("/");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setLoggedInUser(null);
  };

  return (
    <div className="container py-5" style={{ maxWidth: "500px" }}>
      <div className="bg-white border rounded p-4 shadow-sm">
        <h2 className="text-center mb-4">
          {loggedInUser ? "My Profile" : "Login"}
        </h2>

        {loggedInUser ? (
          <div className="text-center">
            <p className="fs-5 fw-bold mb-1">Hello, {loggedInUser.name} 👋</p>
            <p className="text-muted mb-3">{loggedInUser.email}</p>
            <button className="btn btn-danger w-100" onClick={handleLogout}>
              Log out
            </button>
          </div>
        ) : (
          <>
            <form onSubmit={handleLogin} className="mb-3">
              <div className="mb-3">
                <label className="form-label">email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <div className="form-check mt-2">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="showPasswordCheck"
                    checked={showPassword}
                    onChange={() => setShowPassword(!showPassword)}
                  />
                  <label className="form-check-label" htmlFor="showPasswordCheck">
                    show Password
                  </label>
                </div>
              </div>

              {errorMsg && (
                <div className="alert alert-danger" role="alert">
                  {errorMsg}
                </div>
              )}

              <button type="submit" className="btn btn-dark w-100">
                log in
              </button>
            </form>

            <div className="text-center">
              <button
                className="btn btn-link text-decoration-none"
                onClick={() => {
                  setShowRegister((prev) => !prev);
                  setErrorMsg(""); 
                }}
              >
                {showRegister ? "cancel" : "Don't have an account? Register here"}
              </button>
            </div>

            {showRegister && (
              <form onSubmit={handleRegister}>
                <hr />
                <h5 className="text-center mb-3">Sign up Form</h5>

                <div className="mb-3">
                  <label className="form-label">full name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="********"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {errorMsg && (
                  <div className="alert alert-danger" role="alert">
                    {errorMsg}
                  </div>
                )}

                <button type="submit" className="btn btn-primary w-100">
                  Sign up
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Profile;
