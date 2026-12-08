import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {

  const [stats, setStats] = useState({
    total_patients: "—",
    total_doctors: "—",
    admitted: "—",
    discharged: "—"
  });

  const [error, setError] = useState("");

  useEffect(() => {

    fetch("https://aurevia-hospital-nvsl.onrender.com/api/stats/", {
      headers: {
        Authorization: `Token ${localStorage.getItem("token")}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load statistics");
        }
        return response.json();
      })
      .then((data) => setStats(data))
      .catch((err) => setError(err.message));

  }, []);

  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">

          <h1>Aurevia Multispeciality Hospital</h1>

          <p>
            Compassionate Care. Advanced Treatment.
            Better Lives.
          </p>

          <Link to="/patients" className="visit-btn">
            Book a Visit
          </Link>

        </div>

        <img
          src={`${import.meta.env.BASE_URL}images/hospital.jpg`}
          alt="Aurevia Hospital"
          className="hospital-image"
        />
      </section>

      {error && <p>{error}</p>}

      <section className="statistics">

        <div className="stat-card">
          <h2>{stats.total_patients}</h2>
          <p>Total Patients</p>
        </div>

        <div className="stat-card">
          <h2>{stats.total_doctors}</h2>
          <p>Specialist Doctors</p>
        </div>

        <div className="stat-card">
          <h2>{stats.admitted}</h2>
          <p>Admitted Patients</p>
        </div>

        <div className="stat-card">
          <h2>{stats.discharged}</h2>
          <p>Discharged Patients</p>
        </div>

      </section>

      <section className="about-hospital">
        <h2>About Our Hospital</h2>

        <p>
          Aurevia Multispeciality Hospital provides
          quality healthcare services with experienced
          doctors, modern medical facilities and
          compassionate patient care.
        </p>

        <Link to="/doctors" className="visit-btn">
          Meet Our Doctors
        </Link>
      </section>



    </div>
  );
}

export default Home;