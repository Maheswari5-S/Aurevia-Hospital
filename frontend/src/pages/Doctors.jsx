import { useState, useEffect } from "react";

function Doctors() {

  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {

    fetch("http://127.0.0.1:8000/api/doctors/", {
      headers: {
        Authorization: `Token ${localStorage.getItem("token")}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load doctors");
        }
        return response.json();
      })
      .then((data) => setDoctors(data))
      .catch((err) => setError(err.message));

  }, []);

  return (
    <div className="doctors-page">

      <h1 className="page-title">
        Our Specialist Doctors
      </h1>

      <p className="page-subtitle">
        Meet our experienced medical professionals
      </p>

      {error && <p>{error}</p>}

      <div className="doctors-grid">

        {doctors.map((doctor) => (
          <div className="doctor-card" key={doctor.id}>

            <img
              src={doctor.image}
              alt={doctor.name}
            />

            <h2>{doctor.name}</h2>

            <p>{doctor.specialization}</p>

            <span className="available">
              Available
            </span>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Doctors;