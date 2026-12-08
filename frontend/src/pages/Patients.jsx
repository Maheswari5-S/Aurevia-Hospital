import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Patients() {

  const [patients, setPatients] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {

    fetch("https://aurevia-hospital-nvsl.onrender.com/api/patients/", {
      headers: {
        Authorization: `Token ${localStorage.getItem("token")}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load patients");
        }
        return response.json();
      })
      .then((data) => setPatients(data))
      .catch((err) => setError(err.message));

  }, []);

  return (
    <div className="patients-page">

      <h1 className="page-title">Our Patients</h1>

      <p className="page-subtitle">
        Find your loved ones and book a hospital visit
      </p>

      {error && <p>{error}</p>}

      <div className="patients-grid">

        {patients.map((patient) => (
          <div className="patient-card" key={patient.id}>

            <img
             src={`${import.meta.env.BASE_URL}images/patient${patient.id}.jpg`}
              alt={patient.name}
            />

            <h2>{patient.name}</h2>

            <p>Room Number: {patient.room_number}</p>

            {patient.status === "Discharged" ? (
              <button className="discharged-btn" disabled>
                Discharged
              </button>
            ) : (
              <Link
                to={`/visit/${patient.id}`}
                className="visit-btn"
              >
                Visit
              </Link>
            )}

          </div>
        ))}

      </div>
    </div>
  );
}

export default Patients;