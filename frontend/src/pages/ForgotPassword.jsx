import { Link } from "react-router-dom";

/** UI-only for now — backend email reset comes later */
export default function ForgotPassword() {
  return (
    <div className="auth-page">
      <div className="auth-card animate-fade-up">
        <h1>Forgot password</h1>
        <p className="auth-sub">
          Enter your email and we will send reset instructions. (Design preview —
          email reset will connect to the backend later.)
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Password reset will be available after the Spring Boot backend is connected.");
          }}
        >
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="you@example.com" required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
            Send reset link
          </button>
        </form>
        <p className="auth-footer">
          <Link to="/login">Back to login</Link>
        </p>
      </div>
    </div>
  );
}
