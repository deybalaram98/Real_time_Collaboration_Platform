import { register } from "../api/authApi";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      await register({
        email: e.target.email.value,
        password: e.target.password.value
      });

      // success → go to login
      navigate("/login");
    } catch (err) {
      alert(
        err?.response?.data?.message ||
        "Registration failed. User may already exist."
      );
    }
  };

  return (
    <>
      <div className="app-title">Real-time Collaboration Platform</div>

      <div className="card">
        <h2>Register</h2>

        <form onSubmit={submit}>
          <input name="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password" required />

          <button type="submit">Register</button>
        </form>

        <p>
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </>
  );
}
