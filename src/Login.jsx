
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useAuth } from "./AuthContext";

export default function Login() {
  const [email, setEmail] = useState(
    () => localStorage.getItem("gadget180_remembered_email") || "",
  );

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [rememberMe, setRememberMe] = useState(
    () => Boolean(localStorage.getItem("gadget180_remembered_email")),
  );

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login, continueAsGuest } = useAuth();
  const navigate = useNavigate();

  // HANDLE LOGIN

  async function handleSubmit(e) {
    e.preventDefault();

    if (isLoading) return;

    setError("");
    setIsLoading(true);

    try {
      const result = await login(email, password, rememberMe);

      if (!result.success) {
        setError(result.message);
        return;
      }

      navigate("/", { replace: true });
    } catch {
      setError("Unable to log in. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  // CONTINUE AS GUEST

  function handleGuest() {
    if (isLoading) return;

    continueAsGuest();
    navigate("/");
  }

  return (
    <section
      className={`auth-page ${isLoading ? "auth-loading" : ""}`}
    >
      <div className="auth-container">

        <Link
          to="/"
          className="auth-logo"
          onClick={(e) => {
            if (isLoading) e.preventDefault();
          }}
          aria-disabled={isLoading}
        >
          Gadget180&deg;
        </Link>

        <h1>Welcome back</h1>

        <p className="auth-subtitle">
          Log in to your Gadget180 account
        </p>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
          aria-busy={isLoading}
        >

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <div className="auth-field">
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              disabled={isLoading}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>

            <div className="auth-password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                disabled={isLoading}
                required
              />

              <button
                type="button"
                className="auth-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
          </div>

          <label className="auth-remember">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isLoading}
            />
            Remember me
          </label>

          <button
            type="submit"
            className="auth-submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <LoaderCircle
                  size={20}
                  className="auth-spinner"
                  aria-hidden="true"
                />
                Logging in...
              </>
            ) : (
              "Log in"
            )}
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <Link
            to="/signup"
            onClick={(e) => {
              if (isLoading) e.preventDefault();
            }}
            aria-disabled={isLoading}
          >
            Sign up
          </Link>
        </p>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <button
          type="button"
          className="auth-guest-btn"
          onClick={handleGuest}
          disabled={isLoading}
        >
          Continue as guest
        </button>

      </div>
    </section>
  );
}
