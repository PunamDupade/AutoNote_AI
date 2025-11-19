import React, { useState } from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import "./App.css";

/* ================= HOME PAGE ================= */
function Home() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <div className="settings-icon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="icon"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-2.21 0-4 1.79-4 4m8 0a4 4 0 11-8 0m4-8v2m0 12v2m8-10h2M2 12H4m14.364 7.364l1.414 1.414M4.222 4.222l1.414 1.414M16.95 7.05l1.414-1.414M4.222 19.778l1.414-1.414"
          />
        </svg>
      </div>

      <div className="logo-section">
        <h1 className="zoom-text">Auto-Note AI</h1>
        <h2 className="workplace-text">Workplace</h2>
      </div>

      <div className="bottom-section">
        <h2 className="welcome-text">Welcome</h2>
        <p className="subtext">Get started with your account</p>

        <button className="btn primary" onClick={() => navigate("/signin")}>
          Sign in
        </button>
        <button className="btn secondary" onClick={() => navigate("/signup")}>
          Sign up
        </button>
        <button className="btn secondary" onClick={() => navigate("/join")}>
          Join a meeting
        </button>
      </div>
    </div>
  );
}

/* ================= SIGN IN PAGE ================= */
function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      alert("Signed in successfully!");
      navigate("/dashboard");
    } else {
      alert("Please enter valid details.");
    }
  };

  return (
    <div className="signin-container">
      <h2 className="signin-title">Sign In</h2>
      <form className="signin-form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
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
        <button type="submit" className="btn primary">
          Sign In
        </button>
      </form>
      <button className="btn secondary" onClick={() => navigate("/")}>
        Back
      </button>
    </div>
  );
}

/* ================= SIGN UP PAGE ================= */
function SignUp() {
  const navigate = useNavigate();
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (parseInt(age) < 18) {
      alert("You must be at least 18 years old to sign up.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert("Sign-up successful! Please sign in now.");
    navigate("/signin");
  };

  return (
    <div className="signin-container">
      <h2 className="signin-title">Sign Up</h2>
      <form className="signin-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" required />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input type="password" placeholder="Create Password" required />
        <button type="submit" className="btn primary">
          Sign Up
        </button>
      </form>
      <button className="btn secondary" onClick={() => navigate("/")}>
        Back
      </button>
    </div>
  );
}

/* ================= DASHBOARD PAGE ================= */
function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <h2 className="signin-title">Welcome to Auto-Note AI Workplace</h2>
      <p className="subtext">Choose an option to continue</p>

      <div className="dashboard-buttons">
        <button className="btn primary" onClick={() => navigate("/create")}>
          Create a Meeting
        </button>
        <button className="btn secondary" onClick={() => navigate("/join")}>
          Join a Meeting
        </button>
      </div>

      <button className="btn secondary" onClick={() => navigate("/")}>
        Log out
      </button>
    </div>
  );
}

/* ================= CREATE MEETING PAGE ================= */
function CreateMeeting() {
  const navigate = useNavigate();

  const handleCreate = (e) => {
    e.preventDefault();
    const meetingId = Math.floor(100000 + Math.random() * 900000);
    alert(`Meeting created successfully!\nYour Meeting ID: ${meetingId}`);
    navigate("/dashboard");
  };

  return (
    <div className="signin-container">
      <h2 className="signin-title">Create a Meeting</h2>
      <form className="signin-form" onSubmit={handleCreate}>
        <input type="text" placeholder="Meeting Topic" required />
        <input type="text" placeholder="Your Name" required />
        <button type="submit" className="btn primary">
          Create Meeting
        </button>
      </form>
      <button className="btn secondary" onClick={() => navigate("/dashboard")}>
        Back
      </button>
    </div>
  );
}

/* ================= JOIN MEETING PAGE ================= */
function JoinMeeting() {
  const navigate = useNavigate();

  const handleJoin = (e) => {
    e.preventDefault();
    alert("Joined meeting successfully!");
    navigate("/dashboard");
  };

  return (
    <div className="signin-container">
      <h2 className="signin-title">Join a Meeting</h2>
      <form className="signin-form" onSubmit={handleJoin}>
        <input type="text" placeholder="Meeting ID" required />
        <input type="text" placeholder="Your Name" required />
        <button className="btn primary" onClick={() => navigate("/meeting")}>
      Go to Meeting
      </button>

      </form>
      <button className="btn secondary" onClick={() => navigate("/dashboard")}>
        Back
      </button>
    </div>
  );
}

/* ================= MAIN APP ================= */
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create" element={<CreateMeeting />} />
        <Route path="/join" element={<JoinMeeting />} />

      </Routes>
    </Router>
  );
}

export default App;
