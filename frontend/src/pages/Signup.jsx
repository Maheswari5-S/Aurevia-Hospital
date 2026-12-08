import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    async function handleSignup(e) {
        e.preventDefault();
        setError("");

        try {
            const response = await fetch(
                "https://aurevia-hospital-nvsl.onrender.com/api/signup/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        password,
                    }),
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert("Registration successful!");
                navigate("/login");
            } else {
                setError(data.message || "Registration failed");
            }
        } catch {
            setError("Unable to connect to server");
        }
    }

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSignup}>
                <h1>Aurevia Hospital</h1>
                <h2>Create Account</h2>

                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                />

                {error && <p className="error">{error}</p>}

                <button type="submit">Sign Up</button>

                <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>
            </form>
        </div>
    );
}

export default Signup;