import { useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Patients from "./pages/Patients";
import Visit from "./pages/Visit";

import "./App.css";

function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    navigate("/login");
  }

  return (
    <nav
      className="navbar"
      style={{ position: "sticky", top: 0, zIndex: 1000 }}
    >
      <div className="logo">
        <h2>✚ AUREVIA</h2>
        <p>Multispeciality Hospital</p>
      </div>

      <div className="nav-links">

        <NavLink to="/home">Home</NavLink>
        <NavLink to="/doctors">Doctors</NavLink>
        <NavLink to="/patients">Patients</NavLink>

        <span className="welcome">
          Welcome, {localStorage.getItem("name")}
        </span>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>
    </nav>
  );
}

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

function HospitalPage() {

  const location = useLocation();

  useEffect(() => {

    const sectionId = location.pathname.substring(1);
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

  }, [location]);

  return (
    <>
      <section id="home" style={{ scrollMarginTop: "100px" }}>
        <Home />
      </section>

      <section id="doctors" style={{ scrollMarginTop: "100px" }}>
        <Doctors />
      </section>

      <section id="patients" style={{ scrollMarginTop: "100px" }}>
        <Patients />
      </section>
      <footer className="footer">
        <p>
          © 2026 Aurevia Multispeciality Hospital.
          All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Signup />} />

        <Route path="/login" element={<Login />} />

        {["/home", "/doctors", "/patients"].map((path) => (
          <Route
            key={path}
            path={path}
            element={
              <ProtectedRoute>
                <HospitalPage />
              </ProtectedRoute>
            }
          />
        ))}

        <Route
          path="/visit/:id"
          element={
            <ProtectedRoute>
              <Visit />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;