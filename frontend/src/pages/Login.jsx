import { login } from "../api/authApi";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await login({
        email: e.target.email.value,
        password: e.target.password.value
      });

      // Store JWT
      localStorage.setItem("token", res.data.token);

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      alert(
        err?.response?.data?.message ||
        "Invalid email or password"
      );
    }
  };

  return (
    <>
      <div className="app-title">Real-time Collaboration Platform</div>

      <div className="card">
        <h2>Login</h2>

        <form onSubmit={submit}>
          <input
            name="email"
            placeholder="Email"
            type="email"
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit">Login</button>
        </form>

        <p>
          New user?{" "}
          <Link to="/register">Register</Link>
        </p>
      </div>
    </>
  );
}
