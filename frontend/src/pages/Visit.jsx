import { useState } from "react";
import { useParams, Link } from "react-router-dom";

function Visit() {
    const { id } = useParams();

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    async function handleBooking(e) {
        e.preventDefault();
        setError("");

        try {
            const response = await fetch(
                "https://aurevia-hospital-nvsl.onrender.com/api/visit/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Token ${localStorage.getItem("token")}`,
                    },
                    body: JSON.stringify({
                        patient_id: Number(id),
                        visitor_name: name,
                        phone: phone,
                    }),
                }
            );

            const data = await response.json();

            if (response.ok) {
                setSuccess(true);
            } else {
                setError(data.message || "Booking failed");
            }
        } catch {
            setError("Unable to connect to server");
        }
    }

    return (
        <div className="visit-container">

            {success ? (
                <div className="success-card">

                    <h1>✓</h1>

                    <h2>Your Visit Has Been Booked Successfully!</h2>

                    <p>Thank you for choosing Aurevia Hospital.</p>

                    <Link to="/patients" className="visit-btn">
                        Back to Patients
                    </Link>

                </div>
            ) : (
                <form className="visit-form" onSubmit={handleBooking}>

                    <h1>Book a Visit</h1>

                    <p>Enter your details to visit the patient.</p>

                    <label>Visitor Name</label>

                    <input
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Phone Number</label>

                    <input
                        type="tel"
                        placeholder="Enter your phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        pattern="[0-9]{10}"
                        maxLength={10}
                        title="Enter a valid 10-digit phone number"
                        required
                    />

                    {error && <p className="error">{error}</p>}

                    <button type="submit">
                        Confirm Visit
                    </button>

                    <Link to="/patients">Cancel</Link>

                </form>
            )}

        </div>
    );
}

export default Visit;